import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Dimensions, Easing } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

import type { Toast } from '../types';
import { removeToast } from '../store';
import { useZeti } from '../../../contexts/zetti-provider';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// ============================================
// Default Messages
// ============================================

function getDefaultMessage(status: string): string {
  switch (status) {
    case 'success':
      return 'Operação realizada com sucesso!';
    case 'error':
      return 'Ocorreu um erro. Tente novamente.';
    case 'warning':
      return 'Atenção!';
    case 'info':
      return 'Informação';
    case 'loading':
      return 'Carregando...';
    default:
      return '';
  }
}

// ============================================
// Default Toast Styles - Design mais sóbrio
// ============================================

const DEFAULT_TOAST_STYLES = {
  success: {
    backgroundColor: '#111613',
    textColor: '#a3e635',
    iconColor: '#84cc16',
    progressColor: '#65a30d',
    borderColor: 'rgba(163, 230, 53, 0.15)',
    icon: 'checkmark-circle',
  },
  error: {
    backgroundColor: '#161111',
    textColor: '#fca5a5',
    iconColor: '#ef4444',
    progressColor: '#dc2626',
    borderColor: 'rgba(252, 165, 165, 0.15)',
    icon: 'close-circle',
  },
  warning: {
    backgroundColor: '#161411',
    textColor: '#fcd34d',
    iconColor: '#f59e0b',
    progressColor: '#d97706',
    borderColor: 'rgba(252, 211, 77, 0.15)',
    icon: 'warning',
  },
  info: {
    backgroundColor: '#111316',
    textColor: '#93c5fd',
    iconColor: '#3b82f6',
    progressColor: '#2563eb',
    borderColor: 'rgba(147, 197, 253, 0.15)',
    icon: 'information-circle',
  },
  loading: {
    backgroundColor: '#141414',
    textColor: '#a1a1aa',
    iconColor: '#71717a',
    progressColor: '#52525b',
    borderColor: 'rgba(161, 161, 170, 0.1)',
    icon: 'sync',
  },
};

// ============================================
// Toast Item Component
// ============================================

export function ToastItem(props: Toast & {
  CustomToastComponent?: (toast: Toast & { progressWidth?: number }) => React.ReactNode;
}) {
  const zeti = useZeti();
  const status = props.status || 'info';
  const animationDuration = props.duration || 4000;
  const position = props.position || 'top-center';

  const progressAnim = useRef(new Animated.Value(100)).current;
  const slideYAnim = useRef(new Animated.Value(-60)).current;
  const opacityAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  // Merge default styles with custom config from zeti
  const toastConfig = zeti?.toast?.[status] || {};
  const defaultConfig = DEFAULT_TOAST_STYLES[status] || DEFAULT_TOAST_STYLES.info;

  const styles = {
    backgroundColor: toastConfig.backgroundColor || defaultConfig.backgroundColor,
    textColor: toastConfig.textColor || defaultConfig.textColor,
    iconColor: toastConfig.iconColor || defaultConfig.iconColor,
    progressColor: toastConfig.progressColor || defaultConfig.progressColor,
    borderColor: toastConfig.borderColor || defaultConfig.borderColor,
    icon: defaultConfig.icon,
  };

  const isTop = position.includes('top');

  function closeToast() {
    Animated.parallel([
      Animated.timing(slideYAnim, {
        toValue: isTop ? -40 : 40,
        duration: 280,
        easing: Easing.bezier(0.4, 0, 1, 1),
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 220,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 220,
        useNativeDriver: true,
      }),
    ]).start(() => {
      removeToast(props.id!);
    });
  }

  useEffect(() => {
    // Initial position
    slideYAnim.setValue(isTop ? -40 : 40);
    opacityAnim.setValue(0);
    scaleAnim.setValue(0.95);

    // Animate in - mais suave e elegante
    Animated.parallel([
      Animated.timing(slideYAnim, {
        toValue: 0,
        duration: 450,
        easing: Easing.bezier(0.16, 1, 0.3, 1), // ease-out-expo suave
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 1,
        duration: 350,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 400,
        easing: Easing.bezier(0.16, 1, 0.3, 1),
        useNativeDriver: true,
      }),
    ]).start();

    // Progress bar animation - mais suave
    Animated.timing(progressAnim, {
      toValue: 0,
      duration: animationDuration,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(() => {
      closeToast();
    });
  }, []);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 100],
    outputRange: ['0%', '100%'],
  });

  if (props.CustomToastComponent) {
    return (
      <Animated.View
        style={[
          toastStyles.wrapper,
          {
            opacity: opacityAnim,
            transform: [
              { translateY: slideYAnim },
              { scale: scaleAnim },
            ],
          },
        ]}
      >
        {props.CustomToastComponent({ ...props, progressWidth: (progressAnim as any)._value })}
      </Animated.View>
    );
  }

  return (
    <Animated.View
      style={[
        toastStyles.wrapper,
        {
          opacity: opacityAnim,
          transform: [
            { translateY: slideYAnim },
            { scale: scaleAnim },
          ],
        },
      ]}
    >
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={closeToast}
        style={[
          toastStyles.container,
          {
            backgroundColor: styles.backgroundColor,
            borderColor: styles.borderColor,
          },
        ]}
      >
        {/* Icon - mais sutil */}
        <View style={[toastStyles.iconContainer, { backgroundColor: `${styles.iconColor}10` }]}>
          <Ionicons
            name={styles.icon as any}
            size={18}
            color={styles.iconColor}
          />
        </View>

        {/* Content */}
        <View style={toastStyles.content}>
          <Text
            style={[toastStyles.message, { color: styles.textColor }]}
            numberOfLines={2}
          >
            {props?.message || getDefaultMessage(status)}
          </Text>
        </View>

        {/* Close Button - mais discreto */}
        <TouchableOpacity
          onPress={closeToast}
          style={toastStyles.closeButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons name="close" size={16} color={styles.textColor} style={{ opacity: 0.4 }} />
        </TouchableOpacity>

        {/* Progress Bar - mais fino e sutil */}
        <View style={toastStyles.progressContainer}>
          <Animated.View
            style={[
              toastStyles.progressBar,
              {
                width: progressWidth,
                backgroundColor: styles.progressColor,
              },
            ]}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

// ============================================
// Styles - Design mais sóbrio e elegante
// ============================================

const toastStyles = StyleSheet.create({
  wrapper: {
    marginBottom: 8,
    width: '100%',
    maxWidth: 360,
    alignSelf: 'center',
    paddingHorizontal: 16,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 14,
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    overflow: 'hidden',
  },
  iconContainer: {
    width: 32,
    height: 32,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  content: {
    flex: 1,
    marginRight: 6,
    justifyContent: 'center',
  },
  message: {
    fontSize: 13,
    fontWeight: '500',
    lineHeight: 18,
    letterSpacing: 0.1,
  },
  closeButton: {
    padding: 4,
  },
  progressContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  progressBar: {
    height: 2,
  },
});
