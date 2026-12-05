export const FRONTEND_ORIGIN = 'http://localhost:5173'
export const TEST_ENV_PREFIXES = ['VITE_API_URL', 'HMAP_TEST_']

export function localApiOrigin(value = 'http://localhost:8080'): string {
  let url: URL

  try {
    url = new URL(value)
  } catch {
    throw new Error('VITE_API_URL debe ser una URL HTTP local para las pruebas.')
  }

  if (
    url.protocol !== 'http:' ||
    !['localhost', '127.0.0.1', '[::1]'].includes(url.hostname) ||
    url.username ||
    url.password ||
    url.pathname !== '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('VITE_API_URL debe apuntar al origen HTTP de una API de pruebas en loopback.')
  }

  return url.origin
}

export function apiRequestUrl(origin: string, path: string): URL {
  const url = new URL(path, origin)
  if (!path.startsWith('/') || url.origin !== origin || url.username || url.password) {
    throw new Error('La solicitud de prueba debe permanecer en la API local configurada.')
  }
  return url
}

export function requireTestAccount(role: 'ADMIN' | 'RECEPTION' | 'GUEST') {
  const email = process.env[`HMAP_TEST_${role}_EMAIL`]?.trim()
  const password = process.env[`HMAP_TEST_${role}_PASSWORD`]
  if (!email || !password?.trim()) {
    throw new Error(`Configura HMAP_TEST_${role}_EMAIL y HMAP_TEST_${role}_PASSWORD para la base de pruebas.`)
  }

  return { email, password }
}
