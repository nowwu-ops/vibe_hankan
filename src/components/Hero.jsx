import { useEffect, useState } from 'react'
import '../styles/Hero.css'

// 버튼을 누르면 이동할 상품 목록 위치 이름.
const PRODUCT_LIST_ID = 'product-list'

// 슬라이드 배경 3장. 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다.
const slides = [
  `${import.meta.env.BASE_URL}images/hero/hero-1.png`,
  `${import.meta.env.BASE_URL}images/hero/hero-2.png`,
  `${import.meta.env.BASE_URL}images/hero/hero-3.png`,
]

// 다음 장으로 넘어가는 시간 (5초)
const SLIDE_DELAY = 5000

function Hero() {
  const [current, setCurrent] = useState(0)

  // 5초마다 다음 장으로. 점을 눌러 장이 바뀌면 시간을 처음부터 다시 센다.
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrent((current + 1) % slides.length)
    }, SLIDE_DELAY)
    return () => clearTimeout(timer)
  }, [current])

  // HashRouter 라서 href="#..." 대신 스크롤 함수로 이동한다.
  const handleClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section className="hero">
      {/* 배경 그림: 3장을 겹쳐 두고 지금 장만 보이게 한다 */}
      <div className="hero__slides" aria-hidden="true">
        {slides.map((src, i) => (
          <img
            key={src}
            className={`hero__slide${i === current ? ' is-active' : ''}`}
            src={src}
            alt=""
          />
        ))}
      </div>

      <div className="hero__inner">
        <h1 className="hero__title">천 원부터 채우는 내 방</h1>
        <p className="hero__desc">자취 생활에 필요한 1,000~5,000원 생활잡화, 휴대폰으로 빠르게 골라 담으세요.</p>
        <button type="button" className="hero__btn" onClick={handleClick}>
          상품 보러 가기
        </button>
      </div>

      {/* 아래 점: 눌러서 원하는 장으로 이동 */}
      <div className="hero__dots">
        {slides.map((src, i) => (
          <button
            key={src}
            type="button"
            className={`hero__dot${i === current ? ' is-active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`${i + 1}번째 배너 보기`}
          />
        ))}
      </div>
    </section>
  )
}

export default Hero
