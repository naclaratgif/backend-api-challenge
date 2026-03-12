import { test } from '@japa/runner'
import { ApiClient } from '@japa/api-client'

test.group('Auth', () => {
  test('deve fazer login com sucesso e retornar token', async ({ assert }) => {
    const client = new ApiClient('http://localhost:3333')

    const response = await client.post('/api/auth/login').json({
      email: 'admin@betalent.tech',
      password: 'password123',
    })

    assert.equal(response.status(), 200)
    assert.exists(response.body().token)
    assert.equal(response.body().user.role, 'ADMIN')
  })

  test('deve falhar com credenciais inválidas', async ({ assert }) => {
    const client = new ApiClient('http://localhost:3333')

    const response = await client.post('/api/auth/login').json({
      email: 'admin@betalent.tech',
      password: 'senha-errada',
    })

    assert.equal(response.status(), 401)
  })
})
