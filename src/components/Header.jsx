import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import SiteLink from './SiteLink'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [aboutOpen, setAboutOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  const navClass = (path) =>
    `text-[11px] uppercase tracking-[0.18em] transition ${location.pathname === path ? 'text-ink' : 'text-ink/60 hover:text-ink'}`

  const closeMobile = () => setOpen(false)

  const aboutLinks = [
    ['/about','About Yasrah'],
    ['/about/artist','Meet the Artist'],
    ['/about/booking-process','Our Booking Process'],
    ['/faq','FAQ'],
    ['/policies','Policies'],
  ]

  const serviceLinks = [
    ['/services/bridal','Luxury Bridal Artistry & Styling'],
    ['/services/non-bridal','Non-Bridal Services'],
    ['/services/clinical','Clinical Esthetics'],
    ['/services/destination','Destination Weddings'],
  ]

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-bone/90 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-4 lg:px-8">
        <div className="relative flex items-center justify-center lg:hidden">
          <SiteLink to="/" className="font-display text-xl tracking-[0.2em]">YASRAH BEAUTY</SiteLink>
          <button onClick={() => setOpen(v => !v)} className="absolute right-0 flex h-9 w-9 items-center justify-center" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>
            <span className="relative block h-3.5 w-5">
              <span className={`absolute left-0 top-1 block h-px w-5 bg-ink transition duration-300 ${open ? 'translate-y-[3px] rotate-45' : ''}`} />
              <span className={`absolute left-0 bottom-1 block h-px w-5 bg-ink transition duration-300 ${open ? '-translate-y-[3px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        <div className="hidden items-center justify-between lg:flex">
          <SiteLink to="/" className="font-display text-2xl tracking-[0.16em]">YASRAH BEAUTY</SiteLink>
          <nav className="flex items-center gap-6">
            <SiteLink to="/" className={navClass('/')}>Home</SiteLink>

            <div className="relative" onMouseEnter={() => setAboutOpen(true)} onMouseLeave={() => setAboutOpen(false)}>
              <div className="flex items-center gap-1.5">
                <SiteLink to="/about" className={navClass('/about')}>About</SiteLink>
                <button onClick={() => setAboutOpen(v => !v)} className="text-[10px] text-ink/45" aria-label="Open About menu">⌄</button>
              </div>
              {aboutOpen && (
                <div className="absolute left-1/2 top-full w-56 -translate-x-1/2 pt-5">
                  <div className="border border-ink/10 bg-bone p-3 shadow-soft">
                    {aboutLinks.map(([to,label]) => <SiteLink key={to} to={to} className="block px-3 py-2 text-xs hover:bg-white/40">{label}</SiteLink>)}
                  </div>
                </div>
              )}
            </div>

            <div className="relative" onMouseEnter={() => setServicesOpen(true)} onMouseLeave={() => setServicesOpen(false)}>
              <button onClick={() => setServicesOpen(v => !v)} className={`flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] transition ${location.pathname.startsWith('/services/') ? 'text-ink' : 'text-ink/60 hover:text-ink'}`} aria-expanded={servicesOpen}>
                <span>Services</span><span className="text-[10px] text-ink/45">⌄</span>
              </button>
              {servicesOpen && (
                <div className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-5">
                  <div className="border border-ink/10 bg-bone p-3 shadow-soft">
                    {serviceLinks.map(([to,label]) => <SiteLink key={to} to={to} className="block px-3 py-2 text-xs hover:bg-white/40">{label}</SiteLink>)}
                  </div>
                </div>
              )}
            </div>

            <SiteLink to="/portfolio" className={navClass('/portfolio')}>Portfolio</SiteLink>
            <span className="cursor-not-allowed text-[11px] uppercase tracking-[0.18em] text-ink/25" aria-disabled="true">Courses</span>
            <SiteLink to="/inquire" className="btn-dark !px-5 !py-3">Inquire Now</SiteLink>
          </nav>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-24 text-bone lg:hidden">
          <div className="mx-auto flex min-h-full max-w-md flex-col">
            <div className="grid gap-5">
              <SiteLink onClick={closeMobile} to="/" className="font-display text-4xl">Home</SiteLink>

              <div className="border-t border-bone/15 pt-5">
                <div className="eyebrow text-bone/35">About</div>
                <div className="mt-4 grid gap-3">
                  {aboutLinks.map(([to,label]) => <SiteLink key={to} onClick={closeMobile} to={to} className="font-display text-2xl text-bone/85">{label}</SiteLink>)}
                </div>
              </div>

              <div className="border-t border-bone/15 pt-5">
                <div className="eyebrow text-bone/35">Services</div>
                <div className="mt-4 grid gap-3">
                  {serviceLinks.map(([to,label]) => <SiteLink key={to} onClick={closeMobile} to={to} className="font-display text-2xl text-bone/85">{label}</SiteLink>)}
                </div>
              </div>

              <SiteLink onClick={closeMobile} to="/portfolio" className="border-t border-bone/15 pt-5 font-display text-4xl">Portfolio</SiteLink>
              <span className="font-display text-3xl text-bone/25" aria-disabled="true">Courses</span>
              <SiteLink onClick={closeMobile} to="/inquire" className="mt-2 inline-flex min-h-12 items-center justify-center border border-bone/45 px-6 text-xs uppercase tracking-[0.22em] text-bone">Inquire Now</SiteLink>
            </div>

            <div className="mt-auto flex items-end justify-between gap-6 border-t border-bone/15 pt-8">
              <p className="text-[10px] uppercase tracking-[0.22em] text-bone/35">Yasrah Beauty</p>
              <div className="flex gap-4 text-xs text-bone/65">
                <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer">TikTok</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
