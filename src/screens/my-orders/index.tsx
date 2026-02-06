import React from "react";
import { View, StyleSheet, ScrollView, RefreshControl } from "react-native";

import { Loader, useZeti } from "../../../src/lib";
import { Layout } from "../../../src/components";

import { OrderItem } from "./order-item";
import { EmptyOrders } from "./empty-orders";
import { useMyOrders } from "./use-orders";

export function MyOrdersScreen() {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor || "";
  
  const { orders, isFetching, refetch, isRefetching } = useMyOrders();

  const hasOrders = orders && orders.length > 0;

  return (
    <Layout back minimal title="Minhas Compras" refreshable >
      <View style={styles.container}>

        {!isFetching && !hasOrders && <EmptyOrders />}

        {hasOrders && (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={refetch}
                tintColor={primaryColor}
                colors={[primaryColor]}
              />
            }
          >
            {!isFetching && orders.map((order, index) => (
              <OrderItem 
                key={order.id || index} 
                order={order} 
                isLast={index === orders.length - 1}
              />
            ))}
          </ScrollView>
        )}
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(18, 18, 18)",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
});
