import React, { useEffect } from "react";
import {
  Text,
  View,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

import Animated, {
  withTiming,
  useSharedValue,
  useAnimatedStyle,
} from "react-native-reanimated";
import { useRouter, useAuth, toast, useZeti } from "../../../src/lib";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useSidebar } from "../../../src/context";
import { useFeatureFlag } from "../../../src/hooks";

const SIDEBAR_WIDTH = 280;
const BACKGROUND_COLOR = "#171717";

export function Sidebar() {
  const router = useRouter();
  const { user, signOut } = useAuth();
  const insets = useSafeAreaInsets();
  const { isOpen, close } = useSidebar();

  const { theme } = useZeti();
  const TEXT_COLOR = theme?.primaryColor;

  const opacity = useSharedValue(0);
  const translateX = useSharedValue(-SIDEBAR_WIDTH);
  const paymentIsEnabled = useFeatureFlag({
    appConfigurations: ["paymentIsEnabled"],
  });

  const isAuthenticated = !!user;

  useEffect(() => {
    translateX.value = withTiming(isOpen ? 0 : -SIDEBAR_WIDTH, {
      duration: 300,
    });
    opacity.value = withTiming(isOpen ? 1 : 0, { duration: 300 });
  }, [isOpen]);

  const sidebarStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
    pointerEvents: isOpen ? "auto" : "none",
  }));

  const menuItems = [
    {
      label: "Início",
      icon: "home-outline",
      route: "/",
      enabled: true,
    },
    {
      label: "Meu Carrinho",
      icon: "cart-outline",
      route: "/cart",
      enabled: paymentIsEnabled,
    },
    ...(isAuthenticated
      ? [
          {
            label: "Meu Perfil",
            icon: "person-outline",
            route: "/my-account",
            enabled: true,
          },
        ]
      : []),
    {
      label: "Área de Suporte",
      icon: "headset-outline",
      route: "/support",
      enabled: true,
    },
  ].filter((item) => item.enabled);

  const handleNavigate = (route: string) => {
    router.push(route as any);
    close();
  };

  const handleSignIn = () => {
    close();
    router.navigate("signIn" as any);
  };

  const handleSignOut = async () => {
    close();
    await signOut();
    toast.success("Você saiu da sua conta com sucesso!");
    router.navigate("signIn" as any);
  };

  return (
    <>
      <Animated.View
        style={[styles.overlay, overlayStyle]}
        pointerEvents={isOpen ? "auto" : "none"}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={close} />
      </Animated.View>

      <Animated.View
        style={[styles.sidebar, sidebarStyle, { paddingTop: insets.top + 20 }]}
      >
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: TEXT_COLOR }]}>Menu</Text>
          <TouchableOpacity onPress={close} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={TEXT_COLOR} />
          </TouchableOpacity>
        </View>

        <View style={styles.menuItems}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={() => handleNavigate(item.route)}
            >
              <Ionicons name={item.icon as any} size={24} color={TEXT_COLOR} />
              <Text style={[styles.menuItemText, { color: TEXT_COLOR }]}>
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.footer}>
          {isAuthenticated ? (
            <TouchableOpacity style={styles.authButton} onPress={handleSignOut}>
              <Ionicons name="log-out-outline" size={24} color={TEXT_COLOR} />
              <Text style={[styles.authButtonText, { color: TEXT_COLOR }]}>
                Sair
              </Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.authButton} onPress={handleSignIn}>
              <Ionicons name="log-in-outline" size={24} color={TEXT_COLOR} />
              <Text style={[styles.authButtonText, { color: TEXT_COLOR }]}>
                Entrar
              </Text>
            </TouchableOpacity>
          )}
        </View>
      </Animated.View>
    </>
  );
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    zIndex: 999,
  },
  sidebar: {
    position: "absolute",
    top: 0,
    left: 0,
    width: SIDEBAR_WIDTH,
    height: "100%",
    backgroundColor: BACKGROUND_COLOR,
    zIndex: 1000,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#333",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  closeButton: {
    padding: 4,
  },
  menuItems: {
    paddingTop: 10,
    flex: 1,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingLeft: 20,
    gap: 16,
  },
  menuItemText: {
    fontSize: 16,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: "#333",
    paddingBottom: 20,
  },
  authButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingLeft: 20,
    gap: 16,
  },
  authButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});
