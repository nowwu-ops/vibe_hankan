import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import '../styles/ProductList.css'

// 상품 card grid 영역.
// id="product-list" 는 hero banner 의 '상품 보러 가기' 버튼이 이동하는 위치다.
function ProductList() {
  return (
    <section id="product-list" className="product-list">
      <h2 className="product-list__title">상품 목록</h2>
      <div className="product-list__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}

export default ProductList
