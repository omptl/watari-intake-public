const RESET_LINK_TTL_MINUTES = 60

export interface ResetToken {
  token: string
  createdAt: number
}

/** True while a password reset link can still be used. */
export function isResetLinkValid(reset: ResetToken, now: number = Date.now()): boolean {
  return now - reset.createdAt < RESET_LINK_TTL_MINUTES * 60
}
