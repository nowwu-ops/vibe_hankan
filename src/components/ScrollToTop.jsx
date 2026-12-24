import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// 화면이나 tab 이 바뀌면 맨 위부터 보이게 한다. (화면에 그리는 것은 없다)
function ScrollToTop() {
  // key 는 이동할 때마다 바뀐다. 같은 메뉴를 다시 눌러도 맨 위로 간다.
  const { key } = useLocation()
  // 정렬처럼 주소만 바꿔 끼우는 이동(REPLACE)은 화면이 바뀐 것이 아니라서 스크롤을 그대로 둔다.
  const navigationType = useNavigationType()

  // 뒤로 가기, 새로고침 때 브라우저가 예전 스크롤 위치로 되돌리지 않게 한다.
  useEffect(() => {
    window.history.scrollRestoration = 'manual'
  }, [])

  useEffect(() => {
    if (navigationType !== 'REPLACE') window.scrollTo(0, 0)
  }, [key, navigationType])

  return null
}

export default ScrollToTop
