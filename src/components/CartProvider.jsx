import { useEffect, useState } from 'react'
import { allProducts } from '../data/products.js'
import { CartContext } from './useCart.js'

const STORAGE_KEY = 'cart-items'

const stockOf = (id) => allProducts.find((product) => product.id === id)?.stock ?? 0

// 브라우저에 기억해 둔 장바구니를 읽는다. 없거나 읽을 수 없으면 빈 장바구니로 시작한다.
function loadCartItems() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    if (!Array.isArray(saved)) return []
    // 지금 살 수 있는 상품만 남기고, 수량은 재고를 넘지 않게 한다.
    return saved
      .filter((item) => Number.isInteger(item?.quantity) && item.quantity > 0 && stockOf(item.id) > 0)
      .map(({ id, quantity }) => ({ id, quantity: Math.min(quantity, stockOf(id)) }))
  } catch {
    return []
  }
}

// 장바구니에 담은 상품 목록. 예: [{ id: 'mug', quantity: 2 }]
// 모든 화면이 같이 쓰고, 새로고침해도 남도록 브라우저에 기억한다. 이름과 가격은 products.js 에서 찾는다.
function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(loadCartItems)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cartItems))
    } catch {
      // 저장하지 못해도 지금 화면에서는 장바구니가 유지된다.
    }
  }, [cartItems])

  // 장바구니에 담는다. 이미 담은 상품이면 수량을 더하되 재고까지만 담고, 실제로 담은 개수를 돌려준다.
  function addToCart(id, quantity) {
    const inCart = cartItems.find((item) => item.id === id)?.quantity ?? 0
    const added = Math.min(quantity, stockOf(id) - inCart)
    if (added <= 0) return 0

    setCartItems(
      inCart > 0
        ? cartItems.map((item) => (item.id === id ? { id, quantity: inCart + added } : item))
        : [...cartItems, { id, quantity: added }],
    )
    return added
  }

  return <CartContext value={{ cartItems, addToCart }}>{children}</CartContext>
}

export default CartProvider
