import { afterEach, describe, expect, it, vi } from 'vitest'
import { apiRequestUrl, localApiOrigin } from '../test-environment'
import { api } from './client'

describe('aislamiento de las pruebas de API', () => {
  afterEach(() => vi.unstubAllGlobals())

  it.each(['http://localhost:8080', 'http://127.0.0.1:9090', 'http://[::1]:8080'])(
    'acepta un origen loopback limpio',
    origin => expect(localApiOrigin(origin)).toBe(origin),
  )

  it.each([
    'https://api.example.invalid',
    'http://localhost.example.invalid:8080',
    'http://user:password@localhost:8080',
    'http://localhost:8080/nested',
    'http://localhost:8080/?injected=1',
  ])('rechaza orígenes ajenos a la configuración local', origin => {
    expect(() => localApiOrigin(origin)).toThrow()
  })

  it('rechaza solicitudes que salen del origen local antes de usar fetch', async () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)

    expect(() => apiRequestUrl('http://localhost:8080', '//outside.example.invalid')).toThrow()
    await expect(api('//outside.example.invalid', { method: 'POST' })).rejects.toThrow()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('deshabilita redirecciones en solicitudes de escritura', async () => {
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }))
    vi.stubGlobal('fetch', fetchMock)

    await api('/fixture', { method: 'POST' })

    expect(fetchMock).toHaveBeenCalledWith(expect.any(URL), expect.objectContaining({
      method: 'POST',
      redirect: 'error',
    }))
  })
})
