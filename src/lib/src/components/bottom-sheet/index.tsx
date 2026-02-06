import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  View,
  Modal,
  Pressable,
  StyleSheet,
  ViewStyle,
  StyleProp,
  Keyboard,
  Dimensions,
  Platform,
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
  interpolate,
  Extrapolation,
} from "react-native-reanimated";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Font } from "../font";

// ============================================
// Types
// ============================================

export interface BottomSheetProps {
  /** Controla a visibilidade do bottom sheet */
  visible: boolean;
  /** Callback quando o sheet é fechado */
  onClose: () => void;
  /** Título do bottom sheet (opcional) */
  title?: string;
  /** Conteúdo do bottom sheet */
  children: React.ReactNode;
  /** Estilo customizado para o container do sheet */
  sheetStyle?: StyleProp<ViewStyle>;
  /** Estilo customizado para o conteúdo */
  contentStyle?: StyleProp<ViewStyle>;
  /** Se deve mostrar o handle (default: true) */
  showHandle?: boolean;
  /** Se deve mostrar o header (default: true quando tem título) */
  showHeader?: boolean;
  /** Altura do sheet em porcentagem da tela (default: 0.5 = 50%) */
  snapPoint?: number;
}

// ============================================
// Constants
// ============================================

const { height: SCREEN_HEIGHT } = Dimensions.get("window");
const SPRING_CONFIG = {
  damping: 25,
  stiffness: 300,
  mass: 0.5,
  overshootClamping: false,
  restDisplacementThreshold: 0.01,
  restSpeedThreshold: 0.01,
};
const CLOSE_THRESHOLD = 100; // Distância mínima para fechar ao arrastar

// ============================================
// BottomSheet Component
// ============================================

export function BottomSheet({
  visible,
  onClose,
  title,
  children,
  sheetStyle,
  contentStyle,
  showHandle = true,
  showHeader,
  snapPoint = 0.55,
}: BottomSheetProps) {
  const insets = useSafeAreaInsets();
  
  // Estado interno para controlar o Modal
  const [modalVisible, setModalVisible] = useState(visible);
  
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const backdropOpacity = useSharedValue(0);
  const context = useSharedValue({ y: 0 });

  const shouldShowHeader = showHeader ?? !!title;
  const sheetHeight = SCREEN_HEIGHT * snapPoint;

  // Função chamada após animação de fechamento
  const onCloseAnimationComplete = useCallback(() => {
    setModalVisible(false);
  }, []);

  // Abre o sheet
  const openSheet = useCallback(() => {
    translateY.value = withSpring(0, SPRING_CONFIG);
    backdropOpacity.value = withTiming(1, { duration: 200 });
  }, []);

  // Fecha o sheet com animação
  const closeSheet = useCallback(() => {
    translateY.value = withSpring(
      sheetHeight + 100,
      { ...SPRING_CONFIG, damping: 20 },
      (finished) => {
        if (finished) {
          runOnJS(onCloseAnimationComplete)();
        }
      }
    );
    backdropOpacity.value = withTiming(0, { duration: 200 });
    runOnJS(onClose)();
  }, [sheetHeight, onClose, onCloseAnimationComplete]);

  useEffect(() => {
    if (visible) {
      Keyboard.dismiss();
      setModalVisible(true);
      // Pequeno delay para garantir que o modal está montado
      setTimeout(() => {
        openSheet();
      }, 50);
    } else if (modalVisible) {
      closeSheet();
    }
  }, [visible]);

  // Reset quando modal fecha
  useEffect(() => {
    if (!modalVisible) {
      translateY.value = SCREEN_HEIGHT;
      backdropOpacity.value = 0;
    }
  }, [modalVisible]);

  // Gesture para arrastar o sheet
  const panGesture = useMemo(() => 
    Gesture.Pan()
      .onStart(() => {
        context.value = { y: translateY.value };
      })
      .onUpdate((event) => {
        // Só permite arrastar para baixo (ou um pouco para cima com resistência)
        const newY = context.value.y + event.translationY;
        if (newY < 0) {
          // Resistência ao arrastar para cima
          translateY.value = newY * 0.2;
        } else {
          translateY.value = newY;
        }
      })
      .onEnd((event) => {
        // Se arrastou mais que o threshold ou com velocidade alta, fecha
        if (translateY.value > CLOSE_THRESHOLD || event.velocityY > 500) {
          runOnJS(closeSheet)();
        } else {
          // Volta para posição original com spring
          translateY.value = withSpring(0, SPRING_CONFIG);
        }
      }),
    [closeSheet]
  );

  // Estilos animados
  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  // Indicador de progresso do drag (handle fica mais visível ao arrastar)
  const handleAnimatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      translateY.value,
      [0, 50],
      [1, 1.2],
      Extrapolation.CLAMP
    );
    const opacity = interpolate(
      translateY.value,
      [0, 50],
      [0.4, 0.8],
      Extrapolation.CLAMP
    );
    return {
      transform: [{ scaleX: scale }],
      opacity,
    };
  });

  if (!modalVisible) return null;

  return (
    <Modal
      visible={modalVisible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <GestureHandlerRootView style={styles.gestureRoot}>
        <View style={styles.container}>
          {/* Backdrop */}
          <Pressable style={StyleSheet.absoluteFill} onPress={closeSheet}>
            <Animated.View style={[styles.backdrop, backdropAnimatedStyle]} />
          </Pressable>

          {/* Sheet */}
          <GestureDetector gesture={panGesture}>
            <Animated.View
              style={[
                styles.sheet,
                { 
                  height: sheetHeight,
                  paddingBottom: insets.bottom + 16,
                },
                sheetStyle,
                sheetAnimatedStyle,
              ]}
            >
              {showHandle && (
                <View style={styles.handleArea}>
                  <Animated.View style={[styles.handle, handleAnimatedStyle]} />
                </View>
              )}

              {shouldShowHeader && (
                <View style={styles.header}>
                  <Font fontSize={18} weight="Bold" color="#fff">
                    {title}
                  </Font>
                </View>
              )}

              <View style={[styles.content, contentStyle]}>{children}</View>
            </Animated.View>
          </GestureDetector>
        </View>
      </GestureHandlerRootView>
    </Modal>
  );
}

// ============================================
// Hook para controlar o estado do BottomSheet
// ============================================

export function useBottomSheet(initialState = false) {
  const [visible, setVisible] = useState(initialState);

  const open = useCallback(() => {
    Keyboard.dismiss();
    setVisible(true);
  }, []);

  const close = useCallback(() => {
    setVisible(false);
  }, []);

  const toggle = useCallback(() => {
    setVisible((v) => !v);
  }, []);

  return {
    visible,
    open,
    close,
    toggle,
  };
}

// ============================================
// Styles
// ============================================

const styles = StyleSheet.create({
  gestureRoot: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: "flex-end",
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
  },
  sheet: {
    backgroundColor: "#1c1c1e",
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: -4 },
        shadowOpacity: 0.25,
        shadowRadius: 16,
      },
      android: {
        elevation: 24,
      },
    }),
  },
  handleArea: {
    alignItems: "center",
    paddingTop: 8,
    paddingBottom: 4,
  },
  handle: {
    width: 36,
    height: 5,
    backgroundColor: "rgba(255, 255, 255, 0.4)",
    borderRadius: 2.5,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 16,
  },
  content: {
    flex: 1,
  },
});
