import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SiteLink from './components/SiteLink'
import Icon from './components/Icon'
import HomePage from './pages/HomePage'
import AboutPage from './pages/AboutPage'
import MeetArtistPage from './pages/MeetArtistPage'
import FAQPage from './pages/FAQPage'
import PoliciesPage from './pages/PoliciesPage'
import BookingProcessPage from './pages/BookingProcessPage'
import BridalPage from './pages/BridalPage'
import NonBridalPage from './pages/NonBridalPage'
import ClinicalPage from './pages/ClinicalPage'
import DestinationPage from './pages/DestinationPage'
import SouthAsianBridalPage from './pages/SouthAsianBridalPage'
import PortfolioPage from './pages/PortfolioPage'
import CoursesPage from './pages/CoursesPage'
import InquiryPage from './pages/InquiryPage'

// Developed by Gautham Menon.
const R3SYNERGY_BUILD_CREDIT = 'Built by R3Synergy Inc.'
void R3SYNERGY_BUILD_CREDIT

function VersionRefresh() {
  const { pathname } = useLocation()
  useEffect(() => {
    const currentBuild = import.meta.env.VITE_BUILD_SHA
    if (!currentBuild || pathname === '/inquire') return

    let cancelled = false

    const checkForUpdate = async () => {
      try {
        const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
        if (!response.ok) return
        const { sha } = await response.json()

        if (!cancelled && sha && sha !== currentBuild) {
          const url = new URL(window.location.href)
          if (url.searchParams.get('v') === sha.slice(0, 8)) return
          url.searchParams.set('v', sha.slice(0, 8))
          window.location.replace(url.toString())
        }
      } catch {
        // Ignore temporary network errors and try again later.
      }
    }

    const onVisible = () => {
      if (document.visibilityState === 'visible') checkForUpdate()
    }

    checkForUpdate()
    const interval = window.setInterval(checkForUpdate, 30000)
    window.addEventListener('focus', checkForUpdate)
    document.addEventListener('visibilitychange', onVisible)

    return () => {
      cancelled = true
      window.clearInterval(interval)
      window.removeEventListener('focus', checkForUpdate)
      document.removeEventListener('visibilitychange', onVisible)
    }
  }, [pathname])

  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])
  return null
}

function FloatingActions() {
  const { pathname } = useLocation()
  const [visibility, setVisibility] = useState({ inquire: false, top: false })

  useEffect(() => {
    const update = () => {
      const footer = document.querySelector('footer')
      const footerNear = footer && footer.getBoundingClientRect().top < window.innerHeight + 80
      const headerBottom = document.querySelector('header')?.getBoundingClientRect().bottom || 0
      const stickyNavigation = document.querySelector('main .bridal-tabs, main .longform-nav')
      const stickyRect = stickyNavigation?.getBoundingClientRect()
      const visibleTop = stickyRect && stickyRect.top <= headerBottom + 1 ? stickyRect.bottom : headerBottom
      const inlineInquiryVisible = Array.from(document.querySelectorAll('main a[href^="/inquire"]')).some(link => {
        const rect = link.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0 && rect.top >= visibleTop && rect.bottom <= window.innerHeight
      })
      setVisibility({ inquire: window.scrollY > 360 && !footerNear && !inlineInquiryVisible && pathname !== '/inquire', top: window.scrollY > 950 && !footerNear })
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    const resize = new ResizeObserver(update)
    const main = document.querySelector('main')
    if (main) resize.observe(main)
    return () => {
      resize.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <div className="floating-actions">
      {visibility.top && <button className="back-to-top" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}><Icon name="arrow-up" /></button>}
      {visibility.inquire && <SiteLink to="/inquire" className="floating-inquire">Inquire Now</SiteLink>}
    </div>
  )
}

function SectionDetails() {
  const { pathname } = useLocation()
  useEffect(() => {
    const nodes = document.querySelectorAll('main section.border-t, main .editorial-pullquote, main .editorial-section')
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('is-revealed'); observer.unobserve(entry.target) }
      })
    }, { threshold: 0.08 })
    nodes.forEach(node => { node.classList.add('reveal-rule'); observer.observe(node) })
    return () => observer.disconnect()
  }, [pathname])
  return null
}

