import { useEffect, useRef, useState } from 'react'
import {
  FaLayerGroup,
  FaServer,
  FaDatabase,
  FaShieldAlt,
  FaCloud,
  FaMobileAlt,
} from 'react-icons/fa'

const services = [
  {
    icon: <FaLayerGroup />,
    title: 'Full Stack Web Development',
    description:
      'Building complete web applications from scratch — responsive frontends with React.js and robust backends with Node.js & Express.',
  },
  {
    icon: <FaServer />,
    title: 'REST API Development',
    description:
      'Designing and developing scalable RESTful APIs with proper authentication, validation, error handling, and documentation.',
  },
  {
    icon: <FaDatabase />,
    title: 'Database Design',
    description:
      'Architecting efficient database schemas using MongoDB (NoSQL) and MySQL/PostgreSQL (SQL) with optimized queries and indexing.',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Authentication & Authorization',
    description:
      'Implementing secure auth systems using JWT, OAuth 2.0, bcrypt password hashing, role-based access control, and session management.',
  },
  {
    icon: <FaCloud />,
    title: 'Deployment & DevOps Basics',
    description:
      'Deploying applications on Vercel, Render, and Railway. Setting up CI/CD pipelines, environment configs, and Docker containers.',
  },
  {
    icon: <FaMobileAlt />,
    title: 'Responsive UI Development',
    description:
      'Crafting pixel-perfect, mobile-first interfaces using React.js, Tailwind CSS, and modern design principles for all screen sizes.',
  },
]

const ServiceCard = ({ icon, title, description, index }) => {
  const [visible, setVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={`group relative bg-card border border-white/5 rounded-2xl p-7 text-center transition-all duration-500
        hover:-translate-y-2 hover:border-primary/50 hover:shadow-[0_8px_30px_#b74b4b25]
        ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${index * 90}ms` }}
    >
      {/* Top accent line on hover */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary rounded-full transition-all duration-500 group-hover:w-16" />

      {/* Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 border border-primary/20 text-primary text-3xl mb-5 transition-all duration-300 group-hover:bg-primary group-hover:text-white group-hover:shadow-[0_0_20px_#b74b4b60]">
        {icon}
      </div>

      {/* Title */}
      <h4 className="text-lg font-semibold text-white mb-3 group-hover:text-primary transition-colors duration-300">
        {title}
      </h4>

      {/* Description */}
      <p className="text-gray-500 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}

const Services = () => {
  return (
    <section id="services" className="min-h-screen px-4 sm:px-6 md:px-12 py-16 md:py-20 bg-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="section-heading text-white">
          My <span>Services</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.title} {...service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
