import { defineConfig } from 'vitest/config'
import { alias } from './nuxt.config/alias'

export default defineConfig({
  resolve: {
    alias,
  },
})
