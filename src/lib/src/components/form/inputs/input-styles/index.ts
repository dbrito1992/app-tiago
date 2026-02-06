import { TextStyle } from "react-native";
import { useZeti } from "../../../../contexts/zetti-provider/context";
import { StyleLibrary, useProcessStyles } from "../../../../hooks";

export function useInputStyles(props?: { styles?: StyleLibrary<any> }): TextStyle {
  const { styles } = useZeti();

  const globalStylesButton = styles?.global || {};
  const inputStyles = styles?.inputs?.styles;

  const processedInputStyles = useProcessStyles(inputStyles);
  const processedLocalStyles = useProcessStyles(props?.styles);

  return {
    ...globalStylesButton,
    ...processedInputStyles,
    ...processedLocalStyles,
  } ;
}
