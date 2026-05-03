import { useEffect, useRef, useState } from 'react'
import { FaExternalLinkAlt } from 'react-icons/fa'

// ── Images you provided ──────────────────────────────────────────────────────
import imghasil    from '../assets/hasil.jpg'
import imgPyramids from '../assets/pyramids.jpg'
import imgCodeclub from '../assets/codeclub.jpg'
import imgResume   from '../assets/Resume.jpg'
import imgStandard from '../assets/standard.jpg'
import imgflow     from '../assets/eduflow.jpg'
// ─────────────────────────────────────────────────────────────────────────────

const allProjects = [
  {
    title: 'Full Stack E-Commerce Platform',
    description:
      'A complete e-commerce solution with product listings, cart, checkout, Stripe payments, admin dashboard, and JWT authentication.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe', 'JWT'],
    image: imghasil,
    live: 'https://haasil.store/',
    github: 'https://github.com',
    category: 'Full Stack',
  },
  {
    title: 'AI-Powered Resume Analyzer',
    description:
      'A complete, production-ready full-stack application that uses AI to analyze resumes against job descriptions, providing detailed feedback, match scores, and actionable suggestions.',

    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Open Ai integration'],
    image: imgResume, // ← add your image here when ready
    live: 'https://yourprojectlink.com',
    github: 'https://github.com',
    category: 'Fullstack',
  },
  {
    title: 'Eduflow Erp system',
    description:
      'Feature-rich admin panel with real-time charts, user management, data tables, dark mode, and REST API integration.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Chart.js'],
    image: imgflow, // ← add your image here when ready
    live: '',
    github: 'https://github.com',
    category: 'Backend',
  },
  {
    title: 'Pyramids Consultancy Website',
    description:
      'Professional consultancy website built with Next.js and Tailwind CSS, featuring SEO optimization and responsive design.',
    tech: ['Next.js', 'Tailwind CSS', 'Vercel'],
    image: imgPyramids,
    live: 'https://pyramids-website-1ent.vercel.app/',
    github: 'https://github.com',
    category: 'Frontend',
  },
  {
    title: 'Code Club Website',
    description:
      'Community platform for a coding club built with React and Node.js, featuring event listings, member profiles, and blog posts.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    image: imgCodeclub,
    live: 'https://codeclub.tech/',
    github: 'https://github.com',
    category: 'Full Stack',
  },
  {
    title: 'Standard Coaching Academy',
    description:
      'Standard Coaching Academy provides a strong, concept-based education for classes 9 to 12, along with focused preparation for MDCAT, ETEA, and related courses.',
    tech: ['React', 'Tailwind CSS'],
    image: imgStandard, // ← add your image here when ready
    live: 'https://sca-website-beryl.vercel.app/',
    github: 'https://github.com',
    category: 'Frontend',
  },
]

const categories = ['All', 'Full Stack', 'Backend', 'Frontend']

const ProjectCard = ({ title, description, tech, image, live, index }) => {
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
      className={`group bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/40 hover:shadow-[0_0_20px_#b74b4b30] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Image — fixed height */}
      <div className="relative overflow-hidden h-36 flex-shrink-0 bg-gradient-to-br from-primary/20 to-dark flex items-center justify-center">
        {image ? (
          <img
            src={image}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 w-full h-full">
            <div className="text-6xl text-primary/30 font-bold">{title.charAt(0)}</div>
            <p className="text-gray-600 text-xs">Image coming soon</p>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent pointer-events-none" />
      </div>

      {/* Content — fixed layout, no flex-1 stretching */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-bold text-primary mb-1.5 line-clamp-1">{title}</h3>

        {/* Description clamped to 3 lines — keeps all cards same height */}
        <p className="text-gray-400 text-xs leading-relaxed mb-3 line-clamp-3 flex-1">{description}</p>

        {/* Tech Stack — max 3 visible, rest hidden */}
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="px-2 py-0.5 text-[10px] bg-primary/10 border border-primary/20 text-primary rounded font-medium"
            >
              {t}
            </span>
          ))}
          {tech.length > 4 && (
            <span className="px-2 py-0.5 text-[10px] bg-white/5 text-gray-500 rounded font-medium">
              +{tech.length - 4}
            </span>
          )}
        </div>

        {/* Button */}
        <a
          href={live}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-1.5 w-full py-2 bg-primary text-white rounded-lg text-xs font-semibold hover:shadow-[0_0_12px_#b74b4b] transition-all duration-300"
        >
          <FaExternalLinkAlt size={10} />
          View Project
        </a>
      </div>
    </div>
  )
}

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === activeCategory)

  return (
    <section id="projects" className="min-h-screen px-4 sm:px-6 md:px-12 py-16 md:py-24 bg-dark">
      <div className="max-w-7xl mx-auto">
        <h2 className="section-heading text-white">
          My <span>Projects</span>
        </h2>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-[0_0_10px_#b74b4b]'
                  : 'border border-white/20 text-gray-400 hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid — items-stretch ensures equal height per row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
          {filtered.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
