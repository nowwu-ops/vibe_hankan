-- 한칸살림 상품 표와 가상 상품 24개 (원본: src/data/products.js)
-- Supabase 의 SQL Editor 에 전체를 붙여 넣고 실행한다. 여러 번 실행해도 된다.
-- 주의: 다시 실행하면 표를 지우고 새로 만든다. Supabase 에서 직접 고친 값(재고 등)은 아래 값으로 돌아간다.
-- 중간에 오류가 나면 아무것도 저장되지 않는다. (begin ~ commit)

begin;

-- 1. products 표 만들기 (이미 있으면 지우고 다시 만든다. 권한 규칙도 표와 함께 지워진다)
drop table if exists public.products;

create table public.products (
  id text primary key, -- 영문 소문자, 그림 파일 이름과 같다 (예: mug)
  name text not null,
  category text not null, -- 수납 / 주방 / 욕실 / 문구
  price integer not null, -- 정가 (원)
  sale_price integer, -- 할인가 (원). 할인하지 않으면 비운다
  stock integer not null check (stock >= 0), -- 재고. 0 이면 품절
  image text not null, -- public/images 안의 경로
  description text not null, -- 한 줄 설명
  is_new boolean not null default false,
  is_best boolean not null default false,
  sort_order integer not null -- products.js 에 적힌 순서 (1부터)
);

-- 2. 권한: RLS 를 켜고, 누구나 보기만 할 수 있는 규칙 하나만 둔다 (추가·수정·삭제 규칙은 없다)
alter table public.products enable row level security;

create policy "누구나 상품 보기"
on public.products for select
to anon, authenticated
using (true);

-- 3. Data API 공개 허락: 보기(select)만
revoke all on table public.products from anon, authenticated; -- 자동으로 붙은 다른 권한을 먼저 지운다
grant select on table public.products to anon, authenticated;

-- 4. 상품 24개 넣기
insert into public.products
  (id, name, category, price, sale_price, stock, image, description, is_new, is_best, sort_order)
values
  ('storage-basket', '수납 바구니', '수납', 2000, null, 24, 'products/storage-basket.webp', '선반 한 칸에 쏙 들어가는 크기라 자잘한 물건을 한 번에 정리해요.', false, false, 1),
  ('drawer-organizer', '서랍 정리함', '수납', 3000, null, 18, 'products/drawer-organizer.webp', '칸을 나눠 서랍 속 양말과 소품이 섞이지 않게 해 줘요.', false, true, 2),
  ('folding-box', '접이식 수납함', '수납', 7000, 5000, 12, 'products/folding-box.webp', '안 쓸 때는 납작하게 접어 두는 좁은 방용 수납함이에요.', true, false, 3),
  ('hangers', '옷걸이 10개', '수납', 3000, 2000, 21, 'products/hangers.webp', '얇고 미끄럼 없는 옷걸이로 좁은 옷장도 넉넉하게 써요.', false, false, 4),
  ('pouch', '정리 파우치', '수납', 1000, null, 27, 'products/pouch.webp', '충전기, 화장품, 상비약을 가방 속에서 한 번에 챙겨요.', false, false, 5),
  ('cable-clip', '케이블 클립', '수납', 1000, null, 30, 'products/cable-clip.webp', '책상 위에 엉킨 충전선을 붙여서 깔끔하게 잡아 줘요.', true, false, 6),
  ('mug', '머그컵', '주방', 3000, null, 20, 'products/mug.webp', '아침 커피부터 저녁 차까지, 손에 잘 잡히는 기본 머그예요.', false, true, 7),
  ('spatula', '실리콘 주걱', '주방', 2000, null, 16, 'products/spatula.webp', '코팅 팬을 긁지 않고 마지막 한 숟가락까지 깨끗하게 덜어요.', false, false, 8),
  ('food-container', '밀폐용기 3종', '주방', 6000, 5000, 9, 'products/food-container.webp', '반찬과 남은 밥을 크기별로 나눠 담는 1인 가구용 세트예요.', false, true, 9),
  ('scrubber', '수세미 3개', '주방', 1000, null, 29, 'products/scrubber.webp', '거품이 잘 나는 수세미, 떨어지기 전에 미리 바꿔 두세요.', false, false, 10),
  ('measuring-spoon', '계량스푼', '주방', 2000, null, 15, 'products/measuring-spoon.webp', '레시피 그대로 따라 하는 자취 요리 초보의 필수품이에요.', true, false, 11),
  ('glass-cup', '유리컵 2개', '주방', 3000, null, 5, 'products/glass-cup.webp', '물, 주스, 아이스커피까지 두루 쓰는 투명한 기본 컵이에요.', false, false, 12),
  ('toothbrush-holder', '칫솔꽂이', '욕실', 2000, null, 22, 'products/toothbrush-holder.webp', '물이 고이지 않아 세면대 위를 늘 깔끔하게 지켜 줘요.', false, true, 13),
  ('shower-ball', '샤워볼', '욕실', 1000, null, 26, 'products/shower-ball.webp', '적은 바디워시로도 거품이 풍성하게 나는 부드러운 샤워볼이에요.', false, false, 14),
  ('towel', '극세사 수건', '욕실', 4000, 3000, 14, 'products/towel.webp', '물기를 빨리 머금고 빨리 마르는 도톰한 수건이에요.', false, true, 15),
  ('bath-mat', '규조토 발매트', '욕실', 5000, null, 0, 'products/bath-mat.webp', '발을 올리면 물기가 금방 사라지는 욕실 앞 매트예요.', false, false, 16),
  ('dispenser', '디스펜서 용기', '욕실', 2000, null, 19, 'products/dispenser.webp', '샴푸와 핸드워시를 옮겨 담아 한 번에 꾹 눌러 써요.', true, false, 17),
  ('non-slip-mat', '미끄럼방지 매트', '욕실', 3000, null, 11, 'products/non-slip-mat.webp', '젖은 욕실 바닥에서도 미끄러지지 않게 잡아 줘요.', false, false, 18),
  ('spring-note', '스프링 노트', '문구', 1000, null, 28, 'products/spring-note.webp', '끝까지 펼쳐지는 스프링 노트로 가계부도 메모도 가볍게 써요.', false, true, 19),
  ('gel-pen', '젤펜 3색', '문구', 2000, null, 23, 'products/gel-pen.webp', '부드럽게 써지는 검정, 파랑, 빨강 세 가지 색 젤펜이에요.', false, false, 20),
  ('sticky-notes', '포스트잇 세트', '문구', 1000, null, 25, 'products/sticky-notes.webp', '냉장고에도 모니터에도, 할 일을 붙여 두는 메모지 세트예요.', false, false, 21),
  ('desk-calendar', '탁상 달력', '문구', 4000, 3000, 3, 'products/desk-calendar.webp', '월세 날과 약속을 한눈에 보는 책상 위 작은 달력이에요.', true, false, 22),
  ('pencil-holder', '연필꽂이', '문구', 2000, null, 17, 'products/pencil-holder.webp', '흩어진 펜과 가위를 한곳에 세워 책상을 넓게 써요.', false, false, 23),
  ('masking-tape', '마스킹테이프 5종', '문구', 3000, null, 7, 'products/masking-tape.webp', '자국 없이 떼어지는 테이프로 벽 꾸미기와 라벨 붙이기를 해요.', true, false, 24);

commit;
