import { sellPrice } from './productSorts.js'

// 상품 목록 화면의 가격대. id 는 주소에 쓰고(예: ?price=1000), label 은 버튼에 보인다.
// price 와 가격이 같은 상품만 나온다. price 가 없는 '전체'는 모두 나온다.
export const ALL_PRICE = 'all'
export const priceRanges = [
  { id: ALL_PRICE, label: '전체' },
  { id: '1000', label: '1,000원', price: 1000 },
  { id: '2000', label: '2,000원', price: 2000 },
  { id: '3000', label: '3,000원', price: 3000 },
  { id: '5000', label: '5,000원', price: 5000 },
]

// 고른 가격대의 상품만 남긴다. 할인가가 있으면 할인가 기준이다.
export function filterByPrice(items, rangeId) {
  const range = priceRanges.find(({ id }) => id === rangeId)
  if (range?.price === undefined) return items
  return items.filter((product) => sellPrice(product) === range.price)
}
