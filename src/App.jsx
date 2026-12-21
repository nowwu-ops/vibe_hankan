import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
      {/* 모든 화면 맨 아래에 나오는 footer */}
      <Footer />
    </>
  )
}

export default App
