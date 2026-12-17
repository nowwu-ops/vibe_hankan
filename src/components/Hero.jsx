import '../styles/Hero.css'

// 버튼을 누르면 이동할 상품 목록 위치 이름.
// 다음에 만들 상품 목록 영역에 id="product-list" 를 붙이면 그곳으로 이동한다.
const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 붙인다.
const heroBg = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function Hero() {
  // HashRouter 라서 href="#..." 대신 스크롤 함수로 이동한다.
  const handleClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
      <div className="hero__inner">
        <h1 className="hero__title">천 원부터 채우는 내 방</h1>
        <p className="hero__desc">자취 생활에 필요한 1,000~5,000원 생활잡화, 휴대폰으로 빠르게 골라 담으세요.</p>
        <button type="button" className="hero__btn" onClick={handleClick}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default Hero
