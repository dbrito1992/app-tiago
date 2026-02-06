/**
 * Formata um número de telefone para o padrão brasileiro
 * @param phone - Número de telefone (pode conter ou não formatação)
 * @returns Telefone formatado: (XX) XXXXX-XXXX ou (XX) XXXX-XXXX
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.length === 11) {
    // Celular: (XX) XXXXX-XXXX
    return cleaned.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  } else if (cleaned.length === 10) {
    // Fixo: (XX) XXXX-XXXX
    return cleaned.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  }
  
  return phone;
}

/**
 * Remove a formatação de um telefone, retornando apenas os dígitos
 * @param phone - Telefone formatado ou não
 * @returns Apenas os dígitos do telefone
 */
export function unformatPhone(phone: string): string {
  return phone.replace(/\D/g, '');
}
