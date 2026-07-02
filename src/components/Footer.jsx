import { Link } from 'react-router-dom'
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiArrowRight, FiInstagram } from 'react-icons/fi'
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si'

const socials = [
  { icon: FiGithub,   href: 'https://github.com/SurajT347',   label: 'GitHub'   },
  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/suraj-thorat-051104355/',  label: 'LinkedIn' },
  { icon: FiInstagram,  href: 'https://www.instagram.com/surajthorat_347/',   label: 'Instagram'  },
  { icon: FiMail,     href: 'mailto:surajthorat1419@gmail.com',  label: 'Email'    },
]

const navLinks = [
  { path: '/',         label: 'Home'     },
  { path: '/about',    label: 'About'    },
  { path: '/projects', label: 'Projects' },
  { path: '/contact',  label: 'Contact'  },
]

const mernStack = [
  { icon: SiMongodb,   name: 'MongoDB',     color: '#00ED64' },
  { icon: SiExpress,   name: 'Express.js',  color: '#aaa'    },
  { icon: SiReact,     name: 'React.js',    color: '#61DAFB' },
  { icon: SiNodedotjs, name: 'Node.js',     color: '#68A063' },
]

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 sm:gap-12 lg:gap-16">

          <div className="flex flex-col gap-4 sm:gap-5">
            <Link to="/" className="inline-block">
              <span className="font-display font-bold text-white text-xl sm:text-2xl leading-none">
                Suraj{' '}
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
                >
                  Thorat
                </span>
              </span>
            </Link>

            <div className="inline-flex items-center gap-2 border border-amber-500/30 bg-amber-500/5 px-3 py-1.5 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse shrink-0" />
              <span className="font-mono text-[10px] text-amber-500 tracking-widest">AVAILABLE FOR WORK</span>
            </div>

            <p className="font-body text-muted text-xs sm:text-sm leading-relaxed max-w-xs">
              Passionate MERN Stack Developer building performant, scalable full-stack web applications.
            </p>

            <div className="flex items-center gap-3 sm:gap-4 mt-1">
              {mernStack.map(({ icon: Icon, name, color }) => (
                <div key={name} title={name}>
                  <Icon size={16} style={{ color }} />
                </div>
              ))}
              <span className="font-mono text-[10px] text-muted ml-1">Stack</span>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:gap-5">
            <p className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Navigation</p>
            <nav className="flex flex-col gap-2.5 sm:gap-3">
              {navLinks.map(({ path, label }) => (
                <Link
                  key={path}
                  to={path}
                  className="group inline-flex items-center gap-2 font-mono text-xs sm:text-sm text-muted hover:text-amber-500 transition-colors duration-300 w-fit"
                >
                  <FiArrowRight
                    size={11}
                    className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 shrink-0"
                  />
                  {label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex flex-col gap-4 sm:gap-5">
            <p className="font-mono text-[10px] tracking-widest text-amber-500 uppercase">Get In Touch</p>
            <p className="font-body text-muted text-xs sm:text-sm leading-relaxed max-w-xs">
              Open to freelance projects and full-time roles. Let's build something great together.
            </p>

            <a href="mailto:surajthorat1419@gmail.com"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 font-mono text-sm sm:text-base tracking-wider text-black font-semibold transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
            Say Hello 👋
            <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform shrink-0" />
          </a>

            <div className="flex items-center gap-2 sm:gap-3 mt-1">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 sm:w-9 sm:h-9 border border-border flex items-center justify-center text-muted hover:border-amber-500 hover:text-amber-500 transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="font-mono text-[10px] sm:text-xs text-muted/60">
              © {new Date().getFullYear()} Suraj Thorat. Built with React + Node.js
            </p>
            <p
              className="font-mono text-[10px] sm:text-xs bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B80, #F9731680)' }}
            >
              &lt;/&gt; with ♥ in India
            </p>
          </div>
        </div>
      </div>

    </footer>
  )
}
