import React from "react";
import { View, StyleSheet, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useRouter, useZeti } from "../../../../../../src/lib";
import { CourseSkeleton } from "../course-skeleton";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message }: LoadingStateProps) {
  const router = useRouter();
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor ;

  if (message && message !== "Carregando...") {
    return (
      <View style={styles.container}>
        <View style={styles.content}>
          {/* Ícone principal */}
          <View style={styles.iconWrapper}>
            <View style={[styles.iconOuter, { backgroundColor: `${primaryColor}10` }]}>
              <View style={[styles.iconInner, { backgroundColor: `${primaryColor}20` }]}>
                <Ionicons name="cloud-offline-outline" size={40} color={primaryColor} />
              </View>
            </View>
          </View>

          {/* Título */}
          <Font fontSize={20} weight="Bold" color="#fff" style={styles.title}>
            Conteúdo indisponível
          </Font>

          {/* Descrição */}
          <Font fontSize={14} color="#888" style={styles.description}>
            Pedimos desculpas pelo inconveniente.{"\n"}
            Continue navegando e tente novamente mais tarde.
          </Font>

          {/* Botão */}
          <TouchableOpacity
            style={[styles.button, { backgroundColor: primaryColor }]}
            onPress={() => router.reset("home" as any)}
            activeOpacity={0.8}
          >
            <Ionicons name="home-outline" size={18} color="#000" />
            <Font fontSize={14} weight="SemiBold" color="#000">
              Voltar para o início
            </Font>
          </TouchableOpacity>

          {/* Link secundário */}
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.reset("home" as any);
              }
            }}
            activeOpacity={0.7}
          >
            <Ionicons name="arrow-back" size={16} color="#666" />
            <Font fontSize={13} color="#666">
              Voltar à página anterior
            </Font>
          </TouchableOpacity>
        </View>

        {/* Decoração de fundo */}
        <View style={styles.backgroundDecoration}>
          <View style={[styles.decorCircle1, { borderColor: `${primaryColor}08` }]} />
          <View style={[styles.decorCircle2, { borderColor: `${primaryColor}05` }]} />
        </View>
      </View>
    );
  }

  return <CourseSkeleton />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
    zIndex: 1,
  },
  iconWrapper: {
    marginBottom: 28,
  },
  iconOuter: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  iconInner: {
    width: 72,
    height: 72,
    borderRadius: 36,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    textAlign: "center",
    marginBottom: 12,
  },
  description: {
    textAlign: "center",
    lineHeight: 22,
    marginBottom: 32,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,
    marginBottom: 16,
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  backgroundDecoration: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  decorCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 1,
  },
  decorCircle2: {
    position: "absolute",
    width: 450,
    height: 450,
    borderRadius: 225,
    borderWidth: 1,
  },
});
