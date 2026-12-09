import { useCallback, useState } from 'react'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import Projects from './components/Projects.jsx'
import { Experience, Skills } from './components/About.jsx'
import Contact from './components/Contact.jsx'
import useReveal from './useReveal.js'

export default function App() {
  const [contactOpen, setContactOpen] = useState(false)
  const openContact = useCallback(() => setContactOpen(true), [])
  const closeContact = useCallback(() => setContactOpen(false), [])
  useReveal()

  return (
    <>
      <Nav onContact={openContact} />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Skills />
        <Contact open={contactOpen} onOpen={openContact} onClose={closeContact} />
      </main>
    </>
  )
}
