'use client'

import { useEffect, useState } from 'react'
import useSWR from 'swr'
import type { Product } from '@/models/interfaces'
import { buyUrl, fetcher, productsUrl, type BuyResponse } from '@/lib/api'
import ProdutoCard from '@/components/ProdutoCard/ProdutoCard'

type Ordem = 'nome-asc' | 'nome-desc' | 'preco-asc' | 'preco-desc'

export default function ProdutosPage() {
  // ===== Dados e estado =====
  const { data: products, error, isLoading } = useSWR<Product[], Error>(productsUrl, fetcher)

  const [search, setSearch] = useState('')
  const [ordem, setOrdem] = useState<Ordem>('nome-asc')
  const [filteredData, setFilteredData] = useState<Product[]>([])

  const [cart, setCart] = useState<Product[]>([])
  const [carregado, setCarregado] = useState(false)

  const [student, setStudent] = useState(false)
  const [coupon, setCoupon] = useState('')
  const [name, setName] = useState('')
  const [resposta, setResposta] = useState<BuyResponse | null>(null)
  const [aComprar, setAComprar] = useState(false)

  // ===== Efeitos =====
  // Carregar o carrinho guardado
  useEffect(() => {
    const guardado = localStorage.getItem('cart')
    if (guardado !== null) {
      try {
        setCart(JSON.parse(guardado))
      } catch {
        localStorage.removeItem('cart')
      }
    }
    setCarregado(true)
  }, [])

  // Guardar o carrinho sempre que muda (só depois de ter carregado)
  useEffect(() => {
    if (carregado) {
      localStorage.setItem('cart', JSON.stringify(cart))
    }
  }, [cart, carregado])

  // Sempre que a pesquisa, a ordem ou os produtos mudam, recalcula a lista a mostrar
  useEffect(() => {
    const termo = search.toLowerCase()

    const resultado = (products ?? []).filter((p) =>
      p.title.toLowerCase().includes(termo)
    )

    resultado.sort((a, b) => {
      switch (ordem) {
        case 'nome-asc':
          return a.title.localeCompare(b.title)
        case 'nome-desc':
          return b.title.localeCompare(a.title)
        case 'preco-asc':
          return Number(a.price) - Number(b.price)
        default:
          return Number(b.price) - Number(a.price)
      }
    })

    setFilteredData(resultado)
  }, [search, ordem, products])

  // ===== Carrinho =====
  function adicionar(product: Product) {
    setCart((atual) => [...atual, product])
  }

  function remover(indice: number) {
    setCart((atual) => atual.filter((_, i) => i !== indice))
  }

  const total = cart.reduce((soma, p) => soma + Number(p.price), 0)

  // ===== Compra =====
  async function comprar() {
    setAComprar(true)
    setResposta(null)

    try {
      const res = await fetch(buyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          products: cart.map((p) => p.id),
          student,
          coupon,
          name,
        }),
      })
      const data: BuyResponse = await res.json()
      setResposta(res.ok ? data : { error: data.error ?? `Erro ${res.status}` })

      if (res.ok && !data.error) {
        setCart([])
      }
    } catch {
      setResposta({ error: 'Não foi possível contactar o servidor.' })
    } finally {
      setAComprar(false)
    }
  }

  // ===== Apresentação =====
  if (isLoading) {
    return (
      <div className="flex items-center justify-center gap-3 p-8" role="status">
        <span className="h-6 w-6 animate-spin rounded-full border-4 border-gray-400 border-t-transparent" />
        <span>A carregar produtos...</span>
      </div>
    )
  }

  if (error) {
    return (
      <p className="p-8 text-red-700 font-semibold" role="alert">
        Não foi possível carregar os produtos: {error.message}
      </p>
    )
  }

  return (
    <div className="p-4">
      <h2 className="text-3xl mb-6">DEISI Shop</h2>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Pesquisar produto pelo nome..."
          className="flex-1 rounded-lg border bg-white px-3 py-2"
        />

        <select
          value={ordem}
          onChange={(e) => setOrdem(e.target.value as Ordem)}
          className="rounded-lg border bg-white px-3 py-2"
        >
          <option value="nome-asc">Nome (A-Z)</option>
          <option value="nome-desc">Nome (Z-A)</option>
          <option value="preco-asc">Preço (crescente)</option>
          <option value="preco-desc">Preço (decrescente)</option>
        </select>
      </div>

      {filteredData.length === 0 ? (
        <p>Não existem produtos para mostrar.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredData.map((product) => (
            <ProdutoCard
              key={product.id}
              {...product}
              onAdicionar={() => adicionar(product)}
            />
          ))}
        </div>
      )}

      <section className="mt-10 p-4 bg-white rounded-2xl shadow-md border">
        <h2 className="text-2xl mb-4">Carrinho</h2>

        {cart.length === 0 ? (
          <p>O carrinho está vazio.</p>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {cart.map((product, indice) => (
              <ProdutoCard
                key={`${product.id}-${indice}`}
                {...product}
                onRemover={() => remover(indice)}
              />
            ))}
          </div>
        )}

        <p className="text-xl font-semibold mt-4">Total: {total.toFixed(2)} €</p>

        <div className="flex flex-col gap-3 mt-4 max-w-md">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nome"
            className="rounded-lg border px-3 py-2"
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={student}
              onChange={(e) => setStudent(e.target.checked)}
            />
            Estudante DEISI
          </label>

          <input
            type="text"
            value={coupon}
            onChange={(e) => setCoupon(e.target.value)}
            placeholder="Cupão de desconto"
            className="rounded-lg border px-3 py-2"
          />

          <button
            type="button"
            onClick={comprar}
            disabled={cart.length === 0 || aComprar}
            className="rounded-lg bg-pink-600 px-3 py-2 text-white font-semibold hover:bg-pink-700 disabled:opacity-50"
          >
            {aComprar ? 'A comprar...' : 'Comprar'}
          </button>
        </div>

        {resposta && (
          <div className="mt-4 p-4 rounded-lg border bg-gray-50" role="status">
            {resposta.error ? (
              <p className="text-red-700 font-semibold">{resposta.error}</p>
            ) : (
              <>
                <p className="font-semibold">{resposta.message}</p>
                <p>Total a pagar: {resposta.totalCost} €</p>
                <p>Referência: {resposta.reference}</p>
              </>
            )}
          </div>
        )}
      </section>
    </div>
  )
}
