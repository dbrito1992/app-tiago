import { useMemo } from "react";
import { TextStyle, ViewStyle } from "react-native";

import { useZeti } from "../../contexts";

import type { DefaultTheme } from "../../contexts/zetti-provider/types";
import type { StyleLibrary } from "./types";

function processStyleLibrary<Theme>(
  styleLibrary: StyleLibrary<Theme> | undefined,
  theme: Theme
): TextStyle {
  if (!styleLibrary) return {};

  const processed: any = {};
  const keys = Object.keys(styleLibrary);
  for (const key of keys) {
    const value = (styleLibrary as any)[key];
    if (value !== undefined && value !== null) {
      if (typeof value === "function") {
        processed[key] = value({ theme });
      } else {
        processed[key] = value;
      }
    }
  }
  return processed as TextStyle;
}

export function useProcessStyles<Theme extends DefaultTheme = DefaultTheme>(
  styleLibrary: StyleLibrary<Theme> | undefined
): ViewStyle {
  const { theme } = useZeti<Theme>();

  return useMemo(() => {
    return processStyleLibrary(styleLibrary, (theme || {}) as Theme);
  }, [styleLibrary, theme]);
}
