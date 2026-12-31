import { useEffect, useState } from 'react'
import { CartContext } from './useCart.js'
import { useProducts } from './useProducts.js'

const STORAGE_KEY = 'cart-items'

// 브라우저에 기억해 둔 장바구니를 읽는다. 없거나 읽을 수 없으면 빈 장바구니로 시작한다.
function loadCartItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    return saved.filter((item) => Number.isInteger(item?.quantity) && item.quantity > 0)
  } catch {
    return []
  }
}

// 장바구니에 담은 상품 목록. 예: [{ id: 'mug', quantity: 2 }]
// 모든 화면이 같이 쓰고, 새로고침해도 남도록 브라우저에 기억한다. 이름과 가격은 useProducts 의 상품에서 찾는다.
function CartProvider({ children }) {
  const { products, status } = useProducts()
  const [savedItems, setSavedItems] = useState(loadCartItems)

  const stockOf = (id) => products.find((product) => product.id === id)?.stock ?? 0

  // cartItems: 지금 살 수 있는 상품만 남기고, 수량은 재고를 넘지 않게 한다. (GNB 숫자와 합계의 기준)
  // savedItems: 담아 둔 그대로. 장바구니 화면이 품절되었거나 재고보다 많이 담긴 상품을 알려 줄 때 쓴다.
  // 상품을 아직 불러오지 못했으면 재고를 모르므로, 기억해 둔 그대로 쓴다. (장바구니가 비워지지 않게)
  const cartItems =
    status === 'ready'
      ? savedItems
          .filter(({ id }) => stockOf(id) > 0)
          .map(({ id, quantity }) => ({ id, quantity: Math.min(quantity, stockOf(id)) }))
      : savedItems

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedItems))
    } catch {
      // 저장하지 못해도 지금 화면에서는 장바구니가 유지된다.
    }
  }, [savedItems])

  // 장바구니에 담는다. 이미 담은 상품이면 수량을 더하되 재고까지만 담고, 실제로 담은 개수를 돌려준다.
  function addToCart(id, quantity) {
    const inCart = cartItems.find((item) => item.id === id)?.quantity ?? 0
    const added = Math.min(quantity, stockOf(id) - inCart)
    if (added <= 0) return 0

    setSavedItems((items) =>
      items.some((item) => item.id === id)
        ? items.map((item) => (item.id === id ? { id, quantity: inCart + added } : item))
        : [...items, { id, quantity: added }],
    )
    return added
  }

  // 장바구니 화면에서 수량을 바꾼다. 1부터 재고까지만 된다.
  function changeQuantity(id, quantity) {
    const next = Math.max(1, Math.min(quantity, stockOf(id)))
    setSavedItems((items) => items.map((item) => (item.id === id ? { id, quantity: next } : item)))
  }

  function removeFromCart(id) {
    setSavedItems((items) => items.filter((item) => item.id !== id))
  }

  // 삭제한 상품을 원래 자리(index)에 되돌린다.
  function restoreToCart(item, index) {
    setSavedItems((items) =>
      items.some(({ id }) => id === item.id) ? items : items.toSpliced(index, 0, item),
    )
  }

  const value = { cartItems, savedItems, addToCart, changeQuantity, removeFromCart, restoreToCart }
  return <CartContext value={value}>{children}</CartContext>
}

export default CartProvider
