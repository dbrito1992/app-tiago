import type { MaskType } from "../types";

/**
 * Padrões de máscara predefinidos
 * O caractere "#" representa um dígito numérico
 */
export const MASK_PATTERNS: Record<MaskType, string> = {
  cpf: "###.###.###-##",
  phone: "(##) #####-####",
  cep: "#####-###",
  date: "##/##/####",
  creditCard: "#### #### #### ####",
  expiryDate: "##/##",
  custom: "",
};

/**
 * Tipos de teclado recomendados para cada máscara
 * Todos os tipos de máscara usam teclado numérico (number-pad) para garantir
 * que apenas números possam ser inseridos
 */
export const MASK_KEYBOARD_TYPES: Record<MaskType, "number-pad" | "default"> = {
  cpf: "number-pad",
  phone: "number-pad",
  cep: "number-pad",
  date: "number-pad",
  creditCard: "number-pad",
  expiryDate: "number-pad",
  custom: "number-pad",
};
