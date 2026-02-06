import { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { usePaymentResume } from "../../hooks";
import { Font, useFieldSetter, useWatch, useZeti } from "../../../../../src/lib";

export function CouponSection() {
  const [couponCodeLocal, setCouponCodeLocal] = useState("");

  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const setCouponCode = useFieldSetter("couponCode");
  const appliedCouponCode = useWatch("couponCode");
  
  const { data, isFetching } = usePaymentResume();

  const hasCouponFromApi = data?.hasCoupon;
  const coupon = data?.coupon;
  const hasConflicts = (coupon?.productsMessagesTarget?.length ?? 0) > 0;

  const hasAppliedCoupon = !!appliedCouponCode;
  const isCouponValidated = hasCouponFromApi && coupon;

  const handleApplyCoupon = useCallback(() => {
    if (!couponCodeLocal.trim()) return;
    setCouponCode(couponCodeLocal.trim());
  }, [couponCodeLocal]);

  const handleRemoveCoupon = useCallback(() => {
    setCouponCode(undefined);
    setCouponCodeLocal("");
  }, []);

  if (hasAppliedCoupon) {
    const displayCouponCode = appliedCouponCode || couponCodeLocal || "Cupom";
    const isValidating = isFetching && !isCouponValidated;

    return (
      <View style={styles.container}>
        <View style={[styles.header, isCouponValidated && styles.headerSuccess]}>
          {isValidating ? (
            <ActivityIndicator size="small" color={primaryColor} />
          ) : isCouponValidated ? (
            <Ionicons name="pricetag" size={18} color="#4CAF50" />
          ) : (
            <Ionicons name="pricetag-outline" size={18} color={primaryColor} />
          )}
          <Font
            fontSize={13}
            weight="SemiBold"
            color={isCouponValidated ? "#4CAF50" : "#888"}
            style={styles.headerLabel}
          >
            {isValidating
              ? "VALIDANDO CUPOM..."
              : isCouponValidated
              ? "CUPOM APLICADO"
              : "CUPOM PENDENTE"}
          </Font>
        </View>

        <View
          style={[
            styles.appliedCouponCard,
            isCouponValidated && styles.appliedCouponCardSuccess,
            !isCouponValidated && !isValidating && styles.appliedCouponCardPending,
          ]}
        >
          <View style={styles.couponInfo}>
            <View style={styles.couponBadge}>
              {isValidating ? (
                <ActivityIndicator size={20} color={primaryColor} />
              ) : isCouponValidated ? (
                <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
              ) : (
                <Ionicons name="time-outline" size={20} color={primaryColor} />
              )}
              <Font fontSize={14} weight="Bold" color="#fff">
                {displayCouponCode}
              </Font>
            </View>

            {isCouponValidated && coupon ? (
              <View style={styles.discountInfo}>
                <Font fontSize={12} color="#888">
                  Desconto de{" "}
                </Font>
                <Font fontSize={14} weight="Bold" color="#4CAF50">
                  {coupon.discountFormatted || `${coupon.discount}%`}
                </Font>
              </View>
            ) : isValidating ? (
              <Font fontSize={12} color="#888">
                Verificando validade do cupom...
              </Font>
            ) : (
              <Font fontSize={12} color={primaryColor}>
                Aguardando validação
              </Font>
            )}
          </View>

          <TouchableOpacity
            style={styles.removeButtonContainer}
            onPress={handleRemoveCoupon}
            activeOpacity={0.7}
          >
            <View style={styles.removeButtonInner}>
              <Ionicons name="trash-outline" size={18} color="#ff6b6b" />
              <Font fontSize={12} weight="SemiBold" color="#ff6b6b">
                Remover
              </Font>
            </View>
          </TouchableOpacity>
        </View>

        {hasConflicts && (
          <View style={styles.conflictWarning}>
            <Ionicons name="warning" size={16} color="#FFA726" />
            <Font fontSize={12} color="#FFA726" style={styles.conflictText}>
              Alguns produtos não são elegíveis para este cupom
            </Font>
          </View>
        )}
      </View>
    );
  }

  // Input para digitar cupom
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="pricetag-outline" size={18} color="#888" />
        <Font
          fontSize={13}
          weight="SemiBold"
          color="#888"
          style={styles.headerLabel}
        >
          CUPOM DE DESCONTO
        </Font>
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.inputWrapper}>
          <TextInput
            style={styles.input}
            placeholder="Digite o código do cupom"
            placeholderTextColor="rgba(255, 255, 255, 0.4)"
            value={couponCodeLocal}
            onChangeText={setCouponCodeLocal}
            autoCapitalize="characters"
            editable={!isFetching}
          />
        </View>

        <TouchableOpacity
          style={[
            styles.applyButton,
            { backgroundColor: primaryColor },
            (!couponCodeLocal.trim() || isFetching) && styles.applyButtonDisabled,
          ]}
          onPress={handleApplyCoupon}
          disabled={!couponCodeLocal.trim() || isFetching}
          activeOpacity={0.7}
        >
          {isFetching ? (
            <ActivityIndicator size="small" color="#000" />
          ) : (
            <Font fontSize={14} weight="Bold" color="#000">
              Aplicar
            </Font>
          )}
        </TouchableOpacity>
      </View>

      <View style={styles.hintContainer}>
        <Ionicons name="information-circle-outline" size={14} color="#666" />
        <Font fontSize={11} color="#666">
          Insira um cupom válido para obter desconto
        </Font>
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
  headerSuccess: {
    borderBottomColor: "rgba(76, 175, 80, 0.2)",
  },
  headerLabel: {
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: "rgba(255, 255, 255, 0.04)",
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 14,
    color: "#fff",
    fontFamily: "PlusJakartaSans-Medium",
  },
  applyButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    minWidth: 90,
  },
  applyButtonDisabled: {
    opacity: 0.5,
  },
  hintContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 18,
    paddingBottom: 14,
  },
  appliedCouponCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  appliedCouponCardSuccess: {
    backgroundColor: "rgba(76, 175, 80, 0.08)",
  },
  appliedCouponCardPending: {
    backgroundColor: "rgba(215, 159, 59, 0.08)",
  },
  couponInfo: {
    flex: 1,
    gap: 6,
  },
  couponBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  discountInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  removeButtonContainer: {
    marginLeft: 12,
  },
  removeButtonInner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: "rgba(255, 107, 107, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 107, 107, 0.2)",
  },
  conflictWarning: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: "rgba(255, 167, 38, 0.1)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 167, 38, 0.2)",
  },
  conflictText: {
    flex: 1,
  },
});
