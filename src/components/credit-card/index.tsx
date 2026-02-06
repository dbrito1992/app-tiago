import React, { useMemo } from "react";
import { View, StyleSheet, Animated } from "react-native";
import { 
  Font, 
  Input,
  InputMask,
  detectCardBrand, 
  getCardBrandConfig, 
  useWatch,
  useZeti,
} from "../../../src/lib";

export function CreditCard() {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor  || "";
  
  const { cvv, cardName, expiryDate, cardNumber } = useWatch([
    "cvv",
    "cardName", 
    "expiryDate",
    "cardNumber"
  ]);

  const flipAnimation = React.useRef(new Animated.Value(0)).current;

  const cardBrand = useMemo(() => detectCardBrand(cardNumber), [cardNumber]);
  const brandConfig = useMemo(() => getCardBrandConfig(cardBrand), [cardBrand]);


  const frontColor = brandConfig?.frontColor || primaryColor;
  const backColor = brandConfig?.backColor || darkenColor(primaryColor, 0.2);

  const handleCvvFocus = () => {
    Animated.spring(flipAnimation, {
      toValue: 180,
      useNativeDriver: true,
      friction: 8,
      tension: 10,
    }).start();
  };

  const handleCvvBlur = () => {
    Animated.spring(flipAnimation, {
      toValue: 0,
      useNativeDriver: true,
      friction: 8,
      tension: 10,
    }).start();
  };

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ["0deg", "180deg"],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ["180deg", "360deg"],
  });

  const frontAnimatedStyle = {
    transform: [{ rotateY: frontInterpolate }],
  };

  const backAnimatedStyle = {
    transform: [{ rotateY: backInterpolate }],
  };

  return (
    <View style={styles.container}>
      <View style={styles.cardContainer}>
        <Animated.View
          style={[
            styles.card,
            styles.cardFront,
            frontAnimatedStyle,
            { backgroundColor: frontColor },
          ]}
        >
          <View style={styles.cardHeader}>
            <View style={styles.chip} />
            <View style={styles.cardLogo}>
              <Font fontSize={12} weight="Bold" color="#fff">
                {brandConfig?.name || "CARTÃO"}
              </Font>
            </View>
          </View>

          <View style={styles.cardNumberContainer}>
            <Font fontSize={20} weight="Bold" color="#fff" style={{ letterSpacing: 2 }}>
              {cardNumber || "•••• •••• •••• ••••"}
            </Font>
          </View>

          <View style={styles.cardFooter}>
            <View style={styles.cardNameContainer}>
              <Font fontSize={10} color="rgba(255,255,255,0.6)" style={styles.cardLabel}>
                NOME DO TITULAR
              </Font>
              <Font fontSize={14} weight="SemiBold" color="#fff" numberOfLines={1}>
                {cardName || "NOME COMPLETO"}
              </Font>
            </View>
            <View style={styles.cardExpiryContainer}>
              <Font fontSize={10} color="rgba(255,255,255,0.6)" style={styles.cardLabel}>
                VALIDADE
              </Font>
              <Font fontSize={14} weight="SemiBold" color="#fff">
                {expiryDate || "MM/AA"}
              </Font>
            </View>
          </View>
        </Animated.View>

        <Animated.View
          style={[
            styles.card,
            styles.cardBack,
            backAnimatedStyle,
            { backgroundColor: backColor },
          ]}
        >
          <View style={styles.cardBackStripe} />
          <View style={styles.cardBackCvv}>
            <Font fontSize={10} color="rgba(255,255,255,0.6)" style={styles.cardLabel}>
              CVV
            </Font>
            <View style={styles.cvvContainer}>
              <Font fontSize={16} weight="Bold" color="#333" style={{ letterSpacing: 4 }}>
                {cvv || "•••"}
              </Font>
            </View>
          </View>
        </Animated.View>
      </View>

      <View style={styles.inputsContainer}>
        <InputMask
          name="cardNumber"
          label="Número do Cartão"
          placeholder="0000 0000 0000 0000"
          mask="creditCard"
          keyboardType="numeric"
        />

        <Input
          name="cardName"
          label="Nome no Cartão"
          placeholder="NOME COMPLETO"
          autoCapitalize="characters"
        />

        <View style={styles.inputRow}>
          <View style={styles.inputHalf}>
            <InputMask
              name="expiryDate"
              label="Validade"
              placeholder="MM/AA"
              mask="expiryDate"
              keyboardType="numeric"
            />
          </View>

          <View style={styles.inputHalf}>
            <Input
              name="cvv"
              label="CVV"
              placeholder="000"
              keyboardType="numeric"
              maxLength={4}
              secureTextEntry
              onFocus={handleCvvFocus}
              onBlur={handleCvvBlur}
            />
          </View>
        </View>
      </View>
    </View>
  );
}

function darkenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16);
  const amt = Math.round(2.55 * percent * 100);
  const R = Math.max((num >> 16) - amt, 0);
  const G = Math.max((num >> 8 & 0x00FF) - amt, 0);
  const B = Math.max((num & 0x0000FF) - amt, 0);
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`;
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
  },
  cardContainer: {
    height: 200,
  },
  card: {
    position: "absolute",
    width: "100%",
    height: 200,
    borderRadius: 16,
    padding: 20,
    backfaceVisibility: "hidden",
  },
  cardFront: {},
  cardBack: {
    transform: [{ rotateY: "180deg" }],
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 32,
  },
  chip: {
    width: 40,
    height: 32,
    backgroundColor: "#e8c547",
    borderRadius: 6,
  },
  cardLogo: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },
  cardNumberContainer: {
    flex: 1,
    justifyContent: "center",
    marginBottom: 24,
  },
  cardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  cardNameContainer: {
    flex: 1,
    marginRight: 16,
  },
  cardExpiryContainer: {
    alignItems: "flex-end",
  },
  cardLabel: {
    marginBottom: 4,
    letterSpacing: 1,
  },
  cardBackStripe: {
    height: 44,
    backgroundColor: "#222",
    marginTop: 20,
    marginBottom: 20,
    marginHorizontal: -20,
  },
  cardBackCvv: {
    paddingHorizontal: 20,
  },
  cvvContainer: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 6,
    alignItems: "flex-end",
    marginTop: 8,
  },
  inputsContainer: {
    gap: 4,
  },
  inputRow: {
    flexDirection: "row",
    gap: 12,
  },
  inputHalf: {
    flex: 1,
  },
});