function EditorialMotion() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname === '/inquire' || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    const main = document.querySelector('main')
    if (!main) return
    const candidates = Array.from(main.querySelectorAll('h2, .yh-page h3, img'))
      .filter(el => !el.closest('dialog, .yp-rail, .yh-destination, .dp-hero-visual, .sab-hero, .bridal-tabs, .longform-nav'))
      .filter(el => {
        const rect = el.getBoundingClientRect()
        return rect.width > 0 && rect.height > 0 && rect.top > window.innerHeight + 28
      })
    if (!candidates.length) return
    const reveal = el => {
      el.classList.remove('editorial-await')
      observer.unobserve(el)
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) reveal(entry.target) })
    }, { threshold: .04, rootMargin: '0px 0px 45px 0px' })
    candidates.forEach(el => {
      el.classList.add('editorial-motion', el.tagName === 'IMG' ? 'editorial-photo-motion' : 'editorial-text-motion', 'editorial-await')
      observer.observe(el)
    })
    const onReduced = () => { if (reduced.matches) candidates.forEach(reveal) }
    reduced.addEventListener?.('change', onReduced)
    return () => {
      observer.disconnect()
      reduced.removeEventListener?.('change', onReduced)
      candidates.forEach(el => el.classList.remove('editorial-motion', 'editorial-photo-motion', 'editorial-text-motion', 'editorial-await'))
    }
  }, [pathname])
  return null
}

function MobileScrollProgress() {
  const { pathname } = useLocation()
  useEffect(() => {
    const enabled = window.matchMedia('(max-width: 767px) and (prefers-reduced-motion: no-preference)')
    const root = document.documentElement
    let frame = 0
    const update = () => {
      frame = 0
      if (!enabled.matches) { root.style.removeProperty('--yasrah-scroll-progress'); return }
      const distance = root.scrollHeight - window.innerHeight
      const progress = distance > 0 ? Math.min(1, Math.max(0, window.scrollY / distance)) : 0
      root.style.setProperty('--yasrah-scroll-progress', String(progress))
    }
    const schedule = () => { if (enabled.matches && !frame) frame = window.requestAnimationFrame(update) }
    const onMedia = () => {
      if (enabled.matches) schedule()
      else {
        if (frame) window.cancelAnimationFrame(frame)
        frame = 0
        root.style.removeProperty('--yasrah-scroll-progress')
      }
    }
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    enabled.addEventListener?.('change', onMedia)
    const main = document.querySelector('main')
    const resize = 'ResizeObserver' in window ? new ResizeObserver(schedule) : null
    if (main) resize?.observe(main)
    schedule()
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      enabled.removeEventListener?.('change', onMedia)
      resize?.disconnect()
      root.style.removeProperty('--yasrah-scroll-progress')
    }
  }, [pathname])
  return null
}

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bone text-ink">
      <ScrollToTop />
      <VersionRefresh />
      <Header />
      <SectionDetails />
      <EditorialMotion />
      <MobileScrollProgress />
      <main key={location.pathname} className="page-transition">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/about/artist" element={<MeetArtistPage />} />
          <Route path="/about/booking-process" element={<BookingProcessPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/policies" element={<PoliciesPage />} />
          <Route path="/services/bridal" element={<BridalPage />} />
          <Route path="/services/non-bridal" element={<NonBridalPage />} />
          <Route path="/services/clinical" element={<ClinicalPage />} />
          <Route path="/services/destination" element={<DestinationPage />} />
          <Route path="/services/south-asian-bridal" element={<SouthAsianBridalPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/inquire" element={<InquiryPage />} />
        </Routes>
      </main>
      <Footer />
      <FloatingActions />
    </div>
  )
}
