import axios, { AxiosInstance } from 'axios'
import env from '#start/env'
import type {
  ChargebackGatewayResponse,
  PaymentGatewayContract,
  PaymentGatewayRequest,
  PaymentGatewayResponse,
} from '#services/payment_gateway_contract'

const CREDENTIALS = {
  email: 'dev@betalent.tech',
  token: 'FEC9BB078BF338F464F96B48089EB498',
} as const

export default class Gateway1Service implements PaymentGatewayContract {
  private api: AxiosInstance
  private bearerToken: string | null = null

  constructor() {
    this.api = axios.create({
      baseURL: env.get('GATEWAY_1_URL') as string,
      timeout: 10000,
    })
  }

  private async authenticate() {
    const response = await this.api.post('/login', CREDENTIALS)
    this.bearerToken = response.data.token
  }

  private async withAuthRetry<T>(callback: () => Promise<T>) {
    try {
      if (!this.bearerToken) {
        await this.authenticate()
      }

      return await callback()
    } catch (error: any) {
      if (error.response?.status === 401) {
        this.bearerToken = null
        await this.authenticate()
        return callback()
      }

      throw error
    }
  }

  async processPayment(payload: PaymentGatewayRequest): Promise<PaymentGatewayResponse> {
    try {
      const response = await this.withAuthRetry(() =>
        this.api.post(
          '/transactions',
          {
            amount: payload.amount,
            name: payload.name,
            email: payload.email,
            cardNumber: payload.cardNumber,
            cvv: payload.cvv,
          },
          {
            headers: {
              Authorization: `Bearer ${this.bearerToken}`,
            },
          }
        )
      )

      return {
        success: true,
        externalId: String(response.data.id ?? response.data.transactionId),
      }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Falha no Gateway 1',
      }
    }
  }

  async processChargeback(externalId: string): Promise<ChargebackGatewayResponse> {
    try {
      await this.withAuthRetry(() =>
        this.api.post(
          `/transactions/${externalId}/charge_back`,
          {},
          {
            headers: {
              Authorization: `Bearer ${this.bearerToken}`,
            },
          }
        )
      )

      return { success: true }
    } catch (error: any) {
      return {
        success: false,
        error: error.response?.data?.message || error.message || 'Falha no reembolso no Gateway 1',
      }
    }
  }
}
