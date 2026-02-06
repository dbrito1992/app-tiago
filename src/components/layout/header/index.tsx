import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

import { Logo } from "../../logo";
import { MenuButton } from "./menu";
import { CartHeaderAction } from "./cart-header-action";

import { Font, useRouter } from "../../../../src/lib";
import Ionicons from "react-native-vector-icons/Ionicons";

import { styles } from "./styles";

interface HeaderProps {
  back?: boolean | string;
  minimal?: boolean;
  title?: string;
  headerRight?: React.ReactNode;
}

export function Header({ 
  back = false, 
  minimal = false,
  title,
  headerRight,
}: HeaderProps) {
  const router = useRouter();

  const useThreeColumnLayout = back && (title || headerRight || minimal);

  if (useThreeColumnLayout) {
    return (
      <View style={[styles.container, headerStyles.threeColumnContainer]}>
        <View style={headerStyles.leftColumn}>
          <TouchableOpacity
            onPress={() => typeof back === "boolean" ? router.back() : router.replace(back)}
            style={headerStyles.backButton}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
        </View>

        <View style={headerStyles.centerColumn}>
          {title && (
            <Font fontSize={18} weight="Bold" color="#fff" numberOfLines={1}>
              {title}
            </Font>
          )}
        </View>

        <View style={headerStyles.rightColumn}>
          {headerRight}
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container]}>
      {back ? (
        <TouchableOpacity
          onPress={() => typeof back === "boolean" ? router.back() : router.replace(back)}
          style={{ padding: 4 }}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="arrow-back" size={28} color="#fff" />
        </TouchableOpacity>
      ) : (
        <Logo />
      )}

      <View style={{ gap: 20, flexDirection: "row" }}>
        <CartHeaderAction />
        <MenuButton />
      </View>
    </View>
  );
}

const headerStyles = StyleSheet.create({
  threeColumnContainer: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  leftColumn: {
    width: 44,
    alignItems: "flex-start",
  },
  centerColumn: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  rightColumn: {
    width: 44,
    alignItems: "flex-end",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
});
