import '../styles/guide.css'

// docs/brief.md 방문자 카드의 '지금 겪는 불편'(4번)과 '이러면 나간다'(6번)에 답하는 내용
const steps = [
  { title: '쉽게 고르기', desc: '카테고리와 가격대로 필요한 것만 찾아요.' },
  { title: '가격 보고 담기', desc: '가격부터 한눈에 보고, 하나만 담아도 돼요.' },
  { title: '주문하기', desc: '첫 주문은 배송비가 무료예요.' },
]

function Guide() {
  return (
    <section className="guide" aria-labelledby="guide-title">
      <h2 id="guide-title" className="guide-title">
        이용 안내
      </h2>
      <ol className="guide-list">
        {steps.map((step, index) => (
          <li key={step.title} className="guide-step">
            <span className="guide-number" aria-hidden="true">
              {index + 1}
            </span>
            <h3 className="guide-step-title">{step.title}</h3>
            <p className="guide-step-desc">{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Guide
