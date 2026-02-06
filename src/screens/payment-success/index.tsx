import React from "react";
import { useRoute } from "@react-navigation/native";
import { CheckoutResponse } from "../../../src/client";
import { PixSuccess } from "./pix";
import { CreditCardSuccess } from "./creditCard";

type PaymentSuccessRouteParams = CheckoutResponse & {
  method: "pix" | "card" | "creditCard";
  qrCodeImage?: string;
  qrCode?: string;
  total?: number;
};

export function PaymentSuccessScreen() {
  const route = useRoute();
  const params = (route.params as PaymentSuccessRouteParams) || {};
  const { method, ...checkoutData } = params;

  // Verifica se é PIX pelo method ou pela presença de dados PIX
  const isPix = method === "pix" || 
    !!(checkoutData as any)?.pixQrCode || 
    !!(checkoutData as any)?.pixQrCodeImage;

  if (isPix) {
    return (
      <PixSuccess
        qrCodeImage={params.qrCodeImage}
        qrCode={params.qrCode}
        total={params.total}
        checkoutData={checkoutData as CheckoutResponse}
      />
    );
  }

  return <CreditCardSuccess checkoutData={checkoutData as CheckoutResponse} />;
}
