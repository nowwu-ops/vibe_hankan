import categories from '../data/categories.js'
//import { categories } from '../data/categories.js'
import products from '../data/products.js'
//import { products } from '../data/products.js'
import '../styles/CategoryShortcut.css'

// 메인 두 번째 섹션: 카테고리 바로가기 (수납 / 주방 / 욕실 / 문구)
// 상품 목록 화면을 만들면 버튼을 누를 때 그 카테고리로 이동하게 연결한다.
function CategoryShortcut() {
  return (
    <section className="category">
      <h2 className="category__title">카테고리 바로가기</h2>
      <ul className="category__list">
        {categories.map((category) => {
          // 가상 상품 데이터에서 이 카테고리 상품이 몇 개인지 센다.
          const count = products.filter((product) => product.category === category.name).length

          return (
            <li key={category.id}>
              <button type="button" className="category__btn">
                <span className="category__name">{category.name}</span>
                <span className="category__desc">{category.desc}</span>
                <span className="category__count">상품 {count}개</span>
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

export default CategoryShortcut
