import { createClient } from '@supabase/supabase-js'

// Supabase 접속 부품. 주소와 공개 키는 .env.local 에서 읽는다. (코드에 직접 적지 않는다)
const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

// 값이 없으면 null. 사이트 전체가 멈추지 않고 상품 자리에만 오류 문구가 나오게 한다.
export const supabase = url && key ? createClient(url, key) : null
