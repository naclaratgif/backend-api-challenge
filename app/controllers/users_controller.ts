import { HttpContext } from '@adonisjs/core/http'
import User from '#models/user'
import { USER_ROLES } from '#constants/user_roles'
import { createUserValidator, updateUserValidator } from '#validators/user_validator'

export default class UsersController {
  private serialize(user: User) {
    return {
      id: user.id,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }
  }

  async index({ auth, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const users = await User.query().orderBy('id', 'asc')
    return response.json(users.map((user) => this.serialize(user)))
  }

  async store({ auth, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const payload = await (request as any).validateUsing(createUserValidator)

    const existingUser = await User.findBy('email', payload.email)
    if (existingUser) {
      return response.status(409).json({ error: 'Email já cadastrado' })
    }

    const user = await User.create({
      ...payload,
      role: payload.role || USER_ROLES.USER,
    })
    return response.status(201).json(this.serialize(user))
  }

  async show({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const user = await User.find(params.id)
    if (!user) {
      return response.status(404).json({ error: 'Usuário não encontrado' })
    }

    return response.json(this.serialize(user))
  }

  async update({ auth, params, request, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const user = await User.find(params.id)
    if (!user) {
      return response.status(404).json({ error: 'Usuário não encontrado' })
    }

    const payload = await (request as any).validateUsing(updateUserValidator)

    if (payload.email && payload.email !== user.email) {
      const existingUser = await User.findBy('email', payload.email)
      if (existingUser) {
        return response.status(409).json({ error: 'Email já cadastrado' })
      }
    }

    user.merge(payload)
    await user.save()

    return response.json(this.serialize(user))
  }

  async destroy({ auth, params, response }: HttpContext) {
    await auth.authenticateUsing(['api'])
    const user = await User.find(params.id)
    if (!user) {
      return response.status(404).json({ error: 'Usuário não encontrado' })
    }

    await user.delete()
    return response.json({ message: 'Usuário removido com sucesso' })
  }
}
