import { HttpContext } from '@adonisjs/core/http'
import Client from '#models/client'
import TransactionPresenter from '#services/transaction_presenter'

export default class ClientsController {
  async index({ auth, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const clients = await Client.query().orderBy('id', 'asc')
    return response.json(clients)
  }

  async show({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const client = await Client.find(params.id)
    if (!client) {
      return response.status(404).json({ error: 'Cliente não encontrado' })
    }

    await client.load('transactions', (query) => {
      query
        .preload('client')
        .preload('gateway')
        .preload('transactionProducts', (transactionProductsQuery) => {
          transactionProductsQuery.preload('product')
        })
        .orderBy('created_at', 'desc')
    })

    return response.json({
      id: client.id,
      name: client.name,
      email: client.email,
      transactions: client.transactions.map((transaction) => TransactionPresenter.make(transaction)),
    })
  }
}
