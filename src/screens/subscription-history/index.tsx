import React from "react";
import { View, StyleSheet, ScrollView, RefreshControl, TouchableOpacity } from "react-native";
import Ionicons from "react-native-vector-icons/Ionicons";

import { Font, Loader, useAuth, useRouter, useZeti } from "../../../src/lib";
import { Layout } from "../../../src/components";

import { SubscriptionItem } from "./subscription-item";
import { EmptySubscriptions } from "./empty-subscriptions";
import { useSubscriptionHistory } from "./use-subscription-history";

export function SubscriptionHistoryScreen() {
  const router = useRouter();
  const { theme } = useZeti();
  const { user } = useAuth();
  const primaryColor = theme?.primaryColor || "";

  const { subscriptions, isFetching, refetch, isRefetching } = useSubscriptionHistory();

  const hasSubscriptions = subscriptions && subscriptions.length > 0;
  const hasActiveSubscription = user?.subscriptionPlanOrder?.isActive;

  const handleCancelSubscription = () => {
    router.navigate("cancel-subscription" as any);
  };

  const handleChangeCard = () => {
    router.navigate("payment" as any, {
      paymentType: "creditCardUpdate",
    });
  };

  return (
    <Layout back minimal title="Histórico de Assinaturas">
      <View style={styles.container}>
        {isFetching && !isRefetching && <Loader />}

        {!isFetching && !hasSubscriptions && <EmptySubscriptions />}

        {hasSubscriptions && (
          <ScrollView
            style={styles.scrollView}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={refetch}
                tintColor={primaryColor}
                colors={[primaryColor]}
              />
            }
          >
            
            {hasActiveSubscription && (
              <View style={styles.actionsSection}>
                <TouchableOpacity
                  style={[styles.actionButton, styles.cancelButton]}
                  onPress={handleCancelSubscription}
                  activeOpacity={0.8}
                >
                  <Ionicons name="close-circle-outline" size={20} color="#f44336" />
                  <Font fontSize={13} weight="SemiBold" color="#f44336">
                    Cancelar Assinatura
                  </Font>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.actionButton, styles.changeCardButton]}
                  onPress={handleChangeCard}
                  activeOpacity={0.8}
                >
                  <Ionicons name="card-outline" size={20} color={primaryColor} />
                  <Font fontSize={13} weight="SemiBold" color={primaryColor}>
                    Alterar Cartão
                  </Font>
                </TouchableOpacity>
              </View>
            )}

            
            {hasActiveSubscription && (
              <View style={styles.currentPlanInfo}>
                <View style={styles.currentPlanBadge}>
                  <Ionicons name="star" size={14} color={primaryColor} />
                  <Font fontSize={11} weight="Bold" color={primaryColor}>
                    ASSINATURA ATIVA
                  </Font>
                </View>
                {user?.subscriptionPlanOrder?.daysRemaining !== undefined && (
                  <Font fontSize={12} color="#888">
                    {user.subscriptionPlanOrder.daysRemaining} dias restantes
                  </Font>
                )}
              </View>
            )}

           
            <View style={styles.listSection}>
              <Font fontSize={13} weight="SemiBold" color="#888" style={styles.sectionTitle}>
                HISTÓRICO
              </Font>
              
              {subscriptions.map((subscription, index) => (
                <SubscriptionItem
                  key={subscription.subscriptionId || index}
                  subscription={subscription}
                  isLast={index === subscriptions.length - 1}
                />
              ))}
            </View>
          </ScrollView>
        )}
      </View>
    </Layout>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(18, 18, 18)",
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 32,
  },
  actionsSection: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
  },
  actionButton: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 14,
    borderRadius: 10,
    borderWidth: 1,
  },
  cancelButton: {
    borderColor: "rgba(244, 67, 54, 0.3)",
    backgroundColor: "rgba(244, 67, 54, 0.08)",
  },
  changeCardButton: {
    borderColor: "rgba(215, 159, 59, 0.3)",
    backgroundColor: "rgba(215, 159, 59, 0.08)",
  },
  currentPlanInfo: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(215, 159, 59, 0.08)",
    borderRadius: 10,
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "rgba(215, 159, 59, 0.2)",
  },
  currentPlanBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  listSection: {
    gap: 12,
  },
  sectionTitle: {
    letterSpacing: 1,
    marginBottom: 4,
  },
});

export * from "./use-subscription-history";
