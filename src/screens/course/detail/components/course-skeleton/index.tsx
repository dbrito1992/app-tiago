import React, { useEffect } from "react";
import { View, StyleSheet, useWindowDimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
  Easing,
} from "react-native-reanimated";

function SkeletonBox({ 
  width, 
  height, 
  borderRadius = 8,
  style,
}: { 
  width: number | string; 
  height: number; 
  borderRadius?: number;
  style?: any;
}) {
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(
      withTiming(1, { duration: 1500, easing: Easing.bezier(0.4, 0, 0.6, 1) }),
      -1,
      false
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.6, 0.3]);
    return { opacity };
  });

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { width, height, borderRadius },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function CourseSkeleton() {
  const { width } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* Banner Skeleton */}
      <SkeletonBox 
        width={width} 
        height={250} 
        borderRadius={0}
      />

      {/* Buy Section Skeleton */}
      <View style={styles.buySection}>
        <View style={styles.priceContainer}>
          <SkeletonBox width={150} height={24} borderRadius={6} />
          <SkeletonBox width={120} height={14} borderRadius={4} style={{ marginTop: 8 }} />
        </View>
        <SkeletonBox width={120} height={40} borderRadius={6} />
      </View>

      {/* Description Section */}
      <View style={styles.descriptionSection}>
        <SkeletonBox width={140} height={20} borderRadius={4} />
        <SkeletonBox width="100%" height={14} borderRadius={4} style={{ marginTop: 12 }} />
        <SkeletonBox width="95%" height={14} borderRadius={4} style={{ marginTop: 8 }} />
        <SkeletonBox width="85%" height={14} borderRadius={4} style={{ marginTop: 8 }} />
        <SkeletonBox width="90%" height={14} borderRadius={4} style={{ marginTop: 8 }} />
      </View>

      {/* Lessons Section */}
      <View style={styles.lessonsSection}>
        <View style={styles.lessonHeader}>
          <SkeletonBox width={80} height={18} borderRadius={4} />
          <SkeletonBox width={120} height={36} borderRadius={8} />
        </View>

        {/* Lesson Items */}
        {[1, 2, 3, 4].map((item) => (
          <View key={item} style={styles.lessonItem}>
            <SkeletonBox width={48} height={48} borderRadius={24} />
            <View style={styles.lessonImageContainer}>
              <SkeletonBox width={80} height={60} borderRadius={8} />
            </View>
            <View style={styles.lessonInfo}>
              <SkeletonBox width="85%" height={16} borderRadius={4} />
              <SkeletonBox width="60%" height={12} borderRadius={4} style={{ marginTop: 8 }} />
              <SkeletonBox width="75%" height={12} borderRadius={4} style={{ marginTop: 6 }} />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0a0a0a",
  },
  skeleton: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },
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
  descriptionSection: {
    marginHorizontal: 12,
    marginTop: 20,
    paddingHorizontal: 16,
  },
  lessonsSection: {
    marginHorizontal: 12,
    marginTop: 24,
    paddingBottom: 20,
  },
  lessonHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  lessonItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
  },
  lessonImageContainer: {
    marginLeft: 12,
  },
  lessonInfo: {
    flex: 1,
    marginLeft: 12,
  },
});
