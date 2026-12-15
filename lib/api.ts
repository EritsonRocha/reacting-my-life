import type { Product } from '@/models/interfaces'

export const API_URL = 'https://deisishop.pw.deisi.ulusofona.pt'

// A API devolve links relativos para as imagens (/media/...)
export function imagemUrl(caminho: string): string {
  return caminho.startsWith('http') ? caminho : `${API_URL}${caminho}`
}

export const productsUrl = `${API_URL}/products`

export async function fetcher<T = Product[]>(url: string): Promise<T> {
  const res = await fetch(url)

  if (!res.ok) {
    let mensagem = `Erro ${res.status} ao obter dados`
    try {
      const body = await res.json()
      if (body?.error) mensagem = body.error
    } catch {
      // resposta sem JSON: mantém a mensagem por defeito
    }
    throw new Error(mensagem)
  }

  return res.json() as Promise<T>
}

export const buyUrl = `${API_URL}/buy`

export interface BuyResponse {
  totalCost?: string
  reference?: string
  message?: string
  error?: string
}
