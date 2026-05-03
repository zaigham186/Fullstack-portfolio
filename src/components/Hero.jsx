import { useState, useEffect } from 'react'
import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import { SiMongodb } from 'react-icons/si'
import profileImg from '../assets/IMG_20230422_160604_580.jpg'

const roles = [
  'Full Stack Developer',
  'MERN Stack Developer',
  'Node.js Developer',
]

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const currentRole = roles[roleIndex]
    if (typing) {
      if (charIndex < currentRole.length) {
        const t = setTimeout(() => {
          setDisplayed(currentRole.slice(0, charIndex + 1))
          setCharIndex(c => c + 1)
        }, 80)
        return () => clearTimeout(t)
      } else {
        const t = setTimeout(() => setTyping(false), 1800)
        return () => clearTimeout(t)
      }
    } else {
      if (charIndex > 0) {
        const t = setTimeout(() => {
          setDisplayed(currentRole.slice(0, charIndex - 1))
          setCharIndex(c => c - 1)
        }, 40)
        return () => clearTimeout(t)
      } else {
        setRoleIndex(i => (i + 1) % roles.length)
        setTyping(true)
      }
    }
  }, [charIndex, typing, roleIndex])

  return (
    <section
      id="home"
      className="hero-noise relative min-h-screen flex items-center justify-center px-6 md:px-12 pt-24 pb-12 overflow-hidden bg-dark"
    >
      {/* Atmospheric blobs — tinted red/dark to match site palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full opacity-[0.08]"
        style={{ background: 'radial-gradient(circle, #b74b4b 0%, transparent 70%)', filter: 'blur(90px)' }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full opacity-[0.06]"
        style={{ background: 'radial-gradient(circle, #b74b4b 0%, transparent 70%)', filter: 'blur(100px)' }}
      />

      {/* Main layout */}
      <div className="relative z-10 max-w-7xl w-full flex flex-col-reverse md:flex-row items-center justify-between gap-10 md:gap-16 lg:gap-20">

        {/* LEFT: Text content */}
        <div className="flex-1 text-center md:text-left">

          {/* Available badge */}
          <div
            className="hero-fade-up inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-5"
            style={{ animationDelay: '0ms' }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Available for work
          </div>

          {/* Heading */}
          <h1
            className="hero-fade-up text-white leading-tight mb-4 text-3xl sm:text-4xl md:text-5xl font-bold"
            style={{ animationDelay: '80ms' }}
          >
            Hi, It's <span className="text-primary">Zaigham</span>
          </h1>

          {/* Typewriter role */}
          <h3
            className="hero-fade-up text-xl sm:text-2xl md:text-3xl font-bold mb-5 h-9 text-white"
            style={{ animationDelay: '160ms' }}
          >
            I'm a{' '}
            <span className="text-primary">
              {displayed}
              <span className="typing-cursor text-primary">|</span>
            </span>
          </h3>

          {/* Description */}
          <p
            className="hero-fade-up text-gray-400 text-sm md:text-base leading-relaxed mb-6 max-w-lg mx-auto md:mx-0"
            style={{ animationDelay: '240ms' }}
          >
            A passionate Full Stack Developer specializing in building end-to-end web applications.
            Proficient in{' '}
            <span className="text-primary font-semibold">MERN Stack</span>, REST APIs, database
            design, and cloud deployment. I craft scalable, performant, and user-friendly digital
            experiences from frontend to backend.
          </p>

          {/* Skill badge pills — all use site primary red */}
          <div
            className="hero-fade-up flex flex-wrap gap-2 justify-center md:justify-start mb-6"
            style={{ animationDelay: '320ms' }}
          >
            {['React', 'Node.js', 'MongoDB', 'Express', 'Next.js', 'REST APIs'].map((label) => (
              <span
                key={label}
                className="skill-badge px-3 py-1 text-xs rounded-full font-medium border border-primary/30 text-primary bg-primary/10 cursor-default transition-all duration-300"
              >
                {label}
              </span>
            ))}
          </div>

          {/* Social icons */}
          <div
            className="hero-fade-up flex gap-3 justify-center md:justify-start mb-7"
            style={{ animationDelay: '400ms' }}
          >
            {[
              { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/muhammad-zaigham-960008260', label: 'LinkedIn' },
              { icon: <FaGithub />,   href: 'https://github.com/zaigham186',                          label: 'GitHub' },
              { icon: <FaInstagram />,href: 'https://www.instagram.com/they_call_me_zaighooo/',       label: 'Instagram' },
              { icon: <FaWhatsapp />, href: 'https://wa.me/923329588027',                             label: 'WhatsApp' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="social-icon-btn w-9 h-9 flex items-center justify-center rounded-full border-2 border-primary/40 text-primary text-base transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_0_12px_#b74b4b]"
              >
                {icon}
              </a>
            ))}
          </div>

          {/* CTA buttons */}
          <div
            className="hero-fade-up flex gap-3 justify-center md:justify-start flex-wrap"
            style={{ animationDelay: '480ms' }}
          >
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-primary transition-all duration-300 hover:shadow-[0_0_15px_#b74b4b] hover:scale-105"
            >
              Hire Me
            </a>
            <a
              href="#projects"
              onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="px-6 py-2.5 rounded-full text-sm font-semibold border-2 border-primary text-primary transition-all duration-300 hover:bg-primary hover:text-white hover:shadow-[0_0_15px_#b74b4b]"
            >
              View Projects
            </a>
          </div>
        </div>

        {/* RIGHT: Profile image */}
        <div className="hero-fade-right flex-shrink-0 flex items-center justify-center">
          <div className="relative">

            {/* Dot grid */}
            <div
              aria-hidden="true"
              className="absolute inset-0 -m-8 rounded-full opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, rgba(183,75,75,0.5) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
            />

            {/* Rotating conic-gradient border — uses site red tones */}
            <div
              className="rotating-border p-[3px] rounded-full"
              style={{ width: 'fit-content' }}
            >
              <div className="rounded-full p-[3px] bg-dark">
                <img
                  src={profileImg}
                  alt="Zaigham — Full Stack Developer"
                  className="rounded-full object-cover transition-transform duration-500 cursor-pointer"
                  style={{
                    width: 'clamp(180px, 22vw, 300px)',
                    height: 'clamp(180px, 22vw, 300px)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
                />
              </div>
            </div>

            {/* Glassmorphism badge — bottom-right */}
            <div
              className="badge-entrance absolute -bottom-3 -right-4 flex items-center gap-2 px-4 py-2.5 rounded-xl"
              style={{
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                background: 'rgba(0,0,0,0.75)',
                border: '1px solid rgba(255,255,255,0.08)',
                borderLeft: '3px solid #b74b4b',
                boxShadow: '0 4px 24px rgba(0,0,0,0.4), 0 0 12px rgba(183,75,75,0.2)',
              }}
            >
              <SiMongodb className="text-green-400 text-lg flex-shrink-0" />
              <div>
                <p className="text-white text-xs font-bold leading-tight">MERN Stack</p>
                <p className="text-primary text-[10px] leading-tight">Full Stack Expert</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
