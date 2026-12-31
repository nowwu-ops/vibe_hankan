import { createContext, useContext } from 'react'

export const CartContext = createContext(null)

// 장바구니에 담은 상품(살 수 있는 것만 cartItems, 담아 둔 그대로 savedItems)과
// 담기(addToCart), 수량 바꾸기(changeQuantity), 삭제(removeFromCart), 되돌리기(restoreToCart)를 꺼내 쓴다. 값은 CartProvider 가 준다.
export function useCart() {
  return useContext(CartContext)
}
