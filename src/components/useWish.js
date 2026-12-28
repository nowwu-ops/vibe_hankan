import { createContext, useContext } from 'react'

export const WishContext = createContext(null)

// 찜 목록(wishIds)과 찜하기/풀기(toggleWish)를 꺼내 쓴다. 값은 WishProvider 가 준다.
export function useWish() {
  return useContext(WishContext)
}
