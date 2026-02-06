import React from "react";
import { View, StyleSheet, ScrollView } from "react-native";

import { CartItem } from "./cart-item";
import { EmptyCart } from "./empty-cart";
import { useCart, Loader } from "../../../src/lib";
import { CartSummary } from "./cart-summary";
import { ClearCart } from "./cart-header/clear-cart";
import { Layout } from "../../../src/components";

export function CartScreen() {
  const { cart, loading } = useCart();

  return (
    <Layout 
      back 
      minimal 
      title="Meu Carrinho"
      headerRight={<ClearCart />}
    >
      <View style={styles.container}>
        {loading && !cart && <Loader />}

        {!loading && !cart?.hasItems && <EmptyCart />} 

        {cart?.hasItems && (
          <>
            <ScrollView
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.scrollContent}
            >
              {cart?.cartItems?.map((item, index) => (
                <CartItem {...item} index={index} key={item.guid} />
              ))}
            </ScrollView>

            <CartSummary />
          </>
        )}
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(23, 23, 23)",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 24,
  },
});
