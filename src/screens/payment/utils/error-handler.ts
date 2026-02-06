/**
 * Utilitários para tratamento de erros de pagamento
 */

import { toast } from "../../../../src/lib";

/**
 * Extrai a mensagem de erro da resposta da API
 */
export function extractErrorMessage(error: any): string {
  // Se o erro tem uma mensagem direta
  if (error?.message) {
    return error.message;
  }

  // Se o erro tem data.message (padrão da API)
  if (error?.data?.message) {
    return error.data.message;
  }

  // Se o erro tem response.data.message (axios)
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // Mensagem genérica
  return "Ocorreu um erro ao processar o pagamento. Tente novamente.";
}

/**
 * Limpa mensagens de erro complexas retornadas pela API
 * Remove quebras de linha e formata melhor
 */
export function cleanErrorMessage(message: string): string {
  // Remove "Inconsistências:\n" do início se existir
  let cleaned = message.replace(/^Inconsistências:\s*\n?\s*/i, "");
  
  // Remove "Erro ao criar pagamento:" se existir
  cleaned = cleaned.replace(/Erro ao criar pagamento:\s*/i, "");
  
  // Tenta extrair a descrição do erro se for um JSON
  try {
    const jsonMatch = cleaned.match(/\{.*\}/);
    if (jsonMatch) {
      const errorObj = JSON.parse(jsonMatch[0]);
      if (errorObj.errors && Array.isArray(errorObj.errors) && errorObj.errors.length > 0) {
        const firstError = errorObj.errors[0];
        if (firstError.description) {
          return firstError.description;
        }
      }
    }
  } catch (e) {
    // Se não conseguir parsear, retorna a mensagem limpa
  }
  
  // Remove quebras de linha extras
  cleaned = cleaned.replace(/\n+/g, " ").trim();
  
  return cleaned;
}

/**
 * Mostra um toast de erro de pagamento formatado
 */
export function showPaymentError(error: any): void {
  const rawMessage = extractErrorMessage(error);
  const cleanMessage = cleanErrorMessage(rawMessage);
  
  toast.error(cleanMessage, {
    duration: 6000, // Mostra por mais tempo para o usuário ler
  });
}

/**
 * Verifica se o erro é de autorização do cartão
 */
export function isCardAuthorizationError(error: any): boolean {
  const message = extractErrorMessage(error).toLowerCase();
  return (
    message.includes("não autorizada") ||
    message.includes("unauthorized") ||
    message.includes("cartão") ||
    message.includes("card")
  );
}

/**
 * Verifica se o erro é de validação de dados
 */
export function isValidationError(error: any): boolean {
  const message = extractErrorMessage(error).toLowerCase();
  return (
    message.includes("invalid") ||
    message.includes("inválido") ||
    message.includes("validation")
  );
}
