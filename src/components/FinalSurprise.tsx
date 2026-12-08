import { motion, useReducedMotion } from 'framer-motion'
import { Heart, Sparkles } from 'lucide-react'
import { Reveal } from './Reveal'

export function FinalSurprise() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="final-section" id="birthday">
      <div className="final-particles" aria-hidden="true">{Array.from({ length: 14 }, (_, i) => <motion.i key={i} style={{ left: `${(i * 37 + 11) % 100}%`, top: `${(i * 61 + 8) % 100}%`, animationDelay: `${i * -.43}s` }} animate={reducedMotion ? undefined : { y: [0, -13, 0], opacity: [.25, .8, .25] }} transition={{ duration: 4 + i % 4, repeat: Infinity, ease: 'easeInOut', delay: i * .13 }} />)}</div>
      <Reveal className="final-content">
        <div className="final-icon"><Heart size={21} fill="currentColor" /><Sparkles size={13} /></div>
        <p className="section-kicker">ИСТОРИЯ ПРОДОЛЖАЕТСЯ</p>
        <h2>С днём рождения,<br /><em>моя любовь!</em></h2>
        <p>Спасибо, что ты есть в моей жизни.<br />Я люблю тебя.</p>
        <span className="final-signature">твой муж <i>✦</i> всегда</span>
      </Reveal>
    </section>
  )
}
