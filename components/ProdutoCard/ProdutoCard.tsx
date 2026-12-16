
import Image from 'next/image'
import Link from 'next/link'
import type { Product } from '@/models/interfaces'
import { imagemUrl } from '@/lib/api'

type ProdutoCardProps = Product & {
  onAdicionar?: () => void
  onRemover?: () => void
  onAdicionarWishlist?: () => void
  onRemoverWishlist?: () => void

}

export default function ProdutoCard({
  id,
  title,
  price,
  category,
  image,
  onAdicionar,
  onRemover,
  onAdicionarWishlist,
  onRemoverWishlist
}: ProdutoCardProps) {
  return (
    <article className="flex flex-col bg-white rounded-xl shadow-md border p-4 gap-3">
      <div className="relative w-full aspect-square">
        <Image
          src={imagemUrl(image)}
          alt={title}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
          className="object-contain"
        />
      </div>

      <span className="text-xs uppercase tracking-wide text-gray-500">
        {category}
      </span>

      <h3 className="font-bold leading-tight">{title}</h3>

      <p className="mt-auto text-lg font-semibold">{price} €</p>

      <Link
        href={`/produtos/${id}`}
        className="text-center rounded-lg bg-pink-600 px-3 py-2 text-white font-semibold hover:bg-pink-700"
      >
        +info
      </Link>

      {onAdicionar && (
        <button
          type="button"
          onClick={onAdicionar}
          className="rounded-lg bg-green-600 px-3 py-2 text-white font-semibold hover:bg-green-700"
        >
          Adicionar ao carrinho
        </button>
      )}

      {onRemover && (
        <button
          type="button"
          onClick={onRemover}
          className="rounded-lg bg-red-600 px-3 py-2 text-white font-semibold hover:bg-red-700"
        >
          Remover do carrinho
        </button>
      )}
    </article>
  )
}
