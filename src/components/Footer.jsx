import footerInfo from '../data/footerInfo.js'
import '../styles/Footer.css'

// 모든 화면 맨 아래 footer
// 3단: ① 상호와 저작권 ② 고객센터 ③ 이용 안내 + 맨 아래 오른쪽 '관리자' 링크
function Footer() {
  const year = new Date().getFullYear()

  // 관리자 화면이 아직 없으니 눌러도 이동하지 않게 막는다.
  // 관리자 화면을 만들면 이 함수와 onClick 만 지우면 된다.
  const handleAdminClick = (event) => {
    event.preventDefault()
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__col">
          <p className="footer__logo">{footerInfo.name}</p>
          <p className="footer__text">© {year} {footerInfo.name}. All rights reserved.</p>
        </div>

        <div className="footer__col">
          <h2 className="footer__heading">고객센터</h2>
          <p className="footer__phone">{footerInfo.cs.phone}</p>
          <p className="footer__text">{footerInfo.cs.hours}</p>
          <p className="footer__text">{footerInfo.cs.email}</p>
        </div>

        <div className="footer__col">
          <h2 className="footer__heading">이용 안내</h2>
          <ul className="footer__list">
            {footerInfo.guides.map((guide) => (
              <li key={guide} className="footer__text">{guide}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <a href="#/admin" className="footer__admin" onClick={handleAdminClick}>
          관리자
        </a>
      </div>
    </footer>
  )
}

export default Footer
