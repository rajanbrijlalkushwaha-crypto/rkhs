import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Phone, Mail, Menu, X, ArrowRight } from 'lucide-react'
import { company } from '../data/site'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact' },
]

const tel = `tel:${company.phone.replace(/\s/g, '')}`

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''} ${open ? 'menu-open' : ''}`}>
      <nav className="navbar" aria-label="Main">
        <div className="nav-inner">
          <Link to="/" className="brand" aria-label="RK Hydrotesting Service home">
            <img src="/rk-logo.png" alt="" />
            <strong>
              <span>RK</span> Hydrotesting Service
            </strong>
          </Link>

          <div className={`nav-links ${open ? 'open' : ''}`} id="main-menu">
            <ul>
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink to={l.to} end={l.to === '/'}>
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="menu-extra">
              <Link to="/contact" className="btn btn-primary">
                Get a Quote <ArrowRight size={16} />
              </Link>
              <a href={tel}><Phone size={16} /> {company.phone}</a>
              <a href={`mailto:${company.email}`}><Mail size={16} /> {company.email}</a>
            </div>
          </div>

          <div className="nav-contact">
            <a href={tel} aria-label={`Call ${company.phone}`}>
              <Phone size={16} /> <span className="nc-phone">{company.phone}</span>
            </a>
            <a href={`mailto:${company.email}`} aria-label={`Email ${company.email}`} title={company.email}>
              <Mail size={16} /> <span className="nc-mail">{company.email}</span>
            </a>
          </div>

          <Link to="/contact" className="btn btn-primary nav-cta">
            Get a Quote
          </Link>

          <button className="menu-btn" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="main-menu">
            {open ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>
    </header>
  )
}
