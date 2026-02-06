import React from "react";

import { StyleSheet, View } from "react-native";

import { Image } from "../image";
import { useZeti } from "../../contexts/zetti-provider";
import { useCurrentRoute } from "../../contexts/router";

export function AuthLogo() {
  const zeti = useZeti();
  const currentRoute = useCurrentRoute();

  const isSignUp = currentRoute === "signUp";

  const logoConfig = isSignUp
    ? zeti?.styles?.auth?.signUp?.logo 
    : zeti?.styles?.auth?.signIn?.logo;

  const logoUrl = logoConfig?.image?.[0]?.url;
  const logoWidth = logoConfig?.width || 100;
  const logoHeight = logoConfig?.height || 100;

  return (
    <View style={styles.contentWrapper}>
      {logoUrl ? (
        <Image
          source={{ uri: logoUrl }}
          style={[
            {
              width: logoWidth,
              height: logoHeight,
            },
          ]}
          resizeMode="contain"
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  contentWrapper: {
    position: "relative",
    width: "100%",
    alignItems: "center",
    marginBottom: 30,
  },
});
