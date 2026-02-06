import React from "react";
import { Pressable } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { useSidebar } from "../../../../../src/context";

export function MenuButton() {
  const { open } = useSidebar();

  return (
    <Pressable onPress={open}>
      <Ionicons name="menu" size={28} color="#fff" />
    </Pressable>
  );
}