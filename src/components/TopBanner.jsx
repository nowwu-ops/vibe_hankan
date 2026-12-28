import { useState } from 'react'
import '../styles/top-banner.css'

const STORAGE_KEY = 'top-banner-closed'

// 브라우저 설정으로 저장소가 막혀 있어도 화면은 그대로 나오게 한다.
function wasClosed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

// GNB 위 띠배너. X 버튼으로 닫으면 새로고침해도 다시 나오지 않는다.
function TopBanner() {
  const [closed, setClosed] = useState(wasClosed)

  function onClose() {
    setClosed(true)
    try {
      sessionStorage.setItem(STORAGE_KEY, 'true')
    } catch {
      // 저장하지 못해도 지금 화면에서는 닫힌다.
    }
  }

  if (closed) return null

  return (
    <aside className="top-banner" aria-label="혜택 안내">
      <p className="top-banner-text">첫 주문 배송비 무료</p>
      <button type="button" className="top-banner-close" aria-label="띠배너 닫기" onClick={onClose}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>
    </aside>
  )
}

export default TopBanner
