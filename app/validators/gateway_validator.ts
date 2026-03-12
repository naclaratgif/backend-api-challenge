import vine from '@vinejs/vine'

export const updateGatewayStatusValidator = vine.compile(
  vine.object({
    is_active: vine.boolean(),
  })
)

export const updateGatewayPriorityValidator = vine.compile(
  vine.object({
    priority: vine.number().min(1),
  })
)
