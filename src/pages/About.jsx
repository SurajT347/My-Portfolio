import { FiDownload, FiAward, FiBriefcase, FiBookOpen } from 'react-icons/fi'

const skills = [
  {
    category: 'Frontend', items: [
      { name: 'React.js', level: 85 },
      { name: 'JavaScript (ES6+)', level: 88 },
      { name: 'HTML & CSS', level: 90 },
      { name: 'Tailwind CSS', level: 82 },
      { name: 'Redux Toolkit', level: 72 },
    ]
  },
  {
    category: 'Backend', items: [
      { name: 'Node.js', level: 80 },
      { name: 'Express.js', level: 80 },
      { name: 'REST API Design', level: 78 },
      { name: 'JWT Auth', level: 75 },
      { name: 'MongoDB', level: 80 },
    ]
  },
]

const timeline = [
  {
    year: '2025 – Present',
    role: 'Junior MERN Stack Developer',
    company: 'Softgrid Info Pvt. Ltd.',
    type: 'work',
    desc: 'Building and maintaining full-stack web applications using the MERN stack. Collaborated with a team of 5 developers on agile sprints.',
  },
  {
    year: '2024',
    role: 'Full Stack Internship',
    company: 'Brand Infinity Exim pvt ltd.',
    type: 'work',
    desc: '6-month internship building RESTful APIs with Node.js/Express and React frontends. Worked on an e-commerce project from scratch.',
  },
  {
    year: '2021-2023',
    role: 'MCA — Master of Computer Applications',
    company: 'Dr Babasaheb Ambedkar Marathwada University Sub-Campus, Osmanabad',
    type: 'edu',
    desc: 'Masters with a focus on web technologies, data structures, and software engineering fundamentals.',
  },
]

const achievements = [
  { icon: FiAward, label: '12+', sub: 'Projects Completed' },
  { icon: FiBriefcase, label: '2 Years', sub: 'Industry Exp.' },
  { icon: FiBookOpen, label: '100+', sub: 'DSA Problems' },
]

