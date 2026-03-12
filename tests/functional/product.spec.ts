import { test } from '@japa/runner'
import { ApiClient } from '@japa/api-client'

async function loginAsAdmin() {
  const client = new ApiClient('http://localhost:3333')
  const loginResponse = await client.post('/api/auth/login').json({
    email: 'admin@betalent.tech',
    password: 'password123',
  })

  return loginResponse.body().token as string
}

test.group('Products', () => {
  test('deve criar um produto autenticado', async ({ assert }) => {
    const client = new ApiClient('http://localhost:3333')
    const token = await loginAsAdmin()

    const response = await client.post('/api/products').bearerToken(token).json({
      name: 'Notebook Pro',
      amount: 150000,
    })

    assert.equal(response.status(), 201)
    assert.equal(response.body().name, 'Notebook Pro')
  })

  test('deve bloquear acesso sem token', async ({ assert }) => {
    const client = new ApiClient('http://localhost:3333')

    const response = await client.get('/api/products')

    assert.equal(response.status(), 401)
  })
})
