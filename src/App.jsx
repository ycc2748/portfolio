import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
// import Background from './components/Background'
import Navbar from './components/Navbar'
import BackToTop from './components/BackToTop'
import Home from './pages/Home'
import WorkDetail from './pages/WorkDetail'
import NotFound from './pages/NotFound'
import About from './pages/About'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function App() {
  return (
    <>
      {/* <Background /> */}
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work/:id" element={<WorkDetail />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <BackToTop />
    </>
  )
}

export default App
