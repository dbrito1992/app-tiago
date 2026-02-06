import React from "react";
import { View, TouchableOpacity } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { useRouter, useZeti, Font } from "../../../../src/lib";

export function EmptyCart() {
  const zeti = useZeti();
  const router = useRouter();

  const primaryColor = zeti?.theme?.primaryColor;

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 40,
      }}
    >
      <Ionicons name="cart-outline" size={80} color="#444" />
      <Font
        fontSize={18}
        weight="SemiBold"
        color="#888"
        style={{ marginTop: 16 }}
      >
        Seu carrinho está vazio
      </Font>
      <Font
        fontSize={14}
        color="#666"
        style={{ marginTop: 8, textAlign: "center" }}
      >
        Adicione cursos ao seu carrinho para continuar comprando
      </Font>
      <TouchableOpacity
        style={[
          {
            marginTop: 24,
            paddingHorizontal: 24,
            paddingVertical: 12,
            borderWidth: 1,
            borderRadius: 8,
          },
          { borderColor: primaryColor },
        ]}
        onPress={() => router.navigate("home")}
      >
        <Font fontSize={14} weight="SemiBold" color={primaryColor}>
          Explorar Cursos
        </Font>
      </TouchableOpacity>
    </View>
  );
}
