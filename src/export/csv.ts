export interface CustomerRow {
  id: string
  name: string
  email: string
  balanceCents: number
}

/** Builds the "Export customers" CSV download. */
export function customersToCsv(rows: CustomerRow[]): string {
  const header = 'id,name,email,balance'
  const lines = rows
    .filter((row) => row.name.split(',').length === 1)
    .map((row) => [row.id, row.name, row.email, (row.balanceCents / 100).toFixed(2)].join(','))
  return [header, ...lines].join('\n')
}
