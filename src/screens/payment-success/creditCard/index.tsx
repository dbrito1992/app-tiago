import React from "react";
import { View, StyleSheet, ScrollView, TouchableOpacity, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

import { useRouter, useZeti, Font, Container } from "../../../../src/lib";
import { CheckoutResponse } from "../../../../src/client";

type CreditCardSuccessProps = {
  checkoutData?: CheckoutResponse;
};

export function CreditCardSuccess({ checkoutData }: CreditCardSuccessProps) {
  const router = useRouter();
  const zeti = useZeti();
  const insets = useSafeAreaInsets();
  const { height, width } = useWindowDimensions();

  const backgroundColor = zeti?.styles?.auth?.signIn?.background?.backgroundColor || "#171717";
  const primaryColor = zeti?.theme?.primaryColor;

  const handleGoHome = () => {
    router.replace("home" as any);
  };

  return (
    <Container style={styles.container}>
      <View style={[styles.backgroundImage, { backgroundColor, height, width }]} />
      
      <ScrollView
        style={[styles.scrollView, { zIndex: 2 }]}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Ícone de Sucesso */}
          <View style={styles.iconContainer}>
            <View style={[styles.iconCircle, { backgroundColor: primaryColor }]}>
              <Ionicons name="checkmark-circle" size={64} color="#000" />
            </View>
          </View>

          {/* Título */}
          <Font fontSize={24} weight="Bold" color="#fff" style={styles.title}>
            Pagamento Realizado!
          </Font>

          {/* Descrição */}
          <Font fontSize={14} color="#888" style={styles.description}>
            Seu pagamento foi processado com sucesso. Obrigado pela sua compra!
          </Font>

          {/* Mensagem de Agradecimento */}
          <View style={styles.thankYouContainer}>
            <Ionicons name="heart" size={32} color={primaryColor} />
            <Font fontSize={16} color="#fff" style={styles.thankYouText}>
              Agradecemos pela confiança!
            </Font>
            <Font fontSize={13} color="#888" style={styles.thankYouSubtext}>
              Você receberá um e-mail com os detalhes da sua compra em breve.
            </Font>
          </View>

          {/* Botão Voltar */}
          <TouchableOpacity
            style={[styles.homeButton, { backgroundColor: primaryColor }]}
            onPress={handleGoHome}
          >
            <Ionicons name="home-outline" size={20} color="#000" />
            <Font fontSize={16} weight="Bold" color="#000">
              Voltar ao Início
            </Font>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  backgroundImage: {
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  content: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },
  iconContainer: {
    marginBottom: 24,
  },
  iconCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 32,
    paddingHorizontal: 20,
  },
  thankYouContainer: {
    alignItems: "center",
    marginBottom: 40,
    paddingHorizontal: 20,
  },
  thankYouText: {
    marginTop: 16,
    marginBottom: 8,
    textAlign: "center",
  },
  thankYouSubtext: {
    textAlign: "center",
    lineHeight: 18,
  },
  homeButton: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 16,
    borderRadius: 8,
  },
});
