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

import { applyMask, MASK_PATTERNS, MASK_KEYBOARD_TYPES } from "./utils";
import type { InputMaskProps, InputMaskComponentProps } from "./types";

// ============================================
// InputMask Component
// ============================================

export const InputMask = React.memo(function InputMask(props: InputMaskProps) {
  return (
    <InputControl {...props}>
      <InputMaskComponent {...props} />
    </InputControl>
  );
});

// ============================================
// InputMask Internal Component
// ============================================

const InputMaskComponent = React.memo(function InputMaskComponent(
  props: InputMaskComponentProps
) {
  const { mask = "custom", customMask = "" } = props;

  const customStyles = useInputStyles({ styles: props.styles });
  
  // Usar seletor específico para evitar re-renders desnecessários
  const formApi = useSafeFormApi();
  const value = useStore(formApi, (s) => s.values[props.name] ?? "");
  const setValue = useStore(formApi, (s) => s.setValue);

  // Determina o padrão da máscara
  const maskPattern = useMemo(() => 
    mask === "custom" ? customMask : MASK_PATTERNS[mask],
    [mask, customMask]
  );

  // Handler de mudança de texto
  const handleChange = useCallback(
    (text: string) => {
      // Remove caracteres não numéricos primeiro para lidar com paste
      const cleanText = text.replace(/\D/g, "");
      
      // Limita ao número máximo de dígitos da máscara
      const maxDigits = maskPattern.replace(/[^#]/g, "").length;
      const limitedText = cleanText.slice(0, maxDigits);
      
      // Aplica a máscara
      const maskedValue = applyMask(limitedText, maskPattern);
      setValue(props.name, maskedValue);
      
      if (props.onChange) {
        props.onChange(maskedValue, { 
          setValue: (v: any) => setValue(props.name, v), 
          setError: () => {} 
        });
      }
    },
    [maskPattern, setValue, props.name, props.onChange]
  );

  const handleBlur = useCallback((e: any) => {
    props.onBlur?.(e);
  }, [props.onBlur]);

  const handleFocus = useCallback((e: any) => {
    props.onFocus?.(e);
  }, [props.onFocus]);

  // Determina o tipo de teclado baseado na máscara
  const keyboardType = useMemo(() => {
    if (mask !== "custom") {
      return MASK_KEYBOARD_TYPES[mask];
    }
    return props.keyboardType || "default";
  }, [mask, props.keyboardType]);

  const inputStyle = useMemo(() => [styles.input, customStyles], [customStyles]);

  // Calcula o maxLength baseado na máscara formatada (não limitamos para permitir paste)
  const maskMaxLength = maskPattern.length || undefined;

  return (
    <View style={styles.container}>
      <TextInput
        id={props.id || props.name}
        value={value}
        onChangeText={handleChange}
        placeholder={props.placeholder}
        placeholderTextColor="rgba(255, 255, 255, 0.4)"
        style={inputStyle}
        onBlur={handleBlur}
        onFocus={handleFocus}
        editable={!props.disabled && !props.readOnly}
        keyboardType={keyboardType}
        autoCapitalize={props.autoCapitalize || "none"}
        maxLength={maskMaxLength ? maskMaxLength + 10 : undefined} // +10 para permitir paste com caracteres extras
      />
    </View>
  );
});

// ============================================
// Styles
// ============================================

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

// ============================================
// Exports
// ============================================

export * from "./types";
export * from "./utils";
