import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcuts from '../components/CategoryShortcuts.jsx'
import ProductDetail from '../components/ProductDetail.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import { useProducts } from '../components/useProducts.js'
import { getTabProducts, productsPath } from '../data/productTabs.js'

function Home() {
  const { products } = useProducts()

  return (
    <>
      <Header />
      <main>
        <Hero />
        <CategoryShortcuts />
        <ProductList id="product-list" title="베스트" items={getTabProducts(products, '베스트')} moreTo={productsPath('베스트')} />
        <ProductList id="new-products" title="신상품" items={getTabProducts(products, '신상품')} moreTo={productsPath('신상품')} />
        <Guide />
        <ProductDetail />
      </main>
    </>
  )
}

export default Home
