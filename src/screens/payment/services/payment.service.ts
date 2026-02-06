/**
 * Serviço responsável por processar pagamentos
 * Centraliza toda a lógica de checkout e formatação de dados
 */

import { CheckoutResponseResultDto, client } from "../../../../src/client";
import type { 
  CreditCardCheckoutData, 
  CheckoutPayload, 
  CheckoutResponse 
} from "../types/payment.types";
import { createToast } from "../../../../src/lib";

/**
 * Remove todos os caracteres não numéricos de uma string
 */
function cleanNumericString(value: string | undefined): string {
  if (!value) return "";
  return value.replace(/\D/g, "");
}

/**
 * Formata os dados do cartão de crédito para o formato esperado pela API
 */
export function formatCreditCardData(formData: any): CreditCardCheckoutData {
  // Extrai mês e ano da data de validade (formato MM/AA)
  const expiryParts = formData.expiryDate?.split("/") || [];
  const expiryMonth = expiryParts[0] || "";
  const expiryYear = expiryParts[1] ? `20${expiryParts[1]}` : "";

  return {
    creditCardHolderName: formData.cardName || "",
    creditCardNumber: cleanNumericString(formData.cardNumber),
    creditCardExpiryMonth: expiryMonth,
    creditCardExpiryYear: expiryYear,
    creditCardCCV: formData.cvv || "",
    remoteIp: "::1", // IP do cliente (pode ser obtido dinamicamente se necessário)
    paymentInstallmentCount: formData.installmentCount || 1,
    PaymentBillingType: 3, // 3 = Cartão de crédito
  };
}

/**
 * Formata os dados do pagador para o formato esperado pela API
 * Se payerType for "self", usa os dados do usuário logado
 * Se payerType for "other", usa os dados preenchidos no formulário
 */
export function formatPayerData(formData: any, user: any): Record<string, any> {
  const payerType = formData.payerType || "self";

  if (payerType === "self") {
    // Usa dados do usuário logado
    return {
      creditCardHolderInfoName: user?.nome || user?.firstName || "",
      creditCardHolderInfoEmail: user?.email || user?.emailAddress || "",
      creditCardHolderInfoCpfCnpj: cleanNumericString(user?.cpf),
      creditCardHolderInfoPostalCode: cleanNumericString(user?.address?.cep || user?.address?.zipCode),
      creditCardHolderInfoAddressNumber: user?.address?.numero || "",
      creditCardHolderInfoAddressComplement: user?.address?.complemento || "",
      creditCardHolderInfoPhone: cleanNumericString(user?.phone),
      creditCardHolderInfoMobilePhone: cleanNumericString(user?.phone),
    };
  } else {
    // Usa dados preenchidos no formulário
    return {
      creditCardHolderInfoName: formData.payerName || "",
      creditCardHolderInfoEmail: formData.payerEmail || "",
      creditCardHolderInfoCpfCnpj: cleanNumericString(formData.payerDocument),
      creditCardHolderInfoPostalCode: cleanNumericString(formData.payerCep),
      creditCardHolderInfoAddressNumber: formData.payerNumber || "",
      creditCardHolderInfoAddressComplement: formData.payerComplement || "",
      creditCardHolderInfoPhone: cleanNumericString(formData.payerPhone),
      creditCardHolderInfoMobilePhone: cleanNumericString(formData.payerPhone),
    };
  }
}

/**
 * Monta o payload completo de checkout com cartão de crédito
 */
export function buildCreditCardCheckoutPayload(
  formData: any,
  cartGuid: string,
  user: any
): CheckoutPayload {
  const cardData = formatCreditCardData(formData);
  const payerData = formatPayerData(formData, user);

  return {
    cartOrder: {
      cartGuid,
    },
    couponCode: formData?.couponCode,
    checkout: {
      ...cardData,
      ...payerData,
    },
  };
}

type CreditCardCheckoutParams = {
  formData: any;
  cartGuid: string;
  user: any;
};

/**
 * Processa o checkout com cartão de crédito
 */
export async function processCreditCardCheckout({
  formData,
  cartGuid,
  user,
}: CreditCardCheckoutParams): Promise<CheckoutResponseResultDto["result"] | null> {
  const payload = buildCreditCardCheckoutPayload(formData, cartGuid, user);

  const response = await client({
    url: "/billing/order/cart/checkout",
    method: "post",
    body: {
      requestBody: payload,
    },
  });

  if(!response.result) {
    createToast({message: "Erro ao processo pagamento", status: "error"})
    return null
  }

  return response.result;
}

type PixCheckoutParams = {
  formData: any;
  cartGuid: string;
  user: any;
};

/**
 * Processa o checkout com PIX
 */
