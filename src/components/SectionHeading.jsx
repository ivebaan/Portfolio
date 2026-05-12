export function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <div className={center ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      <p className="text-xs font-semibold uppercase tracking-[0.34em] text-cyan-300/80">
        {eyebrow}
      </p>
      <h2 className="mt-4 font-display text-3xl tracking-[-0.04em] text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-300/80 md:text-base">
        {description}
      </p>
    </div>
  )
}
