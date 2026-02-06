import React, { useCallback, useMemo } from "react";
import {
  TextInput,
  StyleSheet,
  View,
} from "react-native";
import { useStore } from "zustand";

import { InputControl } from "../input-control";
import { useSafeFormApi } from "../../context";
import { useInputStyles } from "../input-styles";

import type { CommonFieldProps } from "../types";

const CPF_MASK = "###.###.###-##";
const CNPJ_MASK = "##.###.###/####-##";


function applyDynamicMask(text: string): string {
  // Remove tudo que não é número
  const digits = text.replace(/\D/g, "");
  
  const mask = digits.length > 11 ? CNPJ_MASK : CPF_MASK;
  
  let result = "";
  let digitIndex = 0;

  for (let i = 0; i < mask.length && digitIndex < digits.length; i++) {
    if (mask[i] === "#") {
      result += digits[digitIndex];
      digitIndex++;
    } else {
      result += mask[i];
    }
  }

  return result;
}

function getDigitsOnly(value: string): string {
  return value.replace(/\D/g, "");
}

function getDocumentType(value: string): "cpf" | "cnpj" | null {
  const digits = getDigitsOnly(value);
  if (digits.length <= 11) return "cpf";
  if (digits.length <= 14) return "cnpj";
  return null;
}

export interface InputCpfCnpjProps extends CommonFieldProps {
  placeholder?: string;
}

export const InputCpfCnpj = React.memo(function InputCpfCnpj(props: InputCpfCnpjProps) {
  return (
    <InputControl {...props}>
      <InputCpfCnpjComponent {...props} />
    </InputControl>
  );
});

const InputCpfCnpjComponent = React.memo(function InputCpfCnpjComponent(
  props: InputCpfCnpjProps & {
    focused?: boolean;
    onFocus?: (e: any) => void;
    onBlur?: (e: any) => void;
  }
) {
  const customStyles = useInputStyles({ styles: props.styles });
  
  const formApi = useSafeFormApi();
  const value = useStore(formApi, (s) => s.values[props.name] ?? "");
  const setValue = useStore(formApi, (s) => s.setValue);

  // Handler de mudança de texto
  const handleChange = useCallback(
    (text: string) => {
      const maskedValue = applyDynamicMask(text);
      setValue(props.name, maskedValue);
      
      if (props.onChange) {
        props.onChange(maskedValue, { 
          setValue: (v: any) => setValue(props.name, v), 
          setError: () => {} 
        });
      }
    },
    [setValue, props.name, props.onChange]
  );

  const handleBlur = useCallback((e: any) => {
    props.onBlur?.(e);
  }, [props.onBlur]);

  const handleFocus = useCallback((e: any) => {
    props.onFocus?.(e);
  }, [props.onFocus]);

  const placeholder = useMemo(() => {
    if (props.placeholder) return props.placeholder;
    const digits = getDigitsOnly(value);
    return digits.length > 11 ? "00.000.000/0000-00" : "000.000.000-00";
  }, [props.placeholder, value]);

  const maxLength = 18; 

  const inputStyle = useMemo(() => [styles.input, customStyles], [customStyles]);

  return (
    <View style={styles.container}>
      <TextInput
        id={props.id || props.name}
        value={value}
        onChangeText={handleChange}
        placeholder={placeholder}
        placeholderTextColor="rgba(255, 255, 255, 0.4)"
        style={inputStyle}
        onBlur={handleBlur}
        onFocus={handleFocus}
        editable={!props.disabled && !props.readOnly}
        keyboardType="number-pad"
        autoCapitalize="none"
        maxLength={maxLength}
      />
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
});

export { getDocumentType, getDigitsOnly };
