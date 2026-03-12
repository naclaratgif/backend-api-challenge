import 'reflect-metadata'
import { prettyPrintError } from '@adonisjs/core'
import { IgnitorFactory } from '@adonisjs/core/factories/core/ignitor'
import appConfig from '#config/app'
import authConfig from '#config/auth'
import dbConfig from '#config/database'
import bodyparserConfig from '#config/bodyparser'

const APP_ROOT = new URL('./', import.meta.url)

const rcFileContents = {
  typescript: true,
  preloads: [() => import('#start/routes'), () => import('#start/kernel')],
  providers: [
    () => import('./providers/AppProvider.js'),
    () => import('@adonisjs/lucid/database_provider'),
    () => import('@adonisjs/auth/auth_provider'),
    () => import('@adonisjs/core/providers/vinejs_provider'),
  ],
}

new IgnitorFactory()
  .withCoreConfig()
  .withCoreProviders()
  .merge({
    config: {
      app: appConfig,
      auth: authConfig,
      bodyparser: bodyparserConfig,
      database: dbConfig,
      validator: {},
    },
    rcFileContents,
  })
  .create(APP_ROOT, { importer: (fileUrl) => import(fileUrl) })
  .tap((app) => {
    process.on('SIGTERM', () => void app.terminate())
    process.on('SIGINT', () => void app.terminate())
  })
  .httpServer()
  .start()
  .catch((error) => {
    process.exitCode = 1
    prettyPrintError(error)
  })
