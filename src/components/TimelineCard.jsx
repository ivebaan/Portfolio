import { motion } from 'framer-motion'

export function TimelineCard({ period, title, details }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 24 }}
      className="rounded-3xl border border-white/10 bg-white/4 p-6 shadow-[0_18px_40px_rgba(0,0,0,0.2)]"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300/70">
        {period}
      </p>
      <h3 className="mt-3 font-display text-2xl tracking-[-0.03em] text-white">
        {title}
      </h3>
      <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-300/80">
        {details.map((detail) => (
          <li key={detail} className="flex gap-3">
            <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-cyan-300" />
            <span>{detail}</span>
          </li>
        ))}
      </ul>
    </motion.article>
  )
}
