import Image from 'next/image'
import type { Product } from '@/models/interfaces'
import { imagemUrl } from '@/lib/api'

export default function ProdutoDetalhe({ title, price, description, category, image, rating }: Product) {
  return (
    <article className="m-4 p-6 bg-white rounded-2xl shadow-md border flex flex-col gap-4">
      <div className="relative w-full h-72">
        <Image
          src={imagemUrl(image)}
          alt={title}
          fill
          sizes="(min-width: 768px) 600px, 100vw"
          className="object-contain"
        />
      </div>

      <span className="text-xs uppercase tracking-wide text-gray-500">{category}</span>
      <h2 className="text-2xl">{title}</h2>
      <p className="text-gray-700">{description}</p>
      <p className="text-xl font-semibold">{price} €</p>
      <p>
        Rating: {rating.rate}/5 ({rating.count} avaliações)
      </p>
    </article>
  )
}
