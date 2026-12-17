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

function Header() {
  // 화면이 아직 없으므로 메뉴와 아이콘은 눌러도 이동하지 않는 버튼으로 둔다.
  return (
    <header className="header">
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
        <button type="button" className="header__logo">한칸살림</button>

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
        </div>
      </div>
    </header>
  )
}

export default Header
