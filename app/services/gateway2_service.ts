import axios, { AxiosInstance } from 'axios'
import env from '#start/env'
import type {
  ChargebackGatewayResponse,
  PaymentGatewayContract,
  PaymentGatewayRequest,
  PaymentGatewayResponse,
} from '#services/payment_gateway_contract'

const CREDENTIALS = {
  token: 'tk_f2198cc671b5289fa856',
  secret: '3d15e8ed6131446ea7e3456728b1211f',
} as const

export default class Gateway2Service implements PaymentGatewayContract {
  private api: AxiosInstance

  constructor() {
    this.api = axios.create({
      baseURL: env.get('GATEWAY_2_URL') as string,
      timeout: 10000,
      headers: {
        'Gateway-Auth-Token': CREDENTIALS.token,
        'Gateway-Auth-Secret': CREDENTIALS.secret,
      },
    })
  }

  async processPayment(payload: PaymentGatewayRequest): Promise<PaymentGatewayResponse> {
    try {
      const response = await this.api.post('/transacoes', {
        valor: payload.amount,
        nome: payload.name,
        email: payload.email,
        numeroCartao: payload.cardNumber,
        cvv: payload.cvv,
      })

      return {
        success: true,
        externalId: String(response.data.id ?? response.data.transacaoId),
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Falha no Gateway 2',
      }
    }
  }

  async processChargeback(externalId: string): Promise<ChargebackGatewayResponse> {
    try {
      await this.api.post('/transacoes/reembolso', {
        id: externalId,
      })

      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Falha no reembolso no Gateway 2',
      }
    }
  }
}
