import { useState } from 'react'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import '../styles/product-list.css'

// 베스트, 신상품처럼 제목과 상품만 다른 섹션에 같이 쓴다.
function ProductList({ id, title, items }) {
  const titleId = `${id}-title`
  // 누른 상품. null 이면 상세 창이 닫혀 있다.
  const [selected, setSelected] = useState(null)

  return (
    <section id={id} className="products" aria-labelledby={titleId}>
      <h2 id={titleId} className="products-title">
        {title}
      </h2>
      <ul className="products-grid">
        {items.map((product) => (
          <ProductCard key={product.id} {...product} onSelect={() => setSelected(product)} />
        ))}
      </ul>
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

export default ProductList
