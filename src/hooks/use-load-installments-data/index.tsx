import { client } from "../../../src/client";
import { useCart, useAuthQuery } from "../../../src/lib";

export function useInstallmentsFeeSummary({ installmentCount, paymentMethod }: { installmentCount: 1 | 2 | 3 | 4 | 5 | 6, paymentMethod?: string }) {
    const { cartGuid } = useCart()
    return useAuthQuery({
        queryKey: ["installment-fee-summary", cartGuid, installmentCount, paymentMethod],
        queryFn: async () => {
            const response = await client({
                url: `/billing/order/preview/installment-fee-by-value`,
                method: "get",
                body: {
                    params: {
                        installmentCount: paymentMethod === "pix" ? 1 : installmentCount,
                        cartGuid: cartGuid as string,
                        isPix: paymentMethod === "pix"
                    }
                }
            });
            return response || null;
        },
    });
}

