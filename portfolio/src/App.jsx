import { useState, useEffect } from 'react'
import LoadingScreen from './components/LoadingScreen'
import ScrollProgress from './components/ScrollProgress'
import MouseGlow from './components/MouseGlow'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FeaturedWork from './components/FeaturedWork'
import Expertise from './components/Expertise'
import ProjectsGrid from './components/ProjectsGrid'
import About from './components/About'
import Timeline from './components/Timeline'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [darkMode, setDarkMode] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    if (darkMode) {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.remove('dark')
      html.classList.add('light')
    }
  }, [darkMode])

  return (
    <div className="min-h-screen transition-colors duration-500">
      <LoadingScreen isLoading={isLoading} />

      {!isLoading && (
        <>
          <ScrollProgress />
          <MouseGlow />
          <Navbar darkMode={darkMode} onToggleDark={() => setDarkMode(d => !d)} />
          <main>
            <Hero darkMode={darkMode} />
            <FeaturedWork darkMode={darkMode} />
            <Expertise darkMode={darkMode} />
            <ProjectsGrid darkMode={darkMode} />
            <About darkMode={darkMode} />
            <Timeline darkMode={darkMode} />
            <Contact darkMode={darkMode} />
          </main>
          <Footer darkMode={darkMode} />
        </>
      )}
    </div>
  )
}
