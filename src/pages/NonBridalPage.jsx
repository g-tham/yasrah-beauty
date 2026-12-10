import Link from '../components/SiteLink'
import './NonBridalPage.css'

const image = name => `${import.meta.env.BASE_URL}images/non-bridal/${name}.webp`
const gallery = [
  ['jewelled-portrait', 'Rich evening makeup and traditional jewellery'],
  ['compact-portrait', 'Soft glam with an elegant updo'],
  ['editorial-front', 'Editorial hair and makeup, front pose'],
  ['editorial-side', 'Editorial hair and makeup, side pose'],
  ['hijab-portrait', 'Refined makeup with a pale hijab'],
  ['evening-glam', 'Soft waves and evening makeup'],
  ['updo', 'Sculpted evening updo'],
  ['soft-glam', 'Soft glam and sleek hair'],
  ['white-portrait', 'Polished makeup with side-swept hair'],
  ['outdoor', 'Natural makeup and loose waves'],
  ['editorial-extra', 'Editorial styling and makeup'],
]
function Portrait({ name, alt, eager = false }) {
  return <img src={image(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
}
export default function NonBridalPage() {
  return <div className="nonbridal-page">
    <section className="nb-hero">
      <div className="nb-intro">
        <p className="eyebrow hero-kicker">Yasrah Beauty</p>
        <h1 className="nb-title hero-title">Non-Bridal<br />Services</h1>
        <p className="body-copy hero-copy">For every celebration beyond the wedding day, Yasrah Beauty offers elevated hair and makeup artistry designed to make you feel effortlessly beautiful and completely yourself.</p>
        <a className="btn-dark hero-actions" href="#nonbridal-investment">View Investment <span aria-hidden="true">→</span></a>
      </div>
      <div className="nb-collage">
        <figure><Portrait name="hero-left" alt="Soft waves and evening makeup with a black dress" eager /></figure>
        <figure><Portrait name="hero-center" alt="Two clients with polished non-bridal makeup" eager /></figure>
        <figure><Portrait name="hero-right" alt="Glamorous makeup, highlighted waves and sunglasses" eager /></figure>
      </div>
    </section>
    <section className="nb-story">
      <div className="nb-story-images">
        <Portrait name="beauty-detail" alt="Close-up of luminous makeup" />
        <Portrait name="pink-portrait" alt="Elegant makeup and waves with a pink outfit" />
      </div>
      <div>
        <p className="eyebrow">Beyond the wedding day</p>
        <h2 className="section-title mt-4">Effortlessly beautiful.<br />Completely yourself.</h2>
        <p className="body-copy mt-6">From intimate celebrations and milestone moments to galas, photo shoots, cultural events, and special occasions, each look is thoughtfully tailored to your features, personal style, and the occasion.</p>
        <p className="body-copy mt-5">Our approach is refined yet personal—enhancing what makes you uniquely you while creating polished, camera-ready beauty that lasts from the first moment to the final celebration.</p>
      </div>
    </section>
    <section className="nb-investment" id="nonbridal-investment">
      <p className="eyebrow">The investment</p>
      <h2 className="section-title mt-4">Made for your moment.</h2>
      <div className="nb-prices">
        <div><p className="eyebrow">Hairstyling Services</p><p className="mt-3 font-display text-4xl">$185 + GST</p></div>
        <div><p className="eyebrow">Makeup Services</p><p className="mt-3 font-display text-4xl">$185 + GST</p></div>
      </div>
      <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/50">Mobile services require an additional travel fee.</p>
      <Link to="/inquire" className="btn-dark mt-8 w-full sm:w-auto">Inquire Now <span aria-hidden="true">→</span></Link>
    </section>
    <section className="nb-gallery">
      <p className="eyebrow">The artistry</p>
      <h2 className="section-title mt-4">Every look tells a story.</h2>
      <div className="nb-gallery-grid">
        {gallery.map(([name, alt]) => <figure key={name}><Portrait name={name} alt={alt} /></figure>)}
      </div>
      <Link to="/inquire" className="btn-dark mt-10 w-full sm:w-auto">Inquire Now <span aria-hidden="true">→</span></Link>
    </section>
  </div>
}
