
import { Suspense } from 'react'
import ProdutoPageContent from './ProdutoPageContent'

export default function ProdutoPage() {
  return (
    <Suspense
      fallback={
        <div className="p-8 text-center">
          A carregar página...
        </div>
      }
    >
      <ProdutoPageContent />
    </Suspense>
  )
}
