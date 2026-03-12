export const USER_ROLES = {
  ADMIN: 'ADMIN',
  MANAGER: 'MANAGER',
  FINANCE: 'FINANCE',
  USER: 'USER',
} as const

export type UserRole = (typeof USER_ROLES)[keyof typeof USER_ROLES]
