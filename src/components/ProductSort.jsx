import { productSorts } from '../data/productSorts.js'
import '../styles/product-sort.css'

// 상품 목록 화면의 정렬 선택 상자. 고르면 onChange 에 정렬 id 를 넘긴다.
function ProductSort({ value, onChange }) {
  return (
    <select
      className="product-sort"
      aria-label="정렬"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    >
      {productSorts.map(({ id, label }) => (
        <option key={id} value={id}>
          {label}
        </option>
      ))}
    </select>
  )
}

export default ProductSort
