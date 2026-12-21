const formatter = new Intl.NumberFormat('fr-FR', { maximumFractionDigits: 0 })

/** Formats an integer MAD amount, e.g. 1299 -> "1 299 MAD". */
export function formatMAD(amount: number) {
  return `${formatter.format(amount).replace(/\u202f|\u00a0/g, '\u00a0')}\u00a0MAD`
}

export function pluralize(count: number, singular: string, plural: string) {
  return `${count} ${count > 1 ? plural : singular}`
}
