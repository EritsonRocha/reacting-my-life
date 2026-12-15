
'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import type { Product } from '@/models/interfaces'
import { API_URL, fetcher } from '@/lib/api'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

export default function ProdutoPageContent() {
  const { id } = useParams<{ id: string }>()

  const { data: product, error, isLoading } = useSWR<Product, Error>(
    `${API_URL}/products/${id}`,
    (url: string) => fetcher<Product>(url)
  )

  return (
    <div className="p-4">
      <Link
        href="/produtos"
        className="inline-block mb-4 rounded-lg border px-3 py-2 bg-white font-semibold hover:bg-gray-100"
      >
        ← Voltar aos produtos
      </Link>

      {isLoading && (
        <div className="flex items-center gap-3 p-8" role="status">
          <span className="h-6 w-6 animate-spin rounded-full border-4 border-gray-400 border-t-transparent" />
          <span>A carregar produto...</span>
        </div>
      )}

      {error && (
        <p className="p-8 text-red-700 font-semibold" role="alert">
          Não foi possível carregar o produto: {error.message}
        </p>
      )}

      {product && <ProdutoDetalhe produto={product} />}
    </div>
  )
}
