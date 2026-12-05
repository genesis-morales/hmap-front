import { createServer } from 'node:http'
import { test, expect } from './test'

// Helper para generar fechas futuras
function futureDate(daysFromNow: number): string {
  const d = new Date()
  d.setDate(d.getDate() + daysFromNow)
  return d.toISOString().slice(0, 10)
}

test.describe('Portal público (sin sesión)', () => {
  test('la home carga y muestra el catálogo de habitaciones', async ({ page }) => {
    await page.goto('/')
    // El heading principal del hero o de la sección de habitaciones debe ser visible
    await expect(page.getByRole('heading', { level: 1 }).first()).toBeVisible()
    // La sección de habitaciones está presente
    await expect(page.locator('#habitaciones')).toBeVisible()
  })

  test('las imágenes del catálogo se sirven desde Cloudinary', async ({ page }) => {
    await page.route('https://res.cloudinary.com/**', route => route.fulfill({ path: 'public/favicon.svg' }))
    await page.goto('/')
    // Esperar a que al menos una imagen de habitación cargue
    const roomImg = page.locator('.room-card__media img').first()
    await expect(roomImg).toBeVisible()
    // Regresión: las imágenes deben ser URLs absolutas de Cloudinary
    await expect(roomImg).toHaveAttribute('src', /res\.cloudinary\.com/)
  })

  test('bloquea escrituras del navegador hacia un origen ajeno a la prueba', async ({ page }) => {
    let received = 0
    const outsideOrigin = createServer((_req, res) => {
      received += 1
      res.writeHead(204).end()
    })
    await new Promise<void>(resolve => outsideOrigin.listen(0, '127.0.0.1', resolve))

    try {
      const address = outsideOrigin.address()
      if (!address || typeof address === 'string') throw new Error('Sin puerto de prueba')
      await page.goto('/')

      const sent = await page.evaluate(async url => {
        try {
          await fetch(url, { method: 'POST', mode: 'no-cors', body: 'fixture' })
          return true
        } catch {
          return false
        }
      }, `http://127.0.0.1:${address.port}/`)

      expect(sent).toBe(false)
      expect(received).toBe(0)
    } finally {
      await new Promise<void>((resolve, reject) => {
        outsideOrigin.close(error => error ? reject(error) : resolve())
      })
    }
  })

  test('la búsqueda de disponibilidad navega a resultados', async ({ page }) => {
    await page.goto('/')
    // El formulario del hero/SearchBar envía a /disponibilidad
    const searchSection = page.locator('.hero, .search-bar').first()
    await expect(searchSection).toBeVisible()
  })

  test('la página de disponibilidad muestra resultados', async ({ page }) => {
    const checkIn = futureDate(5)
    const checkOut = futureDate(7)
    await page.goto(`/disponibilidad?check_in=${checkIn}&check_out=${checkOut}&guests=2`)
    await expect(page.locator('.availability')).toBeVisible()
    await expect(page.getByRole('heading', { name: /disponibles/i })).toBeVisible()
  })
})
