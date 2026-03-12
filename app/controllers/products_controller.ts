import { HttpContext } from '@adonisjs/core/http'
import Product from '#models/product'
import { createProductValidator, updateProductValidator } from '#validators/product_validator'

export default class ProductsController {
  async index({ auth, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const products = await Product.query().orderBy('id', 'asc')
    return response.json(products)
  }

  async store({ auth, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const payload = await (request as any).validateUsing(createProductValidator)
    const product = await Product.create(payload)

    return response.status(201).json(product)
  }

  async show({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const product = await Product.find(params.id)
    if (!product) {
      return response.status(404).json({ error: 'Produto não encontrado' })
    }

    return response.json(product)
  }

  async update({ auth, params, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const product = await Product.find(params.id)
    if (!product) {
      return response.status(404).json({ error: 'Produto não encontrado' })
    }

    const payload = await (request as any).validateUsing(updateProductValidator)
    product.merge(payload)
    await product.save()

    return response.json(product)
  }

  async destroy({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const product = await Product.find(params.id)
    if (!product) {
      return response.status(404).json({ error: 'Produto não encontrado' })
    }

    await product.delete()
    return response.json({ message: 'Produto removido com sucesso' })
  }
}
