import React, { useMemo } from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useZeti, useWatch, useFieldSetter } from "../../../../../src/lib";
import { usePaymentResume } from "../../hooks";

type SelectPaymentTypeProps = {
  hidePix?: boolean;
};

export function SelectPaymentType({ hidePix }: SelectPaymentTypeProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const paymentMethod = useWatch("paymentMethod");
  const setPaymentMethod = useFieldSetter("paymentMethod");

  const { data } = usePaymentResume();
  const paymentMethods = data?.paymentMethods || [];

  const availableMethods = useMemo(() => {
    const methods = {
      card: paymentMethods.some((m) => m.method === "card"),
      pix: paymentMethods.some((m) => m.method === "pix"),
    };

    if (paymentMethods.length === 0) {
      return { card: true, pix: true };
    }

    return methods;
  }, [paymentMethods]);

  const isCard = paymentMethod === "card";
  const isPix = paymentMethod === "pix";

  const showCard = availableMethods.card;
  const showPix = availableMethods.pix && !hidePix;

  if (!showCard && !showPix) {
    return null;
  }

  return (
    <View style={styles.container}>
      {showCard && (
        <TouchableOpacity
          style={[
            styles.option,
            isCard && styles.optionSelected,
            isCard && { borderColor: primaryColor },
          ]}
          onPress={() => setPaymentMethod("card")}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.iconWrapper,
              isCard && { backgroundColor: `${primaryColor}20` },
            ]}
          >
            <Ionicons
              name="card"
              size={22}
              color={isCard ? primaryColor : "#666"}
            />
          </View>
          <View style={styles.optionContent}>
            <Font
              fontSize={15}
              weight={isCard ? "Bold" : "SemiBold"}
              color={isCard ? "#fff" : "#999"}
            >
              Cartão de Crédito
            </Font>
            <Font fontSize={11} color="#666">
              Parcele em até {data?.installments?.numberInstallments || 6}x
            </Font>
          </View>
          <View
            style={[styles.radioOuter, isCard && { borderColor: primaryColor }]}
          >
            {isCard && (
              <View
                style={[styles.radioInner, { backgroundColor: primaryColor }]}
              />
            )}
          </View>
        </TouchableOpacity>
      )}

      {showPix && (
        <TouchableOpacity
          style={[
            styles.option,
            isPix && styles.optionSelected,
            isPix && { borderColor: primaryColor },
          ]}
          onPress={() => setPaymentMethod("pix")}
          activeOpacity={0.7}
        >
          <View
            style={[
              styles.iconWrapper,
              isPix && { backgroundColor: `${primaryColor}20` },
            ]}
          >
            <Ionicons
              name="qr-code"
              size={22}
              color={isPix ? primaryColor : "#666"}
            />
          </View>
          <View style={styles.optionContent}>
            <Font
              fontSize={15}
              weight={isPix ? "Bold" : "SemiBold"}
              color={isPix ? "#fff" : "#999"}
            >
              PIX
            </Font>
            <Font fontSize={11} color="#666">
              Aprovação instantânea
            </Font>
          </View>
          <View
            style={[styles.radioOuter, isPix && { borderColor: primaryColor }]}
          >
            {isPix && (
              <View
                style={[styles.radioInner, { backgroundColor: primaryColor }]}
              />
            )}
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 12,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255, 255, 255, 0.08)",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
  },
  optionSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.04)",
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    alignItems: "center",
    justifyContent: "center",
  },
  optionContent: {
    flex: 1,
    gap: 2,
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.2)",
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
});
