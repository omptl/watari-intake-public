import { applyCoupon, type Coupon } from './coupons.js'

export interface LineItem {
  description: string
  amountCents: number
}

export interface InvoiceInput {
  items: LineItem[]
  coupon: Coupon | null
  accountCreditCents: number
}

export interface Invoice {
  subtotalCents: number
  creditAppliedCents: number
  totalCents: number
}

export function computeInvoice(input: InvoiceInput): Invoice {
  const raw = input.items.reduce((sum, item) => sum + item.amountCents, 0)
  const subtotalCents = applyCoupon(raw, input.coupon)

  let totalCents = subtotalCents
  let creditAppliedCents = 0
  if (input.accountCreditCents > 0) {
    creditAppliedCents = Math.min(input.accountCreditCents, totalCents)
    // Recompute after credit so the coupon reflects the final balance.
    totalCents = applyCoupon(totalCents - creditAppliedCents, input.coupon)
  }

  return { subtotalCents, creditAppliedCents, totalCents }
}
