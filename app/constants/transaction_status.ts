export const TRANSACTION_STATUS = {
  PENDING: 'pending',
  APPROVED: 'approved',
  FAILED: 'failed',
  REFUNDED: 'refunded',
} as const

export type TransactionStatus = typeof TRANSACTION_STATUS[keyof typeof TRANSACTION_STATUS]
