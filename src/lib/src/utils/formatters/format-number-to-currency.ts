type CurrencyOptions = {
  local?: string;
  currency?: string;
  icon?: string;
};

export function formatNumberToCurrency(
  money?: number | string,
  noIcon?: boolean,
  options?: CurrencyOptions,
): string {
  if(!money) {
    return ""
  }
  
  return Number(money)
    .toLocaleString(options?.local || 'pt-BR', {
      minimumFractionDigits: 2,
      style: 'currency',
      currency: options?.currency || 'BRL',
    })
    .replaceAll(noIcon ? options?.icon || 'R$' : '', '')
}

export function formatNumberToCurrencyISO(
  money: number | string,
  noIcon?: boolean,
  options?: CurrencyOptions,
): string {
  return Number(money)
    .toLocaleString(options?.local || 'pt-BR', {
      minimumFractionDigits: 2,
      style: 'currency',
      currency: options?.currency || 'BRL',
      currencyDisplay: 'code', 
    })
    .replace(noIcon ? options?.icon || 'R$' : '', '') 
}
