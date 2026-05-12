import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Icon } from './Icon'

export function ProjectCard({ project }) {
  const images = project.thumbnails || (project.thumbnail ? [project.thumbnail] : [])
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % images.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [images.length])

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 220, damping: 26 }}
      className="group overflow-hidden rounded-4xl border border-white/10 bg-white/5 shadow-[0_18px_50px_rgba(0,0,0,0.24)]"
    >
      <div className="p-6 border-b border-white/6 bg-slate-950/30">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/80">Project</p>
            <h3 className="font-display text-2xl text-white">{project.title}</h3>
          </div>
          {project.badge && (
            <div className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">{project.badge}</div>
          )}
        </div>
      </div>

      <div className="space-y-5 p-6">
        {images.length > 0 && (
          <div className="mb-4 relative">
            <div className="relative group/carousel">
              <a href={project.liveUrl || project.githubUrl || '#'} target="_blank" rel="noreferrer">
                <img
                  key={currentImageIndex}
                  src={images[currentImageIndex]}
                  alt={`${project.title} screenshot ${currentImageIndex + 1}`}
                  className="w-full rounded-2xl border border-white/10 object-cover shadow-[0_20px_50px_rgba(0,0,0,0.28)]"
                />
              </a>

              {images.length > 1 && (
                <>
                  <button
                    onClick={goToPrevious}
                    className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white opacity-0 transition hover:bg-black/70 group-hover/carousel:opacity-100"
                  >
                    <Icon name="arrow" className="h-4 w-4 rotate-180" />
                  </button>
                  <button
                    onClick={goToNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white opacity-0 transition hover:bg-black/70 group-hover/carousel:opacity-100"
                  >
                    <Icon name="arrow" className="h-4 w-4" />
                  </button>

                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 opacity-0 transition group-hover/carousel:opacity-100">
                    {images.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`h-2 rounded-full transition ${
                          index === currentImageIndex ? 'w-6 bg-cyan-300' : 'w-2 bg-white/40 hover:bg-white/60'
                        }`}
                        aria-label={`Go to image ${index + 1}`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        )}
        <p className="text-sm leading-7 text-slate-300/80">{project.description}</p>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/70">
            Features
          </p>
          <div className="flex flex-wrap gap-2">
            {project.features.map((feature) => (
              <span
                key={feature}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-slate-100/85"
              >
                {feature}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-300/70">
            Technologies
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-cyan-300/15 bg-cyan-300/8 px-3 py-1.5 text-xs text-cyan-100/90"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-1">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:border-cyan-300/40 hover:bg-white/10"
            >
              <Icon name="github" className="h-4 w-4" />
              GitHub
            </a>
          )}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-200"
            >
              Live Demo
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:scale-[1.02] hover:bg-cyan-200"
            >
              Live Demo
              <Icon name="arrow" className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}
