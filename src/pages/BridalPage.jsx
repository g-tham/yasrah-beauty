import EditorialList from '../components/EditorialList'
import { useRef, useState } from 'react'
import Icon from '../components/Icon'
import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../editorial-photos.css'
import '../bridal-photos.css'

const tabs = ['Brides-to-Be','Non-Bridal Services','Packages','South Asian Bridal Packages','Travel','Destination Weddings','Additional Services']

function PriceLine({ price }) {
  const match = price.match(/\$[\d,]+(?:\+)?/)
  if (!match) return <p className="mt-3 text-sm uppercase tracking-[0.15em] text-ink/55">{price}</p>

  const [before, after] = price.split(match[0])
  return (
    <div className="mt-5 border-y border-ink/10 py-4">
      {before.trim() && <p className="text-[10px] uppercase tracking-[0.2em] text-ink/45">{before.trim()}</p>}
      <p className="mt-1 font-display text-5xl leading-none sm:text-6xl">{match[0]}</p>
      {after.trim() && <p className="mt-2 text-xs text-ink/65">{after.trim()}</p>}
    </div>
  )
}

const packageGroups = {
  Packages: [
    ['The Yasrah Signature Package','Bride + 2 guests','$1,900 + GST'],
    ['The Muse Package','Bride + 3 guests','$2,400 + GST'],
    ['The Heirloom Package','Bride + 4 guests','$2,850 + GST'],
    ['The Amour Package','Bride + 5 guests','$3,500 + GST'],
  ],
  'South Asian Bridal Packages': [
    ['The Ayah Package','3 event days · bride + at least 2 guests','$3,949+ + GST'],
    ['The Noor Package','4 event days · bride + at least 2 guests','$5,099+ + GST'],
    ['The Rooh Package','5 event days · bride + at least 2 guests','$5,749+ + GST'],
    ['The Yasrah Rani Package','7 event days · bride + at least 2 guests','$7,999+ + GST'],
  ],
}
const inquiryPath = (name, group) => `/inquire?service=${encodeURIComponent(group === 'South Asian Bridal Packages' ? 'South Asian Bridal' : 'Bridal Hair & Makeup')}&package=${encodeURIComponent(name)}`

function PackageComparison({ group }) {
  return <section aria-label="Compare packages" className="package-comparison">
    <div className="package-grid grid gap-3 md:grid-cols-2 xl:grid-cols-4">
      {packageGroups[group].map(([name, scope, price]) => {
        const [amount, tax] = price.split(' + ')
        return <article className="package-summary" key={name}>
          <div className="package-summary-name"><h3 className="font-display text-2xl leading-tight sm:text-3xl">{name}</h3><p className="package-scope">{scope}</p></div>
          <div className="package-summary-price"><p className="font-display text-4xl leading-none sm:text-5xl">{amount}</p><p className="min-h-4 text-xs text-ink/65">{tax && '+ ' + tax}</p></div>
          <Link to={inquiryPath(name, group)} className="editorial-link">Inquire About Package</Link>
        </article>
      })}
    </div>
  </section>
}

function SharedInclusions({ children }) {
  return <section className="shared-inclusions">
    <h3 className="font-display text-3xl">Included with Every Package</h3>
    <div className="body-copy mt-4 space-y-3">{children}</div>
  </section>
}

const Card = ({title,price,children}) => <div className="surface p-5 sm:p-7"><h3 className="font-display text-3xl">{title}</h3>{price && <PriceLine price={price} />}<div className="body-copy mt-5 space-y-2">{children}</div></div>

