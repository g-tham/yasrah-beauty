import SiteLink from './SiteLink'

export default function Footer() {
  return (
    <footer className="bg-ink text-bone">
      <div className="border-b border-bone/10">
        <div className="mx-auto max-w-7xl px-5 py-7 text-center lg:px-8 lg:py-10">
          <p className="eyebrow text-bone/35">Yasrah Beauty</p>
          <p className="mx-auto mt-3 max-w-4xl font-display text-xl leading-tight text-bone/85 sm:text-3xl lg:text-4xl">
            “YOU ARE LOVE, TO FEEL LOVE, TO SEE LOVE, TO BE LOVE”
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-[1.3fr_0.8fr_0.9fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <SiteLink to="/" className="font-display text-2xl tracking-[0.16em] sm:text-3xl">YASRAH BEAUTY</SiteLink>
            <p className="mt-4 max-w-lg text-sm leading-6 text-bone/55">Luxury Bridal Styling, Makeup Artistry & Clinical Esthetics, with a focus on elevated intention & personalized attention to detail.</p>
          </div>
          <div className="space-y-3 text-sm text-bone/70">
            <div className="eyebrow !text-bone/45">Explore</div>
            <SiteLink className="block hover:text-bone" to="/about">About</SiteLink>
            <SiteLink className="block hover:text-bone" to="/services/bridal">Bridal</SiteLink>
            <SiteLink className="block hover:text-bone" to="/services/clinical">Clinical Esthetics</SiteLink>
            <SiteLink className="block hover:text-bone" to="/portfolio">Portfolio</SiteLink>
          </div>
          <div className="space-y-3 text-sm text-bone/70">
            <div className="eyebrow !text-bone/45">Client Care</div>
            <SiteLink className="block hover:text-bone" to="/inquire">Inquire Now</SiteLink>
            <SiteLink className="block hover:text-bone" to="/faq">FAQ</SiteLink>
            <SiteLink className="block hover:text-bone" to="/policies">Policies</SiteLink>
            <SiteLink className="block hover:text-bone" to="/about/booking-process">Booking Process</SiteLink>
          </div>
          <div className="text-sm text-bone/70">
            <div className="space-y-3">
              <div className="eyebrow !text-bone/45">Business Hours</div>
              <p>Mondays — Closed</p>
              <p>Tuesday to Friday — 9am–6pm</p>
              <p>Weekends — 4pm–8pm</p>
            </div>

            <div className="mt-7 border-t border-bone/15 pt-6">
              <div className="eyebrow !text-bone/45">Follow Yasrah</div>
              <div className="mt-4 flex items-center gap-3 font-display text-xl text-bone/90 sm:text-2xl">
                <a
                  href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy"
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-transparent pb-0.5 transition hover:border-bone/55 hover:text-bone"
                >
                  Instagram
                </a>
                <span className="h-4 w-px bg-bone/20" aria-hidden="true" />
                <a
                  href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua"
                  target="_blank"
                  rel="noreferrer"
                  className="border-b border-transparent pb-0.5 transition hover:border-bone/55 hover:text-bone"
                >
                  TikTok
                </a>
              </div>
              <p className="mt-2 text-xs tracking-[0.08em] text-bone/40">@yasrahbeauty</p>
            </div>
          </div>
        </div>
        <div className="mt-10 flex flex-col gap-2 border-t border-bone/15 pt-6 text-[10px] uppercase tracking-[0.2em] text-bone/45 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Yasrah Beauty. All rights reserved.</span>
          <span>Original website designed &amp; developed by R3Synergy Inc.</span>
        </div>
      </div>
    </footer>
  )
}
