import { useState } from 'react'
import type { Product } from '../content/types'
import ProductCard from './ProductCard'
import Lightbox from './Lightbox'
import Reveal from './Reveal'

/**
 * 产品网格 + 详情弹层。首页精选与三个产品页共用；
 * 传入的 products 数组来自内容层，新增/删除产品无需改动此处。
 */
export function ProductGrid({ products, className = '' }: { products: Product[]; className?: string }) {
  const [active, setActive] = useState<Product | null>(null)

  return (
    <>
      <div className={`grid gap-7 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
        {products.map((product, index) => (
          <Reveal key={product.id} delay={(index % 3) * 90}>
            <ProductCard product={product} onOpen={setActive} />
          </Reveal>
        ))}
      </div>
      <Lightbox product={active} onClose={() => setActive(null)} />
    </>
  )
}

export default ProductGrid
