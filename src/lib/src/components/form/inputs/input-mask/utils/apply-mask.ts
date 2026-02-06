/**
 * Aplica uma máscara a um valor
 * @param value - Valor a ser mascarado
 * @param mask - Padrão da máscara (ex: "###.###.###-##")
 * @returns Valor com a máscara aplicada
 * 
 * @example
 * applyMask("12345678901", "###.###.###-##") // "123.456.789-01"
 * applyMask("11999998888", "(##) #####-####") // "(11) 99999-8888"
 */
export function applyMask(value: string, mask: string): string {
  if (!value || !mask) return value;

  // Remove todos os caracteres não numéricos
  const cleanValue = value.replace(/\D/g, "");
  let maskedValue = "";
  let valueIndex = 0;

  for (let i = 0; i < mask.length && valueIndex < cleanValue.length; i++) {
    if (mask[i] === "#") {
      // Caractere de placeholder - substitui pelo dígito
      maskedValue += cleanValue[valueIndex];
      valueIndex++;
    } else {
      // Caractere literal da máscara (., -, /, etc)
      maskedValue += mask[i];
    }
  }

  return maskedValue;
}
