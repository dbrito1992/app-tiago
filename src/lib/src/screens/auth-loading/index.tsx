import React, { useEffect } from "react";
import { View, ActivityIndicator, StyleSheet } from "react-native";

import { useAuth } from "../../contexts/auth";
import { useRouter } from "../../contexts/router";
import { useZeti } from "../../contexts/zetti-provider";

export function AuthLoadingScreen() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const zeti = useZeti();

  const primaryColor = zeti?.theme?.primaryColor ;

  useEffect(() => {
    if (loading) return;

    if (!user) {
      router.replace("signIn");
    } else {
      router.replace("home");
    }
  }, [user, loading, router]);

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={primaryColor} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#171717",
  },
});
