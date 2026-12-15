
import Image from 'next/image'
import type { Product } from '@/models/interfaces'
import { imagemUrl } from '@/lib/api'

type ProdutoDetalheProps = {
  produto: Product
}

export default function ProdutoDetalhe({ produto }: ProdutoDetalheProps) {
  return (
    <article className="m-4 p-6 bg-white rounded-2xl shadow-md border flex flex-col gap-4">
      <div className="relative w-full h-72">
        <Image
          src={imagemUrl(produto.image)}
          alt={produto.title}
          fill
          sizes="(min-width: 768px) 600px, 100vw"
          className="object-contain"
        />
      </div>

      <span className="text-xs uppercase tracking-wide text-gray-500">
        {produto.category}
      </span>

      <h2 className="text-2xl font-bold">{produto.title}</h2>

      <p className="text-gray-700">{produto.description}</p>

      <p className="text-xl font-semibold">{produto.price} €</p>

      <p>
        Rating: {produto.rating.rate}/5 ({produto.rating.count} avaliações)
      </p>
    </article>
  )
}
