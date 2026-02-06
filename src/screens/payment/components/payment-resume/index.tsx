import { useEffect, useMemo } from "react";
import { StyleSheet, View } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, Select, useCart, useFieldSetter, useWatch, useZeti } from "../../../../../src/lib";
import { usePaymentResume } from "../../hooks";

export function PaymentResume({isFree}: {isFree?: boolean}) {
  const { cart } = useCart();

  const cartItems = cart?.cartItems || [];
  const firstItem = cartItems[0];
  const remainingItems = cartItems.length - 1;

  const zeti = useZeti();
  const primaryColor = zeti?.theme?.primaryColor;

  const { paymentMethod, installmentCount } = useWatch([
    "paymentMethod",
    "installmentCount",
  ]);

  const { data } = usePaymentResume();

  const isCard = paymentMethod === "card";

  const subTotalFormatted = data?.subTotalFormatted || "R$ 0,00";
  const totalFormatted = data?.totalFormatted || "R$ 0,00";
  const feeFormatted = data?.installments?.feeFormatted;
  const installmentValueFormatted = data?.installments?.installmentValueFormatted;
  const showFee = data?.showFee && isCard && installmentCount > 1;

  const hasCoupon = data?.hasCoupon;
  const couponDiscountFormatted = data?.coupon?.discountFormatted;

  const hasSubscriptionDiscount = !!data?.subscriptionPlanDiscount?.discount;
  const subscriptionDiscountFormatted =
    data?.subscriptionPlanDiscount?.discountFormatted;

    const setInstallmentCount = useFieldSetter("installmentCount");
    
    useEffect(() => {
      if(isFree) {
        setInstallmentCount(1)
      }
    }, [isFree])

    const installmentsDetails = data?.installmentsDetails
    const installmentOptions = installmentsDetails?.map(installment => ({ label: `${installment.numberInstallments}x de ${installment.valueFormatted || "-"}`, value: installment.numberInstallments })) || [];

    console.log(data?.installmentsDetails, "@@")
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="receipt-outline" size={18} color="#888" />
        <Font
          fontSize={13}
          weight="SemiBold"
          color="#888"
          style={styles.headerLabel}
        >
          RESUMO DA COMPRA
        </Font>
      </View>

      <View style={styles.itemCard}>
        <View style={styles.itemInfo}>
          <Font fontSize={14} weight="SemiBold" color="#fff" numberOfLines={1}>
            {firstItem?.genericNode?.nome || "Produto"}
          </Font>
          {remainingItems > 0 && (
            <Font fontSize={12} color="#666">
              +{remainingItems} {remainingItems === 1 ? "item" : "itens"}
            </Font>
          )}
        </View>
        <Font fontSize={14} weight="Bold" color="#fff">
          {subTotalFormatted}
        </Font>
      </View>

      {isCard && !isFree && (
        <View style={styles.installmentSelector}>
          <View style={styles.installmentHeader}>
            <Ionicons name="calendar-outline" size={14} color="#888" />
            <Font fontSize={12} weight="SemiBold" color="#888">
              PARCELAMENTO
            </Font>
          </View>
          <Select
            name="installmentCount"
            options={installmentOptions}
            placeholder="Selecione o parcelamento"
            title="Parcelamento"
          />
        </View>
      )}

      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <Font fontSize={13} color="#888">
            Subtotal
          </Font>
          <Font fontSize={13} color="#ccc">
            {subTotalFormatted}
          </Font>
        </View>

        {hasCoupon && couponDiscountFormatted && (
          <View style={styles.detailRow}>
            <View style={styles.discountLabel}>
              <Ionicons name="pricetag" size={12} color="#4CAF50" />
              <Font fontSize={13} color="#4CAF50">
                Cupom
              </Font>
            </View>
            <Font fontSize={13} color="#4CAF50" weight="SemiBold">
              -{couponDiscountFormatted}
            </Font>
          </View>
        )}

        {hasSubscriptionDiscount && subscriptionDiscountFormatted && (
          <View style={styles.detailRow}>
            <View style={styles.discountLabel}>
              <Ionicons name="star" size={12} color="#4CAF50" />
              <Font fontSize={13} color="#4CAF50">
                Desconto do Plano
              </Font>
            </View>
            <Font fontSize={13} color="#4CAF50" weight="SemiBold">
              -{subscriptionDiscountFormatted}
            </Font>
          </View>
        )}

        {showFee && feeFormatted && (
          <View style={styles.detailRow}>
            <Font fontSize={13} color="#888">
              Taxa de parcelamento
            </Font>
            <Font fontSize={13} color="#ccc">
              {feeFormatted}
            </Font>
          </View>
        )}
      </View>

      <View style={styles.totalSection}>
        <View style={styles.totalRow}>
          <Font fontSize={13} color="#888">
            Total a pagar
          </Font>
          <Font fontSize={22} weight="Bold" color={primaryColor}>
            {totalFormatted}
          </Font>
        </View>

        {isCard && installmentCount > 1 && installmentValueFormatted && (
          <View style={styles.installmentInfo}>
            <Font fontSize={12} color="#888">
              ou {installmentCount}x de{" "}
              <Font fontSize={12} color="#fff" weight="SemiBold">
                {installmentValueFormatted}
              </Font>
            </Font>
          </View>
        )}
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
  itemCard: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 18,
    paddingVertical: 16,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
  },
  itemInfo: {
    flex: 1,
    marginRight: 12,
    gap: 2,
  },
  installmentSelector: {
    paddingHorizontal: 18,
    paddingVertical: 14,
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  installmentHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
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
  discountLabel: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  totalSection: {
    paddingHorizontal: 18,
    paddingVertical: 18,
    gap: 6,
  },
  totalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  installmentInfo: {
    alignItems: "flex-end",
  },
});