export default function BridalPage() {
  const [active,setActive]=useState('Brides-to-Be')
  const strip = useRef(null)
  const selectTab = tab => {
    const stickyTop = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-height')) || 69
    const wasSticky = strip.current && strip.current.getBoundingClientRect().top <= stickyTop + 1
    setActive(tab)
    if (wasSticky) requestAnimationFrame(() => {
      const parent = strip.current?.parentElement
      if (parent) window.scrollTo({ top: parent.getBoundingClientRect().top + window.scrollY - stickyTop, behavior: 'instant' })
    })
  }

  return <>
    <section className="bridal-photo-hero">
      <div className="bridal-hero-inner">
        <div className="bridal-hero-text">
          <p className="eyebrow text-ink/65">Yasrah Beauty</p>
          <h1 className="font-display bridal-hero-title">Luxury Bridal Artistry &amp; Styling</h1>
          <div className="bridal-hero-rule" aria-hidden="true"/>
          <p className="bridal-hero-copy">Welcome to Yasrah Beauty, where beauty meets art. It is creativity. It is self-expression. Most importantly, you should never have to change who you are to feel beautiful. Luxury at your fingertips, naturally enhanced and explicitly you.</p>
        </div>
        <div className="bridal-hero-photos">
          <EditorialPhoto file="bridal-hero.webp" alt="Soft-focus bridal portrait beside a window" className="bridal-hero-main" eager />
          <EditorialPhoto file="bridal-roses.webp" alt="" className="bridal-hero-roses" eager />
        </div>
        <div className="bridal-hero-actions"><Link to="/inquire" className="btn-dark">Inquire Now</Link><a href="#bridal-investment" className="editorial-link">View Investment</a></div>
      </div>
    </section>
    <section className="bridal-editorial-feature">
      <div className="bridal-editorial-wrap bridal-feature-grid">
        <div className="bridal-feature-copy">
          <p className="eyebrow text-ink/65">Bridal Artistry</p>
          <p className="font-display bridal-feature-quote">You should never have to change who you are to feel beautiful.</p>
        </div>
        <div className="bridal-feature-collage">
          <EditorialPhoto file="bridal-feature-full-length.webp" alt="Bride in a white wedding gown with a full-length train" className="bridal-feature-portrait"/>
          <EditorialPhoto file="bridal-include-4.webp" alt="Bride with an elegant updo and groom" className="bridal-feature-moment"/>
          <EditorialPhoto file="bridal-extra-2.webp" alt="Bridal makeup and styling in progress" className="bridal-feature-detail"/>
        </div>
      </div>
    </section>
    <section className="bridal-editorial-wrap bridal-artistry-grid">
      <EditorialPhoto file="bridal-include-5.webp" alt="Bride and groom framed by an arch" className="bridal-artistry-left"/>
      <div className="bridal-artistry-copy"><p className="font-display">Luxury at your fingertips, naturally enhanced and explicitly you.</p><Link to="/inquire" className="editorial-link mt-5">Inquire Now</Link></div>
      <EditorialPhoto file="bridal-include-6.webp" alt="Bridal hair and makeup portrait" className="bridal-artistry-right"/>
    </section>
    <section className="bridal-editorial-wrap bridal-gallery-section" aria-labelledby="bridal-gallery-title">
      <div className="bridal-gallery-heading"><span aria-hidden="true"/><h2 id="bridal-gallery-title" className="font-display">The Bridal Gallery</h2><span aria-hidden="true"/></div>
      <div className="bridal-photo-gallery">
        {[["include-7","Bride getting ready in a hotel room"],["include-8","Bride holding a bouquet outdoors"],["include-0","Bride receiving help with her wedding dress"],["include-3","Black-and-white wedding portrait"],["extra-0","Full-length bridal portrait"],["include-2","Bride standing in soft window light"],["include-1","Bridal portrait in dramatic light"],["quote","Bride and groom beside a mountain lake"],["extra-3","Bride and groom outside a wedding venue"],["extra-7","Bride wearing a veil"],["extra-1","Bride seated in an elegant interior"],["extra-5","Bride and groom sharing a quiet moment"]].map(([file,alt])=>file === "extra-3" ? <div key={file} className="bridal-gallery-couple-crop"><EditorialPhoto file={`bridal-${file}.webp`} alt={alt}/></div> : <EditorialPhoto key={file} file={`bridal-${file}.webp`} alt={alt}/>)}
      </div>
    </section>
    <section className="bridal-quote-banner">
      <EditorialPhoto file="bridal-extra-4.webp" alt="Black-and-white bridal portrait" className="bridal-quote-portrait" />
      <div className="bridal-quote-content"><p className="font-display">“We know you want to book your bridal glam. Keep scrolling.”</p><a href="#bridal-investment" className="editorial-link-light mt-5">View Investment</a></div>
    </section>

    <section id="bridal-investment" className="mx-auto max-w-7xl px-5 py-10 sm:py-16 lg:px-8">
      <div className="flex items-end justify-between gap-6"><div><p className="eyebrow text-ink/45">Investment</p><h2 className="section-title mt-3">Bridal Services & Packages</h2></div></div>
      <p className="mt-6 text-sm text-ink/65">All prices are subject to 5% GST.</p>

      <div ref={strip} className="bridal-tabs sticky z-30 -mx-5 mt-8 border-y border-ink/10 bg-bone/95 px-5 py-2 backdrop-blur-xl sm:mx-0 sm:px-0">
        <div className="flex items-center gap-3 lg:hidden">
          <span className="eyebrow shrink-0 text-ink/65">Explore</span>
          <div className="relative min-w-0 flex-1">
            <select className="longform-select bridal-select" aria-label="Bridal service category" value={active} onChange={e => selectTab(e.target.value)}>
              {tabs.map((tab,index)=><option key={tab} value={tab}>{String(index+1).padStart(2,'0')} · {tab}</option>)}
            </select><Icon name="chevron-down" className="longform-chevron"/>
          </div>
        </div>
        <div className="hidden lg:grid lg:grid-cols-7" aria-label="Bridal service categories">
          {tabs.map((tab,index)=><button key={tab} type="button" onClick={()=>selectTab(tab)} aria-pressed={active===tab} className={`bridal-tab ${active===tab ? 'is-current' : ''}`}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{tab}</button>)}
        </div>
      </div>

      <div key={active} className="tab-panel mt-7 sm:mt-9">
        {active==='Brides-to-Be' && <div className="space-y-6">
          <p className="body-copy max-w-3xl">Weekend bookings require either The Yasrah Signature Package (minimum package price of $1,900 + GST) or a bride-only booking at a flat rate of $800 + GST.</p>
          <Card title="Bridal Services"><p>These rates apply to brides receiving luxury services alongside at least two guests receiving both luxury hair and makeup services, or bookings with an equivalent minimum value of $1,900 + GST.</p><EditorialList items={["Bridal hair and makeup — $500 + GST", "Bridal hair and makeup preview — $500 + GST", "Bridal pre-event makeup — $275 + GST", "Bridal pre-event hair — $275 + GST"]} /></Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Bridal Services Only — Weekends"><p>These rates apply to brides receiving services during our peak season (May to October), on Saturdays from 6 am to 3 pm.</p><p>This includes travel within Calgary only. Additional travel fees may apply to destinations outside the city.</p><EditorialList items={["Bridal hair and makeup — $800 + GST", "Travel within Calgary", "Touch-up kits", "Lashes", "Western veil setting / Eastern bridal setting and pinning", "Content creation (1 hour, optional)"]} /><br/><EditorialList items={["Bridal hair and makeup with bridal preview — $1,300 + GST", "Travel within Calgary", "Touch-up kits", "Lashes", "Western veil setting / Eastern bridal setting and pinning", "Content creation (1 hour, optional)"]} /></Card>
            <Card title="Bridal Services Only — Weekday Package"><p>The perfect elopement-style package for brides only, available Monday to Thursday.</p><EditorialList items={["Bridal hair and makeup", "Bridal preview", "Travel within Calgary — $1,200 + GST", "Touch-up kits", "Lashes", "Western veil setting / Eastern bridal setting and pinning", "Content creation (1 hour, optional)"]} /></Card>
          </div>
        </div>}

        {active==='Non-Bridal Services' && <div><Card title="Non-Bridal Services"><p>For every celebration beyond the wedding day, Yasrah Beauty offers elevated hair and makeup artistry designed to make you feel effortlessly beautiful and completely yourself. From intimate celebrations and milestone moments to galas, photo shoots, cultural events, and special occasions, each look is thoughtfully tailored to your features, personal style, and the occasion.</p><p>Our approach is refined yet personal—enhancing what makes you uniquely you while creating polished, camera-ready beauty that lasts from the first moment to the final celebration.</p><EditorialList items={["Hairstyling services — $185 + GST", "Makeup services — $185 + GST"]} /><p>Both studio and mobile appointments are available. Mobile services require an additional travel fee.</p></Card><Link to="/services/non-bridal" className="editorial-link mt-8">Non-Bridal Services</Link></div>}

        {active==='Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="text-sm leading-6 text-ink/65">All prices are subject to 5% GST. Travel outside the city requires an additional fee. Fees are per event.</p>
          <SharedInclusions>
            <p>All Yasrah Beauty packages include bridal hair and makeup, a bridal preview, local travel within the city only, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non-bridal services, touch-up kits and lashes.</p>
            <EditorialList items={["Non-bridal hair and makeup", "Western veil setting / Eastern bridal setting and pinning", "Content creation (1 hour, optional)"]} />
          </SharedInclusions>
        </div>}

        {active==='South Asian Bridal Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="text-sm leading-6 text-ink/65">All prices are subject to 5% GST. Prices may increase as the final number of services increases.</p>
          <SharedInclusions>
            <p>All Yasrah Beauty packages include bridal hair and makeup, a bridal preview, local travel within the city only, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non-bridal hair and makeup services, touch-up kits and lashes.</p>
            <EditorialList items={["Guest hair and makeup", "Local city travel (travel outside Calgary and travel in BC are subject to change)"]} />
            <p>Extra services, including touch-ups, can be added as needed. If more than six services are required, an additional assistant or artist will be required.</p>
          </SharedInclusions>
          <Link to="/services/south-asian-bridal" className="btn-dark w-full sm:w-auto">South Asian Bridal FAQ</Link>
        </div>}

        {active==='Travel' && <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Card title="Travel Fees"><EditorialList items={["Calgary — $80", "Outside Calgary — $1 CAD per kilometre, round trip", "Kananaskis — $200", "Canmore — $200", "Banff — $250", "Lake Louise — $300", "Olds — $200", "Red Deer — $250", "Edmonton — $300", "Lethbridge — $300", "Vancouver, BC — $800", "Invermere, BC — $500", "Fernie, BC — $400", "Kelowna, BC — $800"]} /></Card>
          <Card title="Travel Information"><p>All travel fees are charged per service provider.</p><p>Hotel accommodations may be required for weddings with very early start times, locations more than two hours outside Calgary, or when weather conditions may impact safe travel.</p><p>Flights and overnight accommodations are the responsibility of the client when required.</p><p>Travel fees apply for locations outside the standard service area and are calculated per stylist based on distance. Travel will be confirmed during the booking process once the wedding location and beauty timeline have been finalized.</p><p>An early-start fee may apply when services must begin earlier to accommodate larger groups or early photography timelines. Early start (before 6 am): $75.</p><p>Weddings in Banff and surrounding areas are subject to a standard destination fee of $200–$300.</p><Link to="/services/destination" className="editorial-link mt-4">Destination Bridal</Link></Card>
        </div>}

        {active==='Destination Weddings' && <div><Card title="All-Inclusive Destination Packages" price="Starting at $1,200 + GST. Additional travel and accommodation costs will apply."><p>Our Destination Bridal Experience is designed for brides who want the comfort of bringing their trusted Yasrah Beauty team with them. From your pre-wedding celebrations to the moment you walk down the aisle, we create a seamless and personalized beauty experience that allows you to feel confident, cared for, and completely yourself throughout every celebration.</p><p>Travel accommodations for the beauty team are required and are incorporated into your destination planning, including:</p><EditorialList items={["Round-trip flights for each artist", "Hotel accommodations for the duration of the event schedule", "Transportation between the airport, accommodations, and wedding venues", "Applicable professional kit and luggage fees"]} /><p>Travel arrangements are customized according to your destination, wedding schedule, and number of artists required.</p><p>Your destination may change. Your beauty experience doesn't have to.</p><p>Wherever your wedding takes you, bring the team you trust, the artistry you love, and the people who will be there to share in the memories with you.</p></Card><Link to="/services/destination" className="editorial-link mt-8">Destination Weddings</Link></div>}

        {active==='Additional Services' && <Card title="Additional Services"><p>All fees are subject to 5% GST.</p><EditorialList items={["Additional artist service fee — $150", "Early morning start fee — $75", "On-site touch-ups — $100 per hour", "Bridal Bestie (bridal hair and makeup look change, on-site touch-ups for you and your bridal party, content creation, return travel to the venue, and all-day support alongside your coordinator) — $850", "Bridal look change (hair) — $200", "Bridal look change (makeup) — $200", "Outside Calgary — $1 CAD per kilometre, round trip", "Bridal look change (hair and makeup) — $375", "Content creation — $85 per hour"]} /></Card>}
      </div>
    </section>
  </>
}
