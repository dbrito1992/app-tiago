import React, { useState } from "react";
import { 
  View, 
  StyleSheet, 
  ScrollView, 
  TouchableOpacity, 
  useWindowDimensions, 
  Share, 
  Image 
} from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { useRouter, useZeti, Font, Container, toast } from "../../../../src/lib";
import { CheckoutResponse } from "../../../../src/client";

type PixSuccessProps = {
  qrCodeImage?: string;
  qrCode?: string;
  total?: number;
  checkoutData?: CheckoutResponse;
};

export function PixSuccess(route: PixSuccessProps) {
  const router = useRouter();
  const { qrCodeImage, qrCode, total, checkoutData } = route;
  const zeti = useZeti();
  const { height, width } = useWindowDimensions();
  const [copied, setCopied] = useState(false);

  const backgroundColor = zeti?.styles?.auth?.signIn?.background?.backgroundColor || "#0a0a0a";
  const primaryColor = zeti?.theme?.primaryColor;
  
  const finalQrCodeImage = checkoutData?.pixQrCodeImage || qrCodeImage;
  const finalQrCode = checkoutData?.pixQrCode || qrCode;
  
  const qrCodeImageUri = finalQrCodeImage 
    ? finalQrCodeImage.startsWith("data:") 
      ? finalQrCodeImage 
      : `data:image/png;base64,${finalQrCodeImage}`
    : null;
  
  const handleCopyPixCode = async () => {
    if (finalQrCode) {
      try {
        await Share.share({
          message: finalQrCode,
          title: "Código PIX",
        });
        setCopied(true);
        toast.success("Código PIX compartilhado!");
        setTimeout(() => setCopied(false), 3000);
      } catch (error) {
        toast.error("Erro ao compartilhar código PIX");
      }
    }
  };

  const formatPrice = (price?: number): string => {
    if (price === undefined || price === null) return "R$ 0,00";
    return new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
    }).format(price);
  };

  const handleGoHome = () => {
    router.replace("home" as any);
  };

  return (
    <Container style={styles.container}>
      <View style={[styles.background, { backgroundColor, height, width }]} />
      
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header com status */}
        <View style={styles.header}>
          <View style={[styles.statusBadge, { backgroundColor: `${primaryColor}20` }]}>
            <Ionicons name="checkmark-circle" size={16} color={primaryColor} />
            <Font fontSize={12} weight="SemiBold" color={primaryColor}>
              PIX Gerado
            </Font>
          </View>
        </View>

        {/* Card Principal */}
        <View style={styles.mainCard}>
          {/* QR Code */}
          {qrCodeImageUri && (
            <View style={styles.qrCodeWrapper}>
              <Image
                source={{ uri: qrCodeImageUri }}
                style={styles.qrCodeImage}
                resizeMode="contain"
              />
            </View>
          )}

          {/* Valor */}
          {total && (
            <View style={styles.priceSection}>
              <Font fontSize={11} color="#666" weight="SemiBold">
                VALOR A PAGAR
              </Font>
              <Font fontSize={24} weight="Bold" color={primaryColor}>
                {formatPrice(total)}
              </Font>
            </View>
          )}

          {/* Divider */}
          <View style={styles.divider} />

          {/* Código PIX */}
          {finalQrCode && (
            <View style={styles.pixCodeSection}>
              <View style={styles.pixCodeHeader}>
                <Ionicons name="copy-outline" size={14} color="#666" />
                <Font fontSize={11} weight="SemiBold" color="#666">
                  PIX COPIA E COLA
                </Font>
              </View>
              <View style={styles.pixCodeBox}>
                <Font fontSize={10} color="#999" numberOfLines={1}>
                  {finalQrCode.substring(0, 50)}...
                </Font>
              </View>
              <TouchableOpacity
                style={[
                  styles.copyButton, 
                  { backgroundColor: copied ? "#22c55e" : primaryColor }
                ]}
                onPress={handleCopyPixCode}
                activeOpacity={0.8}
              >
                <Ionicons 
                  name={copied ? "checkmark" : "share-outline"} 
                  size={16} 
                  color="#000" 
                />
                <Font fontSize={13} weight="Bold" color="#000">
                  {copied ? "Copiado!" : "Copiar código"}
                </Font>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Instruções compactas */}
        <View style={styles.instructionsCard}>
          <View style={styles.instructionRow}>
            <View style={[styles.stepCircle, { backgroundColor: `${primaryColor}15` }]}>
              <Font fontSize={11} weight="Bold" color={primaryColor}>1</Font>
            </View>
            <Font fontSize={12} color="#aaa">Abra o app do banco</Font>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.instructionRow}>
            <View style={[styles.stepCircle, { backgroundColor: `${primaryColor}15` }]}>
              <Font fontSize={11} weight="Bold" color={primaryColor}>2</Font>
            </View>
            <Font fontSize={12} color="#aaa">Escaneie ou cole o código</Font>
          </View>
          <View style={styles.stepConnector} />
          <View style={styles.instructionRow}>
            <View style={[styles.stepCircle, { backgroundColor: `${primaryColor}15` }]}>
              <Font fontSize={11} weight="Bold" color={primaryColor}>3</Font>
            </View>
            <Font fontSize={12} color="#aaa">Confirme o pagamento</Font>
          </View>
        </View>

        {/* Info */}
        <View style={styles.infoRow}>
          <Ionicons name="time-outline" size={14} color="#666" />
          <Font fontSize={11} color="#666">
            O pagamento será confirmado em instantes
          </Font>
        </View>

        {/* Botão Home */}
        <TouchableOpacity
          style={styles.homeButton}
          onPress={handleGoHome}
          activeOpacity={0.7}
        >
          <Font fontSize={14} weight="SemiBold" color="#fff">
            Voltar ao início
          </Font>
        </TouchableOpacity>
      </ScrollView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  background: {
    position: "absolute",
    top: 0,
    left: 0,
  },
  scrollView: {
    flex: 1,
    zIndex: 2,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  header: {
    alignItems: "center",
    marginBottom: 20,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  mainCard: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
    padding: 20,
    alignItems: "center",
    marginBottom: 16,
  },
  qrCodeWrapper: {
    backgroundColor: "#fff",
    padding: 12,
    borderRadius: 12,
    marginBottom: 16,
  },
  qrCodeImage: {
    width: 160,
    height: 160,
  },
  priceSection: {
    alignItems: "center",
    gap: 4,
    marginBottom: 16,
  },
  divider: {
    width: "100%",
    height: 1,
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    marginBottom: 16,
  },
  pixCodeSection: {
    width: "100%",
  },
  pixCodeHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 8,
    justifyContent: "center",
  },
  pixCodeBox: {
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    borderRadius: 8,
    padding: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
  },
  copyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    borderRadius: 10,
  },
  instructionsCard: {
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    padding: 16,
    marginBottom: 16,
  },
  instructionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  stepConnector: {
    width: 1,
    height: 12,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    marginLeft: 11.5,
    marginVertical: 4,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginBottom: 20,
  },
  homeButton: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
});
