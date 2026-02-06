export const cardContainer = {
  flexDirection: "row" as const,
  marginBottom: 16,
  backgroundColor: "rgba(255,255,255,0.05)",
  borderRadius: 8,
  padding: 12,
  gap: 12,
};

export const numberContainer = {
  width: 32,
  height: 32,
  alignItems: "center" as const,
  justifyContent: "center" as const,
};

export const imageContainer = {
  width: 60,
  height: 60,
  borderRadius: 8,
  overflow: "hidden" as const,
  position: "relative" as const,
};

export const thumbnail = {
  width: "100%",
  height: "100%",
};

export const playOverlay = {
  position: "absolute" as const,
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  alignItems: "center" as const,
  justifyContent: "center" as const,
  backgroundColor: "rgba(0, 0, 0, 0.3)",
};

export const playButton = {
  width: 24,
  height: 24,
  borderRadius: 12,
  backgroundColor: "rgba(255, 255, 255, 0.9)",
  alignItems: "center" as const,
  justifyContent: "center" as const,
};

export const contentContainer = {
  flex: 1,
};

export const headerContainer = {
  flexDirection: "row" as const,
  justifyContent: "space-between" as const,
  alignItems: "flex-start" as const,
  marginBottom: 4,
  gap: 8,
};

export const title = {
  flex: 1,
  marginBottom: 4,
};

export const description = {
  lineHeight: 16,
  marginTop: 4,
};
