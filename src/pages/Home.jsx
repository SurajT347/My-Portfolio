import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  FiGithub, FiLinkedin, FiArrowRight, FiExternalLink,
  FiCode, FiServer, FiDatabase, FiLayout
} from 'react-icons/fi'
import {
  SiMongodb, SiExpress, SiReact, SiNodedotjs,
  SiJavascript, SiTailwindcss, SiGit, SiPostman,
  SiClaude, SiMysql
} from 'react-icons/si'

const roles = ['MERN Stack Developer', 'React.js Developer', 'Node.js Developer', 'Full Stack Developer']

const stats = [
  { num: '2+', label: 'Years Experience', icon: '🚀' },
  { num: '12+', label: 'Projects Built', icon: '💻' },
  { num: '8+', label: 'Technologies', icon: '⚡' },
  { num: '100%', label: 'Dedication', icon: '🔥' },
]

const techStack = [
  { icon: SiMongodb, name: 'MongoDB', color: '#00ED64' },
  { icon: SiMysql, name: 'SQL', color: '#F29111' },
  { icon: SiExpress, name: 'Express.js', color: '#aaa' },
  { icon: SiReact, name: 'React.js', color: '#61DAFB' },
  { icon: SiNodedotjs, name: 'Node.js', color: '#68A063' },
  { icon: SiJavascript, name: 'JavaScript', color: '#F7DF1E' },
  { icon: SiTailwindcss, name: 'Tailwind', color: '#38BDF8' },
  { icon: SiGit, name: 'Git', color: '#F05032' },
  { icon: SiPostman, name: 'Postman', color: '#FF6C37' },
  { icon: FiGithub, name: 'GitHub', color: '#333' },
  { icon: SiClaude, name: 'Claude AI', color: '#00B8D9' },
]

// ── STATIC FEATURED PROJECTS — shown on the Home page ──
const featuredProjects = [
  {
    _id: '1',
    title: 'Hospital Management System',
    desc: 'Developed a full-stack Hospital Management System using Angular, Java, Spring Boot, and MySQL. The application enables patient registration, appointment scheduling, doctor management, medical records, billing, and secure user authentication with role-based access for administrators, doctors, and receptionists.',
    tags: ['Angular', 'Java', 'Spring Boot', 'MySQL'],
    category: 'Full Stack',
    github: '',
    live: '',
    featured: true,
    gradient: 'from-amber-500/10 to-orange-500/10',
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
    gradient: 'from-orange-500/10 to-rose-500/10',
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
    gradient: 'from-yellow-500/10 to-amber-500/10',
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
    gradient: 'from-yellow-500/10 to-amber-500/10',
  },
]

const services = [
  { icon: FiLayout, title: 'Frontend Dev', desc: 'Responsive UIs with React, Tailwind CSS and modern component patterns.' },
  { icon: FiServer, title: 'Backend Dev', desc: 'Scalable REST APIs with Node.js, Express and secure authentication.' },
  { icon: FiDatabase, title: 'Database Design', desc: 'Efficient database design using MongoDB and SQL.' },
  { icon: FiCode, title: 'Full Stack', desc: 'End-to-end MERN applications from database to deployed frontend.' },
]

