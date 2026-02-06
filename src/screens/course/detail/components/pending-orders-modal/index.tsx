import React, { useEffect, useRef, useState } from 'react';

import { View, TouchableOpacity, Animated, Easing } from 'react-native';

import Ionicons from 'react-native-vector-icons/Ionicons';

import { Font, useAuth } from '../../../../../../src/lib';
import { PendingOrdersModal } from './pending-modal';

import { styles } from './styles';

export function PendingOrdersBanner() {
  const [isPendingModalVisible, setIsPendingModalVisible] = useState(false);

  const pulseAnim = useRef(new Animated.Value(1)).current;

  const { user } = useAuth();

  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 0.6,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  if (!user?.ordersPending || user.ordersPending.length === 0) {
    return null;
  }

  const orders = user.ordersPending;

  const firstOrder = orders[0];
  const hasMultiple = orders.length > 1;

  return (
    <>
      <TouchableOpacity
        style={styles.pendingBanner}
        onPress={() => setIsPendingModalVisible(true)}
        activeOpacity={0.7}
      >
        <Animated.View
          style={[styles.pendingIconContainer, { opacity: pulseAnim }]}
        >
          <Ionicons name="time" size={22} color="#f59e0b" />
        </Animated.View>

        <View style={styles.pendingTextContainer}>
          <Font fontSize={14} weight="SemiBold" color="#f59e0b">
            Pagamento em processamento
          </Font>
          <Font fontSize={12} color="#a1a1aa">
            {hasMultiple
              ? `${orders.length} pedidos aguardando confirmação`
              : `Pedido ${firstOrder?.orderNumber} • Toque para ver detalhes`}
          </Font>
        </View>

        <View style={styles.pendingChevron}>
          <Ionicons name="chevron-forward" size={20} color="#f59e0b" />
        </View>
      </TouchableOpacity>

      <PendingOrdersModal
        visible={isPendingModalVisible}
        onClose={() => setIsPendingModalVisible(false)}
      />
    </>
  );
}
