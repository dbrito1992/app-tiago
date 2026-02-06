import { FontProps, StyleLibrary } from "../../index";

export type ButtonProps = {
  font?: Omit<FontProps, "children" | "styles">;
  styles?: StyleLibrary<any>;
  variantName?: string;
  children?: React.ReactNode;
  type?: "button" | "submit";
  icon?: React.ReactNode;
  onPress?: (params: { router: any }) => void;
};
