import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from './Reveal'
import { StarField } from './visuals/StarField'

export function OurFuture() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="future-section" id="future">
      <StarField />
      <Reveal className="future-content">
        <p className="section-kicker">CHAPTER IV · НАШЕ ЗАВТРА</p>
        <div className="future-motif" aria-hidden="true"><motion.span animate={reducedMotion ? undefined : { rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}>✳</motion.span><i>✦</i><b>✧</b></div>
        <h2>Всё самое прекрасное<br /><em>ещё впереди</em></h2>
        <p>Я не знаю, сколько историй нас ждёт впереди,<br className="desktop-only" /> но я хочу прожить их рядом с тобой.</p>
        <span className="future-footnote">ОДНА ВСЕЛЕННАЯ · ДВА СЕРДЦА · БЕСКОНЕЧНОСТЬ ВПЕРЕДИ</span>
      </Reveal>
    </section>
  )
}
