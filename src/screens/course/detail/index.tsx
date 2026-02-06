import React, { useState } from "react";
import { View, TouchableOpacity, StyleSheet } from "react-native";

import Ionicons from "react-native-vector-icons/Ionicons";

import { useCourseDetail } from "./hooks";
import {
  LoadingState,
  CertificateButton,
  CourseBanner,
  CourseSkeleton,
  CourseDescription,
  CourseLessonsSection,
  PendingOrdersBanner,
  AddToCartModal,
} from "./components";

import { FeatureFlag } from "../../../../src/hooks";
import { Layout, ModuleSelectorModal } from "../../../../src/components";
import { BadRequestError } from "../../../../src/lib/src/utils/http/errors";
import { useRouter, useAuth, useCart, Font, toast, useZeti } from "../../../../src/lib";

import * as S from "./styles";
import { useLessonDetail } from "../../../../src/screens/lesson";

function formatPrice(price?: number): string {
  if (price === undefined || price === null) return "Grátis";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);
}

type AppRoutes = {
  home: undefined;
  cart: { courseGuid?: string };
  course: { guid: string };
  lesson: { guid: string; courseGuid?: string; modules?: any[] };
  authLoading: undefined;
  signIn: undefined;
  signUp: undefined;
  "subscription-plans": {
    courseId?: string;
  };
};

