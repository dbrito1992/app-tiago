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

import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Container, AuthLogo } from "../../components";
import { LoginForm } from "./components/LoginForm";

import { useZeti } from "../../contexts/zetti-provider";
import { useRouter } from "../../contexts/router";
import { useStackNavigatorZeti } from "../../contexts/stack-navigator";

export function SignInScreen() {
  const { height, width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const zeti = useZeti();
  const { signInOnAppStart } = useStackNavigatorZeti();

  const backgroundColor = zeti?.styles?.auth?.signIn?.background?.backgroundColor;
  const backgroundImage = zeti?.styles?.auth?.signIn?.background?.backgroundImage?.[0]?.url;

  const showBackButton = !signInOnAppStart && router.canGoBack();

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    }
  };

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

      {showBackButton && (
        <TouchableOpacity
          style={[styles.backButton, { top: insets.top + 10 }]}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
      )}

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardAvoidingView}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <AuthLogo />
          <LoginForm />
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
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0, 0, 0, 0.3)",
    justifyContent: "center",
    alignItems: "center",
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
