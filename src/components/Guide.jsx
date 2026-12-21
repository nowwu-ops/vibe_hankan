import guideSteps from '../data/guideSteps.js'
import '../styles/Guide.css'

// 메인 섹션: 이용 안내 (골라 담기 -> 결제하기 -> 받아 보기)
function Guide() {
  return (
    <section className="guide">
      <h2 className="guide__title">이용 안내</h2>
      <ol className="guide__list">
        {guideSteps.map((step) => (
          <li key={step.id} className="guide__step">
            <span className="guide__num">STEP {step.id}</span>
            <h3 className="guide__step-title">{step.title}</h3>
            <p className="guide__desc">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Guide
