import vine from '@vinejs/vine'

export const purchaseValidator = vine.compile(
  vine.object({
    name: vine.string().trim().minLength(3),
    email: vine.string().email(),
    cardNumber: vine.string().trim().regex(/^\d{16}$/),
    cvv: vine.string().minLength(3).maxLength(4),
    productId: vine.number().positive(),
    quantity: vine.number().min(1),
  })
)
