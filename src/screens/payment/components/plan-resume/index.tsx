import { StyleSheet, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Font, formatter, useZeti } from "../../../../../src/lib";
import { SubscriptionPlanResponse } from "../../../../../src/client";

type PlanResumeProps = {
  plan: SubscriptionPlanResponse;
};

export function PlanResume({ plan }: PlanResumeProps) {
  const zeti = useZeti();
  const primaryColor = zeti?.theme?.primaryColor;

  const price = plan.isAnnual ? plan.priceYearly : plan.priceMonthly;
  const periodLabel = plan.isAnnual ? "/ano" : "/mês";
  const planType = plan.isFree ? "Gratuito" : plan.isAnnual ? "Plano Anual" : "Plano Mensal";

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="card-outline" size={18} color="#888" />
        <Font fontSize={13} weight="SemiBold" color="#888" style={styles.headerLabel}>
          RESUMO DA ASSINATURA
        </Font>
      </View>

      <View style={styles.planCard}>
        <View style={styles.planBadge}>
          <Font fontSize={10} weight="Bold" color={primaryColor}>
            {planType.toUpperCase()}
          </Font>
        </View>
        
        <View style={styles.planInfo}>
          <Font fontSize={16} weight="Bold" color="#fff">
            {plan.name}
          </Font>
          {plan.subtitle && (
            <Font fontSize={12} color="#888" style={{ marginTop: 2 }}>
              {plan.subtitle}
            </Font>
          )}
        </View>
      </View>

      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Font fontSize={13} color="#888">Valor do plano</Font>
          <Font fontSize={13} color="#ccc">
            {formatter.number.formatNumberToCurrency(price || 0)}
          </Font>
        </View>

        {plan.trialDays && plan.trialDays > 0 && (
          <View style={styles.detailRow}>
            <View style={styles.trialLabel}>
              <Ionicons name="gift" size={12} color="#4CAF50" />
              <Font fontSize={13} color="#4CAF50">Período de teste</Font>
            </View>
            <Font fontSize={13} color="#4CAF50" weight="SemiBold">
              {plan.trialDays} dias grátis
            </Font>
          </View>
        )}

        {plan.discountValue && plan.discountValue > 0 && (
          <View style={styles.detailRow}>
            <View style={styles.discountLabel}>
              <Ionicons name="pricetag" size={12} color="#4CAF50" />
              <Font fontSize={13} color="#4CAF50">Desconto</Font>
            </View>
            <Font fontSize={13} color="#4CAF50" weight="SemiBold">
              -{formatter.number.formatNumberToCurrency(plan.discountValue)}
            </Font>
          </View>
        )}
      </View>

      <View style={styles.totalSection}>
        <View style={styles.totalRow}>
          <Font fontSize={13} color="#888">Total a pagar</Font>
          <View style={styles.totalValue}>
            <Font fontSize={22} weight="Bold" color={primaryColor}>
              {formatter.number.formatNumberToCurrency(price || 0)}
            </Font>
            <Font fontSize={12} color="#888">{periodLabel}</Font>
          </View>
        </View>

        <View style={styles.renewalInfo}>
          <Ionicons name="refresh" size={12} color="#666" />
          <Font fontSize={11} color="#666">
            Renovação automática. Cancele quando quiser.
          </Font>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  headerLabel: {
    letterSpacing: 0.5,
  },
  planCard: {
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    gap: 10,
  },
  planBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: "rgba(215, 159, 59, 0.15)",
  },
  planInfo: {
    gap: 2,
  },
  detailsSection: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  trialLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  discountLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  totalSection: {
    paddingHorizontal: 18,
    paddingVertical: 18,
    gap: 12,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  totalValue: {
    alignItems: "flex-end",
    gap: 2,
  },
  renewalInfo: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
  },
});
