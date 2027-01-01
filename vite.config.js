import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  build: {
    rolldownOptions: {
      output: {
        // Firebase는 잘 안 바뀌므로 따로 떼어, 화면 코드만 고쳤을 때 다시 내려받지 않게 한다.
        codeSplitting: { groups: [{ name: 'firebase', test: /node_modules[\\/]@?firebase/ }] },
      },
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.js'],
  },
})
