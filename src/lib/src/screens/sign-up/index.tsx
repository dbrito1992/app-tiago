import React from "react";

import {
  View,
  Platform,
  StyleSheet,
  ScrollView,
  ImageBackground,
  KeyboardAvoidingView,
  useWindowDimensions,
  TouchableOpacity,
} from "react-native";

import { Container, AuthLogo } from "../../components";
import { SignUpForm } from "./components/SignUpForm";

import { useZeti } from "../../contexts/zetti-provider";
import { useRouter } from "../../contexts/router";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export function SignUpScreen() {
  const { height, width } = useWindowDimensions();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const zeti = useZeti();

  const backgroundColor =
    zeti?.styles?.auth?.signUp?.background?.backgroundColor

  const backgroundImage =
    zeti?.styles?.auth?.signUp?.background?.backgroundImage?.[0]?.url

  return (
    <Container style={styles.container}>
      {backgroundImage ? (
        <ImageBackground
          source={{ uri: backgroundImage }}
          style={[styles.backgroundImage, { backgroundColor, height, width }]}
          resizeMode="cover"
        />
      ) : (
        <View
          style={[styles.backgroundImage, { backgroundColor, height, width }]}
        />
      )}

      <View style={[styles.gradientOverlay, { height, width }]} />

      <TouchableOpacity
        style={[styles.backButton, { top: insets.top + 16 }]}
        onPress={router.back}
        activeOpacity={0.7}
      >
        <Ionicons name="arrow-back" size={28} color="#fff" />
      </TouchableOpacity>

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
          <ScrollView
          contentContainerStyle={styles.content}
            keyboardShouldPersistTaps="handled"
          >
          <AuthLogo />
          <SignUpForm />
          </ScrollView>
    </KeyboardAvoidingView>
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: "relative",
  },
  backgroundImage: {
    height: 160,
    backgroundColor: "red",
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 1,
  },
  gradientOverlay: {
    backgroundColor: "#1E1D1B",
    opacity: 0.28,
    position: "absolute",
    top: 0,
    left: 0,
    zIndex: 2,
  },
  backButton: {
    position: "absolute",
    left: 16,
    zIndex: 10,
    padding: 8,
    borderRadius: 8,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
  },
  content: {
    flex: 1,
    height: "100%",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  keyboardAvoidingView: {
    zIndex: 3,
    position: "relative",
    flex: 1,
  },
});
