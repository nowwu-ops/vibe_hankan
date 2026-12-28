import Header from './Header.jsx'
import '../styles/coming-soon.css'

// 아직 내용이 없는 화면에 같이 쓰는 부품: GNB, 화면 제목, 준비 중 문구
function ComingSoon({ title }) {
  return (
    <>
      <Header />
      <main className="coming-soon">
        <h1 className="coming-soon-title">{title}</h1>
        <p className="coming-soon-text">준비 중 입니다</p>
      </main>
    </>
  )
}

export default ComingSoon
