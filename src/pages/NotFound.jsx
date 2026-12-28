import { Link } from 'react-router-dom'
import Header from '../components/Header.jsx'
import '../styles/coming-soon.css'

// 없는 주소로 들어왔을 때 나오는 화면
function NotFound() {
  return (
    <>
      <Header />
      <main className="coming-soon">
        <h1 className="coming-soon-title">페이지를 찾을 수 없습니다</h1>
        <Link to="/" className="coming-soon-button">
          메인으로 가기
        </Link>
      </main>
    </>
  )
}

export default NotFound
