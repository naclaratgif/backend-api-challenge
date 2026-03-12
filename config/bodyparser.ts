import { defineConfig } from '@adonisjs/core/bodyparser'

export default defineConfig({
  form: {
    convertEmptyStringsToNull: true,
  },
  json: {
    strict: true,
  },
  raw: {
    types: ['text/*'],
  },
})
