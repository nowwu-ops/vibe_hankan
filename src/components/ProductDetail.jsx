import { useSearchParams } from 'react-router-dom'
import ProductModal from './ProductModal.jsx'
import { useProducts } from './useProducts.js'

// 주소에 적힌 상품(예: ?product=mug)의 상세 창. 그래서 새로고침하거나 주소로 바로 열어도 그 상품이 나온다.
// 상품이 있는 화면(메인, 상품 목록)에 하나씩 둔다. 주소에 상품을 적는 것은 ProductGrid 가 한다.
function ProductDetail() {
  const { products } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()
  const id = searchParams.get('product')
  // 상품을 아직 불러오지 못했거나 없는 상품이면 null (창이 닫혀 있다)
  const product = products.find((item) => item.id === id) ?? null

  function onClose() {
    if (id === null) return // 다른 화면으로 이동하면서 이미 지워졌다
    const next = new URLSearchParams(searchParams)
    next.delete('product')
    setSearchParams(next, { replace: true })
  }

  return <ProductModal product={product} onClose={onClose} />
}

export default ProductDetail
