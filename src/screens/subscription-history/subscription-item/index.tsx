import React from "react";
import { View, StyleSheet } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, formatter, useZeti, getSubscriptionStatusConfig } from "../../../../src/lib";
import { SubscriptionPlanOrderHistoryResponse } from "../../../../src/client";

type SubscriptionItemProps = {
  subscription: SubscriptionPlanOrderHistoryResponse;
  isLast?: boolean;
};

function formatDate(dateString?: string): string {
  if (!dateString) return "-";
  
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
    });
  } catch {
    return "-";
  }
}

export function SubscriptionItem({ subscription, isLast }: SubscriptionItemProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;
  
  const statusConfig = getSubscriptionStatusConfig(subscription.subscriptionStatus as unknown as number, subscription.subscriptionStatusName);
  const hasCard = subscription.creditCardNumber && subscription.creditCardBrand;

  return (
    <View style={[styles.container, !isLast && styles.containerWithMargin]}>
      <View style={styles.header}>
        <View style={[styles.statusBadge, { backgroundColor: `${statusConfig.color}20` }]}>
          <Ionicons name={statusConfig.icon as any} size={14} color={statusConfig.color} />
          <Font fontSize={11} weight="Bold" color={statusConfig.color}>
            {statusConfig.label.toUpperCase()}
          </Font>
        </View>
        
        {subscription.daysRemaining !== undefined && subscription.daysRemaining > 0 && (
          <Font fontSize={11} color="#888">
            {subscription.daysRemaining} dias restantes
          </Font>
        )}
      </View>

      {/* Info Principal */}
      <View style={styles.mainInfo}>
        <View style={styles.row}>
          <Font fontSize={12} color="#888">ID da Assinatura</Font>
          <Font fontSize={12} color="#fff" weight="SemiBold">
            #{subscription.subscriptionId || "-"}
          </Font>
        </View>

        <View style={styles.row}>
          <Font fontSize={12} color="#888">Valor</Font>
          <Font fontSize={14} color={primaryColor} weight="Bold">
            {formatter.number.formatNumberToCurrency(subscription.price || 0)}
          </Font>
        </View>
      </View>

      {/* Datas */}
      <View style={styles.datesSection}>
        <View style={styles.dateItem}>
          <Ionicons name="calendar-outline" size={14} color="#666" />
          <View>
            <Font fontSize={10} color="#666">Criada em</Font>
            <Font fontSize={12} color="#ccc">
              {formatDate(subscription.subscriptionCreatedAt)}
            </Font>
          </View>
        </View>

        <View style={styles.dateItem}>
          <Ionicons name="time-outline" size={14} color="#666" />
          <View>
            <Font fontSize={10} color="#666">Vencimento</Font>
            <Font fontSize={12} color="#ccc">
              {formatDate(subscription.subscriptionDueDate)}
            </Font>
          </View>
        </View>

        {subscription.subscriptionPaidDate && (
          <View style={styles.dateItem}>
            <Ionicons name="checkmark-done-outline" size={14} color="#4CAF50" />
            <View>
              <Font fontSize={10} color="#666">Pago em</Font>
              <Font fontSize={12} color="#4CAF50">
                {formatDate(subscription.subscriptionPaidDate)}
              </Font>
            </View>
          </View>
        )}
      </View>

      {/* Cartão */}
      {hasCard && (
        <View style={styles.cardSection}>
          <Ionicons name="card-outline" size={16} color="#888" />
          <Font fontSize={12} color="#888">
            {subscription.creditCardBrand} •••• {subscription.creditCardNumber?.slice(-4)}
          </Font>
        </View>
      )}

      {/* Desconto de Cupom */}
      {subscription.couponDiscount && subscription.couponDiscount > 0 && (
        <View style={styles.discountBadge}>
          <Ionicons name="pricetag" size={12} color="#4CAF50" />
          <Font fontSize={11} color="#4CAF50">
            Desconto aplicado: {formatter.number.formatNumberToCurrency(subscription.couponDiscount)}
          </Font>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  containerWithMargin: {
    marginBottom: 12,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  mainInfo: {
    gap: 10,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
    marginBottom: 14,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  datesSection: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 16,
    marginBottom: 12,
  },
  dateItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  cardSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
  },
  discountBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
  },
});
