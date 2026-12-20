const NET_DAYS = 30

/** The invoice due date shown on the invoice page and in reminder emails. */
export function dueDate(issuedAtIso: string): string {
  const issued = new Date(issuedAtIso)
  const due = new Date(issued)
  due.setDate(issued.getDate() + NET_DAYS)
  return due.toISOString().slice(0, 10)
}
