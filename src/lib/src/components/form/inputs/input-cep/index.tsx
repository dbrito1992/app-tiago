import React, { useState, useCallback, useMemo, useRef } from "react";
import {
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  View,
  ActivityIndicator,
} from "react-native";

import { InputControl } from "../input-control";
import { useSafeFormApi } from "../../context";
import { useStore } from "zustand";

import { CommonFieldProps } from "../types";
import { useInputStyles } from "../input-styles";
import { Input } from "../input";
import { useFieldSetter, useFieldValue } from "../../hooks";

export type ViaCepResponse = {
  cep: string;
  logradouro: string;
  complemento: string;
  unidade: string;
  bairro: string;
  localidade: string;
  uf: string;
  estado: string;
  regiao: string;
  ibge: string;
  gia: string;
  ddd: string;
  siafi: string;
  erro?: boolean;
};

export type AddressData = ViaCepResponse & {
  zipCode: string;
  numero?: string;
};

export type InputCepProps = CommonFieldProps & {
  onAddressError?: (error: string) => void;
  addressFieldName?: string;
};

function formatCep(value: string): string {
  const cleanValue = value.replace(/\D/g, "");
  if (cleanValue.length <= 5) return cleanValue;
  return `${cleanValue.slice(0, 5)}-${cleanValue.slice(5, 8)}`;
}

function cleanCep(value: string): string {
  return value.replace(/\D/g, "");
}

async function fetchAddress(cep: string): Promise<ViaCepResponse> {
  const cleanedCep = cleanCep(cep);
  const response = await fetch(`https://viacep.com.br/ws/${cleanedCep}/json/`);

  if (!response.ok) {
    throw new Error("Erro ao buscar CEP");
  }

  return response.json();
}

export const InputCep = React.memo(function InputCep(props: InputCepProps) {
  return (
    <>
      <InputControl {...props}>
        <InputCepComponent {...props} name={`address.zipCode`} />
      </InputControl>

      <Input
        name="address.logradouro"
        label="Logradouro"
        placeholder="Rua, Avenida, etc."
        readOnly
      />

      <Input
        name="address.numero"
        label="Número"
        placeholder="Número"
        keyboardType="numeric"
      />

      <Input
        name="address.complemento"
        label="Complemento"
        placeholder="Apto, Bloco, etc. (opcional)"
      />

      <Input name="address.bairro" label="Bairro" placeholder="Bairro" readOnly />

      <View
        style={{
          flexDirection: "row",
          gap: 12,
        }}
      >
        <View
          style={{
            flex: 2,
          }}
        >
          <Input
            name="address.localidade"
            label="Cidade"
            placeholder="Cidade"
            readOnly
          />
        </View>
        <View
          style={{
            flex: 1,
          }}
        >
          <Input name="address.uf" label="UF" placeholder="UF" readOnly />
        </View>
      </View>
    </>
  );
});

const InputCepComponent = React.memo(function InputCepComponent(
  props: InputCepProps & {
    focused?: boolean;
    onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
    onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  },
) {
  const [isLoading, setIsLoading] = useState(false);
  const lastFetchedCep = useRef<string>("");

  const customStyles = useInputStyles({ styles: props.styles });

  // Usar seletor específico para evitar re-renders desnecessários
  const formApi = useSafeFormApi();
  const value = useFieldValue(props.name);
  const setValue = useFieldSetter(props.name)

  const handleFetchAddress = useCallback(
    async (cep: string) => {
      const cleanedCep = cleanCep(cep);

      if (cleanedCep.length !== 8 || cleanedCep === lastFetchedCep.current)
        return;

      lastFetchedCep.current = cleanedCep;
      setIsLoading(true);

      try {
        const data = await fetchAddress(cleanedCep);

        if (data.erro) {
          props.onAddressError?.("CEP não encontrado");
          return;
        }

        const addressData: AddressData = {
          ...data,
          zipCode: cleanedCep,
        };

        // Armazena o endereço no campo do form se configurado
        if (props.addressFieldName) {
          setValue(addressData);
        }
        const formState = formApi.getState();

        formState.setValue("address.logradouro", addressData.logradouro || "");
        formState.setValue("address.bairro", addressData.bairro || "");
        formState.setValue("address.localidade", addressData.localidade || "");
        formState.setValue("address.uf", addressData.uf || "");
      } catch (error) {
        props.onAddressError?.("Erro ao buscar CEP");
      } finally {
        setIsLoading(false);
      }
    },
    [
      setValue,
      props.addressFieldName,
      props.onAddressError,
    ],
  );

  const handleChange = useCallback(
    (text: string) => {
      const formattedCep = formatCep(text);
      setValue(formattedCep);

      if (props.onChange) {
        props.onChange(formattedCep, {
          setValue: (v: any) => setValue(v),
          setError: () => {},
        });
      }

      // Busca o endereço quando o CEP estiver completo
      const cleanedCep = cleanCep(formattedCep);
      if (cleanedCep.length === 8) {
        handleFetchAddress(formattedCep);
      }
    },
    [setValue, props.name, props.onChange, handleFetchAddress],
  );

  const handleBlur = useCallback(
    (e: any) => {
      props.onBlur?.(e);
    },
    [props.onBlur],
  );

  const handleFocus = useCallback(
    (e: any) => {
      props.onFocus?.(e);
    },
    [props.onFocus],
  );

  const inputStyle = useMemo(
    () => [styles.input, customStyles],
    [customStyles],
  );

  return (
    <View style={styles.container}>
      <TextInput
        id={props.id || props.name}
        value={value}
        onChangeText={handleChange}
        placeholder={props.placeholder || "00000-000"}
        placeholderTextColor="rgba(255, 255, 255, 0.4)"
        style={inputStyle}
        onBlur={handleBlur}
        onFocus={handleFocus}
        editable={!props.disabled && !props.readOnly && !isLoading}
        keyboardType="number-pad"
        autoCapitalize="none"
        maxLength={9}
      />

      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="small" color="#fff" />
        </View>
      )}
    </View>
  );
});


const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
    flexDirection: "row",
    alignItems: "center",
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 14,
    fontSize: 14,
    flex: 1,
    color: "#fff",
  },
  loadingContainer: {
    position: "absolute",
    right: 14,
    top: "50%",
    transform: [{ translateY: -10 }],
  },
});

// Export utils and types
export { formatCep, cleanCep, fetchAddress };
