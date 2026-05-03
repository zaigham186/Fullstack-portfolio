import { useState, useEffect } from 'react'
import { FaBars, FaTimes } from 'react-icons/fa'

const navLinks = [
  { label: 'Home',       href: '#home' },
  { label: 'Services',   href: '#services' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Education',  href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Contact',    href: '#contact' },
]

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navLinks.map(l => l.href.replace('#', ''))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-dark/90 backdrop-blur-md shadow-lg shadow-primary/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">

        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
          className="text-3xl font-extrabold text-primary hover:scale-110 transition-transform duration-300 cursor-pointer"
        >
          Portfolio
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              className={`text-sm lg:text-base font-medium transition-all duration-300 border-b-2 pb-1 cursor-pointer ${
                activeSection === link.href.replace('#', '')
                  ? 'text-primary border-primary'
                  : 'text-white border-transparent hover:text-primary hover:border-primary'
              }`}
            >
              {link.label}
            </a>
          ))}

          {/* Hire Me button */}
          <button
            onClick={() => handleNavClick('#contact')}
            className="ml-2 px-5 py-2 bg-primary text-white text-sm font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_15px_#b74b4b] hover:scale-105"
          >
            Hire Me
          </button>
        </nav>

        {/* Mobile Controls */}
        <div className="flex items-center gap-3 md:hidden">
          {/* Hire Me — mobile */}
          <button
            onClick={() => handleNavClick('#contact')}
            className="px-4 py-1.5 bg-primary text-white text-xs font-semibold rounded-full transition-all duration-300 hover:shadow-[0_0_10px_#b74b4b]"
          >
            Hire Me
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-primary text-3xl"
            aria-label="Toggle menu"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        } bg-card shadow-xl`}
      >
        <nav className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => { e.preventDefault(); handleNavClick(link.href) }}
              className={`text-lg font-medium py-2 px-4 rounded-lg transition-all duration-300 cursor-pointer ${
                activeSection === link.href.replace('#', '')
                  ? 'text-primary bg-primary/10'
                  : 'text-white hover:text-primary hover:bg-primary/10'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

export default Navbar
