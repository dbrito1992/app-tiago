import React, { memo } from "react";
import { Text, StyleSheet, View, Animated } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { useZeti } from "../../../../../contexts";
import { useField } from "../../../hooks";
import { CommonFieldProps } from "../../types";

function ErrorComponent(props: CommonFieldProps) {
  const { error } = useField(props.name, ["error"]);
  const { theme } = useZeti();

  const getColor = (key: string, defaultValue: string): string => {
    if (theme && typeof theme === "object" && "color" in theme) {
      const themeColors = (theme as any).color;
      if (themeColors && typeof themeColors === "object" && key in themeColors) {
        return themeColors[key];
      }
    }
    return defaultValue;
  };

  // Cor mais suave e moderna para erros
  const errorColor = getColor("error", "#ff6b6b");

  if (!error) {
    return null;
  }

  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle" size={14} color={errorColor} style={styles.icon} />
      <Text style={[styles.errorText, { color: errorColor }]}>{error}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  icon: {
    marginRight: 6,
  },
  errorText: {
    fontSize: 12,
    fontWeight: "500",
    letterSpacing: 0.2,
  },
});

export const Error = memo(
  ErrorComponent,
  (prevProps, nextProps) => prevProps?.name === nextProps?.name
);


