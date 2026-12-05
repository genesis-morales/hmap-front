import { randomUUID } from 'node:crypto'
import { test, expect } from './test'
import { requireTestAccount } from '../tests/test-environment'

test.describe('Autenticación', () => {
  test('login inválido muestra error y no redirige', async ({ page }) => {
    await page.goto('/login')
    await page.getByLabel(/correo|email/i).fill(`invalid-${randomUUID()}@example.invalid`)
    await page.getByLabel(/contraseña|password/i).fill(randomUUID())
    await page.getByRole('button', { name: /iniciar sesión|entrar|login/i }).click()
    await expect(page.getByText(/credenciales|inválid|incorrect/i)).toBeVisible()
    await expect(page).toHaveURL(/\/login$/)
  })

  test('registro de un nuevo cliente e ingreso al portal', async ({ page }) => {
    const email = `guest-${randomUUID()}@example.invalid`
    const password = 'A!' + randomUUID()
    await page.goto('/registro')
    await page.getByLabel(/nombre/i).first().fill('Nuevo')
    await page.getByLabel(/apellido/i).fill('Cliente')
    await page.getByLabel(/correo|email/i).fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByLabel(/confirmar contraseña/i).fill(password)
    await page.getByRole('button', { name: /registrar|crear cuenta/i }).click()
    // Debe redirigir fuera de /registro tras registro exitoso
    await expect(page).not.toHaveURL(/\/registro$/)
  })

  test('login válido de recepcionista redirige al panel', async ({ page }) => {
    const { email, password } = requireTestAccount('RECEPTION')
    await page.goto('/login')
    await page.getByLabel(/correo|email/i).fill(email)
    await page.getByLabel(/contraseña|password/i).fill(password)
    await page.getByRole('button', { name: /iniciar sesión|entrar|login/i }).click()
    await expect(page).toHaveURL(/\/panel-reception/)
  })
})
