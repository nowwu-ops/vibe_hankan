import { useWish } from './useWish.js'
import '../styles/wish-button.css'

// 상품 card 이미지 오른쪽 아래의 찜(하트) 버튼. 누를 때마다 찜하기 / 찜 풀기.
function WishButton({ id, name }) {
  const { wishIds, toggleWish } = useWish()

  return (
    <button
      type="button"
      className="wish-button"
      aria-label={`${name} 찜`}
      aria-pressed={wishIds.includes(id)}
      onClick={() => toggleWish(id)}
    >
      {/* GNB 찜 아이콘과 같은 하트 */}
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20s-8-4.6-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.4 12 20 12 20Z" />
      </svg>
    </button>
  )
}

export default WishButton
