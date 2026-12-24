// 가상 상품 데이터 (카테고리마다 6개씩, 모두 24개).
// id 는 public/images/products 안의 그림 파일 이름과 같다. (예: id 'mug' → products/mug.png)
// price: 정가 / salePrice: 할인가(있는 상품만) / stock: 재고 수량(0 이면 품절)
// desc: 한 줄 설명 / isNew: 신상품 여부 / isBest: 베스트 여부 (true 예, false 아니오)
const items = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, stock: 24, desc: '선반 한 칸에 쏙 들어가는 크기라 자잘한 물건을 한 번에 정리해요.', isNew: false, isBest: false },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, stock: 18, desc: '칸을 나눠 서랍 속 양말과 소품이 섞이지 않게 해 줘요.', isNew: false, isBest: true },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 7000, salePrice: 5000, stock: 12, desc: '안 쓸 때는 납작하게 접어 두는 좁은 방용 수납함이에요.', isNew: false, isBest: false },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 21, desc: '얇고 미끄럼 없는 옷걸이로 좁은 옷장도 넉넉하게 써요.', isNew: false, isBest: false },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, stock: 27, desc: '충전기, 화장품, 상비약을 가방 속에서 한 번에 챙겨요.', isNew: false, isBest: false },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, stock: 30, desc: '책상 위에 엉킨 충전선을 붙여서 깔끔하게 잡아 줘요.', isNew: true, isBest: false },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, stock: 20, desc: '아침 커피부터 저녁 차까지, 손에 잘 잡히는 기본 머그예요.', isNew: false, isBest: false },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, stock: 16, desc: '코팅 팬을 긁지 않고 마지막 한 숟가락까지 깨끗하게 덜어요.', isNew: false, isBest: false },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 6000, salePrice: 5000, stock: 9, desc: '반찬과 남은 밥을 크기별로 나눠 담는 1인 가구용 세트예요.', isNew: false, isBest: true },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, stock: 29, desc: '거품이 잘 나는 수세미, 떨어지기 전에 미리 바꿔 두세요.', isNew: false, isBest: false },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, stock: 15, desc: '레시피 그대로 따라 하는 자취 요리 초보의 필수품이에요.', isNew: true, isBest: false },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, stock: 5, desc: '물, 주스, 아이스커피까지 두루 쓰는 투명한 기본 컵이에요.', isNew: false, isBest: false },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, stock: 22, desc: '물이 고이지 않아 세면대 위를 늘 깔끔하게 지켜 줘요.', isNew: false, isBest: false },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, stock: 26, desc: '적은 바디워시로도 거품이 풍성하게 나는 부드러운 샤워볼이에요.', isNew: false, isBest: false },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 4000, salePrice: 3000, stock: 14, desc: '물기를 빨리 머금고 빨리 마르는 도톰한 수건이에요.', isNew: false, isBest: true },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, stock: 0, desc: '발을 올리면 물기가 금방 사라지는 욕실 앞 매트예요.', isNew: false, isBest: false },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, stock: 19, desc: '샴푸와 핸드워시를 옮겨 담아 한 번에 꾹 눌러 써요.', isNew: false, isBest: false },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, stock: 11, desc: '젖은 욕실 바닥에서도 미끄러지지 않게 잡아 줘요.', isNew: false, isBest: false },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, stock: 28, desc: '끝까지 펼쳐지는 스프링 노트로 가계부도 메모도 가볍게 써요.', isNew: false, isBest: false },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, stock: 23, desc: '부드럽게 써지는 검정, 파랑, 빨강 세 가지 색 젤펜이에요.', isNew: false, isBest: false },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 1000, stock: 25, desc: '냉장고에도 모니터에도, 할 일을 붙여 두는 메모지 세트예요.', isNew: false, isBest: false },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 4000, salePrice: 3000, stock: 3, desc: '월세 날과 약속을 한눈에 보는 책상 위 작은 달력이에요.', isNew: false, isBest: false },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, stock: 17, desc: '흩어진 펜과 가위를 한곳에 세워 책상을 넓게 써요.', isNew: false, isBest: false },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, stock: 7, desc: '자국 없이 떼어지는 테이프로 벽 꾸미기와 라벨 붙이기를 해요.', isNew: true, isBest: false },
]

// 그림 경로는 id 로 만든다. (BASE_URL 은 ProductCard 에서 붙인다)
export const allProducts = items.map((item) => ({
  ...item,
  image: `products/${item.id}.png`,
}))

// 메인의 베스트: isBest 가 true 인 상품
export const products = allProducts.filter((product) => product.isBest)

// 메인의 신상품: isNew 가 true 인 상품
export const newProducts = allProducts.filter((product) => product.isNew)
