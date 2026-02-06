/**
 * Remove a máscara de um valor, retornando apenas os dígitos
 * @param value - Valor com máscara
 * @returns Valor sem máscara (apenas dígitos)
 * 
 * @example
 * removeMask("123.456.789-01") // "12345678901"
 * removeMask("(11) 99999-8888") // "11999998888"
 */
export function removeMask(value: string): string {
  if (!value) return "";
  return value.replace(/\D/g, "");
}
