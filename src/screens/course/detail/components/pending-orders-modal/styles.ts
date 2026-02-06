import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  // Banner styles
  pendingBanner: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    borderWidth: 1,
    borderColor: "rgba(245, 158, 11, 0.2)",
    borderRadius: 12,
    padding: 14,
    marginHorizontal: 12,
    marginTop: 12,
    gap: 12,
  },
  pendingIconContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "rgba(245, 158, 11, 0.15)",
    justifyContent: "center",
    alignItems: "center",
  },
  pendingTextContainer: {
    flex: 1,
    gap: 2,
  },
  pendingChevron: {
    opacity: 0.6,
  },

  // Modal content styles
  orderCard: {
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.06)",
    overflow: "hidden",
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  orderNumberContainer: {
    gap: 4,
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },

  // Payment info section
  paymentInfoSection: {
    flexDirection: "row",
    padding: 16,
    gap: 16,
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255, 255, 255, 0.06)",
  },
  paymentInfoItem: {
    flex: 1,
    gap: 4,
  },
  paymentInfoRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },

  // Items section
  itemsSection: {
    padding: 16,
    gap: 12,
  },
  itemsSectionTitle: {
    marginBottom: 4,
  },
  itemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    padding: 12,
    borderRadius: 10,
  },
  itemInfo: {
    flex: 1,
    gap: 2,
    marginRight: 12,
  },

  // Total section
  totalSection: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    backgroundColor: "rgba(255, 255, 255, 0.02)",
    borderTopWidth: 1,
    borderTopColor: "rgba(255, 255, 255, 0.06)",
  },

  // Due date warning
  dueDateWarning: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "rgba(239, 68, 68, 0.1)",
    padding: 12,
    borderRadius: 10,
    marginTop: 16,
  },

  // Refresh button
  refreshButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
    borderRadius: 12,
    padding: 14,
    marginTop: 20,
  },
  refreshButtonPressed: {
    backgroundColor: "rgba(255, 255, 255, 0.08)",
  },

  // Processing indicator
  processingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    backgroundColor: "rgba(245, 158, 11, 0.08)",
    borderRadius: 10,
    padding: 14,
    marginTop: 16,
  },
});
