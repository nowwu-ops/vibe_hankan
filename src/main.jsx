import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import Cart from './pages/Cart.jsx'
import Checkout from './pages/Checkout.jsx'
import Orderdone from './pages/Orderdone.jsx'
import Login from './pages/Login.jsx'
import Signup from './pages/Signup.jsx'
import Mypage from './pages/Mypage.jsx'
import Admin from './pages/Admin.jsx'
import NotFound from './pages/NotFound.jsx'
import Footer from './components/Footer.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import TopBanner from './components/TopBanner.jsx'
import ProductsProvider from './components/ProductsProvider.jsx'
import WishProvider from './components/WishProvider.jsx'
import CartProvider from './components/CartProvider.jsx'
import './styles/theme.css'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <ScrollToTop />
      {/* 모든 화면의 GNB 위에 나오는 띠배너 */}
      <TopBanner />
      {/* Supabase 에서 불러온 상품을 모든 화면이 같이 쓰게 한다. */}
      <ProductsProvider>
        {/* 화면을 옮겨도 찜한 상품이 유지되게 한다. */}
        <WishProvider>
          {/* 화면을 옮겨도 장바구니에 담은 상품이 유지되게 한다. */}
          <CartProvider>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/orderdone" element={<Orderdone />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/mypage" element={<Mypage />} />
              <Route path="/admin" element={<Admin />} />
              {/* 위에 없는 주소 */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </CartProvider>
        </WishProvider>
      </ProductsProvider>
      {/* 모든 화면 맨 아래에 나오도록 Routes 바깥에 둔다. */}
      <Footer />
    </HashRouter>
  </StrictMode>,
)
