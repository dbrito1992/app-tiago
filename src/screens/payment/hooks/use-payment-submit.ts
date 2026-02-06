import {
  processCheckout,
  updateCreditCard,
  processSubscriptionCheckout,
} from "../services/payment.service";
import { showPaymentError } from "../utils/error-handler";
import type { PaymentFormData } from "../types/payment.types";

import { toast, useAuth, useCart, useRouter } from "../../../../src/lib";
import { CheckoutResponse, SubscriptionPlanResponse } from "../../../../src/client";

export type PaymentRouteParams = {
  paymentType?: "cart" | "plan" | "creditCardUpdate";
  plan?: SubscriptionPlanResponse;
};

export function usePaymentSubmit() {
  const router = useRouter();
  const { cartGuid, resetCart } = useCart();
  const { user, refreshToken, loadUser } = useAuth();

  const params = (router.params as PaymentRouteParams) || {};
  const paymentType = params?.paymentType || "cart";

  const plan = params.plan;

  const isPlanPayment = paymentType === "plan" && plan?.id;
  const isCreditCardUpdate = paymentType === "creditCardUpdate";

  async function handleSubmit(formData: PaymentFormData) {
    try {
      let response;

      if (isCreditCardUpdate) {
        response = await updateCreditCard({ formData, user });

        if (!response) {
          showPaymentError(response);
          return;
        }

        toast.success("Cartão atualizado com sucesso!");

        router.replace("subscription-history" as any);
        return;
      }

      if (isPlanPayment) {
        response = await processSubscriptionCheckout({
          formData,
          planId: plan.id as number,
          user,
        });
      } else {
        if (!cartGuid) {
          toast.error("Carrinho não encontrado. Por favor, tente novamente.");
          return;
        }

        response = await processCheckout({ formData, cartGuid, user });
      }

      if (!response) {
        showPaymentError(response);
        return;
      }

      const method = formData.paymentMethod === "pix" ? "pix" : "card";

      toast.success(
        isPlanPayment
          ? "Assinatura realizada com sucesso!"
          : "Pagamento processado com sucesso!",
      );

      if (!isPlanPayment) {
        await resetCart();
      }

      router.replace(
        "payment-success" as any,
        {
          ...response,
          method,
          isSubscription: isPlanPayment,
        } as CheckoutResponse & {
          method: "pix" | "card";
          isSubscription?: boolean;
        },
      );
    } catch (error: any) {
      showPaymentError(error);
    } finally {
      await refreshToken();
      await loadUser();
    }
  }

  return {handleSubmit, isCreditCardUpdate, isPlanPayment, plan }
}
