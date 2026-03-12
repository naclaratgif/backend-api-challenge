import { HttpContext } from '@adonisjs/core/http'
import Transaction from '#models/transaction'
import GatewayService from '#services/gateway_service'
import TransactionPresenter from '#services/transaction_presenter'
import { TRANSACTION_STATUS } from '#constants/transaction_status'

export default class TransactionsController {
  async index({ auth, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const transactions = await Transaction.query()
      .preload('client')
      .preload('gateway')
      .preload('transactionProducts', (query) => {
        query.preload('product')
      })
      .orderBy('created_at', 'desc')

    return response.json(transactions.map((transaction) => TransactionPresenter.make(transaction)))
  }

  async show({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const transaction = await Transaction.find(params.id)
    if (!transaction) {
      return response.status(404).json({ error: 'Transação não encontrada' })
    }

    await transaction.load('client')
    await transaction.load('gateway')
    await transaction.load('transactionProducts', (query) => {
      query.preload('product')
    })

    return response.json(TransactionPresenter.make(transaction))
  }

  async chargeback({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])

    const transaction = await Transaction.find(params.id)
    if (!transaction) {
      return response.status(404).json({ error: 'Transação não encontrada' })
    }

    if (transaction.status === TRANSACTION_STATUS.REFUNDED) {
      return response.status(422).json({ error: 'Transação já foi reembolsada' })
    }

    if (transaction.status !== TRANSACTION_STATUS.APPROVED) {
      return response.status(422).json({ error: 'Somente transações aprovadas podem ser reembolsadas' })
    }

    const gatewayService = new GatewayService()
    const result = await gatewayService.processChargeback(transaction)

    if (!result.success) {
      return response.status(422).json({
        error: result.error || 'Falha ao processar reembolso',
      })
    }

    await transaction.load('client')
    await transaction.load('gateway')
    await transaction.load('transactionProducts', (query) => {
      query.preload('product')
    })

    return response.json({
      message: 'Reembolso realizado com sucesso',
      transaction: TransactionPresenter.make(transaction),
    })
  }
}
