export function formatStringToNumber(value: string): string {
  return value.replace(/\D/g, '')
}
