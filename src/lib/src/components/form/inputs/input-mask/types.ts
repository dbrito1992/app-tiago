import type { NativeSyntheticEvent, TextInputFocusEventData } from "react-native";
import type { CommonFieldProps } from "../types";

/**
 * Tipos de máscara predefinidos
 */
export type MaskType = "cpf" | "phone" | "cep" | "date" | "creditCard" | "expiryDate" | "custom";

/**
 * Props do componente InputMask
 */
export interface InputMaskProps extends CommonFieldProps {
  /** Tipo de máscara predefinida */
  mask?: MaskType;
  /** Máscara customizada (ex: "###.###.###-##") - usado quando mask="custom" */
  customMask?: string;
}

/**
 * Props internas do componente de input (recebidas do InputControl)
 */
export interface InputMaskComponentProps extends InputMaskProps {
  focused?: boolean;
  onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
}
