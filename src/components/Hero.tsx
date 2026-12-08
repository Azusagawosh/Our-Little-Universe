import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, Sparkles } from 'lucide-react'
import { StarField } from './visuals/StarField'

export function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="hero-section" id="home" aria-labelledby="hero-title">
      <StarField />
      <div className="hero-copy-block">
        <motion.p className="section-kicker" initial={reducedMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}><Sparkles size={13} /> OUR LITTLE UNIVERSE</motion.p>
        <motion.h1 id="hero-title" initial={reducedMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reducedMotion ? 0 : .12, duration: reducedMotion ? .15 : .9 }}>Ты — моя самая<br /><em>красивая вселенная</em></motion.h1>
        <motion.p className="hero-description" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : .35 }}>Среди миллиардов звёзд я счастлив,<br className="desktop-only" /> что нашёл именно тебя.</motion.p>
        <motion.a className="scroll-cue" href="#story" initial={reducedMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: reducedMotion ? 0 : .8 }} whileHover={reducedMotion ? undefined : { y: 3 }}><span>листай нашу историю</span><span className="scroll-cue-icon"><ArrowDown size={15} /></span></motion.a>
      </div>
      <div className="moon-scene" aria-hidden="true">
        <motion.div className="moon-halo" animate={reducedMotion ? undefined : { scale: [1, 1.035, 1], opacity: [.65, .86, .65] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.div className="moon"><span className="moon-crater crater-one" /><span className="moon-crater crater-two" /><span className="moon-crater crater-three" /></motion.div>
        <span className="moon-caption">our little moon <i>✦</i> 01</span>
        <span className="orbit orbit-a" /><span className="orbit orbit-b" />
      </div>
      <div className="hero-bottom-note"><span>TO THE MOON & BACK</span><span>∞</span><span>ТЫ МОЙ ДОМ</span></div>
    </section>
  )
}
