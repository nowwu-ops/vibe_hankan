import Header from '../components/Header.jsx'
import Hero from '../components/Hero.jsx'
import CategoryShortcut from '../components/CategoryShortcut.jsx'
import ProductList from '../components/ProductList.jsx'
import Guide from '../components/Guide.jsx'
import '../styles/Home.css'

function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Guide />
      <CategoryShortcut />
      <ProductList />
      <main className="home">
        <p className="home__message">한칸살림 준비 중</p>
      </main>
    </>
  )
}

export default Home
