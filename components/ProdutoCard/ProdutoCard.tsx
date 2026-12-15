'use client'

import useSWR from 'swr'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import ProdutoDetalhe from '@/components/ProdutoDetalhe/ProdutoDetalhe'

const fetcher = (url: string) =>
  fetch(url).then(res => {
    if (!res.ok) throw new Error('Erro ao obter produto')
    return res.json()
  })

export default function ProdutoPage() {
  const { id } = useParams<{ id: string }>()

  const { data: produto, error, isLoading } = useSWR(
    `https://deisishop.pw.deisi.ulusofona.pt/products/${id}`,
    fetcher
  )

  if (isLoading) return <p>A carregar produto...</p>

  if (error) return <p>Erro ao carregar produto.</p>

  if (!produto) return <p>Produto não encontrado.</p>

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <Link href="/produtos" className="text-pink-600 font-semibold">
        ← Voltar aos produtos
      </Link>

      <ProdutoDetalhe produto={produto} />
    </main>
  )
}