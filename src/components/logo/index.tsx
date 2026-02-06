import React from "react";

import { Image, useZeti } from "../../../src/lib";

export function Logo() {
  const zeti = useZeti();

  return (
    <Image
      source={{ uri: zeti?.styles?.auth?.signIn?.logo?.image?.[0]?.url }}
      resizeMode="contain"
      style={{
        width: zeti?.styles?.auth?.signIn?.logo?.width || 155,
        height: zeti?.styles?.auth?.signIn?.logo?.height || 32,
      }}
    />
  );
}
