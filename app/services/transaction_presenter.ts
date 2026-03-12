import Transaction from '#models/transaction'

export default class TransactionPresenter {
  static make(transaction: Transaction) {
    return {
      id: transaction.id,
      status: transaction.status,
      amount: transaction.amount,
      externalId: transaction.externalId,
      cardLastNumbers: transaction.cardLastNumbers,
      gateway: transaction.gateway
        ? {
            id: transaction.gateway.id,
            name: transaction.gateway.name,
          }
        : null,
      client: transaction.client
        ? {
            id: transaction.client.id,
            name: transaction.client.name,
            email: transaction.client.email,
          }
        : null,
      products: transaction.transactionProducts.map((transactionProduct) => ({
        id: transactionProduct.product.id,
        name: transactionProduct.product.name,
        amount: transactionProduct.product.amount,
        quantity: transactionProduct.quantity,
        total: transactionProduct.product.amount * transactionProduct.quantity,
      })),
      createdAt: transaction.createdAt,
      updatedAt: transaction.updatedAt,
    }
  }
}
