// 상품 목록 화면의 정렬. id 는 주소에 쓰고(예: ?sort=price-asc), label 은 선택 상자에 보인다.
export const DEFAULT_SORT = 'default'

// 실제로 파는 가격: 할인가가 있으면 할인가, 없으면 정가 (card 의 가격 줄과 같은 기준)
export const sellPrice = ({ price, salePrice }) =>
  salePrice != null && salePrice < price ? salePrice : price
const saleRate = (product) => (product.price - sellPrice(product)) / product.price

// compare 가 없는 기본순은 Supabase products 표의 sort_order 순서 그대로다.
export const productSorts = [
  { id: DEFAULT_SORT, label: '기본순' },
  { id: 'price-asc', label: '낮은 가격순', compare: (a, b) => sellPrice(a) - sellPrice(b) },
  { id: 'price-desc', label: '높은 가격순', compare: (a, b) => sellPrice(b) - sellPrice(a) },
  { id: 'sale', label: '할인율 순', compare: (a, b) => saleRate(b) - saleRate(a) },
]

// 원래 목록은 바꾸지 않고, 정렬한 새 목록을 돌려준다.
export function sortProducts(items, sortId) {
  const compare = productSorts.find((sort) => sort.id === sortId)?.compare
  return compare ? items.toSorted(compare) : items
}
