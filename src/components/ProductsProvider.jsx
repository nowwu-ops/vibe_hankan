import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase.js'
import { ProductsContext } from './useProducts.js'

// 표의 한 줄을 화면에서 쓰는 이름으로 바꾼다. (예: sale_price → salePrice)
const toProduct = (row) => ({
  id: row.id,
  name: row.name,
  category: row.category,
  price: row.price,
  salePrice: row.sale_price, // 할인하지 않으면 null
  stock: row.stock,
  image: row.image,
  desc: row.description,
  isNew: row.is_new,
  isBest: row.is_best,
})

// Supabase 의 products 표에서 상품을 sort_order 순서로 읽는다.
async function fetchProducts() {
  if (!supabase) {
    throw new Error('.env.local 에 VITE_SUPABASE_URL 과 VITE_SUPABASE_PUBLISHABLE_KEY 가 있는지 확인하세요.')
  }
  const { data, error } = await supabase.from('products').select().order('sort_order')
  if (error) throw error
  return data.map(toProduct)
}

// 사이트를 열 때 상품을 한 번 불러와 모든 화면이 같이 쓰게 한다.
function ProductsProvider({ children }) {
  const [state, setState] = useState({ status: 'loading', products: [] })
  const [attempt, setAttempt] = useState(0) // 바뀌면 다시 불러온다

  useEffect(() => {
    let ignore = false // 다시 불러오면 늦게 온 예전 결과는 버린다
    fetchProducts()
      .then((products) => {
        if (!ignore) setState({ status: 'ready', products })
      })
      .catch((error) => {
        console.error('상품을 불러오지 못했어요.', error)
        if (!ignore) setState({ status: 'error', products: [] })
      })
    return () => {
      ignore = true
    }
  }, [attempt])

  function reload() {
    setState({ status: 'loading', products: [] })
    setAttempt(attempt + 1)
  }

  return <ProductsContext value={{ ...state, reload }}>{children}</ProductsContext>
}

export default ProductsProvider
