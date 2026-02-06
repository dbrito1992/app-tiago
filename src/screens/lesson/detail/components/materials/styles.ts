import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  emptyContainer: {
    padding: 40,
    alignItems: "center",
  },
  emptyIcon: {
    marginBottom: 12,
  },
  materialCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  materialIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    backgroundColor: "rgba(215, 159, 59, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 14,
  },
  materialInfo: {
    flex: 1,
  },
  materialTitle: {
    marginBottom: 4,
  },
  materialMeta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  downloadButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingContainer: {
    padding: 40,
    alignItems: "center",
  },
});
