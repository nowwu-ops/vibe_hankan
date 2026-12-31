import { Link } from 'react-router-dom'
import ProductGrid from './ProductGrid.jsx'
import ProductsStatus from './ProductsStatus.jsx'
import { useProducts } from './useProducts.js'
import '../styles/product-list.css'

const MAX_COUNT = 4 // 메인에서 섹션마다 보여 줄 최대 개수 (PC 에서 한 줄)

// 베스트, 신상품처럼 제목과 상품만 다른 섹션에 같이 쓴다.
// 상품이 MAX_COUNT 보다 많을 때만 제목 오른쪽에 '더 보기'가 나오고, moreTo 주소로 이동한다.
function ProductList({ id, title, items, moreTo }) {
  const { status } = useProducts()
  const titleId = `${id}-title`

  return (
    <section id={id} className="products" aria-labelledby={titleId}>
      <div className="products-heading">
        <h2 id={titleId} className="products-title">
          {title}
        </h2>
        {items.length > MAX_COUNT && (
          <Link to={moreTo} className="products-more" aria-label={`${title} 더 보기`}>
            더 보기 &gt;
          </Link>
        )}
      </div>
      {status === 'ready' ? <ProductGrid items={items.slice(0, MAX_COUNT)} /> : <ProductsStatus />}
    </section>
  )
}

export default ProductList
