import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Intro } from './components/Intro'
import { Hero } from './components/Hero'
import { OurStory } from './components/OurStory'
import { Gallery } from './components/Gallery'
import { LoveLetter } from './components/LoveLetter'
import { OurFuture } from './components/OurFuture'
import { FinalSurprise } from './components/FinalSurprise'
import { MusicPlayer } from './components/MusicPlayer'
import { Navigation } from './components/Navigation'
import { StarField } from './components/visuals/StarField'
import './App.css'

function App() {
  const [entered, setEntered] = useState(false)

  return (
    <>
      <AnimatePresence mode="wait">
        {!entered ? (
          <Intro key="intro" onEnter={() => setEntered(true)} />
        ) : (
          <motion.main className="universe-app" key="universe" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }}>
            <StarField />
            <header className="site-header">
              <a className="brand" href="#home" aria-label="Our Little Universe — наверх">
                <span className="brand-mark">✦</span><span>our little universe</span>
              </a>
              <Navigation />
              <MusicPlayer />
            </header>
            <Hero />
            <OurStory />
            <Gallery />
            <LoveLetter />
            <OurFuture />
            <FinalSurprise />
            <footer className="site-footer"><span>с любовью, для тебя</span><span>сделано из бесконечности и нежности <b>✦</b></span></footer>
          </motion.main>
        )}
      </AnimatePresence>
    </>
  )
}

export default App
