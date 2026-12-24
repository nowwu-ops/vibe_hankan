import { useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product-list.css'

// 상품 card grid 와 상세 modal. 메인의 베스트·신상품과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  // 누른 상품. null 이면 상세 창이 닫혀 있다.
  const [selected, setSelected] = useState(null)

  return (
    <>
      <ul className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} {...product} onSelect={() => setSelected(product)} />
        ))}
      </ul>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  )
}

export default ProductGrid
