import type { PropsWithChildren } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

export function Reveal({ children, className = '' }: PropsWithChildren<{ className?: string }>) {
  const reducedMotion = useReducedMotion()
  return <motion.div className={className} initial={reducedMotion ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: reducedMotion ? .15 : .65, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
}
