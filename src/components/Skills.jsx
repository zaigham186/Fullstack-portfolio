import { useEffect, useRef, useState } from 'react'
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs,
  FaGitAlt, FaDocker, FaFire, FaGithub,
} from 'react-icons/fa'
import {
  SiTailwindcss, SiMongodb, SiMysql, SiExpress, SiNextdotjs,
  SiVercel, SiPostman, SiTypescript, SiPostgresql, SiSupabase,
  SiRailway, SiRender,
} from 'react-icons/si'

const skillCategories = [
  {
    category: 'Frontend',
    accent: '#3b82f6',
    label: 'UI & Client Side',
    skills: [
      { name: 'HTML5',       icon: <FaHtml5 className="text-orange-500" /> },
      { name: 'CSS3',        icon: <FaCss3Alt className="text-blue-500" /> },
      { name: 'JavaScript',  icon: <FaJs className="text-yellow-400" /> },
      { name: 'TypeScript',  icon: <SiTypescript className="text-blue-500" /> },
      { name: 'React.js',    icon: <FaReact className="text-cyan-400" /> },
      { name: 'Next.js',     icon: <SiNextdotjs className="text-white" /> },
      { name: 'Tailwind CSS',icon: <SiTailwindcss className="text-cyan-400" /> },
    ],
  },
  {
    category: 'Backend',
    accent: '#22c55e',
    label: 'Server & APIs',
    skills: [
      { name: 'Node.js',    icon: <FaNodeJs className="text-green-500" /> },
      { name: 'Express.js', icon: <SiExpress className="text-gray-300" /> },
      { name: 'REST APIs',  icon: <SiPostman className="text-orange-400" /> },
      { name: 'Supabase',   icon: <SiSupabase className="text-emerald-400" /> },
    ],
  },
  {
    category: 'Database',
    accent: '#a855f7',
    label: 'Data Storage',
    skills: [
      { name: 'MongoDB',    icon: <SiMongodb className="text-green-500" /> },
      { name: 'MySQL',      icon: <SiMysql className="text-blue-400" /> },
      { name: 'PostgreSQL', icon: <SiPostgresql className="text-blue-400" /> },
    ],
  },
  {
    category: 'Tools & DevOps',
    accent: '#b74b4b',
    label: 'Dev & Deployment',
    skills: [
      { name: 'Git',      icon: <FaGitAlt className="text-orange-500" /> },
      { name: 'GitHub',   icon: <FaGithub className="text-white" /> },
      { name: 'Docker',   icon: <FaDocker className="text-blue-400" /> },
      { name: 'Vercel',   icon: <SiVercel className="text-white" /> },
      { name: 'Railway',  icon: <SiRailway className="text-violet-400" /> },
      { name: 'Render',   icon: <SiRender className="text-teal-400" /> },
      { name: 'Firebase', icon: <FaFire className="text-yellow-500" /> },
    ],
  },
]

const SkillBadge = ({ name, icon }) => (
  <div className="group flex flex-col items-center gap-2 p-3 bg-dark/60 rounded-xl border border-white/5 hover:border-primary/40 hover:bg-primary/5 hover:shadow-[0_0_12px_#b74b4b20] transition-all duration-300 hover:-translate-y-1 cursor-default">
    <div className="text-3xl transition-transform duration-300 group-hover:scale-110">{icon}</div>
    <span className="text-xs font-medium text-gray-400 group-hover:text-white transition-colors duration-300 text-center leading-tight">{name}</span>
  </div>
)

const CategoryCard = ({ category, label, accent, skills, index }) => {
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
      className={`relative bg-card border border-white/5 rounded-2xl p-6 overflow-hidden transition-all duration-700 hover:border-white/10 hover:shadow-[0_4px_30px_rgba(0,0,0,0.4)] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 120}ms` }}
    >
      {/* Subtle top glow bar */}
      <div
        className="absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl opacity-60"
        style={{ background: `linear-gradient(90deg, transparent, ${accent}, transparent)` }}
      />

      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <div
          className="w-1 h-8 rounded-full"
          style={{ background: accent }}
        />
        <div>
          <h3 className="text-base font-bold text-white">{category}</h3>
          <p className="text-xs text-gray-600">{label}</p>
        </div>
        <span className="ml-auto text-xs text-gray-600 bg-white/5 px-2 py-1 rounded-full">
          {skills.length} skills
        </span>
      </div>

      {/* Skills grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {skills.map((skill) => (
          <SkillBadge key={skill.name} {...skill} />
        ))}
      </div>
    </div>
  )
}

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen px-6 md:px-12 py-20 bg-dark">
      <div className="max-w-5xl mx-auto">
        <h2 className="section-heading text-white">
          My <span>Skills</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {skillCategories.map((cat, i) => (
            <CategoryCard key={cat.category} {...cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
