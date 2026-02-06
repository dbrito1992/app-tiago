import { client, OrderResponse } from "../../../src/client";
import { useAuthQuery } from "../../../src/lib";

export function useMyOrders() {
  const { data, isFetching, refetch, isRefetching } = useAuthQuery({
    queryKey: ["my-orders"],
    queryFn: async () => {

      const response = await client({
        url: "/billing/order/me",
        method: "get",
      });

      return response?.items || response?.item || [];
    },
  });

  return {
    orders: data as OrderResponse[] | undefined,
    isFetching,
    refetch,
    isRefetching,
  };
}
