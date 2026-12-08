import { useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Music2, Pause, Play } from 'lucide-react'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) { audio.pause(); setPlaying(false); return }
    setUnavailable(false)
    try { await audio.play(); setPlaying(true) } catch { setPlaying(false); setUnavailable(true) }
  }
  return (
    <div className="music-wrap">
      <audio ref={audioRef} src={`${import.meta.env.BASE_URL}music/r-u-mine.mp3`} preload="none" loop onError={() => { setPlaying(false); setUnavailable(true) }} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)} />
      <motion.button className={`music-button ${playing ? 'music-playing' : ''}`} type="button" onClick={toggle} title="R U Mine? — Arctic Monkeys" aria-label={playing ? 'Выключить R U Mine? — Arctic Monkeys' : 'Включить R U Mine? — Arctic Monkeys'} aria-pressed={playing} whileTap={{ scale: .94 }}>
        {playing ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}<Music2 size={14} />
      </motion.button>
      <span className="music-track-name">R U Mine?<small>Arctic Monkeys</small></span>
      <AnimatePresence>{unavailable && <motion.span className="music-hint" role="status" initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>Добавьте файл трека: <code>public/music/r-u-mine.mp3</code></motion.span>}</AnimatePresence>
    </div>
  )
}
