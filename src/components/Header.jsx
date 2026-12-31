import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { utilMenu, categoryMenu } from '../data/menu.js'
import { ALL_TAB, productsPath, readTab, thousandCornerPath } from '../data/productTabs.js'
import { useWish } from './useWish.js'
import { useCart } from './useCart.js'
import { useProducts } from './useProducts.js'
import '../styles/header.css'

// count 가 있는 아이콘(찜, 장바구니)은 옆에 작은 숫자를 보여 준다.
// 두 숫자는 Header 안에서 실제 찜한 개수와 장바구니에 담은 개수로 바꾼다.
// to 는 누르면 이동하는 화면의 주소. 검색은 상품 목록의 검색창으로 간다.
const icons = [
  {
    label: '검색',
    shape: (
      <>
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </>
    ),
  },
  {
    label: '찜',
    to: '/mypage',
    count: 0,
    shape: <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20Z" />,
  },
  {
    label: '장바구니',
    to: '/cart',
    count: 0,
    shape: (
      <>
        <path d="M5 8h14l-1 12H6L5 8Z" />
        <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      </>
    ),
  },
]

// 카테고리 메뉴는 상품 목록 화면으로 이동한다.
// 검색 아이콘은 상품 목록 화면의 검색창으로 간다.
// 유틸 메뉴는 각 화면으로, 고객센터는 지금 화면의 footer 로 이동한다.
// 지금 보고 있는 화면의 메뉴는 aria-current 로 표시하고, 주 색과 밑줄로 보여 준다.
function Header() {
  const navigate = useNavigate()
  const { wishIds } = useWish()
  const { cartItems } = useCart()
  const isReady = useProducts().status === 'ready'
  // 장바구니 숫자: 담은 상품의 수량을 모두 더한다. (머그컵 2개 + 수건 1개 = 3)
  const cartCount = cartItems.reduce((sum, { quantity }) => sum + quantity, 0)
  // 숫자가 바뀐 횟수. 바뀔 때마다 숫자가 잠깐 커졌다 작아진다.
  // (화면을 처음 열 때와, 상품을 불러와 재고에 맞춰질 때는 움직이지 않는다)
  const [bumpCount, setBumpCount] = useState(0)
  const [last, setLast] = useState({ cartCount, isReady })
  if (cartCount !== last.cartCount || isReady !== last.isReady) {
    setLast({ cartCount, isReady })
    if (cartCount !== last.cartCount && last.isReady) setBumpCount(bumpCount + 1)
  }
  const { pathname } = useLocation()
  const [searchParams] = useSearchParams()
  // 상품 목록 화면에서 고른 tab. 다른 화면이면 null
  const currentTab = pathname === '/products' ? readTab(searchParams) : null
  const currentMark = (isCurrent) => (isCurrent ? 'page' : undefined)
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef(null)
  const closeButtonRef = useRef(null)

  // 스크롤을 내리면 header 아래에 그림자를 보여 준다.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 0)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 메뉴가 열려 있는 동안: 뒤 화면 스크롤을 막고, Esc 나 넓은 화면이 되면 닫는다.
  useEffect(() => {
    if (!menuOpen) return
    const menuButton = menuButtonRef.current
    const phone = window.matchMedia('(max-width: 767px)')
    const onKeyDown = (event) => event.key === 'Escape' && setMenuOpen(false)
    const onResize = () => !phone.matches && setMenuOpen(false)

    document.body.style.overflow = 'hidden'
    closeButtonRef.current.focus()
    window.addEventListener('keydown', onKeyDown)
    phone.addEventListener('change', onResize)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      phone.removeEventListener('change', onResize)
      menuButton.focus()
    }
  }, [menuOpen])

  // '1,000원 코너'는 가격대가 골라진 주소로, 나머지는 같은 이름의 tab 으로 이동한다.
  function onCategoryClick(name) {
    setMenuOpen(false)
    navigate(name === '1,000원 코너' ? thousandCornerPath : productsPath(name))
  }

  // 주소가 있으면 그 화면으로, 없으면(고객센터) 지금 화면의 footer 고객센터로 내려간다.
  function onUtilClick(to) {
    // 휴대폰 메뉴를 완전히 닫은 다음에 내려가야 중간에 멈추지 않는다.
    flushSync(() => setMenuOpen(false))
    if (to) navigate(to)
    else document.getElementById('customer-center').scrollIntoView()
  }

  // 상품 목록 화면이면 tab, 정렬, 검색어는 그대로 두고 맨 위 검색창에 초점만 둔다.
  // 다른 화면이면 상품 목록으로 이동하고, 초점은 ProductSearch 가 둔다.
  function onSearchClick() {
    const input = document.getElementById('product-search')
    if (input) {
      window.scrollTo(0, 0)
      input.focus({ preventScroll: true })
    } else {
      navigate(productsPath(ALL_TAB), { state: { focusSearch: true } })
    }
  }

  return (
    <>
    <header className={scrolled ? 'header is-scrolled' : 'header'}>
      <div className="header-inner">
        <nav className="header-util" aria-label="유틸 메뉴">
          <ul>
            {utilMenu.map(({ name, to }) => (
              <li key={name}>
                <button type="button" aria-current={currentMark(to === pathname)} onClick={() => onUtilClick(to)}>{name}</button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-main">
          <Link to="/" className="header-logo">한칸살림</Link>

          <nav className="header-category" aria-label="카테고리 메뉴">
            <ul>
              {categoryMenu.map((name) => (
                <li key={name}>
                  <button type="button" className={name === '1,000원 코너' ? 'menu-thousand' : undefined} aria-current={currentMark(name === currentTab)} onClick={() => onCategoryClick(name)}>{name}</button>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="header-icons">
            {icons.map(({ label, to, count: baseCount, shape }) => {
              const isCart = label === '장바구니'
              let count = baseCount
              if (label === '찜') count = wishIds.length
              if (isCart) count = cartCount
              return (
              <li key={label}>
                <button
                  type="button"
                  aria-label={count === undefined ? label : `${label} ${count}개`}
                  title={label}
                  onClick={to ? () => navigate(to) : onSearchClick}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {shape}
                  </svg>
                  {count !== undefined && (
                    // key: 담을 때마다 숫자를 새로 그려서 움직임을 처음부터 다시 보여 준다.
                    <span
                      key={isCart ? bumpCount : label}
                      className={isCart && bumpCount > 0 ? 'header-count is-bumped' : 'header-count'}
                    >
                      {count}
                    </span>
                  )}
                </button>
              </li>
              )
            })}
            {/* 햄버거 버튼: 휴대폰 화면에서만 보인다. */}
            <li>
              <button
                ref={menuButtonRef}
                type="button"
                className="header-menu-button"
                aria-label="메뉴 열기"
                aria-expanded={menuOpen}
                aria-controls="drawer"
                onClick={() => setMenuOpen(true)}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </header>

    <div className={menuOpen ? 'drawer is-open' : 'drawer'} id="drawer">
      {/* 어두운 바깥 부분을 누르면 닫힌다. */}
      <div className="drawer-backdrop" onClick={() => setMenuOpen(false)} />
      <div className="drawer-panel" role="dialog" aria-modal="true" aria-label="전체 메뉴">
        <button
          ref={closeButtonRef}
          type="button"
          className="drawer-close"
          aria-label="메뉴 닫기"
          onClick={() => setMenuOpen(false)}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
        <nav aria-label="카테고리 메뉴">
          <ul className="drawer-category">
            {categoryMenu.map((name) => (
              <li key={name}>
                <button type="button" className={name === '1,000원 코너' ? 'menu-thousand' : undefined} aria-current={currentMark(name === currentTab)} onClick={() => onCategoryClick(name)}>{name}</button>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="유틸 메뉴">
          <ul className="drawer-util">
            {utilMenu.map(({ name, to }) => (
              <li key={name}>
                <button type="button" aria-current={currentMark(to === pathname)} onClick={() => onUtilClick(to)}>{name}</button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
    </>
  )
}

export default Header
