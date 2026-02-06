import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useRouter, useZeti } from "../../../../src/lib";

export function EmptySubscriptions() {
  const router = useRouter();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}15` }]}>
        <Ionicons name="card-outline" size={48} color={primaryColor} />
      </View>
      
      <Font fontSize={18} weight="Bold" color="#fff" style={styles.title}>
        Nenhuma assinatura encontrada
      </Font>
      
      <Font fontSize={14} color="#888" style={styles.description}>
        Você ainda não possui histórico de assinaturas. Explore nossos planos e aproveite todos os benefícios!
      </Font>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: primaryColor }]}
        onPress={() => router.navigate("subscription-plans" as any)}
        activeOpacity={0.8}
      >
        <Ionicons name="rocket-outline" size={18} color="#000" />
        <Font fontSize={14} weight="Bold" color="#000">
          Ver Planos Disponíveis
        </Font>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 8,
  },
});
