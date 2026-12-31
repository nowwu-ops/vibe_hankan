import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import ProductsStatus from '../components/ProductsStatus.jsx'
import QuantityPicker from '../components/QuantityPicker.jsx'
import { useCart } from '../components/useCart.js'
import { useProducts } from '../components/useProducts.js'
import { sellPrice } from '../data/productSorts.js'
import { ALL_TAB, productsPath } from '../data/productTabs.js'
import '../styles/product-list.css' // 품절 badge
import '../styles/toast.css'
import '../styles/cart.css'

const TOAST_MS = 4000 // '삭제했어요' toast 가 보이는 시간

// 원 단위 가격 글자 (예: 2500 → "2,500원")
const won = (price) => `${price.toLocaleString('ko-KR')}원`

// 장바구니 화면 (주소: #/cart)
// 장바구니에는 상품 id 와 수량만 있다. 이름, 가격, 재고, 사진은 DB 에서 불러온 상품에서 찾는다.
function Cart() {
  const { products, status } = useProducts()
  const { savedItems, changeQuantity, removeFromCart, restoreToCart } = useCart()
  // 방금 삭제한 상품과 있던 자리. null 이면 toast 가 보이지 않는다.
  const [removed, setRemoved] = useState(null)
  const titleRef = useRef(null)
  const isReady = status === 'ready'

  // 수량은 재고까지로 줄인다. 품절(재고 0)이면 0개가 되어 합계에서 빠진다.
  // amount: 상품별 금액 (할인가가 있으면 할인가 × 수량)
  const rows = savedItems.flatMap((item) => {
    const product = products.find(({ id }) => id === item.id)
    if (!product) return []
    const quantity = Math.min(item.quantity, product.stock)
    return [
      {
        product,
        quantity,
        amount: sellPrice(product) * quantity,
        soldOut: product.stock === 0,
        isReduced: quantity < item.quantity,
      },
    ]
  })
  const total = rows.reduce((sum, { amount }) => sum + amount, 0)

  // toast 를 잠시 뒤에 지운다. 다른 상품을 또 삭제하면 시간을 새로 센다.
  useEffect(() => {
    if (!removed) return
    const timer = setTimeout(() => setRemoved(null), TOAST_MS)
    return () => clearTimeout(timer)
  }, [removed])

  function onUndoClick() {
    restoreToCart(removed.item, removed.index)
    setRemoved(null)
    titleRef.current.focus()
  }

  function onRemoveClick(id) {
    const index = savedItems.findIndex((item) => item.id === id)
    setRemoved({ item: savedItems[index], index })
    removeFromCart(id)
    titleRef.current.focus() // 누른 버튼이 사라져도 키보드로 이어서 쓸 수 있게
  }

  return (
    <>
      <Header />
      <main className="cart">
        <h1 ref={titleRef} className="cart-title" tabIndex={-1}>
          장바구니
        </h1>
        {!isReady && <ProductsStatus />}
        {isReady && rows.length === 0 && (
          <div className="cart-empty">
            <p>장바구니가 비어 있어요</p>
            <Link to={productsPath(ALL_TAB)} className="cart-button">
              상품 보러 가기
            </Link>
          </div>
        )}
        {isReady && rows.length > 0 && (
          <>
            <ul className="cart-list">
              {rows.map(({ product, quantity, amount, soldOut, isReduced }) => (
                <li key={product.id} className="cart-item">
                  <img
                    className="cart-image"
                    src={`${import.meta.env.BASE_URL}images/${product.image}`}
                    alt=""
                    width="88"
                    height="88"
                  />
                  <h2 className="cart-name">
                    {/* 누르면 그 상품의 상세 창이 열린다. */}
                    <Link to={productsPath(ALL_TAB, { product: product.id })}>{product.name}</Link>
                  </h2>
                  <p className="cart-price">{won(sellPrice(product))}</p>
                  {soldOut ? (
                    <p className="cart-quantity cart-sold-out">
                      <span className="product-badge is-sold-out">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                          <circle cx="12" cy="12" r="9" />
                          <path d="M5.6 5.6l12.8 12.8" />
                        </svg>
                        품절
                      </span>
                      합계에서 뺐어요
                    </p>
                  ) : (
                    <>
                      <div className="cart-quantity">
                        <QuantityPicker
                          value={quantity}
                          max={product.stock}
                          onChange={(next) => changeQuantity(product.id, next)}
                        />
                      </div>
                      <p className="cart-amount">
                        <span className="sr-only">금액 </span>
                        {won(amount)}
                      </p>
                    </>
                  )}
                  <button
                    type="button"
                    className="cart-remove"
                    aria-label={`${product.name} 삭제`}
                    onClick={() => onRemoveClick(product.id)}
                  >
                    삭제
                  </button>
                  {isReduced && !soldOut && (
                    <p className="cart-note">
                      재고가 {product.stock}개라 {product.stock}개로 줄였어요
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <section className="cart-summary" aria-label="주문 금액">
              <p className="cart-total">
                상품 금액 합계 <strong className="cart-total-price">{won(total)}</strong>
              </p>
              {/* footer 의 배송 안내와 같은 말 */}
              <p className="cart-shipping">첫 주문은 배송비가 무료예요</p>
              {/* 휴대폰에서는 화면 아래에 고정된다. 살 수 있는 상품이 없으면 누를 수 없다. */}
              <div className="cart-order">
                {total > 0 ? (
                  <Link to="/checkout" className="cart-button">
                    주문하기
                  </Link>
                ) : (
                  <button type="button" className="cart-button" disabled>
                    주문하기
                  </button>
                )}
              </div>
            </section>
          </>
        )}
        <p className="toast cart-toast" role="status">
          {removed && (
            <>
              <span>삭제했어요</span>
              <button type="button" onClick={onUndoClick}>
                되돌리기
              </button>
            </>
          )}
        </p>
      </main>
    </>
  )
}

export default Cart
