import '../styles/quantity-picker.css'

// 수량 -/+ 버튼. 1부터 max(재고)까지만 바뀌고, 품절(max 가 0)이면 둘 다 눌리지 않는다.
// 고른 수량은 이 부품을 쓰는 쪽이 value 로 주고, 바뀌면 onChange 로 알려 준다.
function QuantityPicker({ value, max, onChange }) {
  const canMinus = max > 0 && value > 1
  const canPlus = value < max

  // disabled 대신 aria-disabled 를 쓴다. (1이나 재고에 닿아도 키보드 초점이 사라지지 않게)
  return (
    <div className="quantity-picker" role="group" aria-label="수량">
      <button
        type="button"
        aria-label="수량 줄이기"
        aria-disabled={!canMinus}
        onClick={() => canMinus && onChange(value - 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12" />
        </svg>
      </button>
      <span className="quantity-picker-value" role="status">
        {value}
      </span>
      <button
        type="button"
        aria-label="수량 늘리기"
        aria-disabled={!canPlus}
        onClick={() => canPlus && onChange(value + 1)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 12h12M12 6v12" />
        </svg>
      </button>
    </div>
  )
}

export default QuantityPicker
