import SiteLink from './SiteLink'

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:py-12 lg:px-8 lg:py-14">
        <div className="footer-grid">
          <div className="footer-brand">
            <SiteLink to="/" className="font-display text-2xl tracking-[0.16em] sm:text-3xl">YASRAH BEAUTY</SiteLink>
            <p className="mt-3 max-w-lg text-sm leading-6 text-bone/70">Luxury bridal styling, makeup artistry and clinical esthetics, with a focus on elevated intention and personalized attention to detail.</p>
          </div>
          <div className="footer-links">
            <div className="eyebrow text-bone/70">Explore</div>
            <SiteLink to="/about">About</SiteLink>
            <SiteLink to="/services/bridal">Bridal</SiteLink>
            <SiteLink to="/services/clinical">Clinical Esthetics</SiteLink>
            <SiteLink to="/portfolio">Portfolio</SiteLink>
          </div>
          <div className="footer-links">
            <div className="eyebrow text-bone/70">Client Care</div>
            <SiteLink to="/inquire">Inquire Now</SiteLink>
            <SiteLink to="/faq">FAQ</SiteLink>
            <SiteLink to="/policies">Policies</SiteLink>
            <SiteLink to="/about/booking-process">Booking Process</SiteLink>
          </div>
          <div className="footer-details">
            <div className="min-w-0">
              <div className="eyebrow text-bone/70">Business Hours</div>
              <dl className="mt-3 grid gap-2 text-sm leading-5 text-bone/75">
                <div><dt>Mondays</dt><dd>Closed</dd></div>
                <div><dt>Tuesday to Friday</dt><dd>9 am–6 pm</dd></div>
                <div><dt>Weekends</dt><dd>4 pm–8 pm</dd></div>
              </dl>
            </div>
            <div className="footer-social min-w-0">
              <div className="eyebrow text-bone/70">Follow Yasrah</div>
              <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-display text-xl text-bone/90">
                <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer" className="footer-social-link">Instagram</a>
                <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer" className="footer-social-link">TikTok</a>
              </div>
              <p className="mt-2 text-xs tracking-[0.04em] text-bone/70">@yasrahbeauty</p>
            </div>
          </div>
        </div>
        <div className="mt-7 flex flex-col gap-3 border-t border-bone/15 pt-5 sm:mt-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="grid gap-2 text-[10px] uppercase leading-5 tracking-[0.12em] text-bone/65">
            <span>© {new Date().getFullYear()} Yasrah Beauty. All rights reserved.</span>
            <span>Developed by <a href="https://github.com/g-tham" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 decoration-bone/40 hover:text-bone">Gautham Menon</a></span>
            <span>Original website designed &amp; developed by R3Synergy Inc.</span>
          </div>
          <button type="button" className="footer-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}>Back to top</button>
        </div>
      </div>
    </footer>
  )
}
