import { HttpContext } from '@adonisjs/core/http'
import { loginValidator } from '#validators/login_validator'
import User from '#models/user'

export default class AuthController {
  async login({ request, response }: HttpContext) {
    const payload = await (request as any).validateUsing(loginValidator)

    try {
      const user = await User.verifyCredentials(payload.email, payload.password)
      const accessToken = await User.accessTokens.create(user)

      return response.json({
        message: 'Login realizado com sucesso',
        token: accessToken.value?.release(),
        user: {
          id: user.id,
          email: user.email,
          role: user.role,
        },
      })
    } catch {
      return response.status(401).json({ error: 'Credenciais inválidas' })
    }
  }

  async logout({ auth, response }: HttpContext) {
    const user = (await auth.authenticateUsing(['api'])) as User & {
      currentAccessToken: { identifier: string | number | bigint }
    }

    await User.accessTokens.delete(user as any, user.currentAccessToken.identifier)

    return response.json({ message: 'Logout realizado com sucesso' })
  }
}
