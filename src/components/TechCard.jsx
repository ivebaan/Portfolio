import { motion } from 'framer-motion'

export function TechCard({ title, items }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-6 shadow-[0_20px_60px_rgba(0,0,0,0.25)]"
    >
      <div className="absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-cyan-400/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative space-y-4">
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-cyan-200/70">
          {title}
        </p>
        <div className="flex flex-wrap gap-2">
          {items.map((item) => (
            <span
              key={item}
              className="rounded-full border border-white/10 bg-slate-950/55 px-3 py-1.5 text-sm text-slate-100/90"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}
