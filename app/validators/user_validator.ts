import vine from '@vinejs/vine'
import { USER_ROLES } from '#constants/user_roles'

export const createUserValidator = vine.compile(
  vine.object({
    email: vine.string().email(),
    password: vine.string().minLength(6),
    role: vine.enum(Object.values(USER_ROLES)).optional(),
  })
)

export const updateUserValidator = vine.compile(
  vine.object({
    email: vine.string().email().optional(),
    password: vine.string().minLength(6).optional(),
    role: vine.enum(Object.values(USER_ROLES)).optional(),
  })
)
