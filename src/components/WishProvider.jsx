import { useEffect, useState } from 'react'
import { useProducts } from './useProducts.js'
import { WishContext } from './useWish.js'

const STORAGE_KEY = 'wish-ids'

// 브라우저에 기억해 둔 찜 목록을 읽는다. 없거나 읽을 수 없으면 빈 목록으로 시작한다.
function loadWishIds() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved : []
  } catch {
    return []
  }
}

// 찜한 상품 id 목록. 모든 화면이 같이 쓰고, 새로고침해도 남도록 브라우저에 기억한다.
function WishProvider({ children }) {
  const { products, status } = useProducts()
  const [savedIds, setSavedIds] = useState(loadWishIds)

  // 지금 파는 상품만 남긴다. (없어진 상품이 GNB 숫자에 세어지지 않게)
  // 상품을 아직 불러오지 못했으면 기억해 둔 그대로 쓴다.
  const wishIds =
    status === 'ready' ? savedIds.filter((id) => products.some((product) => product.id === id)) : savedIds

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedIds))
    } catch {
      // 저장하지 못해도 지금 화면에서는 찜이 유지된다.
    }
  }, [savedIds])

  // 찜하지 않은 상품이면 넣고, 이미 찜한 상품이면 뺀다.
  function toggleWish(id) {
    setSavedIds((ids) => (ids.includes(id) ? ids.filter((wishId) => wishId !== id) : [...ids, id]))
  }

  return <WishContext value={{ wishIds, toggleWish }}>{children}</WishContext>
}

export default WishProvider
