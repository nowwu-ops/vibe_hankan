function ProductCard({ name, price, salePrice, image, onSelect }) {
  // 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
  const src = `${import.meta.env.BASE_URL}images/${image}`

  return (
    <li className="product-card">
      {/* 카드 전체를 버튼으로 만들어 마우스, 손가락, 키보드(Enter) 모두로 상세 창을 연다. */}
      <button type="button" className="product-card-button" onClick={onSelect}>
        <img className="product-image" src={src} alt="" width="400" height="400" />
        {/* 버튼 안에는 h3, p 를 넣을 수 없어 span 을 쓴다. */}
        <span className="product-info">
          <span className="product-name">{name}</span>
          {/* 할인가가 있으면 할인가, 없으면 정가를 보여 준다. */}
          <span className="product-price">{(salePrice ?? price).toLocaleString('ko-KR')}원</span>
        </span>
      </button>
    </li>
  )
}

export default ProductCard
