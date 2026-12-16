import { motion } from 'motion/react'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Footer'
import { Nav } from './components/Nav'
import { Ambience, CursorGlow, Intro } from './components/effects'
import { ProgressBar } from './components/motion'
import { MotionProvider } from './lib/motion'
import { ThemeProvider } from './lib/theme'
import { Home } from './pages/Home'
import { Work } from './pages/Work'

function ScrollManager() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash)
      if (target) {
        window.setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 40)
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])
  return null
}

function Pages() {
  const location = useLocation()
  return (
    <motion.main
      key={location.pathname}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <Routes location={location}>
        <Route index element={<Home />} />
        <Route path="work/:slug" element={<Work />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </motion.main>
  )
}

export function App() {
  return (
    <ThemeProvider>
      <MotionProvider>
        <BrowserRouter>
        <Ambience />
        <Intro />
        <CursorGlow />
        <ProgressBar />
        <ScrollManager />
          <Nav />
          <Pages />
          <Footer />
        </BrowserRouter>
      </MotionProvider>
    </ThemeProvider>
  )
}
