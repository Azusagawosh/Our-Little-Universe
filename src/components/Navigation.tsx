import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#home', label: 'Начало' }, { href: '#story', label: 'Наша история' },
  { href: '#memories', label: 'Моменты' }, { href: '#letter', label: 'Письмо' },
  { href: '#future', label: 'Впереди' },
]

export function Navigation() {
  const [open, setOpen] = useState(false)
  return (
    <nav className={`site-nav ${open ? 'nav-open' : ''}`} aria-label="Навигация по разделам">
      <button className="nav-toggle" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Закрыть меню' : 'Открыть меню'}>{open ? <X size={19} /> : <Menu size={19} />}</button>
      <div className="nav-links">{links.map((link) => <a key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</a>)}</div>
    </nav>
  )
}
