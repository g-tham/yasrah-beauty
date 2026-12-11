import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation } from 'react-router-dom'
import SiteLink from './SiteLink'
import Icon from './Icon'
import SocialLinks from './SocialLinks'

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
  ['/services/south-asian-bridal','South Asian Bridal'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(null)
  const [mobileGroup, setMobileGroup] = useState(null)
  const location = useLocation()
  const header = useRef(null)
  const menuButton = useRef(null)
  const closeButton = useRef(null)
  const dialog = useRef(null)
  const active = path => location.pathname === path
  const navClass = path => `nav-link ${active(path) ? 'is-current' : ''}`
  const aboutActive = aboutLinks.some(([path]) => active(path))
  const servicesActive = location.pathname.startsWith('/services/')
  const closeMobile = () => setOpen(false)
  const openMobile = () => { setMobileGroup(aboutActive ? 'about' : servicesActive ? 'services' : null); setOpen(true) }

  useEffect(() => {
    if (!header.current) return
    const update = () => { if (header.current) document.documentElement.style.setProperty('--header-height', `${header.current.offsetHeight}px`) }
    update()
    const observer = new ResizeObserver(update)
    observer.observe(header.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    setOpen(false)
    setDropdown(null)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButton.current?.focus()
    const keydown = e => {
      if (e.key === 'Escape') closeMobile()
      if (e.key === 'Tab') {
        const focusable = dialog.current?.querySelectorAll('a[href],button:not([disabled])')
        if (!focusable?.length) return
        const first = focusable[0], last = focusable[focusable.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    const resize = () => { if (window.innerWidth >= 1024) closeMobile() }
    window.addEventListener('keydown', keydown)
    window.addEventListener('resize', resize)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', keydown)
      window.removeEventListener('resize', resize)
      if (window.innerWidth < 1024) menuButton.current?.focus({ preventScroll: true })
    }
  }, [open])

  const mobileLink = ([path, label]) => <SiteLink key={path} to={path} onClick={closeMobile} className={`mobile-sub-link ${active(path) ? 'is-current' : ''}`} aria-current={active(path) ? 'page' : undefined}>{label}</SiteLink>

  const desktopDropdown = (id, label, links, current, path) => (
    <div className="relative" onMouseEnter={() => setDropdown(id)} onMouseLeave={() => setDropdown(v => v === id ? null : v)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setDropdown(null) }} onKeyDown={e => { if (e.key === 'Escape') setDropdown(null) }}>
      <div className="flex items-center gap-1">
        {path && <SiteLink to={path} className={`nav-link ${current ? 'is-current' : ''}`} aria-current={active(path) ? 'page' : undefined}>{label}</SiteLink>}
        <button type="button" onClick={() => setDropdown(v => v === id ? null : id)} className={`nav-link flex items-center gap-1 ${current ? 'is-current' : ''}`} aria-label={path ? `Toggle ${label} menu` : undefined} aria-expanded={dropdown === id} aria-controls={`desktop-${id}`}>
          {!path && label}<Icon name="chevron-down" className={`nav-chevron ${dropdown === id ? 'is-open' : ''}`} />
        </button>
      </div>
      {dropdown === id && <div id={`desktop-${id}`} className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-5"><div className="desktop-dropdown">
        {links.map(([to, name]) => <SiteLink key={to} to={to} onClick={() => setDropdown(null)} className={`dropdown-link ${active(to) ? 'is-current' : ''}`} aria-current={active(to) ? 'page' : undefined}>{name}</SiteLink>)}
      </div></div>}
    </div>
  )

  return (
    <header ref={header} className="sticky top-0 z-50 border-b border-ink/10 bg-bone/95 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-5 py-3 lg:px-8 lg:py-4">
        <div className="relative flex min-h-11 items-center justify-center lg:hidden">
          <SiteLink to="/" className="mobile-wordmark font-display text-xl tracking-[0.16em]">YASRAH BEAUTY</SiteLink>
          <button ref={menuButton} onClick={openMobile} className="absolute right-0 flex h-11 w-11 items-center justify-center" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={open}>
            <span className="grid w-5 gap-[5px]" aria-hidden="true"><span className="h-px w-full bg-ink"/><span className="ml-auto h-px w-4 bg-ink"/></span>
          </button>
        </div>
        <div className="lg:hidden"><SocialLinks variant="mobile"/></div>
        <div className="hidden items-center justify-between gap-4 lg:flex">
          <SiteLink to="/" className="shrink-0 font-display text-2xl tracking-[0.16em]">YASRAH BEAUTY</SiteLink>
          <nav aria-label="Main navigation" className="flex items-center gap-5 xl:gap-7">
            <SiteLink to="/" className={navClass('/')} aria-current={active('/') ? 'page' : undefined}>Home</SiteLink>
            {desktopDropdown('about', 'About', aboutLinks, aboutActive, '/about')}
            {desktopDropdown('services', 'Services', serviceLinks, servicesActive)}
            <SiteLink to="/portfolio" className={navClass('/portfolio')} aria-current={active('/portfolio') ? 'page' : undefined}>Portfolio</SiteLink>
            <SocialLinks variant="desktop"/>
            <SiteLink to="/inquire" className="btn-dark !px-5 !py-3">Inquire Now</SiteLink>
          </nav>
        </div>
      </div>

      {open && createPortal(
        <div ref={dialog} role="dialog" aria-modal="true" aria-label="Main navigation" className="mobile-menu lg:hidden">
          <div className="mobile-menu-top">
            <SiteLink to="/" onClick={closeMobile} className="font-display text-xl tracking-[0.16em]">YASRAH BEAUTY</SiteLink>
            <button ref={closeButton} onClick={closeMobile} aria-label="Close menu" className="mobile-close"><Icon name="close" /></button>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-menu-content">
            <div className="mobile-menu-item" style={{ '--menu-order': 0 }}>
              <SiteLink to="/" onClick={closeMobile} className={`mobile-main-link ${active('/') ? 'is-current' : ''}`} aria-current={active('/') ? 'page' : undefined}><span>01</span>Home</SiteLink>
            </div>
            <div className="mobile-menu-item" style={{ '--menu-order': 1 }}>
              <button type="button" className={`mobile-main-link mobile-group-toggle ${aboutActive ? 'is-current' : ''}`} aria-expanded={mobileGroup === 'about'} aria-controls="mobile-about" onClick={() => setMobileGroup(v => v === 'about' ? null : 'about')}><span aria-hidden="true">02</span>About<Icon name="chevron-down" className={mobileGroup === 'about' ? 'rotate-180' : ''} /></button>
              {mobileGroup === 'about' && <div id="mobile-about" className="mobile-sub-links">{aboutLinks.map(mobileLink)}</div>}
            </div>
            <div className="mobile-menu-item" style={{ '--menu-order': 2 }}>
              <button type="button" className={`mobile-main-link mobile-group-toggle ${servicesActive ? 'is-current' : ''}`} aria-expanded={mobileGroup === 'services'} aria-controls="mobile-services" onClick={() => setMobileGroup(v => v === 'services' ? null : 'services')}><span aria-hidden="true">03</span>Services<Icon name="chevron-down" className={mobileGroup === 'services' ? 'rotate-180' : ''} /></button>
              {mobileGroup === 'services' && <div id="mobile-services" className="mobile-sub-links">{serviceLinks.map(mobileLink)}</div>}
            </div>
            <div className="mobile-menu-item" style={{ '--menu-order': 3 }}>
              <SiteLink to="/portfolio" onClick={closeMobile} className={`mobile-main-link ${active('/portfolio') ? 'is-current' : ''}`} aria-current={active('/portfolio') ? 'page' : undefined}><span>04</span>Portfolio</SiteLink>
            </div>
            <SiteLink to="/inquire" onClick={closeMobile} className="btn-light w-full">Inquire Now</SiteLink>
            <div className="flex justify-between gap-6 pt-3 text-xs text-bone/75">
              <span className="eyebrow text-bone/50">Follow Yasrah</span>
              <div className="flex gap-5">
                <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer">Instagram</a>
                <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer">TikTok</a>
              </div>
            </div>
          </nav>
        </div>, document.body)}
    </header>
  )
}
