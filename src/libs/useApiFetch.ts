import { useAuth } from '@clerk/clerk-react'

export const useApiFetch = () => {
  const { getToken } = useAuth()

  const apiFetch = async <T>(
    url: string,
    options?: RequestInit     
  ): Promise<T> => {
    const token = await getToken()

    const controller = new AbortController()

    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
        ...options?.headers
      }
    })

    if (!res.ok) {
      throw new Error('API Error')
    }

    return res.json()
  }

  return { apiFetch }
}

