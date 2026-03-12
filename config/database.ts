import env from '#start/env'
import { defineConfig } from '@adonisjs/lucid'

const dbConfig = defineConfig({
  connection: 'mysql',
  connections: {
    mysql: {
      client: 'mysql2',
      connection: {
        host: env.get('DB_HOST') as string,
        port: env.get('DB_PORT') as number,
        user: env.get('DB_USER') as string,
        password: env.get('DB_PASSWORD') as string,
        database: env.get('DB_DATABASE') as string,
      },
      migrations: {
        naturalSort: true,
      },
      healthCheck: false,
      debug: false,
    },
  },
})

export default dbConfig
