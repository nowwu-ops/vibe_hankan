import { useProducts } from './useProducts.js'
import '../styles/products-page.css'

// 상품을 아직 보여 줄 수 없을 때 상품 자리에 나오는 안내: 불러오는 중 / 불러오지 못함
function ProductsStatus() {
  const { status, reload } = useProducts()

  return (
    <div className="products-page-empty">
      <p role="status">
        {status === 'error' ? '상품을 불러오지 못했어요. 잠시 후 다시 시도해 주세요' : '상품을 불러오는 중이에요'}
      </p>
      {status === 'error' && (
        <button type="button" className="products-page-reset" onClick={reload}>
          다시 시도
        </button>
      )}
    </div>
  )
}

export default ProductsStatus
