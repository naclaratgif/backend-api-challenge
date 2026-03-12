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

test.group('Purchase', () => {
  test('deve criar uma compra com um produto e quantidade informada', async ({ assert }) => {
    const client = new ApiClient('http://localhost:3333')
    const token = await loginAsAdmin()

    const product = await client.post('/api/products').bearerToken(token).json({
      name: 'Mouse Gamer',
      amount: 10000,
    })

    const response = await client.post('/api/purchases').json({
      name: 'Cliente Teste',
      email: 'cliente@teste.com',
      cardNumber: '5569000000006063',
      cvv: '010',
      productId: product.body().id,
      quantity: 2,
    })

    assert.equal(response.status(), 201)
    assert.equal(response.body().transaction.amount, 20000)
    assert.lengthOf(response.body().transaction.products, 1)
    assert.equal(response.body().transaction.products[0].quantity, 2)
  })
})
