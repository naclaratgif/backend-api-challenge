import router from '@adonisjs/core/services/router'

const AuthController = () => import('#controllers/auth_controller')
const PurchaseController = () => import('#controllers/purchase_controller')
const UsersController = () => import('#controllers/users_controller')
const ProductsController = () => import('#controllers/products_controller')
const GatewaysController = () => import('#controllers/gateways_controller')
const ClientsController = () => import('#controllers/clients_controller')
const TransactionsController = () => import('#controllers/transactions_controller')

// Rotas Públicas
router.post('/api/auth/login', [AuthController, 'login'])
router.post('/api/purchases', [PurchaseController, 'store'])

// Rotas Privadas
router
  .group(() => {
    router.post('/api/auth/logout', [AuthController, 'logout'])

    router.get('/api/users', [UsersController, 'index'])
    router.post('/api/users', [UsersController, 'store'])
    router.get('/api/users/:id', [UsersController, 'show'])
    router.put('/api/users/:id', [UsersController, 'update'])
    router.delete('/api/users/:id', [UsersController, 'destroy'])

    router.get('/api/products', [ProductsController, 'index'])
    router.post('/api/products', [ProductsController, 'store'])
    router.get('/api/products/:id', [ProductsController, 'show'])
    router.put('/api/products/:id', [ProductsController, 'update'])
    router.delete('/api/products/:id', [ProductsController, 'destroy'])

    router.get('/api/gateways', [GatewaysController, 'index'])
    router.put('/api/gateways/:id/status', [GatewaysController, 'updateStatus'])
    router.put('/api/gateways/:id/priority', [GatewaysController, 'updatePriority'])

    router.get('/api/clients', [ClientsController, 'index'])
    router.get('/api/clients/:id', [ClientsController, 'show'])

    router.get('/api/transactions', [TransactionsController, 'index'])
    router.get('/api/transactions/:id', [TransactionsController, 'show'])
    router.post('/api/transactions/:id/chargeback', [TransactionsController, 'chargeback'])
  })
