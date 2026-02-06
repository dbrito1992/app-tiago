// import { schema } from "../../../src/lib";
// //import * as yup from "yup"

// // Schema base para cartão de crédito
// const cardSchema = {
//   cardNumber: yup.string().test("cardNumber", "Cartão inválido", (value, context) => {
//     const { paymentMethod } = context.parent;
//     if (paymentMethod !== "card") return true;
//     if (!value) return false;
//     try {
//       return !!schema.cardNumber().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   cardName: yup.string().test("cardName", "Nome de Cartão inválido", (value, context) => {
//     const { paymentMethod } = context.parent;
//     if (paymentMethod !== "card") return true;
//     return !!(value && value.length >= 3);
//   }),
//   expiryDate: yup.string().test("expiryDate", "Data inválida", (value, context) => {
//     const { paymentMethod } = context.parent;
//     if (paymentMethod !== "card") return true;
//     if (!value) return false;
//     try {
//       return !!schema.cardExpiry().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   cvv: yup.string().test("cvv", "CVV é obrigatório", (value, context) => {
//     const { paymentMethod } = context.parent;
//     if (paymentMethod !== "card") return true;
//     if (!value) return false;
//     try {
//       return !!schema.cardCvv().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   installmentCount: yup.mixed().test("installmentCount", "Parcelamento é obrigatório", (value, context) => {
//     const { paymentMethod } = context.parent;
//     if (paymentMethod !== "card") return true;
//     return value !== undefined && value !== null && value !== "";
//   }),
// };

// // Schema para PIX - não precisa de validação específica
// // pois usa os mesmos dados do pagador (payerInfo)
// const pixSchema = {};

// // Schema para dados do pagador externo
// const payerSchema = {
//   payerName: yup.string().test("payerName", "Nome do pagador é obrigatório", (value) => {
//     return !!(value && value.length >= 3);
//   }),
//   payerEmail: yup.string().test("payerEmail", "E-mail inválido", (value) => {
//     if (!value) return false;
//     try {
//       return !!schema.email().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   payerDocument: yup.string().test("payerDocument", "CPF/CNPJ inválido", (value) => {
//     if (!value) return false;
//     try {
//       return !!schema.cpfCnpj().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   payerPhone: yup.string().test("payerPhone", "Celular inválido", (value) => {
//     if (!value) return false;
//     try {
//       return !!schema.phone().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   payerCep: yup.string().test("payerCep", "CEP inválido", (value) => {
//     if (!value) return false;
//     try {
//       return !!schema.cep().validateSync(value);
//     } catch {
//       return false;
//     }
//   }),
//   payerNumber: yup.string().test("payerNumber", "Número é obrigatório", (value) => {
//     return !!(value && value.length >= 1);
//   }),
//   payerComplement: yup.string().optional().nullable(),
//   payerStreet: yup.string().optional().nullable(),
//   payerNeighborhood: yup.string().optional().nullable(),
//   payerCity: yup.string().optional().nullable(),
//   payerState: yup.string().optional().nullable(),
// };

// /**
//  * Gera o schema de pagamento dinamicamente baseado no tipo de pagador
//  * @param payerType - "self" usa dados do usuário logado, "other" requer preenchimento dos dados do pagador
//  */
// export function createPaymentSchema(payerType: "self" | "other" = "self", isFree?: boolean) {
//   if(isFree) {
//     return undefined
//   }

//   const baseSchema = {
//     ...cardSchema,
//     ...pixSchema,
//   };

//   // Se for "other", inclui validação dos campos do pagador
//   if (payerType === "other") {
//     return yup.object({
//       ...baseSchema,
//       ...payerSchema,
//     });
//   }

//   // Se for "self", não precisa validar os campos do pagador
//   return yup.object(baseSchema);
// }

