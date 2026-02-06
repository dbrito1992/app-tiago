import { TextStyle } from "react-native";

type StyleLibraryValue<Theme> =
  | number
  | string
  | ((props: { theme: Theme }) => StyleLibraryValue<Theme>);

export type StyleLibrary<Theme> = {
  [key in
    | keyof TextStyle
    | "selectionColor"
    | "placeholderTextColor"]?: StyleLibraryValue<Theme>;
};
