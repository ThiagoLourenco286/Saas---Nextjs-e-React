

import { getCookie } from 'cookies-next'
import ky from 'ky'

const attachAuthToken = async (request: Request) => {
  let token: string | undefined

  if (typeof window === 'undefined') {
    // 👉 Estamos no Server Side (SSR)
    try {
      const { cookies } = await import('next/headers')
      const cookiesStore = await cookies()
      token = cookiesStore.get('token')?.value
    } catch (err) {
      console.error('Erro ao ler cookies no SSR:', err)
    }
  } else {
    // 👉 Estamos no Client Side (navegador)
    token = getCookie('token') as string | undefined
  }

  if (token) {
    request.headers.set('Authorization', `Bearer ${token}`)
  }
}

export const api = ky.create({
  prefixUrl: 'http://localhost:3333',
  hooks: {
    beforeRequest: [attachAuthToken],
  },
})
