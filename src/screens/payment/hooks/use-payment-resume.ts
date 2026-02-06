import { useMemo, useState, useCallback, useEffect, useRef } from "react";

import { client, PaymentConfigInfoResponse } from "../../../../src/client";
import { useCart, useFormByRef, useRouter, useAuthQuery } from "../../../../src/lib";

import type { PaymentRouteParams } from "./use-payment-submit";

const DEBOUNCE_DELAY = 300;

export function usePaymentResume() {
  const { cart, cartGuid } = useCart();
  const router = useRouter();
  const values = useFormByRef("payment", (state) => state?.values);
  const [refetchKey, setRefetchKey] = useState(0);

  const params = (router.params as PaymentRouteParams) || {};
  const subPlanId = params.plan?.id;

  const cartItemsHash = useMemo(() => {
    if (!cart?.cartItems?.length) return "empty";
    return cart.cartItems
      .map((item) => `${item.guid}:${item.quantity}`)
      .sort()
      .join("-");
  }, [cart?.cartItems]);

  const effectiveCartGuid = subPlanId ? undefined : cartGuid || undefined;

  const couponCode = values?.couponCode;
  const paymentMethod = values?.paymentMethod;
  const installmentCount = values?.installmentCount || 1;

  const isPix = paymentMethod === "pix";

  const enabled = !!(effectiveCartGuid || subPlanId);

  const forceRefetch = useCallback(() => {
    setRefetchKey((prev) => prev + 1);
  }, []);

  const paramsHash = useMemo(
    () =>
      JSON.stringify({
        cartItemsHash,
        couponCode,
        paymentMethod,
        installmentCount,
        isPix,
        subPlanId,
      }),
    [cartItemsHash, couponCode, paymentMethod, installmentCount, isPix, subPlanId]
  );

  const prevParamsHashRef = useRef(paramsHash);
  const debounceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isFetchingRef = useRef(false);

  const query = useAuthQuery({
    queryKey: [
      "payment-config",
      cartItemsHash,
      couponCode,
      paymentMethod,
      installmentCount,
      isPix,
      subPlanId,
      refetchKey,
    ],
    queryFn: async () => {
      console.log("[payment]: PAYLOAD", {
        isPix,
        cartGuid: effectiveCartGuid,
        couponCode,
        subPlanId,
        installmentCount,
      })
      const response = await client({
        url: "/billing/order/payment-config",
        method: "get",
        body: {
          params: {
            isPix,
            cartGuid: effectiveCartGuid,
            couponCode,
            subPlanId,
            installmentCount,
          },
        },
      });

      console.log("[payment]: RESPONSE",response)

      return response?.item;
    },
    enabled,
  });

  // Atualiza ref de fetching baseado no estado da query
  useEffect(() => {
    isFetchingRef.current = query.isFetching;
  }, [query.isFetching]);

  // Debounce que monitora mudanças nos parâmetros
  useEffect(() => {
    // Se os parâmetros mudaram
    if (paramsHash !== prevParamsHashRef.current) {
      // Limpa timer anterior se existir
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      // Cria novo timer com debounce
      debounceTimerRef.current = setTimeout(() => {
        // Só dispara se não estiver carregando
        if (!isFetchingRef.current) {
          forceRefetch();
        }
        prevParamsHashRef.current = paramsHash;
      }, DEBOUNCE_DELAY);
    }

    // Cleanup
    return () => {
      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }
    };
  }, [paramsHash, forceRefetch]);

  return {
    ...query,
    forceRefetch,
  };
}
