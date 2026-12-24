import { useNavigate, useSearchParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductSort from '../components/ProductSort.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import { DEFAULT_SORT, productSorts, sortProducts } from '../data/productSorts.js'
import { ALL_TAB, productTabs, getTabProducts, productsPath } from '../data/productTabs.js'
import '../styles/products-page.css'

// 상품 목록 화면 (주소: #/products, tab 을 고르면 #/products?tab=수납)
function Products() {
  const navigate = useNavigate()
  // 고른 tab 과 정렬은 주소에서 읽는다. 그래서 새로고침해도 유지된다.
  const [searchParams] = useSearchParams()
  const tabInUrl = searchParams.get('tab')
  // 주소에 tab 이 없거나 모르는 이름이면 '전체'
  const tab = productTabs.includes(tabInUrl) ? tabInUrl : ALL_TAB
  const sortInUrl = searchParams.get('sort')
  const sort = productSorts.some(({ id }) => id === sortInUrl) ? sortInUrl : DEFAULT_SORT
  const items = sortProducts(getTabProducts(tab), sort)

  return (
    <>
      <Header />
      <main className="products-page">
        <h1 className="products-page-title">전체 상품</h1>
        <ProductTabs current={tab} sort={sort} />
        <div className="products-page-bar">
          <p className="products-page-count" role="status">
            {tab} {items.length}개
          </p>
          {/* replace: 정렬을 바꿀 때마다 뒤로 가기 기록이 쌓이지 않게 한다. */}
          {items.length > 0 && (
            <ProductSort
              value={sort}
              onChange={(next) => navigate(productsPath(tab, next), { replace: true })}
            />
          )}
        </div>
        {items.length > 0 ? (
          // key: tab 이 바뀌면 열려 있던 상세 modal 을 닫는다.
          <ProductGrid key={tab} items={items} />
        ) : (
          <p className="products-page-empty">준비 중인 상품입니다</p>
        )}
      </main>
    </>
  )
}

export default Products
