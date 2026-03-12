import 'dotenv/config'

const required = {
  APP_KEY: process.env.APP_KEY || 'app-key-for-dev',
  PORT: Number(process.env.PORT || 3333),
  HOST: process.env.HOST || '0.0.0.0',
  NODE_ENV: process.env.NODE_ENV || 'development',
  DB_CONNECTION: process.env.DB_CONNECTION || 'mysql',
  DB_HOST: process.env.DB_HOST || '127.0.0.1',
  DB_PORT: Number(process.env.DB_PORT || 3306),
  DB_USER: process.env.DB_USER || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || 'root',
  DB_DATABASE: process.env.DB_DATABASE || 'be_talent',
  GATEWAY_1_URL: process.env.GATEWAY_1_URL || 'http://localhost:3001',
  GATEWAY_2_URL: process.env.GATEWAY_2_URL || 'http://localhost:3002',
} as const

const env = {
  get<Key extends keyof typeof required>(key: Key) {
    return required[key]
  },
}

export default env
