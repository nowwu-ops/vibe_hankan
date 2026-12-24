import { categories } from './categories.js'
import { DEFAULT_SORT } from './productSorts.js'
import { allProducts, products, newProducts } from './products.js'

// 상품 목록 화면의 tab. 순서대로 화면에 나온다.
export const ALL_TAB = '전체'
export const productTabs = [ALL_TAB, ...categories, '베스트', '신상품']

// 고른 tab 에 보여 줄 상품
export function getTabProducts(tab) {
  if (tab === ALL_TAB) return allProducts
  if (tab === '베스트') return products
  if (tab === '신상품') return newProducts
  return allProducts.filter((product) => product.category === tab)
}

// tab(과 정렬)이 골라진 상품 목록 화면의 주소 (예: '수납' → /products?tab=수납)
// 처음 상태인 '전체'와 기본순은 주소에 적지 않는다.
export function productsPath(tab, sort = DEFAULT_SORT) {
  const params = new URLSearchParams()
  if (tab !== ALL_TAB) params.set('tab', tab)
  if (sort !== DEFAULT_SORT) params.set('sort', sort)
  const query = params.toString()
  return query ? `/products?${query}` : '/products'
}
