import { HttpContext } from '@adonisjs/core/http'
import GatewayService from '#services/gateway_service'
import PurchaseService from '#services/purchase_service'
import TransactionPresenter from '#services/transaction_presenter'
import { purchaseValidator } from '#validators/purchase_validator'

export default class PurchaseController {
  private purchaseService = new PurchaseService()
  private gatewayService = new GatewayService()

  async store({ request, response }: HttpContext) {
    const payload = await (request as any).validateUsing(purchaseValidator)

    try {
      const product = await this.purchaseService.getProduct(payload.productId)
      const amount = this.purchaseService.calculateTotalAmount(product, payload.quantity)
      const client = await this.purchaseService.findOrCreateClient(payload.name, payload.email)
      const transaction = await this.purchaseService.createPendingTransaction(
        client.id,
        amount,
        payload.cardNumber
      )

      await this.purchaseService.attachProduct(transaction.id, payload.productId, payload.quantity)

      const paymentResult = await this.gatewayService.processPayment(
        {
          amount,
          name: payload.name,
          email: payload.email,
          cardNumber: payload.cardNumber,
          cvv: payload.cvv,
        },
        transaction
      )

      await this.purchaseService.loadTransactionGraph(transaction)

      if (paymentResult.success) {
        return response.status(201).json({
          message: 'Compra realizada com sucesso',
          transaction: TransactionPresenter.make(transaction),
        })
      }

      return response.status(422).json({
        message: 'Falha ao processar pagamento',
        error: paymentResult.error,
        transaction: TransactionPresenter.make(transaction),
      })
    } catch (error: any) {
      return response.status(404).json({
        error: error.message || 'Não foi possível processar a compra',
      })
    }
  }
}
