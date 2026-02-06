import { Dimensions } from "react-native";
import type { ToastPosition } from "../types";

export const POSITIONS: ToastPosition[] = [
  "top-left",
  "top-center",
  "top-right",
  "bottom-right",
  "bottom-center",
  "bottom-left",
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const TOAST_WIDTH = Math.min(SCREEN_WIDTH - 32, 400);

export function getContainerStyle(pos: ToastPosition) {
  const spacing = 16;

  switch (pos) {
    case "top-left":
      return {
        position: "absolute" as const,
        top: spacing,
        left: spacing,
        alignItems: "flex-start" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
        width: TOAST_WIDTH,
      };
    case "top-center":
      return {
        position: "absolute" as const,
        top: spacing,
        left: 0,
        right: 0,
        alignItems: "center" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
      };
    case "top-right":
      return {
        position: "absolute" as const,
        top: spacing,
        right: spacing,
        alignItems: "flex-end" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
        width: TOAST_WIDTH,
      };
    case "bottom-right":
      return {
        position: "absolute" as const,
        bottom: spacing,
        right: spacing,
        alignItems: "flex-end" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
        width: TOAST_WIDTH,
      };
    case "bottom-center":
      return {
        position: "absolute" as const,
        bottom: spacing,
        left: 0,
        right: 0,
        alignItems: "center" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
      };
    case "bottom-left":
      return {
        position: "absolute" as const,
        bottom: spacing,
        left: spacing,
        alignItems: "flex-start" as const,
        zIndex: 999999,
        pointerEvents: "box-none" as const,
        width: TOAST_WIDTH,
      };
  }
}
