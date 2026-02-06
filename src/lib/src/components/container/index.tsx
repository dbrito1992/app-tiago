import React, { ReactNode } from "react";
import { View, ViewProps } from "react-native";

type ContainerProps = ViewProps & {
  children?: ReactNode;
};

export function Container({ children, style = { flex: 1, padding: 16 }, ...props }: ContainerProps) {
  return <View style={style} {...props}>{children}</View>;
}
