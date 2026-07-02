import { useState, useEffect } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { HiMenuAlt4, HiX } from 'react-icons/hi'

const navLinks = [
  { path: '/', label: 'Home', num: '01' },
  { path: '/about', label: 'About', num: '02' },
  { path: '/projects', label: 'Projects', num: '03' },
  { path: '/contact', label: 'Contact', num: '04' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-bg/90 backdrop-blur-xl border-b border-border shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
          : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <Link to="/" className="group flex items-center gap-3">
            <div
              className="w-8 h-8 flex items-center justify-center transition-all duration-300"
              style={{
                border: '2px solid #F59E0B',
                background: 'transparent',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #F59E0B, #F97316)'
                e.currentTarget.querySelector('span').style.color = '#000'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.querySelector('span').style.color = '#F59E0B'
              }}
            >
              <span className="font-mono text-xs font-bold transition-colors duration-300" style={{ color: '#F59E0B' }}>
                ST
              </span>
            </div>
            <span className="font-display font-bold text-white text-sm tracking-widest hidden sm:block">
              Suraj Thorat
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(({ path, label, num }) => (
              <li key={path}>
                <NavLink
                  to={path}
                  className={({ isActive }) =>
                    `group font-mono text-sm tracking-wider transition-colors duration-300 ${
                      isActive ? 'text-amber-500' : 'text-muted hover:text-amber-500'
                    }`
                  }
                >
                  <span style={{ color: 'rgba(245,158,11,0.5)', fontSize: '10px', marginRight: '4px' }}>
                    {num}.
                  </span>
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a
              href="/resume.pdf"
              download
              className="hidden md:inline-flex items-center gap-2 font-mono text-xs px-4 py-2 transition-all duration-300"
              style={{
                border: '1px solid #F59E0B',
                color: '#F59E0B',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #F59E0B, #F97316)'
                e.currentTarget.style.color = '#000'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'transparent'
                e.currentTarget.style.color = '#F59E0B'
              }}
            >
              Resume ↓
            </a>
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-1 transition-colors duration-300"
              style={{ color: menuOpen ? '#F59E0B' : '#fff' }}
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={24} /> : <HiMenuAlt4 size={24} />}
            </button>
          </div>
        </div>
      </nav>

      <div className={`fixed inset-0 z-40 bg-bg/98 backdrop-blur-xl flex flex-col items-center justify-center transition-all duration-500 ${
        menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute top-1/3 -left-40 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(245,158,11,0.05)' }} />
        <div className="absolute bottom-1/3 -right-40 w-96 h-96 rounded-full blur-3xl pointer-events-none"
          style={{ background: 'rgba(249,115,22,0.05)' }} />

        <ul className="relative flex flex-col items-center gap-8">
          {navLinks.map(({ path, label, num }, i) => (
            <li key={path} style={{ transitionDelay: `${i * 60}ms` }}>
              <NavLink
                to={path}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `font-display text-4xl font-bold transition-colors duration-300 ${
                    isActive ? '' : 'text-white'
                  }`
                }
                style={({ isActive }) => isActive
                  ? { backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }
                  : {}
                }
              >
                <span style={{ color: 'rgba(245,158,11,0.4)', fontFamily: 'monospace', fontSize: '0.875rem', marginRight: '0.75rem' }}>
                  {num}.
                </span>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>

        <a
          href="/resume.pdf"
          download
          className="relative mt-12 font-mono text-sm px-6 py-3 transition-all duration-300"
          style={{ border: '1px solid rgba(245,158,11,0.4)', color: '#F59E0B' }}
          onMouseEnter={e => {
            e.currentTarget.style.borderColor = '#F59E0B'
            e.currentTarget.style.background = 'rgba(245,158,11,0.05)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.borderColor = 'rgba(245,158,11,0.4)'
            e.currentTarget.style.background = 'transparent'
          }}
        >
          Download Resume ↓
        </a>
      </div>
    </>
  )
}
