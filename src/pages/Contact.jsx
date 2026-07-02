import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import { FiMail, FiMapPin, FiLinkedin, FiGithub, FiSend, FiCheckCircle, FiArrowRight, FiAlertCircle } from 'react-icons/fi'

// ── EMAILJS CONFIG ──
// 1. Sign up free at https://www.emailjs.com
// 2. Email Services → Add Service (e.g. Gmail) → copy the Service ID
// 3. Email Templates → Create Template with vars {{name}} {{email}} {{subject}} {{message}}
//    → copy the Template ID
// 4. Account → General → copy your Public Key
// 5. npm install @emailjs/browser
const EMAILJS_SERVICE_ID  = 'service_rtpbkd3'
const EMAILJS_TEMPLATE_ID = 'template_sr9ehnp'
const EMAILJS_PUBLIC_KEY  = 'hSrDUPBrLAt1h-a3Q'

const info = [
  { icon: FiMail,     label: 'Email',    value: 'surajthorat1419@gmail.com', href: 'mailto:surajthorat1419@gmail.com' },
  { icon: FiMapPin,   label: 'Location', value: 'India · Remote Available',  href: null },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'LinkedIn', href: 'https://www.linkedin.com/in/suraj-thorat-051104355/' },
  { icon: FiGithub,   label: 'GitHub',   value: 'GitHub',      href: 'https://github.com/SurajT347' },
]

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm]     = useState({ name: '', email: '', subject: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setStatus('loading')

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setStatus('success')
      setForm({ name: '', email: '', subject: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <div className="grid-bg w-full overflow-x-hidden">

      {/* ── HERO HEADER ── */}
      <section className="pt-28 sm:pt-32 pb-12 sm:pb-20 relative overflow-hidden">
        <div className="absolute top-1/3 -left-10 sm:-left-40 w-48 sm:w-96 h-48 sm:h-96 bg-amber-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -right-10 sm:-right-40 w-48 sm:w-96 h-48 sm:h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Contact</p>
          <h1 className="font-display font-bold leading-none mb-5 sm:mb-6">
            <span className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl text-white block">Let's</span>
            <span
              className="text-4xl xs:text-5xl sm:text-6xl xl:text-7xl block bg-clip-text text-transparent"
              style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B 0%, #F97316 60%, #EF4444 100%)' }}
            >
              Connect
            </span>
          </h1>
          <p className="font-body text-muted text-sm sm:text-base leading-relaxed max-w-sm sm:max-w-xl">
            Whether you have a project idea, job opportunity, or just want to say hi —
            my inbox is always open. I'll get back to you within{' '}
            <span className="text-white font-medium">24 hours</span>.
          </p>
        </div>
      </section>

      {/* ── MAIN CONTENT ── */}
      <section className="pb-12 sm:pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* LEFT — Info cards */}
          <div>
            <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              {info.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 bg-card border border-border p-4 sm:p-5 hover:border-amber-500/40 transition-colors duration-300 group">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 border border-amber-500/30 flex items-center justify-center shrink-0 group-hover:border-amber-500 group-hover:bg-amber-500/5 transition-all duration-300">
                    <Icon size={16} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="font-mono text-[9px] sm:text-[10px] text-muted tracking-widest uppercase mb-0.5 sm:mb-1">{label}</p>
                    {href ? (
                      <a href={href} target="_blank" rel="noopener noreferrer"
                        className="font-body text-white text-xs sm:text-sm hover:text-amber-500 transition-colors duration-300">
                        {value}
                      </a>
                    ) : (
                      <p className="font-body text-white text-xs sm:text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="border border-amber-500/20 p-5 sm:p-6"
              style={{ background: 'linear-gradient(135deg, rgba(245,158,11,0.08), rgba(249,115,22,0.08))' }}>
              <div className="flex items-center gap-2 sm:gap-3 mb-3 sm:mb-4">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse shrink-0" />
                <span className="font-mono text-[9px] sm:text-[10px] text-amber-500 tracking-widest uppercase">Currently Available</span>
              </div>
              <h3 className="font-display font-bold text-white text-lg sm:text-xl mb-2">Open to Opportunities</h3>
              <p className="font-body text-muted text-xs sm:text-sm leading-relaxed">
                Actively seeking junior to mid-level MERN Stack Developer roles. Open to both
                remote positions and on-site roles in major cities.
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 mt-8 sm:mt-10">
              <span className="font-mono text-[10px] sm:text-xs text-muted whitespace-nowrap">FIND ME ON</span>
              <div className="flex-1 h-px bg-border" />
              {[
                { icon: FiGithub,   href: 'https://github.com/SurajT347' },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/suraj-thorat-051104355/' },
              ].map(({ icon: Icon, href }, i) => (
                <a key={i} href={href} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 sm:w-9 sm:h-9 border border-border flex items-center justify-center text-muted hover:border-amber-500 hover:text-amber-500 transition-all duration-300 shrink-0">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT — Form */}
          <div>
            {status === 'success' ? (
              <div className="bg-card border border-amber-500/30 p-10 sm:p-14 text-center">
                <FiCheckCircle size={44} className="text-amber-500 mx-auto mb-4" />
                <h3 className="font-display font-bold text-white text-xl sm:text-2xl mb-2">Message Sent!</h3>
                <p className="font-body text-muted text-xs sm:text-sm mb-4">
                  Thanks for reaching out. I'll reply within 24 hours.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="font-mono text-xs text-amber-500 hover:text-amber-400 transition-colors duration-300"
                >
                  ← Send another message
                </button>
              </div>
            ) : (
              // IMPORTANT: `name` attributes on each field must match your EmailJS
              // template variables exactly — {{name}} {{email}} {{subject}} {{message}}
              <form ref={formRef} onSubmit={handleSubmit} className="bg-card border border-border p-5 sm:p-8 space-y-4 sm:space-y-5">

                {/* Name + Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {[
                    { name: 'name',  label: 'Full Name',     type: 'text',  placeholder: 'Full Name' },
                    { name: 'email', label: 'Email Address', type: 'email', placeholder: 'Email Address' },
                  ].map(({ name, label, type, placeholder }) => (
                    <div key={name}>
                      <label className="font-mono text-[9px] sm:text-[10px] text-muted tracking-widest uppercase mb-1.5 sm:mb-2 block">
                        {label} *
                      </label>
                      <input
                        name={name} type={type} value={form[name]}
                        onChange={handleChange} required placeholder={placeholder}
                        className="w-full bg-bg border border-border text-white font-body text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3 focus:border-amber-500 focus:outline-none placeholder-muted/40 transition-colors duration-300"
                      />
                    </div>
                  ))}
                </div>

                {/* Subject */}
                <div>
                  <label className="font-mono text-[9px] sm:text-[10px] text-muted tracking-widest uppercase mb-1.5 sm:mb-2 block">
                    Subject *
                  </label>
                  <input
                    name="subject" type="text" value={form.subject}
                    onChange={handleChange} required
                    placeholder="Project idea / Job opportunity / Just saying hi"
                    className="w-full bg-bg border border-border text-white font-body text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3 focus:border-amber-500 focus:outline-none placeholder-muted/40 transition-colors duration-300"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="font-mono text-[9px] sm:text-[10px] text-muted tracking-widest uppercase mb-1.5 sm:mb-2 block">
                    Message *
                  </label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} required rows={6}
                    placeholder="Tell me about your project or opportunity..."
                    className="w-full bg-bg border border-border text-white font-body text-xs sm:text-sm px-3 sm:px-4 py-2.5 sm:py-3 focus:border-amber-500 focus:outline-none placeholder-muted/40 transition-colors duration-300 resize-none"
                  />
                </div>

                {/* Error */}
                {status === 'error' && (
                  <p className="flex items-center gap-2 font-mono text-[10px] sm:text-xs text-red-400">
                    <FiAlertCircle size={13} className="shrink-0" />
                    Something went wrong. Please try again or email me directly.
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit" disabled={status === 'loading'}
                  className="group inline-flex items-center justify-center gap-2 w-full py-3 sm:py-4 font-mono text-xs sm:text-sm tracking-wider text-black font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}
                >
                  {status === 'loading' ? (
                    <>
                      <span className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin shrink-0" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend size={14} className="shrink-0" />
                      Send Message
                      <FiArrowRight size={14} className="group-hover:translate-x-1 transition-transform shrink-0" />
                    </>
                  )}
                </button>

                <p className="font-mono text-[9px] sm:text-[10px] text-muted text-center">
                  I reply within 24 hours · No spam ever
                </p>
              </form>
            )}
          </div>

        </div>
      </section>

      {/* ── CONTACT CTA ── */}
      <section className="py-20 sm:py-32 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5 overflow-hidden">
          <span className="font-display font-black leading-none select-none bg-clip-text text-transparent"
            style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)', fontSize: 'clamp(60px, 20vw, 200px)' }}>
            HELLO
          </span>
        </div>
        <div className="relative z-10 px-2">
          <p className="font-mono text-[10px] sm:text-xs text-amber-500 tracking-widest uppercase mb-3 sm:mb-4">Let's Work Together</p>
          <h2 className="font-display font-bold text-3xl xs:text-4xl sm:text-5xl md:text-6xl text-white mb-4 sm:mb-6">
            Got a project{' '}
            <span className="bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
              in mind?
            </span>
          </h2>
          <a href="mailto:surajthorat1419@gmail.com"
            className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 font-mono text-sm sm:text-base tracking-wider text-black font-semibold transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #F97316)' }}>
            Say Hello 👋
            <FiArrowRight size={16} className="group-hover:translate-x-1 transition-transform shrink-0" />
          </a>
        </div>
      </section>

    </div>
  )
}