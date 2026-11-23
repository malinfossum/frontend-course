// Norwegian kroner, whole numbers: "89 kr". The browser formats it; no library.
const formatter = new Intl.NumberFormat('nb-NO', {
  style: 'currency',
  currency: 'NOK',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

export function money(kr: number): string {
  return formatter.format(kr)
}
