import { test, expect } from './test'

/**
 * E4 — Panel de Administración (gestión de usuarios).
 * Nota: El panel admin aún no existe en el router (se creará en E4).
 * Estos tests están preparados para cuando se implemente.
 * Por ahora verifican que el admin puede acceder al panel de recepción.
 */
test.describe('Administrador', () => {
  test.use({ storageState: 'e2e/.auth/admin.json' })

  test('el admin puede acceder al panel de recepción', async ({ page }) => {
    await page.goto('/panel-reception')
    // El admin tiene acceso al panel de recepción (roles: RECEPCIONISTA | ADMINISTRADOR)
    await expect(page.getByText('Disponibles', { exact: true })).toBeVisible()
    await expect(page.getByText('Ocupadas', { exact: true })).toBeVisible()
  })

  test('el admin ve el dashboard de ocupación completo', async ({ page }) => {
    await page.goto('/panel-reception')
    await expect(page.getByRole('heading', { name: /ocupación/i })).toBeVisible()
    await expect(page.getByText(/mantenimiento/i)).toBeVisible()
  })

})
