import { defineConfig, devices } from '@playwright/test'
import { loadEnv } from 'vite'
import { FRONTEND_ORIGIN, localApiOrigin, TEST_ENV_PREFIXES } from './tests/test-environment'

const env = loadEnv('test', process.cwd(), TEST_ENV_PREFIXES)
const apiOrigin = localApiOrigin(env.VITE_API_URL)
Object.assign(process.env, env, { VITE_API_URL: apiOrigin })

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: {
    baseURL: FRONTEND_ORIGIN,
    serviceWorkers: 'block',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },
  webServer: {
    command: 'npm run dev -- --host localhost --port 5173 --strictPort',
    url: FRONTEND_ORIGIN,
    env: { VITE_API_URL: apiOrigin },
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: 'setup', testMatch: /.*\.setup\.ts/, use: { trace: 'off', screenshot: 'off' } },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
  ],
})
