import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaLinkedin, FaGithub, FaInstagram, FaWhatsapp } from 'react-icons/fa'

// ─── EmailJS Configuration ───────────────────────────────────────────────────
// Paste your 3 IDs into fullstack-portfolio/.env  (see EMAILJS_SETUP.md)
const EMAILJS_SERVICE_ID  = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const EMAILJS_PUBLIC_KEY  = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
// ─────────────────────────────────────────────────────────────────────────────

const contactInfo = [
  {
    icon: <FaEnvelope className="text-primary text-2xl" />,
    label: 'Email',
    value: 'zaighamm186@gmail.com',
    href: 'mailto:zaighamm186@gmail.com',
  },
  {
    icon: <FaPhone className="text-primary text-2xl" />,
    label: 'Phone',
    value: '+92 332 9588027',
    href: 'tel:+923329588027',
  },
  {
    icon: <FaMapMarkerAlt className="text-primary text-2xl" />,
    label: 'Location',
    value: 'Peshawar, Pakistan',
    href: null,
  },
]

const Contact = () => {
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: 'error', message: 'Please fill in all fields.' })
      return
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    setLoading(true)
    setStatus({ type: '', message: '' })

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        EMAILJS_PUBLIC_KEY
      )
      setStatus({ type: 'success', message: '✅ Message sent successfully! I\'ll get back to you soon.' })
      setFormData({ name: '', email: '', message: '' })
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus({
        type: 'error',
        message: '❌ Failed to send message. Please try again or email me directly.',
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="min-h-screen px-4 sm:px-6 md:px-12 py-16 md:py-24 bg-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-heading text-white">
          Contact <span>Me</span>
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left — Contact Info */}
          <div className="space-y-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">Let's Work Together</h3>
              <p className="text-gray-400 leading-relaxed">
                Have a project in mind or want to discuss opportunities? I'm always open to new
                challenges. Drop me a message and I'll get back to you within 24 hours.
              </p>
            </div>

            <div className="space-y-4">
              {contactInfo.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 bg-card rounded-xl hover:shadow-[0_0_10px_#b74b4b30] transition-all duration-300">
                  <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-full flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">{label}</p>
                    {href ? (
                      <a href={href} className="text-white font-medium hover:text-primary transition-colors">
                        {value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex gap-4">
              <a
                href="https://www.linkedin.com/in/muhammad-zaigham-960008260"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-primary text-primary text-xl hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="https://github.com/zaigham186"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-primary text-primary text-xl hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.instagram.com/they_call_me_zaighooo/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-primary text-primary text-xl hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a
                href="https://wa.me/923329588027"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 flex items-center justify-center rounded-full border-2 border-primary text-primary text-xl hover:bg-primary hover:text-white transition-all duration-300"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Right — Contact Form */}
          <div className="bg-card rounded-2xl p-5 sm:p-8 border border-white/5">
            <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-400 mb-2">
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  required
                  className="w-full px-4 py-3 bg-dark/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-400 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your@email.com"
                  required
                  className="w-full px-4 py-3 bg-dark/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-400 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-dark/60 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-300 resize-none"
                />
              </div>

              {/* Status Message */}
              {status.message && (
                <div
                  className={`p-4 rounded-xl text-sm font-medium ${
                    status.type === 'success'
                      ? 'bg-green-500/10 border border-green-500/30 text-green-400'
                      : 'bg-red-500/10 border border-red-500/30 text-red-400'
                  }`}
                >
                  {status.message}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_15px_#b74b4b] disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