export default function Home() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout
    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80)
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000)
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40)
    } else {
      setIsDeleting(false)
      setRoleIndex((prev) => (prev + 1) % roles.length)
    }
    return () => clearTimeout(timeout)
  }, [displayed, isDeleting, roleIndex])

  return (
    <div className="grid-bg w-full overflow-x-hidden">

      {/* ── HERO ── */}
      <section className="min-h-screen flex items-center pt-20 pb-12 relative overflow-hidden">
        <div className="absolute top-1/3 -left-10 sm:-left-40 w-48 sm:w-96 h-48 sm:h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-10 sm:-right-40 w-48 sm:w-96 h-48 sm:h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

            <div className="order-1 flex flex-col items-center lg:items-start text-center lg:text-left w-full">
              <div className="inline-flex items-center gap-2 border border-amber-500/30 bg-amber-500/5 px-3 sm:px-4 py-2 mb-6 sm:mb-8">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest whitespace-nowrap">AVAILABLE FOR WORK</span>
              </div>

              {/* ── NAME — always shown above the role/typewriter, on every screen size ── */}
              <h1 className="font-display font-bold leading-none mb-5 sm:mb-6 w-full">
                <span className="text-muted font-mono text-sm sm:text-base font-normal block mb-2 sm:mb-3">
                  Hello, I'm
                </span>
                <span className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl text-white block break-words">
                  Suraj
                </span>
                <span
                  className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl block bg-clip-text text-transparent break-words"
                  style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B 0%, #F97316 60%, #EF4444 100%)' }}
                >
                  Thorat
                </span>
              </h1>

              <div className="flex items-center justify-center lg:justify-start gap-2 mb-6 sm:mb-8 h-8 sm:h-9 w-full overflow-hidden">
                <span className="font-mono text-sm xs:text-base sm:text-lg md:text-xl text-amber-500 truncate">
                  {displayed}
                </span>
                <span className="cursor-blink shrink-0 w-0.5 h-5 sm:h-6 bg-amber-500" />
              </div>

              <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-sm sm:max-w-md mb-8 sm:mb-10">
                Passionate MERN Stack Developer with{' '}
                <span className="text-white font-medium">2 years of hands-on experience</span>{' '}
                building full-stack web applications. I love turning ideas into performant,
                scalable products using MongoDB, React, Angular, JavaScript, Java and Node.js.
              </p>

              <div className="flex flex-col xs:flex-row flex-wrap items-center lg:items-start justify-center lg:justify-start gap-3 sm:gap-4 mb-8 sm:mb-10 w-full">
                <Link
                  to="/projects"
                  className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 font-mono text-xs sm:text-sm tracking-wider text-black font-semibold transition-all duration-300 w-full xs:w-auto"
                  style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
                >
                  View My Work
                  <FiArrowRight size={15} className="group-hover:translate-x-1 transition-transform shrink-0" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-outline border-amber-500/40 text-amber-500 hover:border-amber-500 w-full xs:w-auto text-center font-mono text-xs sm:text-sm px-5 sm:px-6 py-3"
                >
                  Let's Talk
                </Link>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-3 sm:gap-4 w-full max-w-xs sm:max-w-md">
                <span className="font-mono text-[10px] sm:text-xs text-muted whitespace-nowrap">FIND ME ON</span>
                <div className="flex-1 h-px bg-border min-w-0" />
                {[
                  { icon: FiGithub, href: 'https://github.com/SurajT347', label: 'GitHub profile' },
                  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/suraj-thorat-051104355/', label: 'LinkedIn profile' },
                ].map(({ icon: Icon, href, label }, i) => (
                  <a
                    key={i}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-8 h-8 sm:w-9 sm:h-9 border border-border flex items-center justify-center text-muted hover:border-amber-500 hover:text-amber-500 transition-all duration-300 shrink-0"
                  >
                    <Icon size={15} />
                  </a>
                ))}
              </div>
            </div>

            <div className="order-2 flex justify-center lg:justify-end w-full">
              {/* Extra top/right padding so the floating badge below never overlaps
                  the card content, even on very narrow screens (<420px) that fall
                  just below the xs breakpoint. */}
              <div className="relative mt-6 mb-10 sm:mt-0 sm:mb-4 pb-6 pr-3 max-w-full">
                <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full border border-amber-500/20 pointer-events-none" />
                <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-full h-full border border-orange-500/20 pointer-events-none" />

                <div className="relative w-56 xs:w-64 sm:w-72 md:w-80 max-w-full bg-card border border-border p-4 sm:p-6 animate-float">
                  <div
                    className="w-full h-32 xs:h-40 sm:h-48 border border-border flex items-center justify-center mb-4 sm:mb-6 relative overflow-hidden"
                    style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(249,115,22,0.2))' }}
                  >
                    <div className="text-5xl sm:text-7xl select-none">👨‍💻</div>
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                  </div>

                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex justify-between items-center gap-2">
                      <span className="font-display font-bold text-white text-base sm:text-lg truncate">Suraj Thorat</span>
                      <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                    </div>
                    <p className="font-mono text-[10px] sm:text-xs text-amber-500">MERN Stack Developer</p>
                    <div className="h-px bg-border" />
                    <div className="flex flex-wrap gap-1 sm:gap-1.5">
                      {['MongoDB', 'Express', 'React', 'Node.js'].map(t => (
                        <span key={t} className="font-mono text-[9px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-amber-500/10 text-amber-500 border border-amber-500/20">
                          {t}
                        </span>
                      ))}
                    </div>
                    <p className="font-mono text-[9px] sm:text-[10px] text-muted">📍 Pune · Open to Remote</p>
                  </div>
                </div>

                {/* z-20 + higher relative offsets keep this clear of the tag row on narrow screens */}
                <div className="absolute bottom-0 right-0 z-20 bg-surface border border-border px-3 sm:px-4 py-1.5 sm:py-2 shadow-xl">
                  <p className="font-mono text-[9px] sm:text-[10px] text-muted">Experience</p>
                  <p className="font-display font-bold text-amber-500 text-lg sm:text-xl">2 Years+</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── MARQUEE TECH STRIP ── */}
      <section className="py-4 sm:py-6 border-y border-border bg-surface overflow-hidden">
        <div className="marquee-inner flex items-center gap-8 sm:gap-12">
          {[...techStack, ...techStack].map(({ icon: Icon, name, color }, i) => (
            <div key={i} className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Icon size={18} style={{ color }} />
              <span className="font-mono text-xs sm:text-sm text-muted whitespace-nowrap">{name}</span>
              <span className="text-border mx-2 sm:mx-4">·</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-border">
          {stats.map(({ num, label, icon }) => (
            <div key={label} className="bg-bg p-5 sm:p-8 text-center group hover:bg-surface transition-colors duration-300">
              <div className="text-2xl sm:text-3xl mb-2 sm:mb-3">{icon}</div>
              <div className="font-display font-bold text-3xl sm:text-4xl text-amber-500 mb-1 sm:mb-2">{num}</div>
              <div className="font-mono text-[10px] sm:text-xs text-muted tracking-widest uppercase leading-tight">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── WHAT I DO ── */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 sm:mb-16 text-center">
            <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">What I Do</p>
            <h2 className="section-title text-2xl sm:text-3xl md:text-4xl text-white">
              My{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
              >
                Services
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {services.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-card border border-border p-5 sm:p-6 card-hover group">
                <div className="w-10 h-10 sm:w-12 sm:h-12 border border-amber-500/30 flex items-center justify-center mb-4 sm:mb-6 group-hover:border-amber-500 group-hover:bg-amber-500/5 transition-all duration-300">
                  <Icon size={18} className="text-amber-500" />
                </div>
                <h3 className="font-display font-semibold text-white text-base sm:text-lg mb-2 sm:mb-3">{title}</h3>
                <p className="font-body text-muted text-xs sm:text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH STACK ── */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10 sm:mb-16">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Technologies</p>
          <h2 className="section-title text-2xl sm:text-3xl md:text-4xl text-white">
            My{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
            >
              Tech Stack
            </span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {[
            { icon: SiMongodb, name: 'MongoDB', role: 'Database', color: '#00ED64' },
            { icon: SiExpress, name: 'Express.js', role: 'Backend Framework', color: '#aaa' },
            { icon: SiReact, name: 'React.js', role: 'Frontend Library', color: '#61DAFB' },
            { icon: SiNodedotjs, name: 'Node.js', role: 'Runtime', color: '#68A063' },
          ].map(({ icon: Icon, name, role, color }) => (
            <div key={name} className="bg-card border border-border p-4 sm:p-6 text-center card-hover group">
              <Icon size={28} className="mx-auto mb-2 sm:mb-4" style={{ color }} />
              <h3 className="font-display font-bold text-white text-xs sm:text-sm md:text-base mb-0.5 sm:mb-1 leading-tight">{name}</h3>
              <p className="font-mono text-[9px] sm:text-[11px] text-muted leading-tight">{role}</p>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes marqueeReverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
          .marquee-inner-reverse {
            animation: marqueeReverse 18s linear infinite;
          }
          .marquee-inner-reverse:hover {
            animation-play-state: paused;
          }
        `}</style>

        <div className="overflow-hidden border-y border-border py-3 sm:py-4 -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8">
          <div className="marquee-inner-reverse flex items-center gap-2 sm:gap-3 w-max">
            {[...Array(2)].flatMap((_, dup) =>
              ['JavaScript (ES6+)', 'REST APIs', 'Git & GitHub', 'JWT Auth', 'Redux Toolkit',
                'Tailwind CSS', 'Postman', 'MongoDB Atlas', 'Mongoose ODM', 'Multer', 'bcrypt'].map(s => (
                <span
                  key={`${s}-${dup}`}
                  className="font-mono text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 border border-amber-500/20 text-amber-500/80 bg-amber-500/5 whitespace-nowrap shrink-0 cursor-default"
                >
                  {s}
                </span>
              ))
            )}
          </div>
        </div>
      </section>

      {/* ── FEATURED PROJECTS ── */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 sm:mb-16">
            <div>
              <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Portfolio</p>
              <h2 className="section-title text-2xl sm:text-3xl md:text-4xl text-white">
                Featured{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
                >
                  Projects
                </span>
              </h2>
            </div>
            <Link
              to="/projects"
              className="hidden sm:inline-flex items-center gap-2 font-mono text-sm border border-amber-500/30 text-amber-500 hover:border-amber-500 px-4 py-2 transition-all duration-300 shrink-0"
            >
              All Projects <FiArrowRight size={14} />
            </Link>
          </div>

          <div className="space-y-4 sm:space-y-6">
            {featuredProjects.map(({ _id, title, desc, tags, github, live, gradient }, i) => (
              <div
                key={_id}
                className={`bg-gradient-to-r ${gradient} border border-border p-5 sm:p-8 card-hover group`}
              >
                <div className="flex flex-col md:flex-row md:items-center gap-4 sm:gap-6">
                  <span className="font-mono text-2xl sm:text-4xl font-bold text-border shrink-0">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-display font-bold text-white text-lg sm:text-2xl mb-1 sm:mb-2 group-hover:text-amber-500 transition-colors duration-300">
                      {title}
                    </h3>
                    <p className="text-muted text-xs sm:text-sm leading-relaxed mb-3 sm:mb-4">{desc}</p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {tags.map(t => (
                        <span key={t} className="font-mono text-[10px] sm:text-[11px] px-2 py-0.5 sm:py-1 bg-bg/60 border border-border text-muted">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Only render icons that have a real URL — no dead links, and each is accessible */}
                  {(github || live) && (
                    <div className="flex items-center gap-3 sm:gap-4 shrink-0">
                      {github && (
                        <a
                          href={github}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${title} source code on GitHub`}
                          title={`View ${title} source code on GitHub`}
                          className="w-9 h-9 sm:w-10 sm:h-10 border border-border flex items-center justify-center text-muted hover:border-amber-500 hover:text-amber-500 transition-all duration-300"
                        >
                          <FiGithub size={15} />
                        </a>
                      )}
                      {live && (
                        <a
                          href={live}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View live demo of ${title}`}
                          title={`View live demo of ${title}`}
                          className="w-9 h-9 sm:w-10 sm:h-10 border border-border flex items-center justify-center text-muted hover:border-amber-500 hover:text-amber-500 transition-all duration-300"
                        >
                          <FiExternalLink size={15} />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-center sm:hidden">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 font-mono text-sm border border-amber-500/30 text-amber-500 px-5 py-2.5 transition-all duration-300"
            >
              All Projects <FiArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-20 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 overflow-hidden">
          <span
            className="font-display font-black leading-none select-none bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)',
              fontSize: 'clamp(60px, 20vw, 200px)',
            }}
          >
            HIRE
          </span>
        </div>

        <div className="relative z-10 px-2">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Let's Work Together</p>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-white mb-4 sm:mb-6">
            Got a project{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
            >
              in mind?
            </span>
          </h2>
          <p className="text-muted text-sm sm:text-lg max-w-xs sm:max-w-md mx-auto mb-8 sm:mb-10">
            I'm currently open to new opportunities. Whether it's a freelance gig or full-time role — let's talk!
          </p>
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 font-mono text-sm sm:text-base tracking-wider text-black font-semibold transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
          >
            Say Hello 👋
            <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform shrink-0" />
          </Link>
        </div>
      </section>

    </div>
  )
}