import WishButton from './WishButton.jsx'

// 원 단위 가격 글자 (예: 2500 → "2,500원")
const won = (price) => `${price.toLocaleString('ko-KR')}원`

function ProductCard({ id, name, price, salePrice, image, stock, isBest, isNew, onSelect }) {
  // 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
  const src = `${import.meta.env.BASE_URL}images/${image}`

  const hasSale = salePrice != null && salePrice < price
  // 할인률: 소수점은 반올림한다. (예: 5,000원 → 3,000원이면 40)
  const saleRate = hasSale ? Math.round(((price - salePrice) / price) * 100) : 0

  const soldOut = stock === 0

  return (
    <li className="product-card">
      {/* 카드 전체를 버튼으로 만들어 마우스, 손가락, 키보드(Enter) 모두로 상세 창을 연다. */}
      <button type="button" className="product-card-button" onClick={onSelect}>
        <img className="product-image" src={src} alt="" width="400" height="400" />
        {/* 이미지 왼쪽 위 뱃지 */}
        {(soldOut || isBest || isNew) && (
          <span className="product-badges">
            {soldOut && (
              <span className="product-badge is-sold-out">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M5.6 5.6l12.8 12.8" />
                </svg>
                품절
              </span>
            )}
            {isBest && <span className="product-badge is-best">BEST</span>}
            {isNew && <span className="product-badge is-new">NEW</span>}
          </span>
        )}
        {/* 버튼 안에는 h3, p 를 넣을 수 없어 span 을 쓴다. */}
        <span className="product-info">
          <span className="product-name">{name}</span>
          {/* 할인가가 있으면 정가(취소선) + 할인가 + 할인률, 없으면 정가만 보여 준다. */}
          {hasSale ? (
            <span className="product-price-line">
              <del className="product-price-regular">
                <span className="sr-only">정가 </span>
                {won(price)}
              </del>
              <span className="product-price">
                <span className="sr-only">할인가 </span>
                {won(salePrice)}
              </span>
              <span className="product-price-rate">
                <span className="sr-only">할인률 </span>
                {saleRate}%
              </span>
            </span>
          ) : (
            <span className="product-price">{won(price)}</span>
          )}
        </span>
      </button>
      {/* 버튼 안에 버튼을 넣을 수 없어 상세 창 버튼 바깥에 두고, 이미지 위에 겹친다. */}
      <div className="product-wish">
        <WishButton id={id} name={name} />
      </div>
    </li>
  )
}

export default ProductCard
