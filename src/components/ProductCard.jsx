// 상품 card 1개: 이미지, 상품명, 가격
function ProductCard({ product }) {
  // 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`

  return (
    <article className="product-card">
      <img className="product-card__img" src={imageSrc} alt={product.name} />
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__price">{product.price.toLocaleString('ko-KR')}원</p>
    </article>
  )
}

export default ProductCard
