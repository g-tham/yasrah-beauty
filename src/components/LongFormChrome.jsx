import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import Icon from './Icon'

export default function LongFormChrome({ label }) {
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState(-1)
  const [sections, setSections] = useState([])
  const bar = useRef(null)

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll('[data-editorial-section]'))
    setSections(nodes.map(section => section.dataset.editorialSection))
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
      const threshold = (bar.current?.getBoundingClientRect().bottom || 120) + 30
      let current = -1
      nodes.forEach((section, index) => {
        if (section.getBoundingClientRect().top <= threshold) current = index
      })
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

  const jumpTo = e => {
    const index = Number(e.target.value)
    if (index < 0) return
    const section = document.querySelectorAll('[data-editorial-section]')[index]
    if (!section) return
    const headerHeight = document.querySelector('header')?.offsetHeight || 69
    const top = section.getBoundingClientRect().top + window.scrollY - headerHeight - (bar.current?.offsetHeight || 50)
    window.scrollTo({ top, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
  }

  return (
    <>
      <nav ref={bar} aria-label="Page sections" className="longform-nav">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-5 lg:px-8">
          <span className="eyebrow shrink-0 text-ink/60">On this page</span>
          <div className="relative min-w-0 flex-1">
            <select aria-label="Jump to section" className="longform-select" value={active} onChange={jumpTo}>
              <option value={-1} disabled>Choose a section</option>
              {sections.map((title, index) => <option value={index} key={index}>{String(index + 1).padStart(2,'0')} · {title}</option>)}
            </select><Icon name="chevron-down" className="longform-chevron" />
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-px bg-ink/10" aria-hidden="true"><div className="h-full origin-left bg-ink/60" style={{ transform: `scaleX(${progress})` }} /></div>
      </nav>
      {createPortal(
        <aside className="fixed left-3 top-1/2 z-30 hidden -translate-y-1/2 items-center gap-3 xl:flex" aria-hidden="true">
          <span className="vertical-label text-[9px] uppercase tracking-[0.24em] text-ink/30">{label}</span>
          <span className="h-12 w-px bg-ink/15" />
          <span className="vertical-label max-h-48 overflow-hidden text-[9px] uppercase tracking-[0.18em] text-ink/55">{sections[active] || label}</span>
        </aside>, document.body)}
    </>
  )
}
