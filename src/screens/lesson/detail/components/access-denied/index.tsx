import React from "react";
import { View, TouchableOpacity } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, useZeti } from "../../../../../../src/lib";

import { styles } from "./styles";

interface AccessDeniedProps {
  onBack: () => void;
}

export function AccessDenied({ onBack }: AccessDeniedProps) {
  const { theme } = useZeti();
  const primaryColor = theme?.primaryColor;
  
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons name="lock-closed" size={48} color="#ef4444" />
      </View>

      <Font fontSize={24} weight="Bold" color="#fff" style={styles.title}>
        Acesso Restrito
      </Font>

      <Font fontSize={14} color="#999" style={styles.description}>
        Você não tem permissão para acessar este conteúdo.{"\n"}
        Verifique se sua assinatura está ativa ou adquira o curso.
      </Font>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: primaryColor }]}
        onPress={onBack}
        activeOpacity={0.8}
      >
        <Ionicons name="arrow-back" size={20} color="#000" />
        <Font fontSize={16} weight="SemiBold" style={styles.buttonText}>
          Voltar para Home
        </Font>
      </TouchableOpacity>
    </View>
  );
}
