/**
 * Tipos TypeScript para os dados de pagamento
 */

export interface CreditCardCheckoutData {
  creditCardHolderName: string;
  creditCardNumber: string;
  creditCardExpiryMonth: string;
  creditCardExpiryYear: string;
  creditCardCCV: string;
  remoteIp: string;
  paymentInstallmentCount: number
  PaymentBillingType: number;
}

export interface PayerData {
  creditCardHolderInfoName: string;
  creditCardHolderInfoEmail: string;
  creditCardHolderInfoCpfCnpj: string;
  creditCardHolderInfoPostalCode: string;
  creditCardHolderInfoAddressNumber: string;
  creditCardHolderInfoAddressComplement: string;
  creditCardHolderInfoPhone: string;
  creditCardHolderInfoMobilePhone: string;
}

export interface CheckoutPayload {
  cartOrder: {
    cartGuid: string;
    usuarioId?: number;
  };
  couponCode?: string;
  checkout: Partial<CreditCardCheckoutData & PayerData> & {
    pixHolderCpfCnpj?: string;
  };
}

export interface CheckoutResponse {
  success?: boolean;
  message?: string;
  data?: any;
  
  // Resposta PIX
  paymentId?: string;
  paymentStatus?: number;
  subscriptionStatus?: number;
  invoiceUrl?: string;
  pixQrCode?: string;
  pixQrCodeImage?: string; // Base64 da imagem do QR Code
  billingType?: number;
  
  // Resposta Cartão
  transactionId?: string;
  authorizationCode?: string;
}

export interface PaymentFormData {
  paymentMethod: "card" | "pix";
  payerType: "self" | "other";
  
  // Dados do cartão
  cardNumber?: string;
  cardName?: string;
  expiryDate?: string;
  cvv?: string;
  installmentCount?: number;
  
  // Dados do PIX
  pixHolderCpfCnpj?: string;
  
  // Dados do pagador (quando payerType === "other")
  payerName?: string;
  payerEmail?: string;
  payerDocument?: string;
  payerPhone?: string;
  payerCep?: string;
  payerNumber?: string;
  payerComplement?: string;
}
