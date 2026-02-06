import { ActivityIndicator, View } from "react-native";
import { Font } from "../font";
import { useZeti } from "../../contexts";

export function Loader({text}:{text?: string}) {
  const zeti = useZeti();

  const primaryColor = zeti?.theme?.primaryColor;
  
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" color={primaryColor} />
      <Font fontSize={14} color="#888" style={{ marginTop: 12 }}>
        {text ? text : "Carregando..."}
      </Font>
    </View>
  );
}
