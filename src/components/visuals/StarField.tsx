import { motion } from 'framer-motion'

const stars = Array.from({ length: 72 }, (_, index) => ({
  left: `${(index * 47 + 13) % 100}%`,
  top: `${(index * 71 + 7) % 100}%`,
  delay: `${(index % 9) * 0.37}s`,
  size: index % 11 === 0 ? 'star star-bright' : 'star',
}))

export function StarField() {
  return (
    <div className="star-field" aria-hidden="true">
      {stars.map((star, index) => (
        <motion.i key={index} className={star.size} style={{ left: star.left, top: star.top, animationDelay: star.delay }} />
      ))}
    </div>
  )
}
