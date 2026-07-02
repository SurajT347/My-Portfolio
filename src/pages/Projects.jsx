import { useState } from 'react'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const categories = ['All', 'Fullstack', 'Frontend', 'Backend']

// ── STATIC PROJECT DATA — edit this array to add/remove projects ──
// Leave `github` or `live` as an empty string '' if you don't have that link yet —
// the card automatically hides the button when the value is empty.
const allProjects = [
  {
  _id: "1",
  title: "Hospital Management System",
  desc: "Developed a full-stack Hospital Management System using Angular, Java, Spring Boot, and MySQL. The application enables patient registration, appointment scheduling, doctor management, medical records, billing, and secure user authentication with role-based access for administrators, doctors, and receptionists.",
  tags: [
    "Angular",
    "Java",
    "Spring Boot",
    "Spring",
    "MySQL"
  ],
  category: "Full Stack",
  github: "",
  live: "",
  featured: true,
},
  {
    _id: '2',
    title: 'JivanSathiHub',
    desc: 'Community/health-support web platform connecting users with resources and services, featuring user authentication, profiles, and a responsive dashboard.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    category: 'Fullstack',
    github: '',
    live: '',
    featured: true,
  },
  {
    _id: '3',
    title: 'MBP Digital India',
    desc: 'Digital services web application built for MBP Digital India, offering an intuitive UI for managing digital services and customer interactions.',
    tags: ['React', 'Node.js', 'MongoDB', 'REST API'],
    category: 'Fullstack',
    github: '',
    live: '',
    featured: false,
  },
  {
    _id: '4',
    title: 'Portfolio Website',
    desc: 'This personal portfolio — built with React, Tailwind CSS, and Vite, featuring smooth animations, a fully responsive layout, and dynamic routing.',
    tags: ['React', 'Tailwind CSS', 'Vite'],
    category: 'Frontend',
    github: 'https://github.com/SurajT347',
    live: '',
    featured: false,
  },
]

export default function Projects() {
  const [active, setActive] = useState('All')

  const projects =
    active === 'All'
      ? allProjects
      : allProjects.filter((p) => p.category === active)

  return (
    <div className="pt-24 pb-20 grid-bg w-full overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── HEADER ── */}
        <div className="mb-12 sm:mb-16 relative">
          <div className="absolute -top-4 left-0 pointer-events-none opacity-[0.04] overflow-hidden select-none">
            <span className="font-display font-black leading-none bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)', fontSize: 'clamp(50px, 12vw, 120px)' }}>
              PROJECTS
            </span>
          </div>
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Portfolio</p>
          <h1 className="font-display font-bold leading-tight mb-4 sm:mb-6 relative z-10">
            <span className="text-3xl sm:text-4xl md:text-5xl text-white block">All </span>
            <span className="text-3xl sm:text-4xl md:text-5xl bg-clip-text text-transparent block"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B 0%, #F97316 60%, #EF4444 100%)' }}>
              Projects
            </span>
          </h1>
          <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-xl relative z-10">
            A collection of real-world applications I've built using the{' '}
            <span className="text-white font-medium">MERN stack</span> and related technologies.
          </p>
        </div>

        {/* ── FILTER TABS ── */}
        <div className="flex flex-wrap items-center gap-2 mb-10 sm:mb-12">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`font-mono text-[10px] sm:text-xs px-4 sm:px-5 py-2 border transition-all duration-300 ${
                active === cat
                  ? 'border-amber-500/60 bg-amber-500/10 text-amber-500'
                  : 'border-border text-muted hover:border-amber-500/40 hover:text-white'
              }`}>
              {cat}
            </button>
          ))}
          <span className="ml-auto font-mono text-[10px] sm:text-xs text-muted self-center">
            {projects.length} project{projects.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* ── PROJECTS GRID ── */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map(({ _id, title, desc, tags, category, github, live, featured }) => (
            <div key={_id} className="bg-card border border-border p-5 sm:p-6 card-hover group relative flex flex-col">

              {featured && (
                <span className="absolute top-4 right-4 font-mono text-[9px] sm:text-[10px] px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/30 tracking-widest">
                  FEATURED
                </span>
              )}

              <div className="w-8 h-0.5 mb-5 sm:mb-6 transition-all duration-300 group-hover:w-16"
                style={{ background: 'linear-gradient(90deg, #F59E0B, #F97316)' }} />

              <span className="font-mono text-[10px] text-muted mb-2 sm:mb-3 tracking-widest">
                {category.toUpperCase()}
              </span>

              <h3 className="font-display font-bold text-white text-lg sm:text-xl mb-2 sm:mb-3 group-hover:text-amber-500 transition-colors duration-300">
                {title}
              </h3>

              <p className="font-body text-muted text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 flex-1">
                {desc}
              </p>

              <div className="flex flex-wrap gap-1.5 mb-5 sm:mb-6">
                {tags.map((t) => (
                  <span key={t} className="font-mono text-[9px] sm:text-[10px] px-2 py-0.5 bg-amber-500/5 border border-amber-500/20 text-amber-500/70">
                    {t}
                  </span>
                ))}
              </div>

              {/* Only renders a footer row if at least one link exists */}
              {(github || live) && (
                <div className="flex items-center gap-3 border-t border-border pt-4">
                  {github && (
                    <a href={github} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-muted hover:text-amber-500 transition-colors duration-300">
                      <FiGithub size={13} /> Code
                    </a>
                  )}
                  {live && (
                    <a href={live} target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-2 font-mono text-[11px] sm:text-xs text-muted hover:text-amber-500 transition-colors duration-300 ml-auto">
                      Live Demo <FiExternalLink size={13} />
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── GITHUB CTA ── */}
        <div className="mt-16 sm:mt-20 relative overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-64 h-64 bg-amber-500/5 rounded-full blur-3xl" />
          </div>
          <div className="relative z-10 border border-border bg-card p-8 sm:p-12 text-center">
            <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest mb-3 sm:mb-4">OPEN SOURCE</p>
            <h2 className="font-display font-bold text-white text-xl sm:text-2xl md:text-3xl mb-3 sm:mb-4">Want to see more?</h2>
            <p className="font-body text-muted text-xs sm:text-sm max-w-sm mx-auto mb-6 sm:mb-8 leading-relaxed">
              All my projects are open source. Check out my GitHub for more work and experiments.
            </p>
            <a href="https://github.com/SurajT347" target="_blank" rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 px-5 sm:px-6 py-3 font-mono text-xs sm:text-sm tracking-wider text-black font-semibold transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
              <FiGithub size={15} />
              View GitHub Profile
            </a>
          </div>
        </div>

      </div>
    </div>
  )
}