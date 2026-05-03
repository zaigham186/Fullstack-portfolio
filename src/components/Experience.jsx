import { useEffect, useRef, useState } from 'react'
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

const experienceData = [
  {
    role: 'Full Stack Developer',
    company: 'Code Club',
    location: 'Peshawar, Pakistan',
    period: '2025 – Present',
    type: 'Full-time',
    description:
      'Building and maintaining full-stack web applications for clients using the MERN stack. Responsible for both frontend UI and backend API development, database design, and deployment on Vercel and Railway.',
    highlights: [
      'Developed RESTful APIs with Node.js & Express serving 1000+ users',
      'Built responsive React.js frontends with Tailwind CSS',
      'Designed MongoDB schemas and optimized queries for performance',
      'Implemented JWT-based authentication and role-based access control',
      'Deployed applications on Vercel with CI/CD pipelines',
    ],
    tags: ['React.js', 'Node.js', 'MongoDB', 'Express', 'JWT', 'Vercel'],
    current: true,
  },
  {
    role: 'Frontend Developer Intern',
    company: 'Shaheer Solution',
    location: 'Peshawar, Pakistan',
    period: '2023 – 2025',
    type: 'Internship',
    description:
      'Worked on client-facing web projects, translating UI/UX designs into responsive, pixel-perfect interfaces. Gained hands-on experience with React.js, Tailwind CSS, and integrating REST APIs into frontend applications.',
    highlights: [
      'Built 5+ responsive websites using React.js and Tailwind CSS',
      'Integrated third-party REST APIs into frontend applications',
      'Collaborated with designers to implement pixel-perfect UIs',
      'Improved page load performance by optimizing assets and code splitting',
    ],
    tags: ['React.js', 'Tailwind CSS', 'JavaScript', 'REST APIs', 'HTML/CSS'],
    current: false,
  },
]

const ExperienceCard = ({ role, company, location, period, type, description, highlights, tags, current, index }) => {
  const [visible, setVisible] = useState(false)
  const [expanded, setExpanded] = useState(false)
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
      className={`relative flex gap-4 sm:gap-6 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 transition-all duration-300
          ${current ? 'bg-primary border-primary shadow-[0_0_16px_#b74b4b80]' : 'bg-card border-primary/50'}`}>
          <FaBriefcase className={`text-base ${current ? 'text-white' : 'text-primary'}`} />
        </div>
        {index < experienceData.length - 1 && (
          <div className="w-px flex-1 mt-2 bg-gradient-to-b from-primary/50 to-transparent min-h-[40px]" />
        )}
      </div>

      {/* Card */}
      <div className="flex-1 pb-10">
        <div className="group bg-card border border-white/5 rounded-2xl p-4 sm:p-6 hover:border-primary/30 hover:shadow-[0_4px_30px_#b74b4b15] transition-all duration-400">

          {/* Top row */}
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-base font-bold text-white group-hover:text-primary transition-colors duration-300">
                {role}
              </h3>
              <p className="text-primary font-semibold text-sm mt-0.5">{company}</p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              {current && (
                <span className="px-3 py-1 text-xs font-semibold bg-primary/15 text-primary border border-primary/30 rounded-full">
                  Current
                </span>
              )}
              <span className="px-3 py-1 text-xs font-medium bg-white/5 text-gray-400 border border-white/5 rounded-full">
                {type}
              </span>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 mb-4 text-xs text-gray-500">
            <span className="flex items-center gap-1.5">
              <FaCalendarAlt className="text-primary/60" /> {period}
            </span>
            <span className="flex items-center gap-1.5">
              <FaMapMarkerAlt className="text-primary/60" /> {location}
            </span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>

          {/* Highlights — expandable */}
          <div className={`overflow-hidden transition-all duration-500 ${expanded ? 'max-h-96' : 'max-h-0'}`}>
            <ul className="space-y-2 mb-4">
              {highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-gray-400">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          {/* Tags + toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="px-2.5 py-1 text-xs bg-white/5 text-gray-400 rounded-lg border border-white/5">
                  {tag}
                </span>
              ))}
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-xs text-primary hover:underline flex-shrink-0 transition-colors duration-200"
            >
              {expanded ? 'Show less ↑' : 'View highlights ↓'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

const Experience = () => {
  return (
    <section id="experience" className="min-h-screen px-6 md:px-12 py-20 bg-dark">
      <div className="max-w-3xl mx-auto">
        <h2 className="section-heading text-white">
          My <span>Experience</span>
        </h2>
        <div>
          {experienceData.map((item, i) => (
            <ExperienceCard key={i} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
