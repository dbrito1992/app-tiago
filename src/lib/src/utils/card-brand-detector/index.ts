/**
 * Tipos de bandeiras de cartão suportadas
 */
export type CardBrand = "visa" | "mastercard" | "amex" | "discover" | "diners" | "jcb" | "elo" | "hipercard" | null;

/**
 * Configuração de cores e estilos para cada bandeira
 */
export interface CardBrandConfig {
  name: string;
  frontColor: string;
  backColor: string;
  gradient?: {
    colors: string[];
    start?: { x: number; y: number };
    end?: { x: number; y: number };
  };
}

/**
 * Configurações de estilo para cada bandeira
 */
export const cardBrandConfigs: Record<Exclude<CardBrand, null>, CardBrandConfig> = {
  visa: {
    name: "VISA",
    frontColor: "#1a1f71",
    backColor: "#1434cb",
    gradient: {
      colors: ["#1a1f71", "#1434cb"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  mastercard: {
    name: "MASTERCARD",
    frontColor: "#eb001b",
    backColor: "#f79e1b",
    gradient: {
      colors: ["#eb001b", "#f79e1b"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  amex: {
    name: "AMEX",
    frontColor: "#006fcf",
    backColor: "#006fcf",
    gradient: {
      colors: ["#006fcf", "#012169"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  discover: {
    name: "DISCOVER",
    frontColor: "#ff6000",
    backColor: "#ff6000",
    gradient: {
      colors: ["#ff6000", "#ff8c00"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  diners: {
    name: "DINERS",
    frontColor: "#0079be",
    backColor: "#0079be",
    gradient: {
      colors: ["#0079be", "#005a8b"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  jcb: {
    name: "JCB",
    frontColor: "#0066cc",
    backColor: "#0066cc",
    gradient: {
      colors: ["#0066cc", "#003d7a"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  elo: {
    name: "ELO",
    frontColor: "#ffcb05",
    backColor: "#ff6b00",
    gradient: {
      colors: ["#ffcb05", "#ff6b00"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
  hipercard: {
    name: "HIPERCARD",
    frontColor: "#d52b1e",
    backColor: "#d52b1e",
    gradient: {
      colors: ["#d52b1e", "#a01d14"],
      start: { x: 0, y: 0 },
      end: { x: 1, y: 1 },
    },
  },
};

/**
 * Padrões regex para identificar bandeiras de cartão
 * Baseado nos padrões IIN (Issuer Identification Number)
 */
const cardBrandRegexes: Record<Exclude<CardBrand, null>, RegExp> = {
  // Visa: começa com 4, 13 ou 16 dígitos
  visa: /^4[0-9]{0,15}$/,
  
  // Mastercard: 51-55 ou 2221-2720 (novos intervalos)
  mastercard: /^(?:5[1-5][0-9]{0,14}|(?:222[1-9]|22[3-9][0-9]|2[3-6][0-9]{2}|27[0-1][0-9]|2720)[0-9]{0,12})$/,
  
  // American Express: começa com 34 ou 37, 15 dígitos
  amex: /^3[47][0-9]{0,13}$/,
  
  // Discover: começa com 6011 ou 65, 16 dígitos
  discover: /^6(?:011|5[0-9]{2})[0-9]{0,12}$/,
  
  // Diners Club: começa com 300-305, 36 ou 38, 14 dígitos
  diners: /^3(?:0[0-5]|[68][0-9])[0-9]{0,11}$/,
  
  // JCB: começa com 2131, 1800 ou 35xx
  jcb: /^(?:2131|1800|35[0-9]{2})[0-9]{0,11}$/,
  
  // Elo: principais prefixos brasileiros
  elo: /^(?:4011[78]|431274|438935|451416|457393|457631|457632|504175|627780|636297|636368|65003[1-9]|65005[0-9]|65040[5-9]|6504[1-9][0-9]|6505[0-9]{2}|506699|509[0-9]{3})[0-9]{0,10}$/,
  
  // Hipercard: começa com 38 ou 60
  hipercard: /^(?:38|60)[0-9]{0,14}$/,
};

/**
 * Identifica a bandeira do cartão baseado no número digitado
 * @param cardNumber - Número do cartão (pode conter espaços)
 * @returns A bandeira identificada ou null se não for reconhecida
 */
export function detectCardBrand(cardNumber: string): CardBrand {
  // Remove espaços e caracteres não numéricos
  const cleaned = cardNumber.replace(/\s/g, "").replace(/\D/g, "");
  
  // Se não houver dígitos, retorna null
  if (!cleaned.length) {
    return null;
  }
  
  // Testa cada regex na ordem de prioridade
  // Ordem importante: Elo e Hipercard antes de Discover (que também começa com 6)
  const priorityOrder: Array<Exclude<CardBrand, null>> = [
    "elo",
    "hipercard",
    "visa",
    "mastercard",
    "amex",
    "discover",
    "diners",
    "jcb",
  ];
  
  for (const brand of priorityOrder) {
    if (cardBrandRegexes[brand].test(cleaned)) {
      return brand;
    }
  }
  
  return null;
}

/**
 * Obtém a configuração de estilo para uma bandeira específica
 * @param brand - A bandeira do cartão
 * @returns A configuração de estilo ou configuração padrão
 */
export function getCardBrandConfig(brand: CardBrand): CardBrandConfig | null {
  if (!brand) {
    return null;
  }
  return cardBrandConfigs[brand];
}
