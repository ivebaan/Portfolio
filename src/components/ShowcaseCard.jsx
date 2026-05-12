import { motion } from 'framer-motion'

export function ShowcaseCard({ title, description }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 250, damping: 24 }}
      className="rounded-3xl border border-white/10 bg-white/4 p-5 shadow-[0_18px_40px_rgba(0,0,0,0.2)]"
    >
      <p className="text-base font-semibold text-white">{title}</p>
      <p className="mt-3 text-sm leading-6 text-slate-300/80">{description}</p>
    </motion.article>
  )
}
