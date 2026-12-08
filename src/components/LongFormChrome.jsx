import { useEffect, useState } from 'react'

export default function LongFormChrome({ label }) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(label)

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)

      const sections = Array.from(document.querySelectorAll('[data-editorial-section]'))
      let current = label
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 190) current = section.dataset.editorialSection || current
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [label])

  return (
    <>
      <div className="fixed left-0 right-0 top-[68px] z-40 hidden h-px bg-ink/10 lg:block" aria-hidden="true">
        <div className="h-full origin-left bg-ink/60" style={{ transform: `scaleX(${progress})` }} />
      </div>
      <aside className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-3 xl:flex" aria-hidden="true">
        <span className="vertical-label text-[9px] uppercase tracking-[0.24em] text-ink/30">{label}</span>
        <span className="h-12 w-px bg-ink/15" />
        <span className="vertical-label max-h-48 overflow-hidden text-[9px] uppercase tracking-[0.18em] text-ink/55">{active}</span>
      </aside>
    </>
  )
}
