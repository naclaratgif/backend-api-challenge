import Gateway1Service from '#services/gateway1_service'
import Gateway2Service from '#services/gateway2_service'
import { GATEWAY_NAMES } from '#constants/gateway_names'
import type { PaymentGatewayContract } from '#services/payment_gateway_contract'

export default class GatewayFactory {
  private readonly gateways: Record<string, PaymentGatewayContract> = {
    [GATEWAY_NAMES.GATEWAY_ONE]: new Gateway1Service(),
    [GATEWAY_NAMES.GATEWAY_TWO]: new Gateway2Service(),
  }

  make(gatewayName: string) {
    return this.gateways[gatewayName] || null
  }
}
