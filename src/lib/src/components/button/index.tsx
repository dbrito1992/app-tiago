import React from "react";
import { TouchableOpacity, StyleSheet, View } from "react-native";

import {
  Font,
  useZeti,
  useProcessStyles,
} from "../../index";

import { useRouter } from "../../contexts/router";
import { useFormContext, useSafeFormApi } from "../form/context";

import type { ButtonProps } from "./type";

export function Button(props: ButtonProps) {
  const router = useRouter();
  const formStore = useSafeFormApi();
  const formContext = useFormContext();

  const zeti = useZeti();

  const global = useProcessStyles(zeti?.styles?.global);
  const processedGenerics = useProcessStyles(zeti?.styles?.buttons?.styles);

  const processedVariants = useProcessStyles(props?.variantName
    ? zeti.styles?.buttons?.variants?.[props?.variantName]
    : undefined
  );

  return (

    <TouchableOpacity
      disabled={props?.type === "submit" ? formContext.isLoading : false}
      onPress={() => {
        if (props?.type === "submit") {
          formStore.getState().handleSubmit();
        }

        props?.onPress?.({ router });
      }}
      style={
        {
          ...buttonStylesDefault.button,
          ...(global || {}),
          ...processedGenerics,
          ...processedVariants,
          ...props.styles,
        } as any
      }
    >
      {props?.icon && (
        <View style={buttonStylesDefault.iconContainer}>{props.icon}</View>
      )}

      <Font
        {...(props.font || {})}
        color={(processedVariants as any)?.color || props?.styles?.color}
      >
        {props.children}
      </Font>
    </TouchableOpacity>
  );
}

const buttonStylesDefault = StyleSheet.create({
  button: {
    display: "flex",
    width: "100%",
    justifyContent: "center",
    alignItems: "center",
    gap: 10,
    flexDirection: "row",
  },
  iconContainer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
});