export async function processPixCheckout({
  formData,
  cartGuid,
  user,
}: PixCheckoutParams): Promise<CheckoutResponseResultDto["result"] | null> {
  const payerType = formData.payerType || "self";
  
  let customerData;
  if (payerType === "self") {
    customerData = {
      customerName: user?.nome || user?.firstName || "",
      customerCpfCnpj: cleanNumericString(user?.cpf),
      customerEmail: user?.email || user?.emailAddress || "",
      customerPhone: cleanNumericString(user?.phone),
      customerPostalCode: cleanNumericString(user?.address?.cep || user?.address?.zipCode),
      customerCity: user?.address?.localidade || user?.address?.city || "",
      customerState: user?.address?.uf || user?.address?.state || "",
      customerStreet: user?.address?.logradouro || user?.address?.street || "",
      customerNumber: user?.address?.numero || user?.address?.number || "",
    };
  } else {
    // Usa dados preenchidos no formulário
    customerData = {
      customerName: formData.payerName || "",
      customerCpfCnpj: cleanNumericString(formData.payerDocument || formData.pixHolderCpfCnpj),
      customerEmail: formData.payerEmail || "",
      customerPhone: cleanNumericString(formData.payerPhone),
      customerPostalCode: cleanNumericString(formData.payerCep),
      customerCity: formData.payerCity || "",
      customerState: formData.payerState || "",
      customerStreet: formData.payerStreet || "",
      customerNumber: formData.payerNumber || "",
    };
  }

  const payload = {
    cartOrder: {
      cartGuid,
    },
    couponCode: formData?.couponCode,
    checkout: {
      ...customerData,
      PaymentBillingType: 2,
    },
  };

  const response = await client({
    url: "/billing/order/cart/checkout",
    method: "post",
    body: {
      requestBody: payload,
    },
  });

  if(!response.result) {
    createToast({message: "Erro ao processo pagamento", status: "error"})
    return null
  }

  return response.result;
}

type CheckoutParams = {
  formData: any;
  cartGuid: string;
  user: any;
};

/**
 * Processa o checkout baseado no método de pagamento selecionado
 */
export async function processCheckout({
  formData,
  cartGuid,
  user,
}: CheckoutParams): Promise<CheckoutResponseResultDto["result"] | null> {
  const paymentMethod = formData.paymentMethod;

  if (paymentMethod === "card") {
    return processCreditCardCheckout({ formData, cartGuid, user });
  } else if (paymentMethod === "pix") {
    return processPixCheckout({ formData, cartGuid, user });
  }

  throw new Error("Método de pagamento inválido");
}

type SubscriptionCheckoutParams = {
  formData: any;
  planId: number;
  user: any;
};

/**
 * Processa o checkout de assinatura de plano
 */
export async function processSubscriptionCheckout({
  formData,
  planId,
  user,
}: SubscriptionCheckoutParams): Promise<CheckoutResponseResultDto["result"] | null> {
  const cardData = formatCreditCardData(formData);
  const payerData = formatPayerData(formData, user);

  const payload = {
    couponCode: formData?.couponCode,
    checkout: {
      ...cardData,
      ...payerData,
      // Dados do cliente para a assinatura
      customerName: payerData.creditCardHolderInfoName,
      customerEmail: payerData.creditCardHolderInfoEmail,
      customerPostalCode: payerData.creditCardHolderInfoPostalCode,
      customerNumber: payerData.creditCardHolderInfoAddressNumber,
      customerComplement: payerData.creditCardHolderInfoAddressComplement,
      customerPhone: payerData.creditCardHolderInfoPhone,
    },
    subscriptionPlanOrder: {
      subscriptionPlanId: planId,
    },
  };

  const response = await client({
    url: "/billing/subscriptionplans/checkout",
    method: "post",
    body: {
      requestBody: payload,
    },
  });

  if (!response?.result && !(response as any)?.paymentId) {
    createToast({ message: "Erro ao processar assinatura", status: "error" });
    return null;
  }

  return response?.result || (response as any);
}

type UpdateCreditCardParams = {
  formData: any;
  user: any;
};

/**
 * Atualiza os dados do cartão de crédito da assinatura
 */
export async function updateCreditCard({
  formData,
  user,
}: UpdateCreditCardParams): Promise<any> {
  const payerType = formData.payerType || "self";

  // Extrai dados do cartão
  const expiryParts = formData.expiryDate?.split("/") || [];
  const expiryMonth = expiryParts[0] || "";
  const expiryYear = expiryParts[1] || "";

  // Dados do titular baseado no payerType
  let holderData;
  if (payerType === "self") {
    holderData = {
      HolderInfoName: user?.nome || user?.firstName || "",
      HolderInfoEmail: user?.email || user?.emailAddress || "",
      HolderInfoCpfCnpj: cleanNumericString(user?.cpf),
      HolderInfoPostalCode: cleanNumericString(user?.address?.cep || user?.address?.zipCode),
      HolderInfoAddressNumber: user?.address?.numero || "",
      HolderInfoAddressComplement: user?.address?.complemento || "",
      HolderInfoPhone: cleanNumericString(user?.phone),
      HolderInfoMobilePhone: cleanNumericString(user?.phone),
    };
  } else {
    holderData = {
      HolderInfoName: formData.payerName || "",
      HolderInfoEmail: formData.payerEmail || "",
      HolderInfoCpfCnpj: cleanNumericString(formData.payerDocument),
      HolderInfoPostalCode: cleanNumericString(formData.payerCep),
      HolderInfoAddressNumber: formData.payerNumber || "",
      HolderInfoAddressComplement: formData.payerComplement || "",
      HolderInfoPhone: cleanNumericString(formData.payerPhone),
      HolderInfoMobilePhone: cleanNumericString(formData.payerPhone),
    };
  }

  const payload = {
    Number: cleanNumericString(formData.cardNumber),
    ExpiryMonth: expiryMonth,
    ExpiryYear: expiryYear,
    CCV: formData.cvv || "",
    HolderName: formData.cardName || "",
    RemoteIp: "::1",
    ...holderData,
  };

  const response = await client({
    url: "/billing/subscriptionplans/order/credit-card",
    method: "put",
    body: {
      requestBody: payload as any,
    },
  });

  if (!response?.success && response?.success !== undefined) {
    createToast({ message: response?.message || "Erro ao atualizar cartão", status: "error" });
    return null;
  }

  return response;
}
