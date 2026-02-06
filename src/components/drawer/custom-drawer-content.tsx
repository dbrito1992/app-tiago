import React, { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import {
  DrawerContentComponentProps,
  DrawerContentScrollView,
} from "@react-navigation/drawer";

import { useRouter } from "../../../src/lib";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useFeatureFlag } from "../../../src/hooks";

export function CustomDrawerContent(props: DrawerContentComponentProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();


  const paymentIsEnabled = useFeatureFlag({ appConfigurations: ["paymentIsEnabled"] })

  const menuItems = [
    {
      label: "Início",
      icon: "home-outline",
      route: "/index",
      active: props.state.index === 0,
      enabled: true
    },
    {
      label: "Meu Carrinho",
      icon: "cart-outline",
      route: "/cart",
      active: props.state.index === 1,
      enabled: paymentIsEnabled
    },
  ].filter(item => item.enabled);

  const handleNavigate = (route: string) => {
    router.push(route as any);
    props.navigation.closeDrawer();
  };

  return (
    <DrawerContentScrollView
      {...props as any}
      contentContainerStyle={[styles.container, { paddingTop: insets.top }]}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Menu</Text>
      </View>

      <View style={styles.menuItems}>
        {menuItems.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={[
              styles.menuItem,
              item.active && styles.menuItemActive,
            ]}
            onPress={() => handleNavigate(item.route)}
          >
            <Ionicons
              name={item.icon as any}
              size={24}
              color={item.active ? "#000" : "#666"}
            />
            <Text
              style={[
                styles.menuItemText,
                item.active && styles.menuItemTextActive,
              ]}
            >
              {item.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f4",
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#000",
  },
  menuItems: {
    paddingTop: 10,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    paddingLeft: 20,
    gap: 16,
  },
  menuItemActive: {
    backgroundColor: "#e0e0e0",
    borderLeftWidth: 3,
    borderLeftColor: "#000",
  },
  menuItemText: {
    fontSize: 16,
    color: "#666",
  },
  menuItemTextActive: {
    color: "#000",
    fontWeight: "600",
  },
});
