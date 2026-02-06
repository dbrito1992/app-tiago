import React, { useRef} from "react";

import { View, TouchableOpacity, Animated, Easing } from "react-native";

import { useQueryClient } from "@tanstack/react-query";
import Ionicons from "react-native-vector-icons/Ionicons";

import {
  Font,
  useZeti,
  useAuth,
  formatter,
  useRouter,
  getOrderStatusConfig,
} from "../../../../../../../src/lib";
import { ModalBottomSheet } from "../../../../../../../src/components";

import { StyleSheet } from "react-native";

function formatShortDate(dateString?: string): string {
  if (!dateString) return "-";
  const date = new Date(dateString);
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function isExpiringSoon(dueDate?: string): boolean {
  if (!dueDate) return false;
  const due = new Date(dueDate);
  const now = new Date();
  const diffMs = due.getTime() - now.getTime();
  const diffHours = diffMs / (1000 * 60 * 60);
  return diffHours > 0 && diffHours < 24;
}

function isExpired(dueDate?: string): boolean {
  if (!dueDate) return false;
  const due = new Date(dueDate);
  const now = new Date();
  return due.getTime() < now.getTime();
}


interface PendingOrdersModalProps {
  visible: boolean;
  onClose: () => void;
}

export function PendingOrdersModal({
  visible,
  onClose,
}: PendingOrdersModalProps) {
  const [isRefreshing, setIsRefreshing] = React.useState(false);

  const { theme } = useZeti();
  const { user } = useAuth();
  const { params } = useRouter<any>();
  const queryClient = useQueryClient();
  const spinAnim = useRef(new Animated.Value(0)).current;

  const primaryColor = theme?.primaryColor;

  const spin = spinAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const orders = user?.ordersPending;

  if (!orders || orders.length === 0) return null;

  return (
    <ModalBottomSheet
      visible={visible}
      onClose={onClose}
      title="Pedido Pendente"
    >
      {orders.map((order, index) => {
        const statusConfig = getOrderStatusConfig(
          order.statusNumber as any,
          order.status,
        );
        const expired = isExpired(order.dueDate);
        const expiringSoon = isExpiringSoon(order.dueDate);

        return (
          <View
            key={order.id || index}
            style={[styles.orderCard, index > 0 && { marginTop: 16 }]}
          >
            <View style={styles.orderHeader}>
              <View style={styles.orderNumberContainer}>
                <Font fontSize={11} color="#666" weight="SemiBold">
                  PEDIDO
                </Font>
                <Font fontSize={18} color="#fff" weight="Bold">
                  {order.orderNumber || `#${order.id}`}
                </Font>
              </View>

              <View
                style={[
                  styles.statusBadge,
                  { backgroundColor: `${statusConfig.color}15` },
                ]}
              >
                <Ionicons
                  name={statusConfig.icon as any}
                  size={14}
                  color={statusConfig.color}
                />
                <Font
                  fontSize={12}
                  weight="SemiBold"
                  color={statusConfig.color}
                >
                  {statusConfig.label}
                </Font>
              </View>
            </View>

            <View style={styles.paymentInfoSection}>
              <View style={styles.paymentInfoItem}>
                <Font fontSize={11} color="#666" weight="SemiBold">
                  FORMA DE PAGAMENTO
                </Font>
                <View style={styles.paymentInfoRow}>
                  <Ionicons
                    name={
                      order.paymentType?.toLowerCase().includes("pix")
                        ? "qr-code-outline"
                        : "card-outline"
                    }
                    size={16}
                    color="#fff"
                  />
                  <Font fontSize={14} color="#fff" weight="SemiBold">
                    {order.paymentType || "Não informado"}
                  </Font>
                </View>
              </View>

              <View style={styles.paymentInfoItem}>
                <Font fontSize={11} color="#666" weight="SemiBold">
                  DATA DO PEDIDO
                </Font>
                <View style={styles.paymentInfoRow}>
                  <Ionicons name="calendar-outline" size={16} color="#fff" />
                  <Font fontSize={14} color="#fff" weight="SemiBold">
                    {formatShortDate(order.createdAt)}
                  </Font>
                </View>
              </View>
            </View>

            <View style={styles.itemsSection}>
              <Font
                fontSize={11}
                color="#666"
                weight="SemiBold"
                style={styles.itemsSectionTitle}
              >
                ITENS DO PEDIDO
              </Font>

              {order.items?.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.itemRow}>
                  <View style={styles.itemInfo}>
                    <Font
                      fontSize={14}
                      color="#fff"
                      weight="SemiBold"
                      numberOfLines={2}
                    >
                      {item.productName}
                    </Font>
                    <Font fontSize={12} color="#666">
                      Qtd: {item.qty || 1}
                      {item.isBonus && " • Bônus"}
                    </Font>
                  </View>
                  <Font fontSize={14} color={primaryColor} weight="SemiBold">
                    {formatter.number.formatNumberToCurrency(item.price || 0)}
                  </Font>
                </View>
              ))}
            </View>

            <View style={styles.totalSection}>
              <Font fontSize={14} color="#a1a1aa" weight="SemiBold">
                Total
              </Font>
              <Font fontSize={20} color={primaryColor} weight="Bold">
                {formatter.number.formatNumberToCurrency(order.total || 0)}
              </Font>
            </View>

            {order.dueDate && (expired || expiringSoon) && (
              <View
                style={[
                  styles.dueDateWarning,
                  {
                    backgroundColor: expired
                      ? "rgba(239, 68, 68, 0.1)"
                      : "rgba(245, 158, 11, 0.1)",
                  },
                ]}
              >
                <Ionicons
                  name={expired ? "alert-circle" : "warning"}
                  size={18}
                  color={expired ? "#ef4444" : "#f59e0b"}
                />
                <Font fontSize={13} color={expired ? "#ef4444" : "#f59e0b"}>
                  {expired
                    ? "Pagamento vencido"
                    : `Vence em ${formatShortDate(order.dueDate)}`}
                </Font>
              </View>
            )}
          </View>
        );
      })}

      <View style={styles.processingIndicator}>
        <Ionicons name="sync" size={18} color="#f59e0b" />
        <Font fontSize={13} color="#a1a1aa">
          Aguardando confirmação do pagamento
        </Font>
      </View>

      <TouchableOpacity
        style={[
          styles.refreshButton,
          isRefreshing && styles.refreshButtonPressed,
        ]}
        onPress={async () => {
          setIsRefreshing(true);

          Animated.loop(
            Animated.timing(spinAnim, {
              toValue: 1,
              duration: 800,
              easing: Easing.linear,
              useNativeDriver: true,
            }),
          ).start();

          await queryClient.invalidateQueries({
            queryKey: ["course", params?.guid],
          });

          setTimeout(() => {
            setIsRefreshing(false);
            spinAnim.setValue(0);
          }, 1000);
        }}
        disabled={isRefreshing}
        activeOpacity={0.7}
      >
        <Animated.View style={{ transform: [{ rotate: spin }] }}>
          <Ionicons
            name="refresh"
            size={20}
            color={isRefreshing ? primaryColor : "#fff"}
          />
        </Animated.View>
        <Font
          fontSize={14}
          weight="SemiBold"
          color={isRefreshing ? primaryColor : "#fff"}
        >
          {isRefreshing ? "Atualizando..." : "Verificar status do pagamento"}
        </Font>
      </TouchableOpacity>
    </ModalBottomSheet>
  );
}



export const styles = StyleSheet.create({
  pendingBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.2)",
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 12,
    marginTop: 12,
    gap: 12,
  },
  pendingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  pendingTextContainer: {
    flex: 1,
    gap: 2,
  },
  pendingChevron: {
    opacity: 0.6,
  },

  orderCard: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    overflow: "hidden",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  orderNumberContainer: {
    gap: 4,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  paymentInfoSection: {
    flexDirection: "row",
    padding: 16,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  paymentInfoItem: {
    flex: 1,
    gap: 4,
  },
  paymentInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  itemsSection: {
    padding: 16,
    gap: 12,
  },
  itemsSectionTitle: {
    marginBottom: 4,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    padding: 12,
    borderRadius: 10,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
    marginRight: 12,
  },

  totalSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
  },

  dueDateWarning: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 12,
    borderRadius: 10,
    marginTop: 16,
  },

  refreshButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
  },
  refreshButtonPressed: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  processingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
});
