import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import SiteLink from './components/SiteLink'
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

const R3SYNERGY_BUILD_CREDIT = 'Built by R3Synergy Inc.'
void R3SYNERGY_BUILD_CREDIT

function VersionRefresh() {
  useEffect(() => {
    const currentBuild = import.meta.env.VITE_BUILD_SHA
    if (!currentBuild) return

    let cancelled = false

    const checkForUpdate = async () => {
      try {
        const response = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' })
        if (!response.ok) return
        const { sha } = await response.json()

        if (!cancelled && sha && sha !== currentBuild) {
          const url = new URL(window.location.href)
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
  }, [])

  return null
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => window.scrollTo(0, 0), [pathname])
  return null
}

function MobileInquiryBar() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [pathname])

  if (pathname === '/inquire') return null

  return (
    <div className={`fixed inset-x-4 bottom-4 z-40 transition duration-500 lg:hidden ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-5 opacity-0'}`}>
      <SiteLink to="/inquire" className="flex items-center justify-center border border-bone/20 bg-ink/95 px-5 py-3.5 text-[10px] uppercase tracking-[0.28em] text-bone shadow-soft backdrop-blur-xl">
        Inquire
      </SiteLink>
    </div>
  )
}

function DesktopInquiryPill() {
  const { pathname } = useLocation()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      const footer = document.querySelector('footer')
      const footerNear = footer ? footer.getBoundingClientRect().top < window.innerHeight + 80 : false
      setVisible(window.scrollY > 520 && !footerNear)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [pathname])

  if (pathname === '/inquire') return null

  return (
    <div className={`fixed bottom-7 right-7 z-40 hidden transition duration-500 lg:block ${visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'}`}>
      <SiteLink to="/inquire" className="floating-inquire">
        <span>Inquire</span>
        <span aria-hidden="true">↗</span>
      </SiteLink>
    </div>
  )
}

export default function App() {
  const location = useLocation()

  return (
    <div className="min-h-screen bg-bone text-ink">
      <ScrollToTop />
      <VersionRefresh />
      <Header />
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
      <MobileInquiryBar />
      <DesktopInquiryPill />
    </div>
  )
}
