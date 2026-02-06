import React, { useCallback, useState } from "react";
import {
  View,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font } from "../../../src/lib/src/components/font";
import { useNetwork } from "../../../src/context";
import { useZeti } from "../../../src/lib";

export function OfflineScreen() {
  const insets = useSafeAreaInsets();
  const { checkConnection } = useNetwork();
  const { theme } = useZeti();
  const [isChecking, setIsChecking] = useState(false);

  const primaryColor = theme?.primaryColor;

  const handleRetry = useCallback(async () => {
    setIsChecking(true);
    await checkConnection();

    setTimeout(() => setIsChecking(false), 1000);
  }, [checkConnection]);

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.content}>
        {/* Ícone de sem conexão */}
        <View style={styles.iconContainer}>
          <View style={[styles.iconCircle, { borderColor: `${primaryColor}30` }]}>
            <Ionicons 
              name="cloud-offline-outline" 
              size={64} 
              color="#71717a" 
            />
          </View>
        </View>

        {/* Título */}
        <Font 
          fontSize={24} 
          weight="Bold" 
          color="#fff"
          style={styles.title}
        >
          Sem conexão
        </Font>

        <Font 
          fontSize={15} 
          color="#a1a1aa" 
          style={styles.description}
        >
          Parece que você está offline. Verifique sua conexão com a internet e tente novamente.
        </Font>

        <View style={styles.statusContainer}>
          <View style={styles.statusDot} />
          <Font fontSize={13} color="#71717a">
            Aguardando reconexão...
          </Font>
        </View>

        <TouchableOpacity
          style={[styles.retryButton, { backgroundColor: primaryColor }]}
          onPress={handleRetry}
          disabled={isChecking}
          activeOpacity={0.8}
        >
          {isChecking ? (
            <ActivityIndicator color="#fff" size="small" />
          ) : (
            <>
              <Ionicons name="refresh" size={20} color="#fff" />
              <Font fontSize={16} weight="SemiBold" color="#fff" style={styles.retryText}>
                Tentar novamente
              </Font>
            </>
          )}
        </TouchableOpacity>

        <View style={styles.tipsContainer}>
          <Font fontSize={13} color="#71717a" style={styles.tipsTitle}>
            Dicas:
          </Font>
          <View style={styles.tipItem}>
            <Ionicons name="wifi" size={16} color="#52525b" />
            <Font fontSize={13} color="#71717a" style={styles.tipText}>
              Verifique se o Wi-Fi está ativado
            </Font>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="cellular" size={16} color="#52525b" />
            <Font fontSize={13} color="#71717a" style={styles.tipText}>
              Verifique seus dados móveis
            </Font>
          </View>
          <View style={styles.tipItem}>
            <Ionicons name="airplane" size={16} color="#52525b" />
            <Font fontSize={13} color="#71717a" style={styles.tipText}>
              Desative o modo avião se estiver ligado
            </Font>
          </View>
        </View>
      </View>
    </View>
  );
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
  },
  iconContainer: {
    marginBottom: 32,
  },
  iconCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderWidth: 2,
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
    marginBottom: 24,
  },
  statusContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 32,
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ef4444",
  },
  retryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 32,
    paddingVertical: 14,
    borderRadius: 12,
    minWidth: 200,
  },
  retryText: {
    marginLeft: 4,
  },
  tipsContainer: {
    marginTop: 48,
    width: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
  },
  tipsTitle: {
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginBottom: 8,
  },
  tipText: {
    flex: 1,
  },
});
