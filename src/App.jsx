import { useState } from 'react'
import { motion } from 'framer-motion'
import localProfile from './assets/profile.jpg'
import {
  contactDetails,
  education,
  experience,
  highlights,
  navigationLinks,
  projects,
  techStacks,
  uiuxCards,
} from './data/portfolio'
import { SectionHeading } from './components/SectionHeading'
import { TechCard } from './components/TechCard'
import { TimelineCard } from './components/TimelineCard'
import { ProjectCard } from './components/ProjectCard'
import { Icon } from './components/Icon'
import './App.css'

function App() {
  const [photoStage, setPhotoStage] = useState(0) // 0: try public, 1: try local, 2: show placeholder

  const fadeUp = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
    },
  }

  const stagger = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.08,
      },
    },
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleContactSubmit = (event) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || 'Portfolio visitor')
    const email = String(formData.get('email') || '')
    const message = String(formData.get('message') || '')

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)

    window.location.href = `mailto:rodayban@gmail.com?subject=${subject}&body=${body}`
    event.currentTarget.reset()
  }

  return (
    <div className="relative isolate overflow-hidden bg-[#050816] text-slate-100">
      <div className="portfolio-grid pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-40 -top-32 h-112 w-md rounded-full bg-cyan-400/10 blur-[120px] floating-orb" />
      <div className="pointer-events-none absolute -right-32 top-72 h-96 w-96 rounded-full bg-indigo-400/10 blur-[120px] floating-orb floating-orb-alt" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <button type="button" onClick={() => scrollToSection('hero')} className="group inline-flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 font-display text-lg font-bold text-white transition duration-300 group-hover:border-cyan-300/40 group-hover:bg-cyan-300/10">
              RA
            </span>
            <span className="hidden text-left sm:block">
              <span className="block text-sm font-semibold text-white">Rod Aytona</span>
            </span>
          </button>

          <nav className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/4 p-1 lg:flex">
            {navigationLinks.map((link) => (
              <button
                key={link.href}
                type="button"
                onClick={() => scrollToSection(link.href.slice(1))}
                className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/8 hover:text-white"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-200"
          >
            Contact Me
            <Icon name="arrow" className="h-4 w-4" />
          </button>
        </div>
      </header>

      <main className="relative mx-auto flex max-w-7xl flex-col gap-20 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <motion.section
          id="hero"
          variants={stagger}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-10 scroll-mt-28 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12"
        >
          <motion.div variants={fadeUp} className="max-w-3xl"> 
            <h1 className="mt-5 font-display text-5xl leading-[0.95] tracking-[-0.07em] text-white sm:text-6xl lg:text-7xl">
              Rod Ivanne G. Aytona
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300/80 sm:text-lg">
              Passionate developer focused on building clean, responsive, and user-friendly web and mobile interfaces with modern technologies and strong UI/UX principles.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('projects')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-slate-100"
              >
                View Projects
                <Icon name="arrow" className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-white/10"
              >
                Contact Me
              </button>
            </div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                { value: 'UI/UX', label: 'Design-led delivery' },
              ].map((stat) => (
                <div key={stat.label} className="rounded-3xl border border-white/10 bg-white/4 p-4 shadow-[0_16px_40px_rgba(0,0,0,0.18)]">
                  <div className="font-display text-2xl tracking-[-0.04em] text-white">{stat.value}</div>
                  <div className="mt-1 text-sm text-slate-300/75">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div variants={fadeUp} className="glass-panel overflow-hidden rounded-4xl border border-white/10 bg-white/6 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.38)]">
            <div className="relative min-h-[28rem] overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/70">
              <div className="absolute inset-0 bg-linear-to-br from-cyan-300/12 via-transparent to-indigo-300/10" />
              <div className="relative flex h-full flex-col justify-between p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/75">Profile</p>
                    
                  </div>
                  
                </div>

                <div className="relative mx-auto flex w-full max-w-sm flex-1 items-center justify-center">
                  {photoStage === 0 && (
                    <img
                      src="/profile.jpg"
                      alt="Rod Ivanne G. Aytona"
                      className="h-[24rem] w-full max-w-[20rem] rounded-[2rem] border border-white/10 object-cover shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
                      onError={() => setPhotoStage(1)}
                    />
                  )}

                  {photoStage === 1 && (
                    <img
                      src={localProfile}
                      alt="Rod Ivanne G. Aytona"
                      className="h-[24rem] w-full max-w-[20rem] rounded-[2rem] border border-white/10 object-cover shadow-[0_24px_60px_rgba(0,0,0,0.35)]"
                      onError={() => setPhotoStage(2)}
                    />
                  )}

                  {photoStage >= 2 && (
                    <div className="flex h-[24rem] w-full max-w-[16rem] items-center justify-center rounded-[2rem] border border-dashed border-white/15 bg-white/5 px-6 text-center text-sm leading-6 text-slate-300/80">
                      Photo not found. Place your image at public/profile.jpg
                    </div>
                  )}
                </div>

                <p className="text-sm leading-6 text-slate-300/80">
                </p>
              </div>
            </div>
          </motion.div>
        </motion.section>

        <motion.section id="about" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="scroll-mt-28">
          <motion.div variants={fadeUp}>
            <SectionHeading
              eyebrow="About"
              title="Clean interfaces built with intent"
            />
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div variants={fadeUp} className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
              <p className="text-sm leading-7 text-slate-300/85">
                I focus on clear layouts, readable spacing, and practical user flows. The goal is to make every screen feel calm and usable.
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {highlights.slice(0, 4).map((highlight) => (
                  <div key={highlight} className="rounded-[28px] border border-white/8 bg-slate-950/55 px-4 py-4 text-sm text-slate-100/90">
                    {highlight}
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
              <p className="text-sm font-semibold text-white">Design focus</p>
              <div className="mt-4 grid gap-3">
                {uiuxCards.slice(0, 3).map((card) => (
                  <div key={card.title} className="rounded-3xl border border-white/10 bg-slate-950/70 p-4">
                    <p className="text-sm font-semibold text-white">{card.title}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-300/80">{card.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.section>

        <motion.section id="tech-stack" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="scroll-mt-28">
          <motion.div variants={fadeUp}>
            <SectionHeading eyebrow="Tech Stack" title="Built with modern tools" description="A simple, organized view of the tools I use most often." />
          </motion.div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {techStacks.map((stack) => (
              <motion.div key={stack.title} variants={fadeUp}>
                <TechCard title={stack.title} items={stack.items} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="projects" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="scroll-mt-28">
          <motion.div variants={fadeUp}>
            <SectionHeading eyebrow="Projects" title="Featured work" description="A focused selection of projects presented with a cleaner, lighter visual style." />
          </motion.div>

          <div className="mt-10 grid gap-6 xl:grid-cols-2">
            {projects.slice(0, 3).map((project) => (
              <motion.div key={project.title} variants={fadeUp}>
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section id="experience" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="scroll-mt-28">
          <motion.div variants={fadeUp}>
            <SectionHeading eyebrow="Experience & Education" title="Practical work and academic foundation" description="Relevant experience and education in a concise timeline format." />
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="grid gap-4">
              {experience.map((entry) => (
                <TimelineCard key={entry.title} period={entry.period} title={entry.title} details={entry.details} />
              ))}
            </div>
            <div className="grid gap-4">
              {education.map((entry) => (
                <TimelineCard key={entry.title} period={entry.period} title={entry.title} details={entry.details} />
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section id="contact" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="scroll-mt-28 pb-10">
          <motion.div variants={fadeUp}>
            <SectionHeading eyebrow="Contact" title="Let’s build something polished and useful" description="Reach out for frontend development, UI/UX design, or product work that needs a cleaner interface." />
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <motion.div variants={fadeUp} className="rounded-4xl border border-white/10 bg-white/5 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
              <div className="space-y-4">
                {contactDetails.map((detail) => (
                  <div key={detail.label} className="flex items-start gap-4 rounded-[28px] border border-white/8 bg-slate-950/55 p-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-cyan-200">
                      <Icon name={detail.label === 'Phone' ? 'phone' : detail.label === 'Email' ? 'mail' : 'location'} className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-white">{detail.label}</p>
                      {detail.href ? (
                        <a href={detail.href} className="mt-1 block text-sm text-slate-300/80 transition hover:text-cyan-200">
                          {detail.value}
                        </a>
                      ) : (
                        <p className="mt-1 text-sm text-slate-300/80">{detail.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            
          </div>
        </motion.section>
      </main>
    </div>
  )
}

export default App