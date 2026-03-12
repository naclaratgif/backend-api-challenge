import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import { USER_ROLES } from '#constants/user_roles'

export default class extends BaseSeeder {
  async run() {
    await User.updateOrCreateMany('email', [
      {
        email: 'admin@betalent.tech',
        password: 'password123',
        role: USER_ROLES.ADMIN,
      },
      {
        email: 'user@betalent.tech',
        password: 'password123',
        role: USER_ROLES.USER,
      },
    ])
  }
}
