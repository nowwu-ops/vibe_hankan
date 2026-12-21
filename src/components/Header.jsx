import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준 메뉴
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
const categoryMenus = ['전체', '수납', '주방', '욕실', '문구', '베스트', '신상품', '1,000원 코너']

function SearchIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <line x1="16.5" y1="16.5" x2="21" y2="21" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z" />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 4h2l2.2 11h11L20 8H6.2" />
      <circle cx="9" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="4" y1="7" x2="20" y2="7" />
      <line x1="4" y1="12" x2="20" y2="12" />
      <line x1="4" y1="17" x2="20" y2="17" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <line x1="6" y1="6" x2="18" y2="18" />
      <line x1="18" y1="6" x2="6" y2="18" />
    </svg>
  )
}

// 스크롤을 이만큼(px) 내리면 위 작은 줄을 숨기고 그림자를 넣는다.
const SCROLL_LIMIT = 10

function Header() {
  // 화면이 아직 없으므로 메뉴와 아이콘은 눌러도 이동하지 않는 버튼으로 둔다.
  // 로고는 메인 화면으로 이동하고 맨 위로 올라간다.
  const navigate = useNavigate()
  const handleLogoClick = () => {
    navigate('/')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  // 스크롤을 내렸는지
  const [isScrolled, setIsScrolled] = useState(false)
  // 휴대폰 햄버거 메뉴가 열렸는지
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_LIMIT)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!isMenuOpen) return undefined

    // 메뉴가 열려 있는 동안 뒤 화면이 스크롤되지 않게 한다.
    document.body.style.overflow = 'hidden'

    // Esc 키를 누르면 닫는다.
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    // 화면이 768px 이상으로 넓어지면 닫는다 (넓은 화면에는 햄버거 메뉴가 없다).
    const wideScreen = window.matchMedia('(min-width: 768px)')
    const handleWide = (event) => {
      if (event.matches) setIsMenuOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    wideScreen.addEventListener('change', handleWide)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKeyDown)
      wideScreen.removeEventListener('change', handleWide)
    }
  }, [isMenuOpen])

  const openMenu = () => setIsMenuOpen(true)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={`header${isScrolled ? ' header--scrolled' : ''}`}>
      {/* 위 작은 줄: 유틸 메뉴 */}
      <div className="header__util">
        <ul className="header__util-list">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="header__util-btn">{menu}</button>
            </li>
          ))}
        </ul>
      </div>

      {/* 메인 줄: 로고 / 카테고리 메뉴 / 아이콘 */}
      <div className="header__main">
        <button type="button" className="header__logo" onClick={handleLogoClick}>
          한칸살림
        </button>

        <nav className="header__nav" aria-label="카테고리 메뉴">
          <ul className="header__nav-list">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__nav-btn">{menu}</button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__icons">
          <button type="button" className="header__icon-btn" aria-label="검색">
            <SearchIcon />
          </button>
          <button type="button" className="header__icon-btn" aria-label="찜 0개">
            <HeartIcon />
            <span className="header__badge">0</span>
          </button>
          <button type="button" className="header__icon-btn" aria-label="장바구니 0개">
            <CartIcon />
            <span className="header__badge">0</span>
          </button>
          {/* 휴대폰(767px 이하)에서만 보이는 햄버거 버튼 */}
          <button
            type="button"
            className="header__menu-btn"
            aria-label="메뉴 열기"
            aria-expanded={isMenuOpen}
            aria-controls="header-drawer"
            onClick={openMenu}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* 햄버거 메뉴: 바깥 어두운 배경 (누르면 닫힘) */}
      <div
        className={`header__overlay${isMenuOpen ? ' header__overlay--open' : ''}`}
        onClick={closeMenu}
        aria-hidden="true"
      />

      {/* 햄버거 메뉴: 오른쪽에서 밀려 나오는 판 (위 카테고리, 아래 유틸 메뉴) */}
      <div
        id="header-drawer"
        className={`header__drawer${isMenuOpen ? ' header__drawer--open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="전체 메뉴"
      >
        <button type="button" className="header__close-btn" aria-label="메뉴 닫기" onClick={closeMenu}>
          <CloseIcon />
        </button>

        <nav aria-label="카테고리 메뉴">
          <ul className="header__drawer-nav-list">
            {categoryMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__drawer-nav-btn">{menu}</button>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="header__drawer-util-list">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="header__drawer-util-btn">{menu}</button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}

export default Header
