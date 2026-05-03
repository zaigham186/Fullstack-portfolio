import { FaLinkedin, FaGithub, FaInstagram, FaWhatsapp, FaHeart } from 'react-icons/fa'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-white/5 py-8 md:py-10 px-4 sm:px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo & Tagline */}
          <div className="text-center md:text-left">
            <a href="#home" className="text-2xl font-extrabold text-primary">Portfolio</a>
            <p className="text-gray-500 text-sm mt-1">Full Stack Developer</p>
          </div>

          {/* Nav Links */}
          <nav className="flex flex-wrap justify-center gap-4 text-sm text-gray-400">
            {['Home', 'Services', 'Skills', 'Projects', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="hover:text-primary transition-colors duration-300"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Social Icons */}
          <div className="flex flex-wrap justify-center gap-3">
            {[
              { icon: <FaLinkedin />, href: 'https://www.linkedin.com/in/muhammad-zaigham-960008260', label: 'LinkedIn' },
              { icon: <FaGithub />, href: 'https://github.com/zaigham186', label: 'GitHub' },
              { icon: <FaInstagram />, href: 'https://www.instagram.com/they_call_me_zaighooo/', label: 'Instagram' },
              { icon: <FaWhatsapp />, href: 'https://wa.me/923329588027', label: 'WhatsApp' },
            ].map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 flex items-center justify-center rounded-full border border-primary/40 text-primary hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 text-sm"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>
            © {currentYear} Zaigham. Made with{' '}
            <FaHeart className="inline text-primary mx-1" />
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
