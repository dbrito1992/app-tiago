import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

// ============================================
// Skeleton Base Component
// ============================================

interface SkeletonBoxProps {
  width: number | string;
  height: number;
  borderRadius?: number;
  style?: any;
}

function SkeletonBox({ width, height, borderRadius = 8, style }: SkeletonBoxProps) {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1200 }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(
      shimmer.value,
      [0, 0.5, 1],
      [0.3, 0.6, 0.3]
    );
    return { opacity };
  });

  return (
    <Animated.View
      style={[
        styles.skeletonBox,
        { width, height, borderRadius },
        animatedStyle,
        style,
      ]}
    />
  );
}

// ============================================
// Banner Skeleton
// ============================================

function BannerSkeleton() {
  const bannerHeight = Math.min(SCREEN_WIDTH * 0.95, 420);

  return (
    <View style={[styles.bannerContainer, { height: bannerHeight }]}>
      <SkeletonBox width="100%" height={bannerHeight} borderRadius={0} />
      
      {/* Content overlay */}
      <View style={styles.bannerContent}>
        <SkeletonBox width={200} height={28} borderRadius={4} />
        <SkeletonBox width={280} height={16} borderRadius={4} style={{ marginTop: 12 }} />
        <View style={styles.bannerButtons}>
          <SkeletonBox width={100} height={40} borderRadius={8} />
          <SkeletonBox width={120} height={40} borderRadius={8} />
        </View>
      </View>

      {/* Pagination dots */}
      <View style={styles.paginationDots}>
        <SkeletonBox width={18} height={6} borderRadius={3} />
        <SkeletonBox width={6} height={6} borderRadius={3} />
        <SkeletonBox width={6} height={6} borderRadius={3} />
      </View>
    </View>
  );
}

// ============================================
// Course Card Skeleton
// ============================================

function CourseCardSkeleton() {
  return (
    <View style={styles.courseCard}>
      <SkeletonBox width={200} height={120} borderRadius={12} />
      <View style={styles.courseCardContent}>
        <SkeletonBox width={160} height={14} borderRadius={4} />
        <SkeletonBox width={100} height={12} borderRadius={4} style={{ marginTop: 6 }} />
      </View>
    </View>
  );
}

// ============================================
// Category Skeleton
// ============================================

function CategorySkeleton() {
  return (
    <View style={styles.categoryContainer}>
      {/* Header */}
      <View style={styles.categoryHeader}>
        <View style={styles.categoryTitleWrapper}>
          <SkeletonBox width={4} height={24} borderRadius={2} />
          <SkeletonBox width={140} height={20} borderRadius={4} style={{ marginLeft: 12 }} />
        </View>
        <SkeletonBox width={70} height={16} borderRadius={4} />
      </View>

      {/* Course cards */}
      <View style={styles.courseCardsRow}>
        <CourseCardSkeleton />
        <CourseCardSkeleton />
      </View>
    </View>
  );
}

// ============================================
// Home Skeleton
// ============================================

export function HomeSkeleton() {
  return (
    <View style={styles.container}>
      <BannerSkeleton />
      <CategorySkeleton />
      <CategorySkeleton />
    </View>
  );
}

// ============================================
// Styles
// ============================================

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#171717",
  },
  skeletonBox: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
  
  // Banner
  bannerContainer: {
    width: SCREEN_WIDTH,
    position: "relative",
    backgroundColor: "#1a1a1a",
  },
  bannerContent: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
  },
  bannerButtons: {
    flexDirection: "row",
    gap: 10,
    marginTop: 16,
  },
  paginationDots: {
    position: "absolute",
    bottom: 14,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "center",
    gap: 6,
  },

  // Category
  categoryContainer: {
    paddingTop: 24,
    paddingBottom: 8,
  },
  categoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  categoryTitleWrapper: {
    flexDirection: "row",
    alignItems: "center",
  },
  courseCardsRow: {
    flexDirection: "row",
    paddingLeft: 16,
    gap: 16,
  },

  // Course Card
  courseCard: {
    width: 200,
  },
  courseCardContent: {
    paddingTop: 10,
  },
});
