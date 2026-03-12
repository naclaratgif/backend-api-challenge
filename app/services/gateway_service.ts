import Gateway from '#models/gateway'
import Transaction from '#models/transaction'
import GatewayFactory from '#services/gateway_factory'
import { TRANSACTION_STATUS } from '#constants/transaction_status'
import type {
  ChargebackGatewayResponse,
  PaymentGatewayRequest,
  PaymentGatewayResponse,
} from '#services/payment_gateway_contract'

export default class GatewayService {
  constructor(private factory = new GatewayFactory()) {}

  private async activeGateways() {
    return Gateway.query().where('is_active', true).orderBy('priority', 'asc')
  }

  async processPayment(request: PaymentGatewayRequest, transaction: Transaction): Promise<PaymentGatewayResponse> {
    const gateways = await this.activeGateways()

    if (gateways.length === 0) {
      transaction.status = TRANSACTION_STATUS.FAILED
      await transaction.save()

      return {
        success: false,
        error: 'Nenhum gateway ativo disponível',
      }
    }

    let lastError = 'Todos os gateways falharam ao processar o pagamento'

    for (const gateway of gateways) {
      const provider = this.factory.make(gateway.name)
      if (!provider) {
        lastError = `Gateway ${gateway.name} não suportado`
        continue
      }

      const result = await provider.processPayment(request)
      if (result.success) {
        transaction.gatewayId = gateway.id
        transaction.externalId = result.externalId || null
        transaction.status = TRANSACTION_STATUS.APPROVED
        await transaction.save()
        return result
      }

      lastError = result.error || lastError
    }

    transaction.status = TRANSACTION_STATUS.FAILED
    await transaction.save()

    return {
      success: false,
      error: lastError,
    }
  }

  async processChargeback(transaction: Transaction): Promise<ChargebackGatewayResponse> {
    if (!transaction.gatewayId || !transaction.externalId) {
      return {
        success: false,
        error: 'Transação não possui gateway ou ID externo',
      }
    }

    const gateway = await Gateway.find(transaction.gatewayId)
    if (!gateway) {
      return {
        success: false,
        error: 'Gateway não encontrado',
      }
    }

    const provider = this.factory.make(gateway.name)
    if (!provider) {
      return {
        success: false,
        error: `Gateway ${gateway.name} não suportado`,
      }
    }

    const result = await provider.processChargeback(transaction.externalId)
    if (result.success) {
      transaction.status = TRANSACTION_STATUS.REFUNDED
      await transaction.save()
    }

    return result
  }
}
