export interface Coupon {
  code: string
  percentOff: number
}

/** Applies a percentage coupon to an amount in cents. */
export function applyCoupon(amountCents: number, coupon: Coupon | null): number {
  if (!coupon) return amountCents
  return Math.round(amountCents * (1 - coupon.percentOff / 100))
}
