import { defineConfig } from 'vitest/config'
import { fileURLToPath, URL } from 'node:url'
import { loadEnv } from 'vite'
import { localApiOrigin, TEST_ENV_PREFIXES } from './tests/test-environment'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), TEST_ENV_PREFIXES)

  return {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    test: {
      include: ['tests/api/**/*.test.ts'],
      environment: 'node',
      testTimeout: 15_000,
      env: { ...env, VITE_API_URL: localApiOrigin(env.VITE_API_URL) },
    },
  }
})
