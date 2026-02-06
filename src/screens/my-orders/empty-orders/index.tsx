import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useRouter, useZeti } from "../../../../src/lib";

export function EmptyOrders() {
  const router = useRouter();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const handleExplore = () => {
    router.navigate("home" as any);
  };

  return (
    <View style={styles.container}>
      <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}10` }]}>
        <Ionicons name="receipt-outline" size={48} color={primaryColor} />
      </View>

      <Font fontSize={18} weight="Bold" color="#fff" style={styles.title}>
        Nenhuma compra ainda
      </Font>

      <Font fontSize={14} color="#888" style={styles.description}>
        Você ainda não fez nenhuma compra.{"\n"}
        Explore nossos produtos e encontre algo especial!
      </Font>

      <TouchableOpacity
        style={[styles.exploreButton, { backgroundColor: primaryColor }]}
        onPress={handleExplore}
        activeOpacity={0.8}
      >
        <Ionicons name="compass-outline" size={18} color="#000" />
        <Font fontSize={14} weight="Bold" color="#000">
          Explorar produtos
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
    paddingBottom: 60,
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
    marginBottom: 12,
    textAlign: "center",
  },
  description: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
  },
});
