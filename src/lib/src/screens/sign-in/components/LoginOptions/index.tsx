import React from "react";

import { StyleSheet, View } from "react-native";

import { Image } from "../../../../components";
import { useZeti } from "../../../../contexts/zetti-provider";

export function Logo() {
  const zeti = useZeti();
  const logoUrl = zeti?.styles?.auth?.signIn?.logo?.image?.[0]?.url;

  return (
    <View style={styles.contentWrapper}>
      {logoUrl ? (
        <Image
          source={{ uri: logoUrl }}
          style={[
            {
              width: zeti?.styles?.auth?.signIn?.logo?.width || 100,
              height: zeti?.styles?.auth?.signIn?.logo?.height || 100,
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
    marginBottom: 30
  },
});
