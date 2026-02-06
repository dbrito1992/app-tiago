import React from "react";
import { View, StyleSheet, TouchableOpacity, Image } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useZeti, formatter, getOrderStatusConfig } from "../../../../src/lib";
import { OrderResponse } from "../../../../src/client";

interface OrderItemProps {
  order: OrderResponse;
  isLast?: boolean;
}

function formatDate(dateString?: string): string {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

export function OrderItem({ order, isLast }: OrderItemProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;
  
  const statusConfig = getOrderStatusConfig(order.statusNumber as any, order.status);
  const firstItem = order.items?.[0];
  const remainingItems = (order.items?.length || 0) - 1;

  return (
    <TouchableOpacity 
      style={[styles.container, isLast && styles.containerLast]}
      activeOpacity={0.7}
    >
      {/* Header com número do pedido e status */}
      <View style={styles.header}>
        <View style={styles.orderInfo}>
          <Font fontSize={11} color="#666" weight="SemiBold">
            PEDIDO
          </Font>
          <Font fontSize={14} color="#fff" weight="Bold">
            #{order.orderNumber || order.id}
          </Font>
        </View>
        
        <View style={[styles.statusBadge, { backgroundColor: `${statusConfig.color}15` }]}>
          <Ionicons name={statusConfig.icon as any} size={12} color={statusConfig.color} />
          <Font fontSize={11} weight="SemiBold" color={statusConfig.color}>
            {statusConfig.label}
          </Font>
        </View>
      </View>

      {/* Produto principal */}
      {firstItem && (
        <View style={styles.productSection}>
          {firstItem.image ? (
            <Image source={{ uri: firstItem.image }} style={styles.productImage} />
          ) : (
            <View style={[styles.productImagePlaceholder, { backgroundColor: `${primaryColor}15` }]}>
              <Ionicons name="cube-outline" size={20} color={primaryColor} />
            </View>
          )}
          
          <View style={styles.productInfo}>
            <Font fontSize={14} color="#fff" weight="SemiBold" numberOfLines={2}>
              {firstItem.productName || "Produto"}
            </Font>
            {remainingItems > 0 && (
              <Font fontSize={12} color="#666">
                +{remainingItems} {remainingItems === 1 ? "item" : "itens"}
              </Font>
            )}
          </View>
        </View>
      )}

      {/* Footer com data e valor */}
      <View style={styles.footer}>
        <View style={styles.dateSection}>
          <Ionicons name="calendar-outline" size={14} color="#666" />
          <Font fontSize={12} color="#666">
            {formatDate(order.createdAt)}
          </Font>
        </View>
        
        <View style={styles.priceSection}>
          <Font fontSize={11} color="#666">Total</Font>
          <Font fontSize={16} weight="Bold" color={primaryColor}>
            {formatter.number.formatNumberToCurrency(order.total || 0)}
          </Font>
        </View>
      </View>

      {/* Método de pagamento */}
      {order.paymentType && (
        <View style={styles.paymentMethod}>
          <Ionicons 
            name={order.paymentType.toLowerCase().includes("pix") ? "qr-code-outline" : "card-outline"} 
            size={12} 
            color="#555" 
          />
          <Font fontSize={11} color="#555">
            {order.paymentType}
            {order.creditCardBrand && ` • ${order.creditCardBrand}`}
            {order.creditCardNumber && ` ****${order.creditCardNumber.slice(-4)}`}
          </Font>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    padding: 16,
    marginBottom: 12,
  },
  containerLast: {
    marginBottom: 0,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 14,
  },
  orderInfo: {
    gap: 2,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  productSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  productImage: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
  },
  productImagePlaceholder: {
    width: 48,
    height: 48,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  productInfo: {
    flex: 1,
    gap: 2,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 14,
  },
  dateSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  priceSection: {
    alignItems: "flex-end",
    gap: 2,
  },
  paymentMethod: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.04)",
  },
});
