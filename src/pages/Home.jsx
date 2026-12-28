import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { products, newProducts } from '../data/products.js'

const MAIN_COUNT = 4 // 메인의 베스트, 신상품에 보여 줄 개수 (PC 에서 한 줄)

function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryShortcuts />
        <ProductList id="product-list" title="베스트" items={products.slice(0, MAIN_COUNT)} />
        <ProductList id="new-products" title="신상품" items={newProducts.slice(0, MAIN_COUNT)} />
        <Guide />
      </main>
    </>
  )
}

export default Home
