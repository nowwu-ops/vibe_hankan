import { useSearchParams } from 'react-router-dom'
import ProductCard from './ProductCard.jsx'
import '../styles/product-list.css'

// 상품 card grid. 메인의 베스트·신상품과 상품 목록 화면이 같이 쓴다.
function ProductGrid({ items }) {
  const [searchParams, setSearchParams] = useSearchParams()

  // 누른 상품을 주소에 적으면 ProductDetail 이 상세 창을 연다. tab, 검색어 등은 그대로 둔다.
  // replace: 스크롤이 맨 위로 가거나 뒤로 가기 기록이 쌓이지 않게 한다.
  function openDetail(id) {
    const next = new URLSearchParams(searchParams)
    next.set('product', id)
    setSearchParams(next, { replace: true })
  }

  return (
    <ul className="products-grid">
      {items.map((product) => (
        <ProductCard key={product.id} {...product} onSelect={() => openDetail(product.id)} />
      ))}
    </ul>
  )
}

export default ProductGrid
