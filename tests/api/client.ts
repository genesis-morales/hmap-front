import { apiRequestUrl, localApiOrigin } from '../test-environment'

const BASE_URL = localApiOrigin(process.env.VITE_API_URL)

interface ApiOptions {
  method?: string
  body?: unknown
  token?: string
}

interface ApiResponse<T> {
  status: number
  data: T
}

export async function api<T = unknown>(
  path: string,
  opts: ApiOptions = {},
): Promise<ApiResponse<T>> {
  const res = await fetch(apiRequestUrl(BASE_URL, path), {
    redirect: 'error',
    method: opts.method ?? 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(opts.token ? { Authorization: `Bearer ${opts.token}` } : {}),
    },
    body: opts.body ? JSON.stringify(opts.body) : undefined,
  })
  const text = await res.text()
  return { status: res.status, data: text ? JSON.parse(text) : (undefined as T) }
}

export async function login(email: string, password: string): Promise<string> {
  const { status, data } = await api<{ token: string }>('/auth/login', {
    method: 'POST',
    body: { email, password },
  })
  if (status !== 200) throw new Error(`login falló: ${status}`)
  return data.token
}