export function CourseDetailScreen() {
  const router = useRouter<AppRoutes, "course">();
  const { user, setAuthCallback } = useAuth();
  const { cart, addToCart, isAddingToCart, resetCart } = useCart();
  const [isAddToCartModalVisible, setIsAddToCartModalVisible] = useState(false);

  const {
    course,
    lessons,
    hasLessons,
    selectedModuleId,
    isModalVisible,
    isLoadingCourse,
    isLoadingLessons,
    isFetchingCourse,
    isFetchingLessons,
    setSelectedModuleId,
    setIsModalVisible,
  } = useCourseDetail(router.params.guid);

  const { lesson, isLoadingLesson } = useLessonDetail({ id: course?.lastUserLesson?.lessonId });

  const { theme } = useZeti();

  const primaryColor = theme?.primaryColor;

  if (isLoadingCourse) {
    return <LoadingState />;
  }

  if (!course) {
    return <LoadingState message="Curso não encontrado" />;
  }

  const isFetching = isFetchingCourse || isFetchingLessons || isLoadingLesson;

  const isPlan = course?.isSubscriptionCourse;
  const isProduct = course?.isStandalonePurchase;
  const isInCart = cart?.cartItems?.some(
    (item) => item.genericNode?.guid === course.guidProduct,
  );

  const handleModuleSelect = (id: number) => {
    setSelectedModuleId(id);
    setIsModalVisible(false);
  };

  async function addProductInCart() {
    if (isInCart) {
      router.resetWithHistory([
        { name: "home" },
        { name: "course", params: { guid: router.params.guid } },
        { name: "cart", params: { courseGuid: router.params.guid } },
      ]);

      return;
    }

    try {
      await addToCart({ productGuid: course?.guidProduct as string });
      router.resetWithHistory([
        { name: "home" },
        { name: "course", params: { guid: router.params.guid } },
        { name: "cart", params: { courseGuid: router.params.guid } },
      ]);
    } catch (err) {
      if (err instanceof BadRequestError) {
        if (err.error.message.includes("Você já adquiriu o produto")) {
          router.resetWithHistory([
            { name: "home" },
            { name: "course", params: { guid: router.params.guid } },
          ]);
        }
      }
    }
  }

  async function handleBuyPress() {
    if (isInCart && user) {
      router.navigate("cart", { courseGuid: router.params.guid });

      return;
    }

    if (!user) {
      setAuthCallback(addProductInCart);

      router.navigate("signIn");
    } else {
      if (course?.guidProduct) {
        await addProductInCart();
      } else {
        await resetCart();

        setTimeout(() => addProductInCart(), 300);
      }
    }
  }

  function navigateToPlan() {
    router.navigate("subscription-plans", {
      courseId: course?.id ? String(course?.id) : undefined,
    });
  }

  return (
    <Layout back="home" refreshable headerRight={<></>}>
      <S.Container style={{}}>
        {isFetching && (
          <View
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              zIndex: 1000,
              backgroundColor: "#0a0a0a",
            }}
          >
            <CourseSkeleton />
          </View>
        )}

        <CourseBanner
          course={course}
          lastLesson={lesson}
          onWatchPress={() => {
            const firstLesson = lessons?.[0];
            if (firstLesson?.guid) {
              router.navigate("lesson", {
                guid: firstLesson.guid,
                courseGuid: router.params.guid,
                modules: course?.modules,
              });
            } else {
              toast.error("Nenhuma aula disponível");
            }
          }}
          onContinuePress={() => {
            if (lesson?.guid) {
              router.navigate("lesson", {
                guid: lesson.guid,
                courseGuid: router.params.guid,
                modules: course?.modules,
              });
            }
          }}
        />
        <FeatureFlag appConfigurations={["paymentIsEnabled"]}>
          {!course.isAccessGranted && (
            <View style={styles.buySection}>
              <View style={styles.priceContainer}>
                <Font fontSize={20} weight="Bold" color="#fff">
                  {course.isAccessGranted
                    ? "Acesso Liberado"
                    : isPlan
                      ? "Plano de Assinatura"
                      : formatPrice(course.price)}
                </Font>
                {course.isAccessGranted ? (
                  <Font fontSize={12} color="#4CAF50" style={{ marginTop: 2 }}>
                    ✓ Você tem acesso a este curso
                  </Font>
                ) : !isPlan && isInCart ? (
                  <Font fontSize={12} color="#4CAF50" style={{ marginTop: 2 }}>
                    ✓ Adicionado ao carrinho
                  </Font>
                ) : isPlan ? (
                  <Font fontSize={12} color="#a1a1aa" style={{ marginTop: 2 }}>
                    Acesso a todos os conteúdos
                  </Font>
                ) : null}
              </View>

              {!course.isAccessGranted && (
                <View style={{ gap: 10 }}>
                  {isProduct && (
                    <TouchableOpacity
                      style={[
                        styles.buyButton,

                        { backgroundColor: primaryColor },
                        isAddingToCart && styles.buyButtonDisabled,
                        isInCart && {
                          backgroundColor: primaryColor,
                          shadowColor: primaryColor,
                        },
                        isPlan && {
                          backgroundColor: primaryColor,
                          shadowColor: primaryColor,
                        },
                      ]}
                      onPress={handleBuyPress}
                      disabled={isAddingToCart}
                    >
                      <Ionicons
                        name={isInCart ? "checkmark-circle" : "cart-outline"}
                        size={16}
                        color={"#000"}
                      />
                      <Font fontSize={14} weight="SemiBold" color={"#000"}>
                        {isInCart ? "Finalizar Compra" : "Comprar"}
                      </Font>
                    </TouchableOpacity>
                  )}

                  {isPlan && (
                    <TouchableOpacity
                      style={[
                        styles.buyButton,
                        { backgroundColor: primaryColor },
                        isAddingToCart && styles.buyButtonDisabled,
                        isInCart && {
                          backgroundColor: primaryColor,
                          shadowColor: primaryColor,
                        },
                        isPlan && {
                          backgroundColor: primaryColor,
                          shadowColor: primaryColor,
                        },
                      ]}
                      onPress={navigateToPlan}
                      disabled={isAddingToCart}
                    >
                      <Ionicons
                        name={isPlan ? "ribbon-outline" : "cart-outline"}
                        size={16}
                        color={"#000"}
                      />
                      <Font fontSize={14} weight="SemiBold" color={"#000"}>
                        Ver planos
                      </Font>
                    </TouchableOpacity>
                  )}
                </View>
              )}
            </View>
          )}
        </FeatureFlag>

        <PendingOrdersBanner />

        {course?.canDownloadCertificate &&
          course?.userCourseResponse?.id &&
          course?.userCourseResponse?.guid && (
            <CertificateButton
              userCourseId={course.userCourseResponse.id}
              userCourseGuid={course.userCourseResponse.guid}
            />
          )}

        <CourseDescription course={course} />

        <CourseLessonsSection
          modules={course.modules}
          lessons={lessons}
          selectedModuleId={selectedModuleId}
          isModalVisible={false}
          isLoadingLessons={isLoadingLessons}
          hasLessons={hasLessons}
          onModuleSelectorPress={() => {
            setIsModalVisible(true);
          }}
          onModuleSelect={handleModuleSelect}
          onModalClose={() => setIsModalVisible(false)}
          onLessonPress={(lesson) => {
            if (!lesson.isAccessGranted && !course?.isAccessGranted) {
              setIsAddToCartModalVisible(true);
              return;
            }

            if (lesson.guid) {
              router.navigate("lesson", {
                guid: lesson.guid,
                courseGuid: router.params.guid,
                modules: course?.modules,
              });
            }
          }}
        />

        <ModuleSelectorModal
          visible={isModalVisible}
          modules={course.modules || []}
          selectedModuleId={selectedModuleId}
          onSelectModule={handleModuleSelect}
          onClose={() => setIsModalVisible(false)}
        />

      <FeatureFlag appConfigurations={["paymentIsEnabled"]}>
    <AddToCartModal
          visible={isAddToCartModalVisible}
          onClose={() => setIsAddToCartModalVisible(false)}
          courseName={course.title}
          coursePrice={course.price}
          onAddToCart={handleBuyPress}
          onViewPlans={navigateToPlan}
          isLoading={isAddingToCart}
          isPlan={isPlan}
          isProduct={isProduct}
        />
      </FeatureFlag>
    
      </S.Container>
    </Layout>
  );
}

const styles = StyleSheet.create({
  buySection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 8,
  },
  priceContainer: {
    flex: 1,
  },
  buyButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 6,
  },
  checkoutButton: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  planButton: {
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  buyButtonDisabled: {
    opacity: 0.6,
  },
});
