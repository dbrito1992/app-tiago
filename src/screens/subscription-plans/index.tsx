import React from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  RefreshControl,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { PlanCard } from "./plan-card";
import { client, SubscriptionPlanResponse } from "../../../src/client";
import { useRouter, useZeti, Font, useAuth, useAuthQuery } from "../../../src/lib";

export function SubscriptionPlansScreen() {
  const zeti = useZeti();
  const router = useRouter<any>();
  const insets = useSafeAreaInsets();
  const { user, setAuthCallback } = useAuth();

  const primaryColor = zeti?.theme?.primaryColor || "";

  const { data, isFetching, error, refetch, isRefetching } = useAuthQuery({
    queryKey: ["subscription_plans", router?.params?.courseId],
    queryFn: () => {
      return client({
        url: "/billing/subscriptionplans/plan/paginated",
        method: "get",
        body: {
          params: {
            courseId: router?.params?.courseId,
          } as any,
        },
      });
    },
    refetchOnMount: "always",
  });

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.navigate("my-account" as any);
    }
  };

  const handleSubscribe = (plan: SubscriptionPlanResponse) => {
    if (!user) {
      setAuthCallback(async () => {
        router.resetWithHistory([
          { name: "home" },
          { name: "cart" },
          {
            name: "complete-profile",
            params: { fromLogin: true, paymentType: "plan", plan },
          },
        ]);
      });
      
      router.push("signIn" as any);
      return;
    }

    router.resetWithHistory([
      { name: "home" as any },
      { name: "subscription-plans" as any },
      {
        name: "payment" as any,
        params: { from: "subscription-plans",  paymentType: "plan", plan } as any,
      },
    ]);
  };

  const plans = data?.items || [];

  const currentPlanId = user?.subscriptionPlanOrder?.subscriptionPlanId;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Ionicons name="arrow-back" size={24} color="#fff" />
        </TouchableOpacity>
        <Font fontSize={18} weight="Bold" color="#fff">
          Planos de Assinatura
        </Font>
        <View style={styles.headerRight} />
      </View>

      {isFetching ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={primaryColor} />
        </View>
      ) : error ? (
        <View style={styles.errorContainer}>
          <Ionicons name="alert-circle-outline" size={48} color="#ff6b6b" />
          <Font fontSize={16} color="#ff6b6b" style={{ marginTop: 12 }}>
            Erro ao carregar planos
          </Font>
          <TouchableOpacity
            style={[styles.retryButton, { borderColor: primaryColor }]}
            onPress={() => refetch()}
          >
            <Font fontSize={14} color={primaryColor}>
              Tentar novamente
            </Font>
          </TouchableOpacity>
        </View>
      ) : (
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
          {plans.map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              primaryColor={primaryColor}
              isCurrentPlan={plan.id === currentPlanId}
              onSubscribe={handleSubscribe}
            />
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "rgb(23, 23, 23)",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  headerRight: {
    width: 40,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 32,
  },
  retryButton: {
    marginTop: 16,
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 40,
    gap: 16,
  },
  planCard: {
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 20,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  planHeader: {
    marginBottom: 8,
  },
  planTitleSection: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.1)",
  },
  includeSection: {
    marginBottom: 16,
  },
  includeItem: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  coursesSection: {
    marginBottom: 20,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.1)",
  },
  courseItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 6,
    paddingLeft: 4,
  },
  courseBullet: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 10,
  },
  subscribeButton: {
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  subscribeButtonDisabled: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.2)",
  },
});
