import React, { useState, useCallback, useMemo } from "react";
import {
  TextInput,
  StyleSheet,
  NativeSyntheticEvent,
  TextInputFocusEventData,
  TouchableOpacity,
  View,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { InputControl } from "../input-control";
import { useSafeFormApi } from "../../context";
import { useStore } from "zustand";

import { CommonFieldProps } from "../types";
import { useInputStyles } from "../input-styles";
import { useFieldSetter, useFieldValue } from "../../hooks";

// Regex para remover emojis e outros caracteres Unicode especiais
const EMOJI_REGEX = /[\u{1F600}-\u{1F64F}]|[\u{1F300}-\u{1F5FF}]|[\u{1F680}-\u{1F6FF}]|[\u{1F1E0}-\u{1F1FF}]|[\u{2600}-\u{26FF}]|[\u{2700}-\u{27BF}]|[\u{1F900}-\u{1F9FF}]|[\u{1FA00}-\u{1FA6F}]|[\u{1FA70}-\u{1FAFF}]|[\u{231A}-\u{231B}]|[\u{23E9}-\u{23F3}]|[\u{23F8}-\u{23FA}]|[\u{25AA}-\u{25AB}]|[\u{25B6}]|[\u{25C0}]|[\u{25FB}-\u{25FE}]|[\u{2614}-\u{2615}]|[\u{2648}-\u{2653}]|[\u{267F}]|[\u{2693}]|[\u{26A1}]|[\u{26AA}-\u{26AB}]|[\u{26BD}-\u{26BE}]|[\u{26C4}-\u{26C5}]|[\u{26CE}]|[\u{26D4}]|[\u{26EA}]|[\u{26F2}-\u{26F3}]|[\u{26F5}]|[\u{26FA}]|[\u{26FD}]|[\u{2702}]|[\u{2705}]|[\u{2708}-\u{270D}]|[\u{270F}]|[\u{2712}]|[\u{2714}]|[\u{2716}]|[\u{271D}]|[\u{2721}]|[\u{2728}]|[\u{2733}-\u{2734}]|[\u{2744}]|[\u{2747}]|[\u{274C}]|[\u{274E}]|[\u{2753}-\u{2755}]|[\u{2757}]|[\u{2763}-\u{2764}]|[\u{2795}-\u{2797}]|[\u{27A1}]|[\u{27B0}]|[\u{27BF}]|[\u{2934}-\u{2935}]|[\u{2B05}-\u{2B07}]|[\u{2B1B}-\u{2B1C}]|[\u{2B50}]|[\u{2B55}]|[\u{3030}]|[\u{303D}]|[\u{3297}]|[\u{3299}]|[\u{FE00}-\u{FE0F}]|[\u{200D}]/gu;

const removeEmojis = (text: string): string => {
  return text.replace(EMOJI_REGEX, "");
};

export const Input = React.memo(function Input(props: CommonFieldProps) {
  return (
    <InputControl {...props}>
      <InputComponent {...props} />
    </InputControl>
  );
});

const InputComponent = React.memo(function InputComponent(
  props: CommonFieldProps & {
    focused?: boolean;
    onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
    onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  },
) {
  const isPasswordType = props.type === "password" || props.secureTextEntry;
  const [secureTextEntry, setSecureTextEntry] = useState(isPasswordType);

  const customStyles = useInputStyles({ styles: props.styles });
  
  const value = useFieldValue(props.name);
  const setValue = useFieldSetter(props.name);

  const handleChange = useCallback((newValue: string) => {
    // Remove emojis do texto digitado
    const sanitizedValue = removeEmojis(newValue);
    setValue(sanitizedValue);
    if (props.onChange) {
      props.onChange(sanitizedValue, { 
        setValue: (v: any) => setValue(v), 
        setError: () => {} 
      });
    }
  }, [setValue, props.name, props.onChange]);

  const handleBlur = useCallback((e: any) => {
    props.onBlur?.(e);
  }, [props.onBlur]);

  const handleFocus = useCallback((e: any) => {
    props.onFocus?.(e);
  }, [props.onFocus]);

  const toggleSecureEntry = useCallback(() => {
    setSecureTextEntry((prev) => !prev);
  }, []);

  const inputStyle = useMemo(() => [inputStyles.input, customStyles], [customStyles]);

  return (
    <View style={inputStyles.container}>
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
        secureTextEntry={secureTextEntry}
        keyboardType={props.keyboardType}
        autoCapitalize={props.autoCapitalize}
        maxLength={props.maxLength}
      />

      {isPasswordType && (
        <TouchableOpacity
          style={inputStyles.touchable}
          onPress={toggleSecureEntry}
        >
          <Ionicons
            name={secureTextEntry ? "eye-off-outline" : "eye-outline"}
            size={20}
            color={customStyles?.color || "#fff"}
          />
        </TouchableOpacity>
      )}
    </View>
  );
});

const inputStyles = StyleSheet.create({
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
  touchable: {
    position: "absolute",
    top: 14,
    right: 14,
  },
});
