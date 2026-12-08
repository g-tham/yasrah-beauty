import Link from '../components/SiteLink'
import PageHero from '../components/PageHero'

export default function NonBridalPage() {
  return <>
    <PageHero title="Non-Bridal Services" body="For every celebration beyond the wedding day, Yasrah Beauty offers elevated hair and makeup artistry designed to make you feel effortlessly beautiful and completely yourself." />
    <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20 lg:px-8">
      <p className="body-copy max-w-3xl">From intimate celebrations and milestone moments to galas, photoshoots, cultural events, and special occasions, each look is thoughtfully tailored to your features, personal style, and the occasion.</p>
      <p className="body-copy mt-5 max-w-3xl">Our approach is refined yet personal—enhancing what makes you uniquely you while creating polished, camera-ready beauty that lasts from the first moment to the final celebration.</p>
      <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/50">Mobile services will require an additional travel fee.</p>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <div className="surface p-7"><p className="eyebrow text-ink/45">Hairstyling Services</p><p className="mt-3 font-display text-4xl">$185 + gst</p></div>
        <div className="surface p-7"><p className="eyebrow text-ink/45">Makeup Services</p><p className="mt-3 font-display text-4xl">$185 + gst</p></div>
      </div>
      <Link to="/inquire" className="btn-dark mt-10 w-full sm:w-auto">Inquire Now</Link>
    </section>
  </>
}
