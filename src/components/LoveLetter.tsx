import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Heart, MailOpen } from 'lucide-react'
import { letter } from '../data/letter'
import { Reveal } from './Reveal'

export function LoveLetter() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <section className="content-section letter-section" id="letter">
      <Reveal className="section-heading"><p className="section-kicker">CHAPTER III · ОТ СЕРДЦА</p><h2>Несколько слов,<br /><em>которые я хочу тебе сказать</em></h2></Reveal>
      <Reveal className="letter-stage">
        <div className={`envelope ${isOpen ? 'envelope-open' : ''}`}>
          <AnimatePresence>
            {!isOpen && <motion.div className="letter-preview" initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -35, opacity: 0 }}><span>для моей любимой</span><Heart size={17} /></motion.div>}
          </AnimatePresence>
          <div className="envelope-back" />
          <div className="envelope-flap" />
          <div className="envelope-front"><span className="envelope-seal"><Heart size={17} fill="currentColor" /></span></div>
        </div>
        <AnimatePresence>
          {isOpen && <motion.article className="letter-paper" initial={{ opacity: 0, y: 28, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .7, delay: .25 }}>
            <div className="letter-paper-top"><MailOpen size={17} /><span>ПИСЬМО ДЛЯ ТЕБЯ</span><span>✦</span></div>
            <p>{letter}</p>
            <div className="letter-signoff"><span>навсегда твой</span><Heart size={15} /></div>
          </motion.article>}
        </AnimatePresence>
        <motion.button className="letter-toggle" type="button" onClick={() => setIsOpen(!isOpen)} whileHover={{ y: -2 }} whileTap={{ scale: .98 }}>
          {isOpen ? 'Сложить письмо' : 'Открыть письмо'} <span>{isOpen ? '−' : '✦'}</span>
        </motion.button>
      </Reveal>
    </section>
  )
}
