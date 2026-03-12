import { HttpContext } from '@adonisjs/core/http'
import Gateway from '#models/gateway'
import {
  updateGatewayPriorityValidator,
  updateGatewayStatusValidator,
} from '#validators/gateway_validator'

export default class GatewaysController {
  async index({ auth, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const gateways = await Gateway.query().orderBy('priority', 'asc')
    return response.json(gateways)
  }

  async updateStatus({ auth, params, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const gateway = await Gateway.find(params.id)
    if (!gateway) {
      return response.status(404).json({ error: 'Gateway não encontrado' })
    }

    const payload = await (request as any).validateUsing(updateGatewayStatusValidator)
    gateway.isActive = payload.is_active
    await gateway.save()

    return response.json(gateway)
  }

  async updatePriority({ auth, params, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const gateway = await Gateway.find(params.id)
    if (!gateway) {
      return response.status(404).json({ error: 'Gateway não encontrado' })
    }

    const payload = await (request as any).validateUsing(updateGatewayPriorityValidator)
    gateway.priority = payload.priority
    await gateway.save()

    return response.json(gateway)
  }
}
