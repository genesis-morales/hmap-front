import { test as setup, expect } from './test'
import { requireTestAccount } from '../tests/test-environment'

async function loginAndSave(
  page: import('@playwright/test').Page,
  baseURL: string,
  email: string,
  password: string,
  file: string,
) {
  await page.goto(`${baseURL}/login`)
  await page.getByLabel(/correo|email/i).fill(email)
  await page.getByLabel(/contraseña|password/i).fill(password)
  await page.getByRole('button', { name: /iniciar sesión|entrar|login/i }).click()
  // Espera a que el login haya redirigido
  await expect(page).not.toHaveURL(/\/login$/)
  await page.context().storageState({ path: file })
}

setup('authenticate as admin', async ({ page, baseURL }) => {
  const credentials = requireTestAccount('ADMIN')
  await loginAndSave(
    page,
    baseURL!,
    credentials.email,
    credentials.password,
    'e2e/.auth/admin.json',
  )
})

setup('authenticate as reception', async ({ page, baseURL }) => {
  const credentials = requireTestAccount('RECEPTION')
  await loginAndSave(
    page,
    baseURL!,
    credentials.email,
    credentials.password,
    'e2e/.auth/reception.json',
  )
})
