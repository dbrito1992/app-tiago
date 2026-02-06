/**
 * Configurações centralizadas de status de pedidos
 * Usado em: my-orders, subscription-history, pending-orders-modal
 */

export interface OrderStatusConfig {
  label: string;
  color: string;
  icon: string;
}

/**
 * Configuração de status por número (statusNumber do backend)
 */
export const ORDER_STATUS_BY_NUMBER: Record<number, OrderStatusConfig> = {
  0: { label: "Aguardando Pagamento", color: "#f59e0b", icon: "time" },
  1: { label: "Pago", color: "#22c55e", icon: "checkmark-circle" },
  2: { label: "Vencido", color: "#ef4444", icon: "warning" },
  3: { label: "Reembolsado", color: "#8b5cf6", icon: "refresh-circle" },
  4: { label: "Falha no Pagamento", color: "#ef4444", icon: "close-circle" },
  5: { label: "Cancelado", color: "#71717a", icon: "close-circle" },
  6: { label: "Chargeback Solicitado", color: "#ec4899", icon: "alert-circle" },
  7: { label: "Em Disputa", color: "#f97316", icon: "alert" },
  8: { label: "Aguardando Reversão", color: "#78716c", icon: "hourglass" },
  9: { label: "Pagamento Excluído", color: "#64748b", icon: "trash" },
  10: { label: "Período de Teste", color: "#3b82f6", icon: "flask" },
};

/**
 * Configuração de status por texto (status string do backend)
 */
export const ORDER_STATUS_BY_TEXT: Record<string, OrderStatusConfig> = {
  pending: { label: "Pendente", color: "#f59e0b", icon: "time-outline" },
  paid: { label: "Pago", color: "#22c55e", icon: "checkmark-circle" },
  confirmed: { label: "Confirmado", color: "#22c55e", icon: "checkmark-circle" },
  cancelled: { label: "Cancelado", color: "#ef4444", icon: "close-circle" },
  refunded: { label: "Reembolsado", color: "#8b5cf6", icon: "arrow-undo" },
  processing: { label: "Processando", color: "#3b82f6", icon: "sync" },
};

/**
 * Configuração de status de assinatura por nome
 */
export const SUBSCRIPTION_STATUS_BY_NAME: Record<string, OrderStatusConfig> = {
  ACTIVE: { label: "Ativa", color: "#4CAF50", icon: "checkmark-circle" },
  PENDING: { label: "Pendente", color: "#FFC107", icon: "time" },
  CANCELED: { label: "Cancelada", color: "#9E9E9E", icon: "close-circle" },
  EXPIRED: { label: "Expirada", color: "#607D8B", icon: "alert-circle" },
  OVERDUE: { label: "Vencido", color: "#FF5722", icon: "warning" },
  PAID: { label: "Pago", color: "#4CAF50", icon: "checkmark-circle" },
  TRIAL: { label: "Período de Teste", color: "#2196F3", icon: "flask" },
};

/** Config padrão quando status não é encontrado */
const DEFAULT_STATUS_CONFIG: OrderStatusConfig = { 
  label: "Em análise", 
  color: "#71717a", 
  icon: "help-circle-outline" 
};

/**
 * Obtém a configuração de status baseado no statusNumber ou texto
 * Prioriza statusNumber se disponível
 */
export function getOrderStatusConfig(
  statusNumber?: number, 
  statusText?: string
): OrderStatusConfig {
  // Prioriza statusNumber
  if (statusNumber !== undefined && ORDER_STATUS_BY_NUMBER[statusNumber]) {
    return ORDER_STATUS_BY_NUMBER[statusNumber];
  }
  
  // Fallback para texto do status
  if (statusText) {
    const normalizedStatus = statusText.toLowerCase();
    if (ORDER_STATUS_BY_TEXT[normalizedStatus]) {
      return ORDER_STATUS_BY_TEXT[normalizedStatus];
    }
    // Retorna com o texto original se não encontrar
    return { ...DEFAULT_STATUS_CONFIG, label: statusText };
  }
  
  return DEFAULT_STATUS_CONFIG;
}

/**
 * Obtém a configuração de status de assinatura
 */
export function getSubscriptionStatusConfig(
  orderStatus?: number,
  statusName?: string
): OrderStatusConfig {
  // Prioriza orderStatus (número)
  if (orderStatus !== undefined && ORDER_STATUS_BY_NUMBER[orderStatus]) {
    return ORDER_STATUS_BY_NUMBER[orderStatus];
  }
  
  // Fallback para statusName
  if (statusName) {
    const normalizedStatus = statusName.toUpperCase().replace(/\s+/g, "_");
    if (SUBSCRIPTION_STATUS_BY_NAME[normalizedStatus]) {
      return SUBSCRIPTION_STATUS_BY_NAME[normalizedStatus];
    }
    return { ...DEFAULT_STATUS_CONFIG, label: statusName };
  }
  
  return ORDER_STATUS_BY_NUMBER[0]; // Aguardando Pagamento como padrão
}
