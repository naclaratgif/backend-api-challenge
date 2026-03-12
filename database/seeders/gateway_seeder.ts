import { BaseSeeder } from '@adonisjs/lucid/seeders'
import Gateway from '#models/gateway'
import { GATEWAY_NAMES } from '#constants/gateway_names'

export default class extends BaseSeeder {
  async run() {
    await Gateway.updateOrCreateMany('name', [
      {
        name: GATEWAY_NAMES.GATEWAY_ONE,
        isActive: true,
        priority: 1,
      },
      {
        name: GATEWAY_NAMES.GATEWAY_TWO,
        isActive: true,
        priority: 2,
      },
    ])
  }
}
