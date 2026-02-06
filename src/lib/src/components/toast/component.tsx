import React, { useMemo } from "react";
import { View, StyleSheet } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useToastStore } from "./store";
import { ToastItem } from "./toast-item";

import type { Toast, ToastPosition } from "./types";
import { getContainerStyle, POSITIONS } from "./positions";

export type ToastProviderProps = {
  CustomToastComponent?: (
    toast: Toast & { progressWidth?: number }
  ) => React.ReactNode;
};

export function ToastProvider({ CustomToastComponent }: ToastProviderProps) {
  const { toasts } = useToastStore();
  const insets = useSafeAreaInsets();

  const buckets = useMemo(() => {
    const map = new Map<ToastPosition, Toast[]>();
    POSITIONS.forEach((p) => map.set(p, []));
    for (const t of toasts) {
      const p = t.position ?? "top-right";
      map.get(p)!.push(t);
    }
    return map;
  }, [toasts]);

  return (
    <View style={[styles.overlay, { paddingTop: insets.top, paddingBottom: insets.bottom }]} pointerEvents="box-none">
      {POSITIONS.map((pos) => {
        const list = buckets.get(pos)!;
        if (!list.length) return null;

        return (
          <View key={pos} style={getContainerStyle(pos)}>
            {list.map((item) => (
              <ToastItem
                key={item.id}
                {...item}
                CustomToastComponent={CustomToastComponent}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 999999,
    pointerEvents: 'box-none',
  },
});
