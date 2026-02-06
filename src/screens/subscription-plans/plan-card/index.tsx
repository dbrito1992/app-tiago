import React from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { Font } from "../../../../src/lib";
import { SubscriptionPlanResponse } from "../../../../src/client";

type PlanDescription = {
  include?: string;
  exclude?: string;
  isForUser?: boolean;
};

export function PlanCard({
  plan,
  primaryColor,
  onSubscribe,
  isCurrentPlan,
}: {
  plan: SubscriptionPlanResponse;
  primaryColor: string;
  onSubscribe: (plan: SubscriptionPlanResponse) => void;
  isCurrentPlan: boolean;
}) {
  const description = parseDescription(plan.description);
  const includeItems = description.include?.split(";").filter(Boolean) || [];
  const price = plan.isAnnual ? plan.priceYearly : plan.priceMonthly;
  const courses = plan.courseResponses || plan.courses || [];

  return (
    <View style={styles.planCard}>
      <View style={styles.planHeader}>
        <Font
          fontSize={12}
          color="#888"
          weight="SemiBold"
          style={{ textTransform: "uppercase" }}
        >
          {plan.isFree
            ? "Gratuito"
            : plan.isAnnual
              ? "Plano Anual"
              : "Plano Mensal"}
        </Font>
      </View>

      <View style={styles.planTitleSection}>
        <Font fontSize={20} weight="Bold" color="#fff">
          {plan.name}
        </Font>
        <Font
          fontSize={24}
          weight="Bold"
          color={primaryColor}
          style={{ marginTop: 4 }}
        >
          {formatPrice(price || 0, plan.isAnnual || false)}
        </Font>
      </View>

      {includeItems.length > 0 && (
        <View style={styles.includeSection}>
          {includeItems.map((item, index) => (
            <View key={index} style={styles.includeItem}>
              <Ionicons name="checkmark" size={18} color={primaryColor} />
              <Font
                fontSize={14}
                color="#ccc"
                style={{ flex: 1, marginLeft: 8 }}
              >
                {item.trim()}
              </Font>
            </View>
          ))}
        </View>
      )}

      {courses.length > 0 && (
        <View style={styles.coursesSection}>
          <Font
            fontSize={13}
            weight="SemiBold"
            color="#fff"
            style={{ marginBottom: 8 }}
          >
            {plan.isFree
              ? "Não concede acesso a cursos"
              : "Concede acesso aos cursos:"}
          </Font>

          {!plan.isFree &&
            courses.map((course) => (
              <View key={course.id} style={styles.courseItem}>
                <View
                  style={[
                    styles.courseBullet,
                    { backgroundColor: primaryColor },
                  ]}
                />
                <Font fontSize={13} color="#aaa" style={{ flex: 1 }}>
                  {course.title}
                </Font>
              </View>
            ))}
        </View>
      )}

      {plan.isFree && !courses.length && (
        <View style={styles.coursesSection}>
          <Font fontSize={13} weight="SemiBold" color="#888">
            Não concede acesso a cursos
          </Font>
        </View>
      )}

      <TouchableOpacity
        style={[
          styles.subscribeButton,
          isCurrentPlan
            ? styles.subscribeButtonDisabled
            : { backgroundColor: primaryColor },
        ]}
        onPress={() => !isCurrentPlan && onSubscribe(plan)}
        disabled={isCurrentPlan}
        activeOpacity={0.8}
      >
        <Font
          fontSize={14}
          weight="Bold"
          color={isCurrentPlan ? "#666" : "#000"}
        >
          {isCurrentPlan
            ? "ESSE É O SEU PLANO ATUAL"
            : `ASSINAR ${plan.name?.toUpperCase()}`}
        </Font>
      </TouchableOpacity>
    </View>
  );
}


function parseDescription(description?: string): PlanDescription {
  try {
    return description ? JSON.parse(description) : {};
  } catch {
    return {};
  }
}

function formatPrice(price: number, isAnnual: boolean): string {
  if (price === 0) return "R$ 0,00";

  const formatted = price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  return isAnnual ? `${formatted}/ano` : `${formatted}/mês`;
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
