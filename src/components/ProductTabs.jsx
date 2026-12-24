import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { productTabs, productsPath } from '../data/productTabs.js'
import '../styles/product-tabs.css'

// 상품 목록 화면의 카테고리 tab. 누르면 주소가 바뀌고, 고른 tab(current)은 주 색으로 보인다.
// tab 을 바꿔도 고른 정렬(sort)은 유지한다.
function ProductTabs({ current, sort }) {
  const scrollerRef = useRef(null)
  const currentRef = useRef(null)

  // 휴대폰에서 고른 tab 이 옆으로 가려져 있으면 가운데로 오게 민다.
  useEffect(() => {
    const scroller = scrollerRef.current
    const tab = currentRef.current
    scroller.scrollLeft = tab.offsetLeft - (scroller.clientWidth - tab.offsetWidth) / 2
  }, [current])

  return (
    <nav ref={scrollerRef} className="product-tabs" aria-label="상품 카테고리">
      <ul className="product-tabs-list">
        {productTabs.map((tab) => {
          const isCurrent = tab === current
          return (
            <li key={tab}>
              <Link
                ref={isCurrent ? currentRef : null}
                to={productsPath(tab, sort)}
                className={isCurrent ? 'product-tab is-active' : 'product-tab'}
                aria-current={isCurrent ? 'page' : undefined}
              >
                {tab}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default ProductTabs
