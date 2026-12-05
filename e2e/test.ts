import { test as base } from '@playwright/test'
import { FRONTEND_ORIGIN, localApiOrigin } from '../tests/test-environment'

export { expect } from '@playwright/test'

export const test = base.extend<{ localNetwork: void }>({
  localNetwork: [async ({ context }, use) => {
    const apiOrigin = localApiOrigin(process.env.VITE_API_URL)

    await context.route(/^https?:\/\//, async route => {
      const request = route.request()
      const origin = new URL(request.url()).origin
      if (origin === FRONTEND_ORIGIN) {
        if (request.method() === 'GET' || request.method() === 'HEAD') {
          await route.continue()
        } else {
          await route.abort()
        }
        return
      }

      if (origin !== apiOrigin) {
        await route.abort()
        return
      }

      try {
        const response = await route.fetch({ maxRedirects: 0 })
        const isRedirect = response.status() >= 300 && response.status() < 400
          && Boolean(response.headers().location)
        if (isRedirect) {
          await route.abort()
          return
        }

        await route.fulfill({ response, body: await response.body() })
      } catch (error) {
        // Una navegación puede cancelar el recurso mientras se lee su respuesta.
        if (!(error instanceof Error) || !error.message.toLowerCase().includes('response has been disposed')) {
          throw error
        }
        await route.abort()
      }
    })

    await use()
  }, { auto: true }],
})
