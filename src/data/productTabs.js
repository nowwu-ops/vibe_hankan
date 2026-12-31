import { categories } from './categories.js'
import { ALL_PRICE } from './priceRanges.js'
import { DEFAULT_SORT } from './productSorts.js'

// 상품 목록 화면의 tab. 순서대로 화면에 나온다.
export const ALL_TAB = '전체'
export const productTabs = [ALL_TAB, ...categories, '베스트', '신상품']

// 주소의 tab 을 읽는다. 없거나 모르는 이름이면 '전체'
export function readTab(searchParams) {
  const tab = searchParams.get('tab')
  return productTabs.includes(tab) ? tab : ALL_TAB
}

// 전체 상품(products) 중에서 고른 tab 에 보여 줄 상품
export function getTabProducts(products, tab) {
  if (tab === ALL_TAB) return products
  if (tab === '베스트') return products.filter((product) => product.isBest)
  if (tab === '신상품') return products.filter((product) => product.isNew)
  return products.filter((product) => product.category === tab)
}

// 이름에 검색어가 들어 있는 상품만 남긴다. 띄어쓰기와 영문 대소문자는 따지지 않는다.
const simplify = (text) => text.replace(/\s/g, '').toLowerCase()
export function searchProducts(items, query) {
  return items.filter((product) => simplify(product.name).includes(simplify(query)))
}

// tab(과 정렬, 검색어, 가격대)이 골라진 상품 목록 화면의 주소 (예: '수납' → /products?tab=수납)
// 처음 상태인 '전체', 기본순, 빈 검색어, 가격대 전체는 주소에 적지 않는다.
export function productsPath(tab, { sort = DEFAULT_SORT, query = '', price = ALL_PRICE, product = null } = {}) {
  const params = new URLSearchParams()
  if (tab !== ALL_TAB) params.set('tab', tab)
  if (sort !== DEFAULT_SORT) params.set('sort', sort)
  if (price !== ALL_PRICE) params.set('price', price)
  if (query) params.set('q', query)
  if (product) params.set('product', product) // 열려 있는 상세 창의 상품
  const search = params.toString()
  return search ? `/products?${search}` : '/products'
}

// '1,000원 코너'의 주소: tab 은 '전체', 가격대는 '1,000원' (GNB 와 hero 3장이 같이 쓴다)
export const thousandCornerPath = productsPath(ALL_TAB, { price: '1000' })
