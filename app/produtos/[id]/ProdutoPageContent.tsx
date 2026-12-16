'use client'

import Link from 'next/link'
import { useParams } from 'next/navigation'
import useSWR from 'swr'
import type { Product } from '@/models/interfaces'
import { API_URL, fetcher } from '@/lib/api'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

export default function ProdutoPageContent() {
  // ===== Parâmetros da rota =====
  const { id } = useParams<{ id: string }>()

  // ===== Dados =====
  const { data: product, error, isLoading } = useSWR<Product, Error>(
    `${API_URL}/products/${id}`,
    (url: string) => fetcher<Product>(url)
  )

  // ===== Apresentação =====
  return (
    <div className="p-4">
      {/* Voltar à lista */}
      <Link
        href="/produtos"
        className="inline-block mb-4 rounded-lg border px-3 py-2 bg-white font-semibold hover:bg-gray-100"
      >
        ← Voltar aos produtos
      </Link>

      {/* A carregar */}
      {isLoading && (
        <div className="flex items-center gap-3 p-8" role="status">
          <span className="h-6 w-6 animate-spin rounded-full border-4 border-gray-400 border-t-transparent" />
          <span>A carregar produto...</span>
        </div>
      )}

      {/* Erro */}
      {error && (
        <p className="p-8 text-red-700 font-semibold" role="alert">
          Não foi possível carregar o produto: {error.message}
        </p>
      )}

      {/* Detalhe do produto */}
      {product && <ProdutoDetalhe produto={product} />}
    </div>
  )
}