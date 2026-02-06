import React, { useRef, useEffect } from "react"
import { View, StyleSheet, LayoutChangeEvent } from "react-native";

import { Label } from "./label";
import { Error } from "./error";
import { useInputFocus, useField } from "../../hooks";
import { useSafeFormApi } from "../../context";
import { useStore } from "zustand";

import type { CommonFieldProps } from "../types";

// Contador global para manter a ordem de registro dos campos
let fieldOrderCounter = 0;

export function InputControl(
  props: CommonFieldProps & { children: React.ReactNode }
) {
  const { focused, handleFocus, handleBlur } = useInputFocus();
  const { error } = useField(props.name, ["error"]);
  const formApi = useSafeFormApi();
  
  const containerRef = useRef<View>(null);
  const orderRef = useRef<number>(fieldOrderCounter++);
  
  const updateFieldPosition = useStore(formApi, (s) => s.updateFieldPosition);

  const isDisabled = props.disabled || props.readOnly;

  useEffect(() => {
    if (props.name && containerRef.current) {
      formApi.getState().registerFieldRef(props.name, containerRef as React.RefObject<View>, orderRef.current);
    }

    return () => {
      if (props.name) {
        formApi.getState().unregisterFieldRef(props.name);
      }
    };
  }, [props.name]);

  // Captura a posição Y do campo quando o layout muda
  const handleLayout = (event: LayoutChangeEvent) => {
    if (props.name) {
      const { y } = event.nativeEvent.layout;
      updateFieldPosition(props.name, y);
    }
  };

  const childrenWithFocus = React.Children.map(props.children, (child) => {
    if (React.isValidElement(child)) {
      return React.cloneElement(child as React.ReactElement<any>, {
        focused,
        hasError: !!error,
        onFocus: (e: any) => {
          handleFocus(e);
          props.onFocus?.(e);
        },
        onBlur: (e: any) => {
          handleBlur(e);
          props.onBlur?.(e);
        },
      });
    }
    return child;
  });

  return (
    <View 
      ref={containerRef}
      style={[styles.container, isDisabled && styles.containerDisabled]}
      onLayout={handleLayout}
    >
      <Label {...props} focused={focused} hasError={!!error} />
      
      <View
        style={[
          styles.inputWrapper,
          focused && styles.inputWrapperFocused,
          !!error && styles.inputWrapperError,
        ]}
      >
        {childrenWithFocus}
      </View>

      <Error name={props.name} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  containerDisabled: {
    opacity: 0.5,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    overflow: "hidden",
  },
  inputWrapperFocused: {
    borderColor: "rgba(255, 255, 255, 0.25)",
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  inputWrapperError: {
    borderColor: "rgba(255, 107, 107, 0.5)",
    backgroundColor: "rgba(255, 107, 107, 0.05)",
  },
});
