import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import QuantityPicker from './QuantityPicker.jsx'
import { useCart } from './useCart.js'
import '../styles/toast.css'
import '../styles/product-modal.css'

const MESSAGE_MS = 4000 // 담은 뒤 toast 가 보이는 시간 ('장바구니 보기'를 누를 수 있게 넉넉히)
const LOW_STOCK = 5 // 재고가 이만큼 이하면 '남은 수량'으로 알려 준다

// 원 단위 가격 글자 (예: 2500 → "2,500원")
const won = (price) => `${price.toLocaleString('ko-KR')}원`

// 상품 카드를 누르면 뜨는 상세 정보 창 부품.
// product 가 있으면 열리고, null 이면 닫힌다. 닫을 때는 onClose 를 부른다.
// 브라우저에 있는 <dialog> 를 써서 ESC 로 닫기, 창 안에 초점 가두기를 그대로 쓴다.
function ProductModal({ product, onClose }) {
  const dialogRef = useRef(null)
  const closeButtonRef = useRef(null)

  const { addToCart } = useCart()
  // 담은 뒤의 안내 문구. null 이면 보이지 않는다.
  const [message, setMessage] = useState(null)

  // 고른 수량. 창을 새로 열 때마다 1부터 시작하고, 안내 문구도 지운다.
  const [quantity, setQuantity] = useState(1)
  const [lastProduct, setLastProduct] = useState(product)
  if (product !== lastProduct) {
    setLastProduct(product)
    setQuantity(1)
    setMessage(null)
  }

  // 안내 문구를 잠시 뒤에 지운다. 다시 담으면 시간을 새로 센다.
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [message])

  // 고른 수량을 담는다. 이미 담은 것과 합쳐 재고를 넘으면 재고까지만 담긴다.
  function onAddClick() {
    const added = addToCart(product.id, quantity)
    const { stock } = product
    const text =
      added === quantity ? '장바구니에 담았어요' : `재고가 ${stock}개라 ${stock}개까지만 담았어요`
    setMessage({ text }) // 같은 문구여도 시간을 새로 세도록 매번 새 객체를 넣는다
  }

  useEffect(() => {
    if (!product) return
    const dialog = dialogRef.current
    // 열기 전에 초점이 있던 곳(누른 card)을 기억해 둔다.
    const opener = document.activeElement

    dialog.showModal()
    closeButtonRef.current.focus() // 열리면 X 버튼에 초점
    document.body.classList.add('modal-open') // 뒤쪽 화면 스크롤 막기

    // 닫힐 때(product 가 null 이 될 때) 되돌린다.
    return () => {
      if (dialog.open) dialog.close()
      document.body.classList.remove('modal-open')
      opener?.focus() // 눌렀던 card 로 초점 돌려주기
    }
  }, [product])

  // modal 바깥 어두운 배경을 누르면 닫는다. (창 안쪽을 누르면 e.target 이 안쪽 요소라 닫히지 않는다)
  function onBackdropClick(e) {
    if (e.target === dialogRef.current) onClose()
  }

  const hasSale = product?.salePrice != null && product.salePrice < product.price
  // 할인율: 상품 card 와 같게 소수점은 반올림한다. (예: 4,000원 → 3,000원이면 25)
  const saleRate = hasSale ? Math.round(((product.price - product.salePrice) / product.price) * 100) : 0
  const soldOut = product?.stock === 0
  // 합계: 할인가가 있으면 할인가 × 수량
  const total = product ? (hasSale ? product.salePrice : product.price) * quantity : 0

  let stockText = `재고 ${product?.stock}개`
  if (product?.stock <= LOW_STOCK) stockText = `남은 수량 ${product.stock}개`
  if (soldOut) stockText = '품절된 상품이에요'

  return (
    <dialog
      ref={dialogRef}
      className="product-modal"
      aria-labelledby="product-modal-title"
      // ESC 키로 닫혀도 여기로 온다. (다른 상품으로 바뀌어 다시 열린 때는 닫지 않는다)
      onClose={() => !dialogRef.current?.open && onClose()}
      onClick={onBackdropClick}
    >
      {product && (
        <div className="product-modal-body">
          <button
            ref={closeButtonRef}
            type="button"
            className="product-modal-close"
            aria-label="닫기"
            onClick={onClose}
          >
            ×
          </button>

          {/* 배포 주소(base)에서도 보이도록 BASE_URL 을 붙인다. */}
          <img
            className="product-modal-image"
            src={`${import.meta.env.BASE_URL}images/${product.image}`}
            alt={product.name}
            width="400"
            height="400"
          />

          <div className="product-modal-info">
            {(product.isBest || product.isNew) && (
              <p className="product-modal-badges">
                {product.isBest && <span className="product-modal-badge is-best">BEST</span>}
                {product.isNew && <span className="product-modal-badge is-new">NEW</span>}
              </p>
            )}

            <h2 id="product-modal-title" className="product-modal-name">
              {product.name}
            </h2>
            <p className="product-modal-category">{product.category}</p>

            {hasSale ? (
              <p className="product-modal-price">
                <del className="product-modal-price-regular">
                  <span className="sr-only">정가 </span>
                  {won(product.price)}
                </del>
                <strong className="product-modal-price-main">
                  <span className="sr-only">할인가 </span>
                  {won(product.salePrice)}
                </strong>
                <span className="product-modal-price-rate">
                  <span className="sr-only">할인율 </span>
                  {saleRate}%
                </span>
              </p>
            ) : (
              <p className="product-modal-price">
                <strong className="product-modal-price-main">{won(product.price)}</strong>
              </p>
            )}

            <p className="product-modal-desc">{product.desc}</p>

            <p className={soldOut ? 'product-modal-stock is-sold-out' : 'product-modal-stock'}>
              {stockText}
            </p>

            {/* 수량, 합계, 담기 버튼. 휴대폰에서는 화면 아래에 고정된다. */}
            <div className="product-modal-buy">
              <div className="product-modal-quantity">
                <span aria-hidden="true">수량</span>
                <QuantityPicker value={quantity} max={product.stock} onChange={setQuantity} />
              </div>
              {!soldOut && (
                <p className="product-modal-total">
                  합계 <strong className="product-modal-total-price">{won(total)}</strong>
                </p>
              )}
              <button type="button" className="product-modal-add" disabled={soldOut} onClick={onAddClick}>
                {soldOut ? '품절' : '장바구니 담기'}
              </button>
              {/* 담은 뒤의 toast. 화면 읽기 프로그램이 읽도록 비어 있을 때도 남겨 둔다. */}
              <p className="toast product-modal-message" role="status">
                {message && (
                  <>
                    <span>{message.text}</span>
                    <Link to="/cart">장바구니 보기</Link>
                  </>
                )}
              </p>
            </div>
          </div>
        </div>
      )}
    </dialog>
  )
}

export default ProductModal
