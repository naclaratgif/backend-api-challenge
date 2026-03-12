# BeTalent Back-end Challenge

API RESTful para gerenciamento de pagamentos multi-gateway, construída com AdonisJS, MySQL e Docker Compose.

## Escopo implementado

O projeto foi mantido em uma base de nível estágio/júnior, próxima dos níveis 1 e 2 do desafio:

- compra pública com `productId` e `quantity`
- valor calculado no back-end
- autenticação nos gateways externos
- fallback entre gateways por ordem de prioridade
- autenticação simples por Bearer Token nas rotas privadas
- CRUD de usuários
- CRUD de produtos
- listagem e detalhe de clientes
- listagem e detalhe de transações
- reembolso de transação
- Docker Compose com aplicação, MySQL e mocks dos gateways
- testes funcionais com Japa

## Observação sobre escopo

Para manter a solução simples e organizada, não implementei regras avançadas de autorização por perfil. O campo `role` existe no usuário para manter compatibilidade com o modelo pedido no desafio, mas o foco desta entrega ficou no fluxo principal de autenticação, produtos, compra, transação e integração com gateways.

## Stack

- Node.js 20
- AdonisJS 6
- MySQL 8
- Lucid ORM
- VineJS
- Japa
- Docker Compose

## Banco de dados

Tabelas principais:

- `users`
- `gateways`
- `clients`
- `products`
- `transactions`
- `transaction_products`
- `auth_access_tokens`

## Como rodar com Docker

1. Copie o ambiente:

```bash
cp .env.example .env
```

2. Suba os serviços:

```bash
docker compose up --build
```

3. A API ficará disponível em:

```text
http://localhost:3333
```

Os gateways mockados ficarão disponíveis em:

- `http://localhost:3001`
- `http://localhost:3002`

## Como rodar sem Docker

1. Instale as dependências:

```bash
npm install
```

2. Configure o `.env`:

```bash
cp .env.example .env
```

3. Suba MySQL e o mock dos gateways.

4. Rode as migrations e seeders:

```bash
npm run migration:run
npm run seed
```

5. Inicie a aplicação:

```bash
npm start
```

## Usuários seedados

- `admin@betalent.tech` / `password123`
- `user@betalent.tech` / `password123`

## Rotas

### Públicas

#### `POST /api/auth/login`

```json
{
  "email": "admin@betalent.tech",
  "password": "password123"
}
```

#### `POST /api/purchases`

```json
{
  "name": "Ana Clara",
  "email": "ana@email.com",
  "cardNumber": "5569000000006063",
  "cvv": "010",
  "productId": 1,
  "quantity": 2
}
```

### Privadas

Use o token retornado no login:

```text
Authorization: Bearer <token>
```

#### Auth

- `POST /api/auth/logout`

#### Usuários

- `GET /api/users`
- `POST /api/users`
- `GET /api/users/:id`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

#### Produtos

- `GET /api/products`
- `POST /api/products`
- `GET /api/products/:id`
- `PUT /api/products/:id`
- `DELETE /api/products/:id`

#### Gateways

- `GET /api/gateways`
- `PUT /api/gateways/:id/status`
- `PUT /api/gateways/:id/priority`

#### Clientes

- `GET /api/clients`
- `GET /api/clients/:id`

#### Transações

- `GET /api/transactions`
- `GET /api/transactions/:id`
- `POST /api/transactions/:id/chargeback`

## Roteiro rápido de validação

Um avaliador pode testar o fluxo principal nesta ordem:

1. Subir os serviços:

```bash
cp .env.example .env
docker compose up -d mysql gateways-mock
npm run migration:run
npm run seed
npm start
```

2. Fazer login:

```bash
curl -X POST http://localhost:3333/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@betalent.tech","password":"password123"}'
```

3. Copiar o token retornado e criar um produto:

```bash
curl -X POST http://localhost:3333/api/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer SEU_TOKEN" \
  -d '{"name":"Mouse Gamer","amount":10000}'
```

4. Fazer uma compra pública:

```bash
curl -X POST http://localhost:3333/api/purchases \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana Clara","email":"ana@email.com","cardNumber":"5569000000006063","cvv":"010","productId":1,"quantity":2}'
```

5. Listar transações:

```bash
curl -X GET http://localhost:3333/api/transactions \
  -H "Authorization: Bearer SEU_TOKEN"
```

6. Reembolsar uma transação:

```bash
curl -X POST http://localhost:3333/api/transactions/1/chargeback \
  -H "Authorization: Bearer SEU_TOKEN"
```

7. Encerrar os containers quando terminar:

```bash
docker compose down
```

Observação:

- O comando usado para subir a aplicação neste projeto é `npm start`.
- O `id` do produto e o `id` da transação devem ser ajustados conforme o retorno da API.

## Testes

Os testes funcionais assumem a API rodando em `http://localhost:3333`.

```bash
npm test
```

## Decisões de implementação

- O valor da compra nunca vem pronto do cliente.
- Apenas um produto é enviado por compra, com quantidade calculada no back-end.
- Somente os últimos 4 dígitos do cartão são persistidos.
- A integração com gateways fica concentrada em uma camada de serviço simples.

## Pendências assumidas

- A validação por roles foi mantida fora do fluxo para não aumentar o escopo além de uma entrega júnior.
- A compra foi simplificada para um produto por requisição, mantendo a estrutura preparada para relacionar produto e transação no banco.
