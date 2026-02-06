import { useTheme } from "@react-navigation/native";
import { StyleSheet, ViewStyle, TextStyle, ImageStyle } from "react-native";

type Styles<T> = { [P in keyof T]: ViewStyle | TextStyle | ImageStyle };

export function styled<T extends Styles<T>>(
    factory: (theme: any) => T | Styles<T>
) {
    return (theme: any) => StyleSheet.create(factory(theme));
}

/**
 * StyleSheet do React Native
 * 
 * Uma abstração semelhante ao CSS StyleSheets.
 * 
 * Métodos principais:
 * - create(obj): Cria um objeto de estilo validado e otimizado. Envia o estilo apenas uma vez através da ponte (bridge).
 * - flatten(styles): Mescla vários objetos de estilo em um só. Útil para combinar estilos condicionais.
 * - setHttpWormhole(config): (Legado/Interno) Usado para configurações específicas de renderização.
 * - absoluteFillObject: Atalho para {position: 'absolute', left: 0, right: 0, top: 0, bottom: 0}.
 * - absoluteFill: O ID do estilo absoluteFillObject (otimizado).
 * - hairlineWidth: Define a menor largura de linha possível na plataforma (geralmente 1 pixel ou menos em telas Retina).
 * - compose(style1, style2): Combina dois estilos de forma eficiente.
 */