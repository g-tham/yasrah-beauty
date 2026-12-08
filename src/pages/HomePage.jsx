import Link from '../components/SiteLink'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[72vh] overflow-hidden bg-smoke text-bone sm:min-h-[78vh] lg:min-h-[84vh]">
        <PlaceholderImage label="Home 1" className="mobile-hero-image absolute inset-0" />
        <div className="absolute inset-0 z-[1] bg-gradient-to-r from-black/60 via-black/30 to-black/10" />
        <div className="absolute right-5 top-5 z-10 hidden items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-bone/70 sm:flex">
          <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer" className="transition hover:text-bone">Instagram</a>
          <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer" className="transition hover:text-bone">TikTok</a>
        </div>
        <div className="relative z-10 mx-auto flex min-h-[72vh] max-w-7xl items-end px-5 pb-10 pt-20 sm:min-h-[78vh] sm:pb-14 lg:min-h-[84vh] lg:px-8 lg:pb-20">
          <div className="max-w-4xl">
            <p className="hero-kicker eyebrow text-bone/70">Yasrah Beauty · Luxury Bridal Hair Styling & Artistry</p>
            <h1 className="hero-title display-title mt-4">Luxury beauty, authentically yours.</h1>
            <p className="hero-copy mt-6 max-w-2xl text-sm leading-7 text-bone/85 sm:text-base">Based in Calgary & Vancouver · Destination / Worldwide</p>
            <p className="hero-copy mt-2 max-w-2xl font-display text-2xl text-bone sm:text-3xl">Enhanced Luxury, Accessible to You</p>
            <div className="hero-actions mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/inquire" className="btn-light w-full sm:w-auto">Inquire Now</Link>
              <Link to="/services/bridal" className="btn-light w-full sm:w-auto">Explore Bridal</Link>
              <Link to="/services/clinical" className="btn-light w-full sm:w-auto">Explore Esthetics</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-ink/10 bg-bone py-4" aria-label="Yasrah Beauty services and locations">
        <div className="marquee-track whitespace-nowrap text-[10px] uppercase tracking-[0.32em] text-ink/50">
          <span className="mx-8">Luxury Bridal · Clinical Esthetics · Calgary · Vancouver · Destination / Worldwide</span>
          <span className="mx-8" aria-hidden="true">Luxury Bridal · Clinical Esthetics · Calgary · Vancouver · Destination / Worldwide</span>
          <span className="mx-8" aria-hidden="true">Luxury Bridal · Clinical Esthetics · Calgary · Vancouver · Destination / Worldwide</span>
          <span className="mx-8" aria-hidden="true">Luxury Bridal · Clinical Esthetics · Calgary · Vancouver · Destination / Worldwide</span>
        </div>
      </section>

      <Reveal>
        <section className="border-b border-ink/10 bg-[#ded9d2]">
          <div className="mx-auto max-w-6xl px-5 py-12 text-center sm:py-16 lg:px-8 lg:py-24">
            <blockquote className="mx-auto max-w-5xl font-display text-3xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              “YOU ARE LOVE, TO FEEL LOVE, TO SEE LOVE, TO BE LOVE”
            </blockquote>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
            <PlaceholderImage label="Home 2" className="aspect-[5/4]" />
            <div>
              <h2 className="section-title">Where Bridal Artistry and Clinical Esthetics meets Elevated Luxury that Feels like Home</h2>
              <p className="body-copy mt-7">Yasrah Beauty offers luxury bridal makeup and hair alongside clinical esthetic treatments, uniquely shaped around our client.</p>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="bg-smoke text-bone">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-28">
          <div className="grid gap-6 md:grid-cols-2">
            <Reveal>
              <Link to="/services/bridal" className="luxury-card group block">
                <PlaceholderImage label="Elevated Bridal Makeup & Hair" className="aspect-[5/4] sm:aspect-[4/5]" />
                <div className="mt-5 flex items-center justify-between gap-5">
                  <h3 className="font-display text-3xl sm:text-4xl">Elevated Bridal Makeup & Hair</h3>
                  <span className="text-2xl transition group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>
            <Reveal>
              <Link to="/services/clinical" className="luxury-card group block md:mt-16">
                <PlaceholderImage label="Clinical Esthetics" className="aspect-[5/4] sm:aspect-[4/5]" />
                <div className="mt-5 flex items-center justify-between gap-5">
                  <h3 className="font-display text-3xl sm:text-4xl">Clinical Esthetics</h3>
                  <span className="text-2xl transition group-hover:translate-x-1">→</span>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <Reveal>
        <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <PlaceholderImage label="Home 4" className="aspect-[5/4] sm:aspect-[5/6]" />
            <div className="lg:pl-8 lg:pt-24">
              <h2 className="section-title">What matters to us.</h2>
              <p className="body-copy mt-6">Trust, transparency, authenticity, respect and compassion guide how Yasrah Beauty works to recreate a vision specifically curated to you.</p>
              <Link to="/about" className="btn-outline mt-8 w-full sm:w-auto">Discover Yasrah</Link>
            </div>
          </div>
        </section>
      </Reveal>

      <section className="grain bg-ink text-bone">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20 lg:px-8 lg:py-24">
          <p className="eyebrow text-bone/45">Beauty Rooted in Education</p>
          <h2 className="mt-5 max-w-4xl font-display text-4xl leading-tight sm:text-6xl">Our artistry is built on more than trends or techniques.</h2>
          <p className="mt-7 max-w-4xl text-sm leading-7 text-bone/70 sm:text-base">At Yasrah Beauty, our artistry is rooted in education, fundamentals, theory, and an understanding of why beauty works the way it does.</p>
          <p className="mt-6 max-w-5xl text-sm leading-8 text-bone/55">Makeup fundamentals • Colour theory • Skin preparation • Skin analysis • Undertones • Complexion matching • Facial structure • Proportion • Texture • Dimension • Light • Photography • Product compatibility • Long-wear techniques • Hair structure • Hair texture • Hair density • Styling foundation • Volume • Support • Movement • Longevity</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8 lg:py-24">
        <div className="border-y border-ink/10 py-12 text-center">
          <p className="eyebrow text-ink/45">South Asian Bridal</p>
          <h2 className="mx-auto mt-4 max-w-4xl font-display text-4xl sm:text-6xl">Your heritage deserves artistry as thoughtful as your love story.</h2>
          <p className="body-copy mx-auto mt-6 max-w-2xl">Where heritage, artistry, and beauty are thoughtfully brought together.</p>
          <Link to="/services/south-asian-bridal" className="btn-dark mt-8 w-full sm:w-auto">Explore South Asian Bridal</Link>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-white/30">
        <div className="mx-auto max-w-7xl px-5 py-14 text-center lg:px-8 lg:py-20">
          <h2 className="font-display text-4xl sm:text-6xl">Ready to get started?</h2>
          <Link to="/inquire" className="btn-dark mt-8 w-full sm:w-auto">Inquire Now</Link>
        </div>
      </section>
    </>
  )
}
