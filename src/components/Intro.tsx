import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Heart } from 'lucide-react'
import { StarField } from './visuals/StarField'

type IntroProps = { onEnter: () => void }

export function Intro({ onEnter }: IntroProps) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.main className="intro-screen" exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.025 }} transition={{ duration: reducedMotion ? 0.15 : 0.8, ease: 'easeInOut' }}>
      <StarField />
      <div className="intro-corner intro-corner-top">A LOVE LETTER IN THE STARS <span>✦</span></div>
      <div className="intro-center">
        <motion.div className="intro-constellation" aria-hidden="true" animate={reducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}>
          <span className="constellation-star">✦</span><span className="constellation-dot dot-a" /><span className="constellation-dot dot-b" /><span className="constellation-dot dot-c" />
        </motion.div>
        <motion.p className="intro-kicker" initial={reducedMotion ? false : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : .3 }}>a little universe, made for you</motion.p>
        <motion.h1 initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : .45, duration: reducedMotion ? .15 : .8 }}>Our story<br /><em>begins here</em></motion.h1>
        <motion.p className="intro-subtitle" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : .8 }}>Для самого дорогого человека в моей жизни</motion.p>
        <motion.button className="intro-button" type="button" onClick={onEnter} whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : { scale: .98 }} initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : 1 }}>
          <span>Открыть мою вселенную</span><span className="intro-button-icon"><ArrowUpRight size={17} /></span>
        </motion.button>
        <motion.div className="intro-seal" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : 1.2 }}><Heart size={12} /> made with love</motion.div>
      </div>
      <div className="intro-corner intro-corner-bottom"><span>∞</span> SOMEWHERE BETWEEN TWO HEARTS</div>
    </motion.main>
  )
}
