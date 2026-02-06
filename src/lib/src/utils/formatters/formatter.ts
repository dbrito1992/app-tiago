import { formatNumberToCurrency, formatNumberToCurrencyISO } from "./format-number-to-currency";
import { formatStringToNumber } from "./format-string-to-number";
import { formatStringToUrl } from "./format-string-to-url";
import { removeDigits } from "./remove-digits";
import { formatPhone, unformatPhone } from "./format-phone";

export const formatter = {
  string: {
    formatStringToUrl,
    formatStringToNumber,
    removeDigits,
    formatDisplayToDate: formatDateForApi
  },
  number: {
    formatNumberToCurrency,
    formatNumberToCurrencyISO,
  },
  phone: {
    format: formatPhone,
    unformat: unformatPhone,
  },
  date: {
    toDateDisplay: formatDateForDisplay,
  }
};

function formatDateForDisplay(isoDate?: string): string {
  if (!isoDate) return "";
  try {
    const date = new Date(isoDate);
    const day = String(date.getDate()).padStart(2, "0");
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return "";
  }
}

function formatDateForApi(displayDate: string): string {
  if (!displayDate || displayDate.length !== 10) return "";
  const [day, month, year] = displayDate.split("/");
  return new Date(`${year}-${month}-${day}T02:00:00.000Z`).toISOString();
}


// Exemplos de uso:
// formatter.number.formatNumberToCurrency(10) // R$ 10,00
// formatter.string.formatStringToNumber("TIAGO 2910") // 2910
// formatter.string.removeDigits("TIAGO 2910") // TIAGO
// formatter.string.formatStringToUrl("Tiago Dias Maciel") // tiago-dias-maciel
// formatter.phone.format("43984960360") // (43) 98496-0360
