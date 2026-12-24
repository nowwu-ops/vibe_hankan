import { useEffect, useRef } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'
import '../styles/product-search.css'

// 상품 목록 화면의 검색창. 글자를 입력하거나 지울 때마다 onChange 에 입력한 글자를 넘긴다.
function ProductSearch({ value, onChange }) {
  const inputRef = useRef(null)
  const { state } = useLocation()
  // GNB 검색 아이콘으로 들어왔을 때만 참. (새로고침, 뒤로 가기는 PUSH 가 아니다)
  const shouldFocus = useNavigationType() === 'PUSH' && state?.focusSearch === true

  useEffect(() => {
    if (shouldFocus) inputRef.current.focus({ preventScroll: true })
  }, [shouldFocus])

  // Enter: 이미 검색되어 있으므로 휴대폰 키보드만 내린다.
  function onSubmit(e) {
    e.preventDefault()
    inputRef.current.blur()
  }

  // X 버튼: 한 번에 지우고, 바로 다시 입력할 수 있게 검색창에 초점을 둔다.
  function onClear() {
    onChange('')
    inputRef.current.focus()
  }

  return (
    <form className="product-search" role="search" onSubmit={onSubmit}>
      <svg className="product-search-icon" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>
      <input
        ref={inputRef}
        id="product-search" // GNB 검색 아이콘이 이 이름으로 찾는다
        type="search"
        className="product-search-input"
        aria-label="상품 검색"
        placeholder="상품명을 입력하세요"
        enterKeyHint="search"
        autoComplete="off"
        maxLength={30}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value !== '' && (
        <button
          type="button"
          className="product-search-clear"
          aria-label="검색어 지우기"
          onClick={onClear}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" />
          </svg>
        </button>
      )}
    </form>
  )
}

export default ProductSearch
