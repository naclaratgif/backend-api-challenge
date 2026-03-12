import { assert } from '@japa/assert'
import { apiClient } from '@japa/api-client'
import { configure, processCLIArgs, run } from '@japa/runner'

configure({
  files: ['tests/**/*.spec.ts'],
  plugins: [assert(), apiClient()],
  forceExit: false,
})

processCLIArgs(process.argv.splice(2))
run()
