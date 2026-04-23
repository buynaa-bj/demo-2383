import { useEffect, useState } from 'react'

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Team', href: '#team' },
]

export function FloatingNav({ visible }: { visible: boolean }) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map(item => item.href.slice(1))
      for (const id of sections.reverse()) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= window.innerHeight / 2) {
            setActive(id)
            return
          }
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className="floating-nav"
      style={{
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.8s ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {navItems.map(item => (
        <a
          key={item.label}
          href={item.href}
          className={active === item.href.slice(1) ? 'active' : ''}
          onClick={e => {
            e.preventDefault()
            const el = document.querySelector(item.href)
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          {item.label}
        </a>
      ))}
    </nav>
  )
}
