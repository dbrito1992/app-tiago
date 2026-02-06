import React, { useMemo } from "react"
import { Text, TextProps, TextStyle, Platform } from "react-native";
import { useTheme } from "@react-navigation/native";
import { useZeti } from "../../contexts/zetti-provider/context";
import { FontConfig } from "../../contexts/zetti-provider/types";

/**
 * Tipo para os nomes das fontes configuradas.
 * Use o nome da fonte como string literal para melhor tipagem.
 */
export type FontFamilyName = FontConfig["name"];

export interface FontProps extends TextProps {
  children: React.ReactNode;
  fontSize?: 9 | 10 | 11 | 12 | 13 | 14 | 15 | 16 | 18 | 20 | 22 | 24;
  weight?: "Regular" | "SemiBold" | "Bold";
  /**
   * Cor do texto.
   * Se não for especificado, usa a cor do tema (colors.text).
   */
  color?: string;
  /**
   * Nome da fonte a ser utilizada.
   * Deve corresponder ao `name` de uma das fontes configuradas no ZetiProvider.
   * Se não for especificado, usa a fonte principal (primeira do array).
   */
  fontFamily?: FontFamilyName;
}

const Weight = {
  Regular: 400,
  Bold: 700,
  SemiBold: 600,
};

export function Font({
  children,
  fontSize = 14,
  weight = "Regular",
  color,
  fontFamily: requestedFontFamily,
  style,
  ...props
}: FontProps) {
  const { fonts } = useZeti();
  const { colors } = useTheme();

  const resolvedFontFamily = useMemo(() => {
    if (!fonts || fonts.length === 0) {
      return undefined;
    }

    // Procura a fonte requisitada ou usa a principal (primeira do array)
    const fontConfig = requestedFontFamily
      ? fonts.find((font: FontConfig) => font.name === requestedFontFamily)
      : fonts[0];

    // Se não encontrar a fonte requisitada, usa a principal como fallback
    const finalFontConfig = fontConfig || fonts[0];

    return Platform.select({
      ios: finalFontConfig.iosName || finalFontConfig.name,
      android: finalFontConfig.name,
      default: finalFontConfig.name,
    });
  }, [fonts, requestedFontFamily]);

  const textStyle: TextStyle = {
    fontSize: fontSize,
    fontFamily: resolvedFontFamily,
    color: color || colors.text,
    fontWeight: Weight[weight] as any,
  };

  return (
    <Text style={[textStyle, style]} {...props}>
      {children}
    </Text>
  );
}
