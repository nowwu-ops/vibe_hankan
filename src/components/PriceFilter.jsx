import { useEffect, useRef } from 'react'
import { priceRanges } from '../data/priceRanges.js'
import '../styles/price-filter.css'

// 상품 목록 화면의 가격대 버튼. 하나만 고를 수 있고, 고르면 onChange 에 가격대 id 를 넘긴다.
function PriceFilter({ value, onChange }) {
  const scrollerRef = useRef(null)
  const currentRef = useRef(null)

  // 휴대폰에서 고른 버튼이 옆으로 가려져 있으면 가운데로 오게 민다.
  useEffect(() => {
    const scroller = scrollerRef.current
    const button = currentRef.current
    scroller.scrollLeft = button.offsetLeft - (scroller.clientWidth - button.offsetWidth) / 2
  }, [value])

  return (
    <div ref={scrollerRef} className="price-filter" role="group" aria-label="가격대">
      {priceRanges.map(({ id, label }) => {
        const isCurrent = id === value
        return (
          <button
            key={id}
            ref={isCurrent ? currentRef : null}
            type="button"
            className={isCurrent ? 'price-filter-button is-active' : 'price-filter-button'}
            aria-pressed={isCurrent}
            onClick={() => onChange(id)}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default PriceFilter
