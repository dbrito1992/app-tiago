import Animated, { FadeIn } from "react-native-reanimated";

import { Button, Font, useZeti } from "../../../../src/lib";


import {Dimensions, StyleSheet, View } from "react-native";

import LinearGradient from "react-native-linear-gradient";
import { Fragment } from "react";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export interface BannerItem {
  imageUrl: string;
  title: string;
  description?: string;
  progress?: number;
  buttons?: BannerButton[];
}

export interface BannerButton {
  text: string;
  icon?: React.ReactNode;
  onClick: () => void;
  variantName?: "default" | "opacity";
  conditionToRender?: (bannerItem: any) => boolean;
}

interface BannerItemComponentProps {
  item: BannerItem;
  fit?: boolean;
  height: number;
}

function GradientOverlay({ hasProgress }: { hasProgress?: boolean }) {
  return (
    <>
      <LinearGradient
        colors={["transparent", "rgba(23, 23, 23, 0.4)", "#171717"]}
        locations={[0, 0.5, 1]}
        style={styles.gradientContainer}
        pointerEvents="none"
      />
      {hasProgress && (
        <LinearGradient
          colors={["rgba(0, 0, 0, 0.75)", "rgba(0, 0, 0, 0.5)", "transparent"]}
          locations={[0, 0.4, 1]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={styles.lateralGradient}
          pointerEvents="none"
        />
      )}
    </>
  );
}

interface ProgressBarProps {
  progress: number;
}

function ProgressBar({ progress }: ProgressBarProps) {
  const clampedProgress = Math.min(Math.max(progress, 0), 100);

  const {theme} = useZeti()
  
  return (
    <View style={styles.progressContainer}>
      <View style={styles.progressBarBackground}>
        <LinearGradient
          colors={[theme?.primaryColor + "9a", theme?.primaryColor || ""]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.progressBarFill, { width: `${clampedProgress}%` }]}
        />
      </View>
      <View style={styles.progressTextContainer}>
        <Font fontSize={11} weight="SemiBold" color="rgba(255,255,255,0.9)">
          {clampedProgress}% concluído
        </Font>
      </View>
    </View>
  );
}
export function BannerItemComponent({
  item,
  fit,
  height,
}: BannerItemComponentProps) {
  return (
    <View style={[styles.itemContainer, { height }]}>
      <Animated.Image
        source={{ uri: item.imageUrl }}
        style={[styles.image, { width: SCREEN_WIDTH, height }]}
        resizeMode={fit ? "contain" : "cover"}
        entering={FadeIn.duration(300)}
      />

      <GradientOverlay hasProgress={item.progress !== undefined} />

      <View style={styles.contentContainer}>
        <Font
          fontSize={22}
          weight="Bold"
          color="#fff"
          style={styles.title}
          numberOfLines={2}
        >
          {item.title}
        </Font>

        {item.description && (
          <Font
            fontSize={13}
            color="rgba(255, 255, 255, 0.75)"
            style={styles.description}
            numberOfLines={2}
          >
            {item.description}
          </Font>
        )}

        {item.progress !== undefined && (
          <ProgressBar progress={item.progress} />
        )}

        {item.buttons && item.buttons.length > 0 && (
          <View style={styles.buttonsContainer}>
            {item.buttons.map((button, index) => {

              if(button.conditionToRender && !button.conditionToRender(item)) {
                return <Fragment key={button.text}></Fragment>
              }

              return (
                <Button
                  key={index}
                  icon={button.icon}
                  variantName={button.variantName}
                  onPress={button.onClick}
                  styles={{ 
                    width: "auto",
                    paddingHorizontal: 16,
                    paddingVertical: 10,
                  }}
                >
                  {button.text}
                </Button>
              )
            })}
          </View>
        )}
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
  itemContainer: {
    width: SCREEN_WIDTH,
    position: "relative",
    backgroundColor: "#171717",
  },
  image: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradientContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  lateralGradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  contentContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    marginBottom: 6,
    lineHeight: 28,
    textShadowColor: "rgba(0, 0, 0, 0.5)",
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  description: {
    marginBottom: 14,
    lineHeight: 18,
    maxWidth: "90%",
  },
  buttonsContainer: {
    flexDirection: "row",
    gap: 10,
  },
  progressContainer: {
    marginBottom: 14,
    gap: 6,
  },
  progressBarBackground: {
    height: 4,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 2,
    overflow: "hidden",
    maxWidth: "70%",
  },
  progressBarFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressTextContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
});
