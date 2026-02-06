import React from "react";
import { View, StyleSheet } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, formatter, useCart, useZeti } from "../../../../src/lib";

import { CheckoutButton } from "./checkout-button";

export function CartSummary() {
  const { cart } = useCart();
  const { theme } = useZeti();

  return (
    <View style={styles.summaryContainer}>
      <View style={styles.summaryRow}>
        <Font fontSize={14} color="#888">
          Subtotal
        </Font>
        <Font fontSize={14} color="#fff">
          {formatter.number.formatNumberToCurrency(cart.subtotal)}
        </Font>
      </View>

      {!!(cart?.totalDiscount && cart.totalDiscount > 0) && (
        <View style={styles.summaryRow}>
          <Font fontSize={14} color="#4CAF50">
            Desconto
          </Font>
          <Font fontSize={14} color="#4CAF50">
            -{formatter.number.formatNumberToCurrency(cart.totalDiscount)}
          </Font>
        </View>
      )}

      <View style={styles.divider} />

      <View style={styles.summaryRow}>
        <Font fontSize={18} weight="Bold" color="#fff">
          Total
        </Font>
        <Font fontSize={18} weight="Bold" color={theme?.primaryColor}>
          {formatter.number.formatNumberToCurrency(cart?.total)}
        </Font>
      </View>

      <View style={styles.summaryRow}>
        <Font fontSize={14} color="#888">
          Quantidade
        </Font>
        <Font fontSize={14} color="#fff">
          {cart?.quantity || cart.cartItems?.length}{" "}
          {cart.cartItems?.length === 1 ? "item" : "itens"}
        </Font>
      </View>

      <CheckoutButton />

      <View style={styles.securityInfo}>
        <Ionicons name="shield-checkmark-outline" size={14} color="#888" />
        <Font fontSize={11} color="#888" style={{ marginLeft: 6 }}>
          Compra 100% segura
        </Font>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summaryContainer: {
    padding: 20,
    paddingBottom: 32,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  divider: {
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginVertical: 12,
  },
  securityInfo: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 12,
  },
});