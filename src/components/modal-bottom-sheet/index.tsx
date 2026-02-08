import React, { useEffect } from "react";
import { View, useWindowDimensions } from "react-native";

import { Portal } from "@gorhom/portal";
import Animated, {
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Font } from "src/lib"

import * as S from "./styles";

interface ModalBottomSheetProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /**
   * Altura do modal. Pode ser:
   * - "auto": ajusta ao tamanho do conteúdo (com maxHeight de 90%)
   * - Número entre 0-100: percentual da tela (ex: 70 = 70%)
   * - Número maior que 100: altura fixa em pixels
   * - undefined: usa maxHeight de 90% (padrão)
   */
  height?: number | "auto";
}

export function ModalBottomSheet({
  visible,
  onClose,
  title,
  children,
  height,
}: ModalBottomSheetProps) {
  const insets = useSafeAreaInsets();
  const { height: windowHeight } = useWindowDimensions();
  const translateY = useSharedValue(1000);
  const opacity = useSharedValue(0);

  const isAutoHeight = height === "auto";

  const getModalHeight = () => {
    if (height === undefined || height === "auto") return undefined;
    if (height <= 100) {
      return (windowHeight * height) / 100;
    }
    return height;
  };

  const modalHeight = getModalHeight();

  useEffect(() => {
    if (visible) {
      cancelAnimation(translateY);
      cancelAnimation(opacity);
      translateY.value = 0;
      opacity.value = 1;
    } else {
      translateY.value = withTiming(1000, { duration: 300 });
      opacity.value = withTiming(0, { duration: 300 });
    }
  }, [visible]);

  const animatedSheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const animatedOverlayStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  if (!visible) {
    return null;
  }

  return (
    <Portal>
      <View
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 9999,
        }}
        pointerEvents="box-none"
      >
        <S.OverlayContainer style={{ flex: 1 }}>
          <S.OverlayPressable onPress={onClose}>
            <Animated.View style={[S.overlayAnimated, animatedOverlayStyle]}>
              <S.Overlay />
            </Animated.View>
          </S.OverlayPressable>

          <Animated.View
            style={[
              {
                position: "absolute",
                bottom: 0,
                left: 0,
                right: 0,
                paddingBottom: insets.bottom,
                zIndex: 1000,
              },
              animatedSheetStyle,
            ]}
          >
            <S.SheetContainer 
              style={
                isAutoHeight 
                  ? { maxHeight: windowHeight * 0.9 } 
                  : modalHeight 
                    ? { height: modalHeight, maxHeight: modalHeight } 
                    : undefined
              }
            >
              <S.Header>
                <S.HandleContainer>
                  <S.Handle />
                </S.HandleContainer>
        
                <S.TitleContainer>
                  <Font fontSize={20} weight="Bold" color="#fff">
                    {title}
                  </Font>
                </S.TitleContainer>
                <S.CloseButtonSpacer />
              </S.Header>

              {isAutoHeight ? (
                <View style={S.contentContainer}>
                  {children}
                </View>
              ) : (
                <S.Content
                  showsVerticalScrollIndicator={false}
                  contentContainerStyle={S.contentContainer}
                >
                  {children}
                </S.Content>
              )}
            </S.SheetContainer>
          </Animated.View>
        </S.OverlayContainer>
      </View>
    </Portal>
  );
}
