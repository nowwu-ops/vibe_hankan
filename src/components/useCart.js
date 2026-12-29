import { createContext, useContext } from 'react'

export const CartContext = createContext(null)

// 장바구니에 담은 상품(cartItems)과 담기(addToCart)를 꺼내 쓴다. 값은 CartProvider 가 준다.
export function useCart() {
  return useContext(CartContext)
}
