import React from "react";
import { View, StyleSheet } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import {
  Font,
  Button,
  Container,
  useRouter,
  useZeti,
} from "../../../src/lib";

export function ForgotPasswordSuccessScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;

  const handleBackToLogin = () => {
    router.replace("signIn" as any);
  };

  return (
    <Container style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.content}>
        {/* Ícone de sucesso */}
        <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}15` }]}>
          <View style={[styles.iconInner, { backgroundColor: `${primaryColor}25` }]}>
            <Ionicons name="mail-outline" size={48} color={primaryColor} />
          </View>
        </View>

        {/* Check animado */}
        <View style={[styles.checkBadge, { backgroundColor: "#4CAF50" }]}>
          <Ionicons name="checkmark" size={20} color="#fff" />
        </View>

        {/* Título */}
        <Font fontSize={24} weight="Bold" color="#fff" style={styles.title}>
          E-mail enviado!
        </Font>

        {/* Descrição */}
        <Font fontSize={14} color="rgba(255, 255, 255, 0.6)" style={styles.description}>
          Enviamos um link de recuperação para o seu e-mail. Verifique sua caixa de entrada e siga as instruções para redefinir sua senha.
        </Font>

        {/* Dica */}
        <View style={styles.tipContainer}>
          <Ionicons name="information-circle-outline" size={18} color="rgba(255, 255, 255, 0.5)" />
          <Font fontSize={12} color="rgba(255, 255, 255, 0.5)" style={styles.tipText}>
            Não recebeu o e-mail? Verifique sua pasta de spam ou lixo eletrônico.
          </Font>
        </View>

        {/* Botão */}
        <View style={styles.buttonContainer}>
          <Button
                    styles={{ backgroundColor: primaryColor }}
            onPress={handleBackToLogin}
            icon={<Ionicons name="log-in-outline" size={18} color="#000" />}
          >
            Voltar para o login
          </Button>
        </View>
      </View>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  iconContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  iconInner: {
    width: 90,
    height: 90,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  checkBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -24,
    marginBottom: 24,
    borderWidth: 3,
    borderColor: "#121212",
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  tipContainer: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    padding: 16,
    borderRadius: 12,
    marginBottom: 32,
  },
  tipText: {
    flex: 1,
    lineHeight: 18,
  },
  buttonContainer: {
    width: "100%",
  },
});
