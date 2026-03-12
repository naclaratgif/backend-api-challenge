import Client from '#models/client'
import Product from '#models/product'
import Transaction from '#models/transaction'
import TransactionProduct from '#models/transaction_product'
import { TRANSACTION_STATUS } from '#constants/transaction_status'

export interface PurchaseInput {
  name: string
  email: string
  cardNumber: string
  cvv: string
  productId: number
  quantity: number
}

export default class PurchaseService {
  async getProduct(productId: number) {
    const product = await Product.find(productId)
    if (!product) {
      throw new Error('Produto não encontrado')
    }

    return product
  }

  calculateTotalAmount(product: Product, quantity: number) {
    return product.amount * quantity
  }

  async findOrCreateClient(name: string, email: string) {
    const client = await Client.firstOrCreate({ email }, { name, email })

    if (client.name !== name) {
      client.name = name
      await client.save()
    }

    return client
  }

  async createPendingTransaction(clientId: number, amount: number, cardNumber: string) {
    return Transaction.create({
      clientId,
      amount,
      status: TRANSACTION_STATUS.PENDING,
      cardLastNumbers: cardNumber.slice(-4),
    })
  }

  async attachProduct(transactionId: number, productId: number, quantity: number) {
    await TransactionProduct.create({
      transactionId,
      productId,
      quantity,
    })
  }

  async loadTransactionGraph(transaction: Transaction) {
    await transaction.load('client')
    await transaction.load('gateway')
    await transaction.load('transactionProducts', (query) => {
      query.preload('product')
    })
  }
}