export default function About() {
  return (
    <div className="grid-bg w-full overflow-x-hidden">

      {/* ── HERO HEADER ── */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-20 relative overflow-hidden">
        <div className="absolute top-1/3 -left-10 sm:-left-40 w-48 sm:w-96 h-48 sm:h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-10 sm:-right-40 w-48 sm:w-96 h-48 sm:h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">
            About Me
          </p>
          <h1 className="font-display font-bold leading-none mb-5 sm:mb-6">
            <span className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl text-white block break-words">
              The Dev
            </span>
            <span
              className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl block bg-clip-text text-transparent break-words"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B 0%, #F97316 60%, #EF4444 100%)' }}
            >
              Behind the Code
            </span>
          </h1>
          <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-sm sm:max-w-2xl">
            I'm a dedicated MERN stack developer from India with a passion for building clean, scalable,
            and user-friendly web applications. One year in — and I'm just getting started.
          </p>
        </div>
      </section>

      {/* ── BIO + PHOTO ── */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="space-y-4 sm:space-y-5 w-full min-w-0">
            <p className="font-body text-white/80 text-sm sm:text-base leading-relaxed">
              I completed my MCA and developed a strong foundation in software development,
               programming, and modern web technologies. To further enhance my skills,
               I completed a Full Stack Java Developer training program.
            </p>
            <p className="font-body text-white/80 text-sm sm:text-base leading-relaxed">
              I have 2 years of experience working with React.js, building responsive, user-friendly, 
              and dynamic web applications. I enjoy creating clean, maintainable code and delivering high-quality user experiences.
            </p>
            <p className="font-body text-white/80 text-sm sm:text-base leading-relaxed">
              I am passionate about continuous learning and problem-solving, with knowledge of Java, Spring Boot, 
              JavaScript, MySQL, and MongoDB. 
              I am actively seeking opportunities to grow as a Full Stack Developer and contribute to impactful projects.
            </p>

            <div className="grid grid-cols-3 gap-px bg-border mt-6 sm:mt-8">
              {achievements.map(({ icon: Icon, label, sub }) => (
                <div key={label} className="bg-bg p-3 xs:p-4 sm:p-6 text-center group hover:bg-surface transition-colors duration-300">
                  <Icon size={18} className="text-amber-500 mx-auto mb-2" />
                  <div className="font-display font-bold text-xl xs:text-2xl sm:text-3xl text-amber-500 mb-1">{label}</div>
                  <div className="font-mono text-[8px] xs:text-[9px] sm:text-[10px] text-muted tracking-widest uppercase leading-tight">{sub}</div>
                </div>
              ))}
            </div>

            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 font-mono text-xs sm:text-sm tracking-wider text-black font-semibold transition-all duration-300 mt-4 w-full xs:w-auto"
              style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
            >
              <FiDownload size={15} className="shrink-0" />
              Download Resume
            </a>
          </div>

          <div className="flex justify-center lg:justify-end w-full">
            <div className="relative mt-6 mb-10 sm:mt-0 sm:mb-4 pb-6 pr-3 max-w-full">
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-full h-full border border-amber-500/20 pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-full h-full border border-orange-500/20 pointer-events-none" />

              <div className="relative w-56 xs:w-64 sm:w-72 md:w-80 max-w-full bg-card border border-border p-4 sm:p-6">
                <div
                  className="w-full h-40 sm:h-52 border border-border flex items-center justify-center mb-4 sm:mb-6 relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.1), rgba(249,115,22,0.2))' }}
                >
                  <div className="text-6xl sm:text-8xl select-none">👨‍💻</div>
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
                </div>

                <div className="space-y-2 font-mono text-xs sm:text-sm">
                  {[
                    ['Name', 'Suraj Thorat'],
                    ['Role', 'MERN Stack Developer'],
                    ['Experience', '2 Years'],
                    ['Location', 'India · Remote OK'],
                    ['Email', 'surajthorat1419@gmail.com'],
                    ['Status', '✅ Open to Work'],
                  ].map(([k, v]) => (
                    <div key={k} className="flex gap-2">
                      <span className="text-muted w-16 xs:w-20 sm:w-24 shrink-0 text-[9px] xs:text-[10px] sm:text-xs">{k}:</span>
                      <span className="text-white text-[9px] xs:text-[10px] sm:text-xs break-all min-w-0">{v}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute bottom-0 right-0 z-20 bg-surface border border-border px-3 sm:px-4 py-1.5 sm:py-2 shadow-xl">
                <p className="font-mono text-[9px] sm:text-[10px] text-muted">Location</p>
                <p className="font-display font-bold text-amber-500 text-base sm:text-lg">India 🇮🇳</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── SKILLS ── */}
      <section className="py-12 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <div className="mb-10 sm:mb-16">
            <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-2 sm:mb-3">Skills</p>
            <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white">
              Technical{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
              >
                Expertise
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
            {skills.map(({ category, items }) => (
              <div key={category}>
                <h3 className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-5 sm:mb-6">
                  {category}
                </h3>
                <div className="space-y-4 sm:space-y-5">
                  {items.map(({ name, level }) => (
                    <div key={name}>
                      <div className="flex justify-between gap-2 mb-1.5 sm:mb-2">
                        <span className="font-body text-white text-xs sm:text-sm">{name}</span>
                        <span className="font-mono text-[10px] sm:text-xs text-amber-500 shrink-0">{level}%</span>
                      </div>
                      <div className="h-px bg-border overflow-hidden">
                        <div
                          className="h-full transition-all duration-1000"
                          style={{
                            width: `${level}%`,
                            background: 'linear-gradient(135deg, #F59E0B, #F97316)',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2 sm:gap-3 mt-10 sm:mt-14">
            {['JavaScript (ES6+)', 'REST APIs', 'Git & GitHub', 'JWT Auth', 'Redux Toolkit',
              'Tailwind CSS', 'Postman', 'MongoDB Atlas', 'Mongoose ODM', 'Multer', 'bcrypt'].map(s => (
              <span
                key={s}
                className="font-mono text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 sm:py-1.5 border border-amber-500/20 text-amber-500/80 bg-amber-500/5 hover:border-amber-500/50 hover:text-amber-500 transition-all duration-200 cursor-default"
              >
                {s}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-12 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="mb-10 sm:mb-16">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-2 sm:mb-3">Journey</p>
          <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white">
            Experience &{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
            >
              Education
            </span>
          </h2>
        </div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />

          <div className="space-y-8 sm:space-y-10">
            {timeline.map(({ year, role, company, type, desc }, i) => (
              <div
                key={i}
                className={`relative flex ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                <div
                  className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border-2 border-bg shrink-0"
                  style={{ background: '#F59E0B' }}
                />

                <div className={`ml-10 sm:ml-12 md:ml-0 md:w-1/2 w-full min-w-0 ${i % 2 === 0 ? 'md:pr-10 lg:pr-12' : 'md:pl-10 lg:pl-12'}`}>
                  <div className="bg-card border border-border p-4 sm:p-6 hover:border-amber-500/40 transition-colors duration-300">

                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                      <span
                        className={`font-mono text-[9px] sm:text-[10px] px-2 py-0.5 border tracking-widest whitespace-nowrap ${
                          type === 'work'
                            ? 'border-amber-500/30 text-amber-500 bg-amber-500/5'
                            : 'border-orange-500/30 text-orange-400 bg-orange-500/5'
                        }`}
                      >
                        {type === 'work' ? '⚙ WORK' : '🎓 EDUCATION'}
                      </span>
                      <span className="font-mono text-[10px] sm:text-xs text-muted">{year}</span>
                    </div>

                    <h3 className="font-display font-bold text-white text-base sm:text-lg mb-1 break-words">{role}</h3>
                    <p className="font-mono text-[10px] sm:text-xs text-amber-500 mb-2 sm:mb-3 break-words">{company}</p>
                    <p className="font-body text-muted text-xs sm:text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              </div>
            ))}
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
            WORK
          </span>
        </div>

        <div className="relative z-10 px-2">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">
            Let's Work Together
          </p>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-white mb-4 sm:mb-6">
            Got a project{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
            >
              in mind?
            </span>
          </h2>
          <p className="font-body text-muted text-sm sm:text-lg max-w-xs sm:max-w-md mx-auto mb-8 sm:mb-10">
            I'm currently open to new opportunities. Whether it's a freelance gig or full-time role — let's talk!
          </p>
          <a
            href="/contact"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 font-mono text-sm sm:text-base tracking-wider text-black font-semibold transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
          >
            Say Hello 👋
          </a>
        </div>
      </section>

    </div>
  )
}