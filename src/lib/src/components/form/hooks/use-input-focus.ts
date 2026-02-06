import { useState, useCallback } from "react";
import { NativeSyntheticEvent, TextInputFocusEventData } from "react-native";

export function useInputFocus(
  onFocusProp?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void,
  onBlurProp?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void
) {
  const [focused, setFocused] = useState(false);

  const handleFocus = useCallback(
    (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(true);
      onFocusProp?.(e);
    },
    [onFocusProp]
  );

  const handleBlur = useCallback(
    (e: NativeSyntheticEvent<TextInputFocusEventData>) => {
      setFocused(false);
      onBlurProp?.(e);
    },
    [onBlurProp]
  );

  return {
    focused,
    handleFocus,
    handleBlur,
  };
}
