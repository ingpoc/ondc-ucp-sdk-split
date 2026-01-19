import { defineConfig } from 'vite'

export default defineConfig({
  resolve: {
    alias: {
      '@': '/packages/shared/src',
    },
  },
})
