export interface PaymentGatewayRequest {
  amount: number
  name: string
  email: string
  cardNumber: string
  cvv: string
}

export interface PaymentGatewayResponse {
  success: boolean
  externalId?: string
  error?: string
}

export interface ChargebackGatewayResponse {
  success: boolean
  error?: string
}

export interface PaymentGatewayContract {
  processPayment(payload: PaymentGatewayRequest): Promise<PaymentGatewayResponse>
  processChargeback(externalId: string): Promise<ChargebackGatewayResponse>
}
