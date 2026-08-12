import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Loader from './components/layout/Loader'
import Cursor from './components/layout/Cursor'
import Layout from './components/layout/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Programs from './pages/Programs'
import VersePage from './pages/VersePage'
import Community from './pages/Community'
import News from './pages/News'
import NewsDetail from './pages/NewsDetail'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'
import { useLenis } from './lib/useLenis'
import { useReducedMotion } from './lib/useReducedMotion'

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const reducedMotion = useReducedMotion()
  useLenis(!reducedMotion)

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setLoaded(true)} />
      <Cursor />
      <div aria-hidden={!loaded ? true : undefined}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="programs" element={<Programs />} />
            <Route path="programs/:verseId" element={<VersePage />} />
            <Route path="community" element={<Community />} />
            <Route path="news" element={<News />} />
            <Route path="news/:slug" element={<NewsDetail />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </div>
    </MotionConfig>
  )
}
