import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useLocation, useNavigate, useNavigationType, useSearchParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import PriceFilter from '../components/PriceFilter.jsx'
import ProductDetail from '../components/ProductDetail.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductSearch from '../components/ProductSearch.jsx'
import ProductSort from '../components/ProductSort.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import ProductsStatus from '../components/ProductsStatus.jsx'
import { useProducts } from '../components/useProducts.js'
import { ALL_PRICE, filterByPrice, priceRanges } from '../data/priceRanges.js'
import { DEFAULT_SORT, productSorts, sortProducts } from '../data/productSorts.js'
import {
  ALL_TAB,
  getTabProducts,
  productsPath,
  readTab,
  searchProducts,
} from '../data/productTabs.js'
import '../styles/products-page.css'

const URL_WAIT_MS = 300 // 입력을 멈추고 이만큼 지나면 검색어를 주소에 적는다
const PAGE_SIZE = 12 // 처음에 보여 주고, '더보기'를 누를 때마다 더 보여 주는 상품 개수

// 상품 목록 화면 (주소: #/products, tab 을 고르면 #/products?tab=수납)
function Products() {
  const navigate = useNavigate()
  const { products, status } = useProducts()
  const isReady = status === 'ready'
  // 고른 tab, 정렬, 가격대, 검색어는 주소에서 읽는다. 그래서 새로고침해도 유지된다.
  const [searchParams] = useSearchParams()
  const tab = readTab(searchParams)
  const sortInUrl = searchParams.get('sort')
  const sort = productSorts.some(({ id }) => id === sortInUrl) ? sortInUrl : DEFAULT_SORT
  const priceInUrl = searchParams.get('price')
  const price = priceRanges.some(({ id }) => id === priceInUrl) ? priceInUrl : ALL_PRICE
  const productInUrl = searchParams.get('product') // 열려 있는 상세 창의 상품 id
  const queryInUrl = (searchParams.get('q') ?? '').trim()

  // 검색창의 글자. 입력할 때마다 바로 이 글자로 검색한다.
  const [text, setText] = useState(queryInUrl)
  const query = text.trim()

  // 메뉴, tab, 뒤로 가기로 이동하면 검색창 글자를 주소의 검색어와 맞춘다.
  // 검색, 정렬, 가격대는 REPLACE 이동이라서 입력 중인 글자를 건드리지 않는다.
  const { key } = useLocation()
  const navigationType = useNavigationType()
  const [lastKey, setLastKey] = useState(key)
  if (key !== lastKey) {
    setLastKey(key)
    if (navigationType !== 'REPLACE') setText(queryInUrl)
  }

  // 새로고침해도 남도록 검색어를 주소에 적는다. 글자마다 적으면 막는 브라우저가 있어 잠깐 기다린다.
  // replace: 검색어, 정렬, 가격대를 바꿀 때마다 뒤로 가기 기록이 쌓이지 않게 한다.
  useEffect(() => {
    if (query === queryInUrl) return
    const timer = setTimeout(
      () => navigate(productsPath(tab, { sort, query, price, product: productInUrl }), { replace: true }),
      URL_WAIT_MS,
    )
    return () => clearTimeout(timer)
  }, [navigate, query, queryInUrl, sort, price, tab, productInUrl])

  // 고른 tab 안에서 검색하고 가격대로 거른 뒤 정렬한다.
  const items = sortProducts(
    filterByPrice(searchProducts(getTabProducts(products, tab), query), price),
    sort,
  )

  // 지금 보여 주는 최대 개수. tab, 검색어, 가격대가 바뀌면 처음 개수로 돌아간다. (정렬은 그대로)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const listKey = JSON.stringify([tab, query, price])
  const [lastListKey, setLastListKey] = useState(listKey)
  if (listKey !== lastListKey) {
    setLastListKey(listKey)
    setVisibleCount(PAGE_SIZE)
  }

  // 더 보여 준 다음, 새로 나온 첫 상품에 초점을 둔다. (버튼이 사라져도 키보드로 이어서 볼 수 있게)
  const listRef = useRef(null)
  function onMoreClick() {
    flushSync(() => setVisibleCount(visibleCount + PAGE_SIZE))
    listRef.current
      .querySelectorAll('.product-card-button')
      [visibleCount]?.focus({ preventScroll: true })
  }

  // 상품이 없을 때의 문구. 가격대를 골랐으면 '조건 지우기' 버튼도 보여 준다.
  const hasPrice = price !== ALL_PRICE
  let emptyMessage = '준비 중인 상품이에요'
  if (query) emptyMessage = '검색 결과가 없어요'
  if (hasPrice) emptyMessage = '조건에 맞는 상품이 없어요'

  return (
    <>
      <Header />
      <main className="products-page">
        <h1 className="products-page-title">전체 상품</h1>
        <ProductTabs current={tab} filters={{ sort, query, price }} />
        <div className="products-page-filters">
          <ProductSearch value={text} onChange={setText} />
          <PriceFilter
            value={price}
            onChange={(next) =>
              navigate(productsPath(tab, { sort, query, price: next }), { replace: true })
            }
          />
        </div>
        <div className="products-page-bar">
          <p className="products-page-count" role="status">
            {/* 예: '주방 6개', 검색 중이면 '주방, 컵 2개' */}
            {isReady && `${query ? `${tab}, ${query}` : tab} ${items.length}개`}
          </p>
          {items.length > 0 && (
            <ProductSort
              value={sort}
              onChange={(next) =>
                navigate(productsPath(tab, { sort: next, query, price }), { replace: true })
              }
            />
          )}
        </div>
        {!isReady && <ProductsStatus />}
        {isReady && (items.length > 0 ? (
          <div ref={listRef}>
            <ProductGrid items={items.slice(0, visibleCount)} />
            {/* 남은 상품이 있을 때만 나온다. 예: '더보기 (12/24)' */}
            {items.length > visibleCount && (
              <button type="button" className="products-page-more" onClick={onMoreClick}>
                더보기 ({visibleCount}/{items.length})
              </button>
            )}
          </div>
        ) : (
          <div className="products-page-empty">
            <p>{emptyMessage}</p>
            {hasPrice && (
              // tab, 검색, 가격대를 모두 처음으로 돌린다. 정렬은 그대로 둔다.
              <button
                type="button"
                className="products-page-reset"
                onClick={() => navigate(productsPath(ALL_TAB, { sort }))}
              >
                조건 지우기
              </button>
            )}
          </div>
        ))}
        <ProductDetail />
      </main>
    </>
  )
}

export default Products
