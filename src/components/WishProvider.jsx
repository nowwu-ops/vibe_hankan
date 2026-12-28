import { useEffect, useState } from 'react'
import { allProducts } from '../data/products.js'
import { WishContext } from './useWish.js'

const STORAGE_KEY = 'wish-ids'

// 브라우저에 기억해 둔 찜 목록을 읽는다. 없거나 읽을 수 없으면 빈 목록으로 시작한다.
function loadWishIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    // 지금 파는 상품만 남긴다. (없어진 상품이 GNB 숫자에 세어지지 않게)
    return allProducts.map(({ id }) => id).filter((id) => saved.includes(id))
  } catch {
    return []
  }
}

// 찜한 상품 id 목록. 모든 화면이 같이 쓰고, 새로고침해도 남도록 브라우저에 기억한다.
function WishProvider({ children }) {
  const [wishIds, setWishIds] = useState(loadWishIds)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishIds))
    } catch {
      // 저장하지 못해도 지금 화면에서는 찜이 유지된다.
    }
  }, [wishIds])

  // 찜하지 않은 상품이면 넣고, 이미 찜한 상품이면 뺀다.
  function toggleWish(id) {
    setWishIds((ids) => (ids.includes(id) ? ids.filter((wishId) => wishId !== id) : [...ids, id]))
  }

  return <WishContext value={{ wishIds, toggleWish }}>{children}</WishContext>
}

export default WishProvider
