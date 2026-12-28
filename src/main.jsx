import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import TopBanner from './components/TopBanner.jsx'
import WishProvider from './components/WishProvider.jsx'
import './styles/theme.css'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ScrollToTop />
      {/* 모든 화면의 GNB 위에 나오는 띠배너 */}
      <TopBanner />
      {/* 화면을 옮겨도 찜한 상품이 유지되게 한다. */}
      <WishProvider>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
        </Routes>
      </WishProvider>
      {/* 모든 화면 맨 아래에 나오도록 Routes 바깥에 둔다. */}
      <Footer />
    </HashRouter>
  </StrictMode>,
)
