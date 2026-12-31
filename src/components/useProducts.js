import { createContext, useContext } from 'react'

export const ProductsContext = createContext(null)

// 상품 목록(products), 불러오기 상태(status: loading / ready / error), 다시 불러오기(reload)를 꺼내 쓴다.
// 값은 ProductsProvider 가 준다.
export function useProducts() {
  return useContext(ProductsContext)
}
