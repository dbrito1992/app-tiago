import React from "react";
import { TouchableOpacity, View, StyleSheet } from "react-native";

import { useRouter, useCart, useZeti, Font } from "../../../../../src/lib";
import Ionicons from "react-native-vector-icons/Ionicons";
import { FeatureFlag } from "../../../../../src/hooks";

export function CartHeaderAction() {
  const router = useRouter();
  const { cart } = useCart();
  const { theme } = useZeti();

  const itemCount = cart?.cartItems?.length || 0;
  const displayCount = itemCount > 9 ? "+9" : String(itemCount);
  const primaryColor = theme?.primaryColor;

  return (
    <FeatureFlag appConfigurations={["paymentIsEnabled"]}>
      <TouchableOpacity onPress={() => router.push("/cart")} style={styles.container}>
        <Ionicons name="cart-outline" size={28} color="white" />
        {itemCount > 0 && (
          <View style={[styles.badge, { backgroundColor: primaryColor }]}>
            <Font fontSize={11} weight="Bold" color="#fff" style={styles.badgeText}>
              {displayCount}
            </Font>
          </View>
        )}
      </TouchableOpacity>
    </FeatureFlag>

  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -6,
    borderRadius: 8,
    minWidth: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 3,
  },
  badgeText: {
    textAlign: "center",
    lineHeight: 16,
  },
});
