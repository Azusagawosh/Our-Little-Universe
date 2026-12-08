import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import { memories } from '../data/memories'
import { Reveal } from './Reveal'

export function OurStory() {
  return (
    <section className="content-section story-section" id="story">
      <Reveal className="section-heading"><p className="section-kicker">CHAPTER I · НАШЕ НАЧАЛО</p><h2>История, которую<br /><em>я хочу продолжать</em></h2><p className="section-lead">Некоторые встречи меняют всю карту звёздного неба.</p></Reveal>
      <div className="timeline">
        {memories.map((memory, index) => (
          <Reveal className={`timeline-item ${index % 2 ? 'timeline-reverse' : ''}`} key={memory.title}>
            <div className="timeline-marker"><span>{String(index + 1).padStart(2, '0')}</span><Star size={10} fill="currentColor" /></div>
            <div className="timeline-card">
              <div className={`memory-art memory-art-${index + 1}`}>
                {memory.image ? <img src={memory.image} alt={memory.title} loading="lazy" /> : <div className="photo-placeholder"><span className="placeholder-orbit">✦</span><span className="placeholder-label">ваше воспоминание</span><small>{memory.imageHint}</small></div>}
              </div>
              <div className="timeline-copy"><span className="memory-date">{memory.date}</span><h3>{memory.title}</h3><p>{memory.description}</p></div>
            </div>
            {index < memories.length - 1 && <motion.div className="timeline-thread" aria-hidden="true" initial={{ scaleY: 0 }} whileInView={{ scaleY: 1 }} viewport={{ once: true }} transition={{ duration: .8, delay: .2 }} />}
          </Reveal>
        ))}
      </div>
    </section>
  )
}
