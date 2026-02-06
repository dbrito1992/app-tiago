import { KeyboardTypeOptions, NativeSyntheticEvent, TextInputFocusEventData } from "react-native";
import { StyleLibrary } from "../../../hooks";

export type CommonFieldProps = {
  id?: string;
  type?: "text" | "password";
  name: string;
  loading?: boolean;
  label?: string;
  placeholder?: string;
  disabled?: boolean;
  value?: any;
  readOnly?: boolean;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  maxLength?: number;
  styles?: StyleLibrary<any>;
  onChange?: (
    value: any,
    utils?: { setValue: (v: any) => void; setError: (message: string) => void }
  ) => any;
  onFocus?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
  onBlur?: (e: NativeSyntheticEvent<TextInputFocusEventData>) => void;
};