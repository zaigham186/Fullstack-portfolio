import { useEffect, useRef, useState } from 'react'
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa'

const educationData = [
  {
    degree: "Bachelor's in Computer Science",
    institution: 'UET Peshawar',
    location: 'Peshawar, Pakistan',
    period: '2024 – 2028',
    description: 'Focused on software engineering, web technologies, data structures, algorithms, and database systems.',
    tags: ['Software Engineering', 'Web Technologies', 'DSA', 'Databases'],
    current: true,
  },
  {
    degree: 'Intermediate (FSc — Pre-Engineering)',
    institution: 'Islamia College Peshawar',
    location: 'Peshawar, Pakistan',
    period: '2022 – 2024',
    description: 'Specialized in Science and Mathematics. Built a strong analytical foundation that supports problem-solving in software development.',
    tags: ['Mathematics', 'Physics', 'Science'],
    current: false,
  },
]

const EducationCard = ({ degree, institution, location, period, description, tags, current, index }) => {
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
      className={`relative flex gap-4 sm:gap-6 transition-all duration-700 ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 200}ms` }}
    >
      {/* Timeline column */}
      <div className="flex flex-col items-center">
        <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 transition-all duration-300
          ${current ? 'bg-primary border-primary shadow-[0_0_16px_#b74b4b80]' : 'bg-card border-primary/50'}`}>
          <FaGraduationCap className={`text-lg ${current ? 'text-white' : 'text-primary'}`} />
        </div>
        {index < educationData.length - 1 && (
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
                {degree}
              </h3>
              <p className="text-primary font-semibold text-sm mt-0.5">{institution}</p>
            </div>
            {current && (
              <span className="flex-shrink-0 px-3 py-1 text-xs font-semibold bg-primary/15 text-primary border border-primary/30 rounded-full">
                Current
              </span>
            )}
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

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="px-2.5 py-1 text-xs bg-white/5 text-gray-400 rounded-lg border border-white/5">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const Education = () => {
  return (
    <section id="education" className="min-h-screen px-6 md:px-12 py-20 bg-dark">
      <div className="max-w-3xl mx-auto">
        <h2 className="section-heading text-white">
          My <span>Education</span>
        </h2>
        <div>
          {educationData.map((item, i) => (
            <EducationCard key={i} {...item} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education
