// 한칸살림 가상 상품 데이터 (상품명 / 카테고리 / 가격)
// image 는 public/images 안의 경로로 쓴다. (배포 주소 base 는 card 에서 붙인다)
const products = [
  { id: 1, name: '수납 바구니', category: '수납', price: 2000, image: 'images/temp/temp-basket.svg' },
  { id: 2, name: '머그컵', category: '주방', price: 3000, image: 'images/temp/temp-mug.svg' },
  { id: 3, name: '스프링 노트', category: '문구', price: 1000, image: 'images/temp/temp-note.svg' },
  { id: 4, name: '밀폐용기 3종', category: '주방', price: 5000, image: 'images/temp/temp-container.svg' },
  { id: 5, name: '극세사 수건', category: '욕실', price: 3000, image: 'images/temp/temp-towel.svg' },
  // 6번째 상품은 목록에 없어 임시로 채운 것 (바꾸고 싶으면 이 줄만 고치면 된다)
  { id: 6, name: '칫솔꽂이', category: '욕실', price: 2000, image: 'images/temp/temp-toothbrush-holder.svg' },
]

export default products
