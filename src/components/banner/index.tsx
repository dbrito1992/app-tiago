import React, { useState, useCallback } from "react";

import { Dimensions, StyleSheet, View } from "react-native";

import Carousel from "react-native-reanimated-carousel";

import { BannerItem, BannerItemComponent } from "./banner-item";
import { PaginationDots } from "./dots";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const DEFAULT_ASPECT_RATIO = 0.95;
const MIN_HEIGHT = 320;
const MAX_HEIGHT = 420;

const getBannerHeight = () => {
  const calculated = SCREEN_WIDTH * DEFAULT_ASPECT_RATIO;
  return Math.min(Math.max(calculated, MIN_HEIGHT), MAX_HEIGHT);
};

export function Banner({
  items,
  fit,
  aspectRatio,
  height,
}: {
  items: BannerItem[];
  fit?: boolean;
  aspectRatio?: number;
  height?: number;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const bannerHeight =
    height || (aspectRatio ? SCREEN_WIDTH * aspectRatio : getBannerHeight());

  const handleSnapToItem = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  const handleScrollBegin = useCallback(() => {
    setAutoPlay(false);
  }, []);

  if (!items || items.length === 0) {
    return null;
  }

  const hasMultipleItems = items.length > 1;

  return (
    <View style={styles.container}>
      <Carousel
        loop={hasMultipleItems}
        width={SCREEN_WIDTH}
        height={bannerHeight}
        autoPlay={autoPlay && hasMultipleItems}
        data={items}
        autoPlayInterval={4500}
        scrollAnimationDuration={400}
        onSnapToItem={handleSnapToItem}
        onScrollStart={handleScrollBegin}
        enabled={hasMultipleItems}
        overscrollEnabled={false}
        windowSize={3}
        onConfigurePanGesture={(gesture) => {
          gesture.activeOffsetX([-15, 15]).failOffsetY([-10, 10]);
        }}
        renderItem={({ item }) => (
          <BannerItemComponent item={item} fit={fit} height={bannerHeight} />
        )}
      />

      <PaginationDots total={items.length} activeIndex={activeIndex} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "relative",
    backgroundColor: "#171717",
  },
});
