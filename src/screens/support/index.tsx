import React from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useRouter, useZeti, Font, openEmail, openPhone } from "../../../src/lib";

const SUPPORT_EMAIL = "suporte@tersaude.com.br";
const SUPPORT_PHONE = "43 9 8496 0360";

type SupportOption = {
  id: string;
  label: string;
  description: string;
  icon: string;
  action: () => void;
};

export function SupportScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const zeti = useZeti();

  const primaryColor = zeti?.theme?.primaryColor || "";

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate("home" as any);
    }
  };

  const handleEmailSupport = () => {
    openEmail(
      SUPPORT_EMAIL,
      "Suporte - App Ter Saúde",
      "Olá, gostaria de solicitar suporte.\n\nDescreva seu problema aqui:\n\n"
    );
  };

  const handlePhoneSupport = () => {
    openPhone(SUPPORT_PHONE);
  };

  const supportOptions: SupportOption[] = [
    {
      id: "email",
      label: "Enviar E-mail",
      description: SUPPORT_EMAIL,
      icon: "mail-outline",
      action: handleEmailSupport,
    },
    {
      id: "phone",
      label: "Ligar para Suporte",
      description: SUPPORT_PHONE,
      icon: "call-outline",
      action: handlePhoneSupport,
    },
  ];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Font fontSize={18} weight="Bold" color="#fff">
          Área de Suporte
        </Font>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Info Section */}
        <View style={styles.infoSection}>
          <View style={[styles.iconContainer, { backgroundColor: `${primaryColor}20` }]}>
            <Ionicons name="headset-outline" size={40} color={primaryColor} />
          </View>
          <Font fontSize={16} weight="SemiBold" color="#fff" style={{ marginTop: 16, textAlign: "center" }}>
            Como podemos ajudar?
          </Font>
          <Font fontSize={14} color="#888" style={{ marginTop: 8, textAlign: "center", lineHeight: 20 }}>
            Entre em contato conosco através de uma das opções abaixo. Nossa equipe está pronta para atendê-lo.
          </Font>
        </View>

        {/* Support Options */}
        <View style={styles.optionsSection}>
          {supportOptions.map((option, index) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionItem,
                index === supportOptions.length - 1 && styles.optionItemLast,
              ]}
              onPress={option.action}
              activeOpacity={0.7}
            >
              <View style={styles.optionLeft}>
                <View style={[styles.optionIconContainer, { backgroundColor: `${primaryColor}20` }]}>
                  <Ionicons name={option.icon as any} size={22} color={primaryColor} />
                </View>
                <View style={styles.optionTextContainer}>
                  <Font fontSize={15} weight="SemiBold" color="#fff">
                    {option.label}
                  </Font>
                  <Font fontSize={13} color="#888" style={{ marginTop: 2 }}>
                    {option.description}
                  </Font>
                </View>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#666" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Footer Info */}
        <View style={styles.footerInfo}>
          <Font fontSize={12} color="#666" style={{ textAlign: "center", lineHeight: 18 }}>
            Horário de atendimento:{"\n"}
            Segunda a Sexta, das 8h às 18h
          </Font>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(23, 23, 23)",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerRight: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  infoSection: {
    alignItems: "center",
    paddingVertical: 32,
    paddingHorizontal: 32,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  optionsSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  optionItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.08)",
  },
  optionItemLast: {
    borderBottomWidth: 0,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
    flex: 1,
  },
  optionIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  optionTextContainer: {
    marginLeft: 14,
    flex: 1,
  },
  footerInfo: {
    paddingVertical: 24,
    paddingHorizontal: 32,
  },
});
