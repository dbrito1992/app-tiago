import { client, SubscriptionPlanOrderHistoryResponse } from "../../../src/client";
import { useAuth, useAuthQuery } from "../../../src/lib";

export function useSubscriptionHistory() {
  const { user } = useAuth();

  const { data, isFetching, refetch, isRefetching } = useAuthQuery({
    queryKey: ["subscription-history"],
    queryFn: async () => {
      if (!user?.id) return [];

      const response = await client({
        url: `/billing/subscriptionplans/order/internal/history/paginated/${user.id}`,
        method: "get",
      });

      return response?.items || response?.item || [];
    },
    enabled: !!user?.id,
    refetchOnMount: "always",
  });

  return {
    subscriptions: data as SubscriptionPlanOrderHistoryResponse[] | undefined,
    isFetching,
    refetch,
    isRefetching,
  };
}
