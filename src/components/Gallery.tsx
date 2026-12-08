import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, ImagePlus } from 'lucide-react'
import { gallery } from '../data/gallery'
import { Reveal } from './Reveal'

export function Gallery() {
  const [selected, setSelected] = useState<number | null>(null)
  const close = () => setSelected(null)
  useEffect(() => {
    if (selected === null) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
      if (event.key === 'ArrowRight') setSelected((current) => current === null ? null : (current + 1) % gallery.length)
      if (event.key === 'ArrowLeft') setSelected((current) => current === null ? null : (current - 1 + gallery.length) % gallery.length)
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.classList.add('modal-open')
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.classList.remove('modal-open') }
  }, [selected])
  return (
    <section className="content-section gallery-section" id="memories">
      <Reveal className="section-heading"><p className="section-kicker">CHAPTER II · НАШИ МОМЕНТЫ</p><h2>Моменты, которые хочется<br /><em>сохранить навсегда</em></h2><p className="section-lead">Здесь будут жить маленькие кусочки нашего большого счастья.</p></Reveal>
      <div className="gallery-grid">
        {gallery.map((item, index) => <Reveal className={`gallery-item gallery-item-${index + 1}`} key={item.title}>
          <motion.button className="polaroid" type="button" onClick={() => setSelected(index)} whileHover={{ y: -7, rotate: 0, scale: 1.025 }} whileTap={{ scale: .98 }} aria-label={`Открыть воспоминание: ${item.title}`}>
            <span className={`polaroid-photo polaroid-art-${index + 1}`}>
              {item.image ? <img src={item.image} alt={item.title} loading="lazy" /> : <span className="gallery-placeholder"><ImagePlus size={22} /><small>ваше фото</small><code>{item.imageHint}</code></span>}
            </span>
            <span className="polaroid-caption"><span>{item.title}</span><small>{item.caption}</small></span>
          </motion.button>
        </Reveal>)}
      </div>
      <p className="gallery-note">ДОБАВЬТЕ СНИМКИ В <code>public/images/</code> И УКАЖИТЕ ПУТИ В <code>src/data/gallery.ts</code></p>
      <AnimatePresence>
        {selected !== null && <motion.div className="lightbox" role="dialog" aria-modal="true" aria-label="Просмотр воспоминания" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
          <button className="lightbox-close" type="button" onClick={close} aria-label="Закрыть просмотр"><X /></button>
          <button className="lightbox-arrow lightbox-prev" type="button" onClick={() => setSelected((selected - 1 + gallery.length) % gallery.length)} aria-label="Предыдущее фото"><ChevronLeft /></button>
          <motion.div className="lightbox-card" key={selected} initial={{ scale: .95, y: 8 }} animate={{ scale: 1, y: 0 }}>
            {gallery[selected].image ? <img src={gallery[selected].image!} alt={gallery[selected].title} /> : <div className={`lightbox-placeholder polaroid-art-${selected + 1}`}><ImagePlus size={34} /><span>Здесь будет ваше фото</span><code>{gallery[selected].imageHint}</code></div>}
            <div className="lightbox-caption"><strong>{gallery[selected].title}</strong><span>{gallery[selected].caption}</span></div>
          </motion.div>
          <button className="lightbox-arrow lightbox-next" type="button" onClick={() => setSelected((selected + 1) % gallery.length)} aria-label="Следующее фото"><ChevronRight /></button>
          <span className="lightbox-count">{String(selected + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}</span>
        </motion.div>}
      </AnimatePresence>
    </section>
  )
}
