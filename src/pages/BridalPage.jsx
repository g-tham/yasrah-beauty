import EditorialList from '../components/EditorialList'
import { useRef, useState } from 'react'
import Icon from '../components/Icon'
import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../editorial-photos.css'
import '../bridal-photos.css'

const tabs = ['Brides to Be','Non-Bridal Services','Packages','South Asian Bridal Packages','Travel','Destination Weddings','Additional Services']

function PriceLine({ price }) {
  const match = price.match(/\$[\d,]+(?:\+)?/)
  if (!match) return <p className="mt-3 text-sm uppercase tracking-[0.15em] text-ink/55">{price}</p>

  const [before, after] = price.split(match[0])
  return (
    <div className="mt-5 border-y border-ink/10 py-4">
      {before.trim() && <p className="text-[10px] uppercase tracking-[0.2em] text-ink/45">{before.trim()}</p>}
      <p className="mt-1 font-display text-5xl leading-none sm:text-6xl">{match[0]}</p>
      {after.trim() && <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-ink/45">{after.trim()}</p>}
    </div>
  )
}

const packageGroups = {
  Packages: [
    ['The Yasrah Signature Package','Bride + 2 guests','$1900 + gst'],
    ['The Muse Package','Bride + 3 guests','$2400'],
    ['The Heirloom Package','Bride + 4 guests','$2850'],
    ['The Amour Package','Bride + 5 guests','$3500'],
  ],
  'South Asian Bridal Packages': [
    ['The Ayah Package','3 event days · Bride + minimum of 2+ guests','$3,949+'],
    ['The Noor Package','4 event days · Bride + minimum of 2+ guests','$5,099+'],
    ['The Rooh Package','5 event days · Bride + minimum of 2+ guests','$5,749+'],
    ['The Yasrah Rani Package','7 event days · Bride + minimum of 2+ guests','$7,999+'],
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
          <Link to={inquiryPath(name, group)} className="editorial-link">Inquire about package</Link>
        </article>
      })}
    </div>
  </section>
}

function SharedInclusions({ children }) {
  return <section className="shared-inclusions">
    <h3 className="font-display text-3xl">Included with every package</h3>
    <div className="body-copy mt-4 space-y-3">{children}</div>
  </section>
}

const Card = ({title,price,children}) => <div className="surface p-5 sm:p-7"><h3 className="font-display text-3xl">{title}</h3>{price && <PriceLine price={price} />}<div className="body-copy mt-5 space-y-2">{children}</div></div>

export default function BridalPage() {
  const [active,setActive]=useState('Brides to Be')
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
          <p className="bridal-hero-copy">Welcome to Yasrah Beauty. Where beauty meets art. It is creativity. It is self-expression. But most importantly, you should never have to change who you are to feel beautiful. Luxury at your finger tips, naturally enhanced &amp; explicitly you</p>
        </div>
        <div className="bridal-hero-photos">
          <EditorialPhoto file="bridal-hero.webp" alt="Soft-focus bridal portrait beside a window" className="bridal-hero-main" eager />
          <EditorialPhoto file="bridal-roses.webp" alt="" className="bridal-hero-roses" eager />
        </div>
        <div className="bridal-hero-actions"><Link to="/inquire" className="btn-dark">Inquire Now</Link><a href="#bridal-investment" className="editorial-link">View Investment<Icon className="link-arrow"/></a></div>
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
      <div className="bridal-artistry-copy"><p className="font-display">Luxury at your finger tips, naturally enhanced &amp; explicitly you</p><Link to="/inquire" className="editorial-link mt-5">Inquire Now</Link></div>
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
      <div className="bridal-quote-content"><p className="font-display">“we know you want to book your bridal glam, keep scrolling”</p><a href="#bridal-investment" className="editorial-link-light mt-5">View Investment<Icon className="link-arrow"/></a></div>
    </section>

    <section id="bridal-investment" className="mx-auto max-w-7xl px-5 py-10 sm:py-16 lg:px-8">
      <div className="flex items-end justify-between gap-6"><div><p className="eyebrow text-ink/45">Investment</p><h2 className="section-title mt-3">Bridal Services & Packages</h2></div></div>
      <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/50">All prices are subject to a 5% gst fee.</p>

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
        {active==='Brides to Be' && <div className="space-y-6">
          <p className="body-copy max-w-3xl">The minimum booking requirement for weekends is either The Yasrah Signature package (minimum package price of $1,900), or a Bride-only booking at a flat rate of $800.</p>
          <Card title="Bridal Services"><p>This investment is specifically for our brides receiving luxury services with at least a minimum 2 or more guests receiving both luxury Makeup and Hair services or equivalent to a minimum $1900</p><EditorialList items={["Bridal Hair and Makeup $500 +gst", "Bridal Hair and Makeup Preview $500 +gst", "Bridal Pre Event Makeup $275 + gst", "Bridal Pre Event Hair $275+ gst"]} /></Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Bridal Services Only — weekends"><p>This investment is for brides receiving services during our peak season May - October, Saturdays 6am - 3pm</p><p>this includes inner city travel only, other destinations maybe subject to an additional travel fee</p><EditorialList items={["Bridal Hair and Makeup $800 + gst", "Travel within calgary", "Touch up Kits", "Lashes", "Western Veil setting / Eastern Bridal Setting and Pinning", "Content Creation (1hr) (optional)"]} /><br/><EditorialList items={["Bridal Hair and Makeup + Bridal Preview $1300 + gst", "Travel within calgary", "Touch up Kits", "Lashes", "Western Veil setting / Eastern Bridal Setting and Pinning", "Content Creation (1hr) (optional)"]} /></Card>
            <Card title="Bridal Services Only — weekday package"><p>The perfect elopement style package for brides only, Monday to Thursday</p><EditorialList items={["Bridal Hair and Makeup", "Bridal Preview", "Travel within calgary — $1200 + gst", "Touch up Kits", "Lashes", "Western Veil setting / Eastern Bridal Setting and Pinning", "Content Creation (1hr) (optional)"]} /></Card>
          </div>
        </div>}

        {active==='Non-Bridal Services' && <div><Card title="Non-Bridal Services"><p>For every celebration beyond the wedding day, Yasrah Beauty offers elevated hair and makeup artistry designed to make you feel effortlessly beautiful and completely yourself. From intimate celebrations and milestone moments to galas, photoshoots, cultural events, and special occasions, each look is thoughtfully tailored to your features, personal style, and the occasion.</p><p>Our approach is refined yet personal—enhancing what makes you uniquely you while creating polished, camera-ready beauty that lasts from the first moment to the final celebration.</p><EditorialList items={["Hairstyling Services $185 + gst", "Makeup services $185 +gst"]} /><p>mobile services will require an additional travel fee</p></Card><Link to="/services/non-bridal" className="editorial-link mt-8">Non-Bridal Services</Link></div>}

        {active==='Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="text-xs leading-5 uppercase tracking-[0.12em] text-ink/65">All prices are subject to a 5% gst fee. Out of city travel will require an additional fee. Fees are per event.</p>
          <SharedInclusions>
            <p>All Yasrah Beauty packages include Bridal Hair and Makeup, Bridal preview, local travel within the city only, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non bridal services, touch up kits and lashes.</p>
            <EditorialList items={["Non Bridal Hair and Makeup", "Western Veil setting / Eastern Bridal Setting and Pinning", "Content Creation (1hr) (optional)"]} />
          </SharedInclusions>
        </div>}

        {active==='South Asian Bridal Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="text-xs leading-5 uppercase tracking-[0.12em] text-ink/65">Prices are subject to increase as final number of services increase.</p>
          <SharedInclusions>
            <p>All Yasrah Beauty packages include Bridal Hair and Makeup, Bridal preview, local travel within the city ONLY, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non bridal services hair and makeup, touch up kits and lashes.</p>
            <EditorialList items={["Guest hair + makeup", "Local city travel (Outside of Calgary and BC travel are subject to changes)"]} />
            <p>Extra Services, touch-ups, or additional services can be added if needed. If there are more than 6 services needed, an extra assistant/ artist will be required.</p>
          </SharedInclusions>
          <Link to="/services/south-asian-bridal" className="btn-dark w-full sm:w-auto">South Asian Bridal FAQ</Link>
        </div>}

        {active==='Travel' && <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Card title="Travel Fees"><EditorialList items={["Calgary $80", "Outside Calgary: $1.00 CAD/ 1 km round trip.", "KANANASKIS $200", "CANMORE $200", "BANFF $250", "LAKE LOUISE $300", "OLDS $200", "RED DEER $250", "EDMONTON $300", "LETHBRIDGE $300", "Vancouver, bc $800", "INVERMERE, BC $500", "Fernie, bc $400", "Kelowna, bc $800"]} /></Card>
          <Card title="Travel Information"><p>All travel FEES ARE charged PER SERVICE PROVIDER</p><p>Hotel accommodations may possibly be required for weddings with very early start times, locations more than two hours outside Calgary, or when weather conditions may impact safe travel.</p><p>Flights and overnight accommodations are the responsibility of the client when required.</p><p>Travel fees apply for locations outside the standard service area and are calculated per stylist based on distance. Travel will be confirmed during the booking process once the wedding location and beauty timeline have been finalized.</p><p>When the beauty schedule requires services to begin earlier in the morning to accommodate larger groups or early photography timelines, an early start fee may apply - Early Start Time (anytime before 6:00am) - $75</p><p>Weddings in Banff and surrounding areas are subject to a standard destination fee of $200- 300.</p><Link to="/services/destination" className="editorial-link mt-4">Destination Bridal</Link></Card>
        </div>}

        {active==='Destination Weddings' && <div><Card title="All-Inclusive Destination Packages" price="starting at $1200+gst · Additional travel accommodations costs will apply"><p>Our Destination Bridal Experience is designed for brides who want the comfort of bringing their trusted Yasrah Beauty team with them. From your pre-wedding celebrations to the moment you walk down the aisle, we create a seamless and personalized beauty experience that allows you to feel confident, cared for, and completely yourself throughout every celebration.</p><p>Travel accommodations for the beauty team are required and are incorporated into your destination planning, including:</p><EditorialList items={["Round-trip flights for each artist", "Hotel accommodations for the duration of the event schedule", "Transportation between the airport, accommodations, and wedding venues", "Applicable professional kit and luggage fees"]} /><p>Travel arrangements are customized according to your destination, wedding schedule, and number of artists required.</p><p>Your destination may change. Your beauty experience doesn't have to.</p><p>Wherever your wedding takes you, bring the team you trust, the artistry you love, and the people who will be there to share in the memories with you.</p></Card><Link to="/services/destination" className="editorial-link mt-8">Destination Weddings More Info</Link></div>}

        {active==='Additional Services' && <Card title="Additional Services"><p>all fees are subject to an additional 5% gst cost</p><EditorialList items={["Additional artist service fee - $150", "Early morning start fee - $75", "On Site touch up fees - $100/ per hour", "Bridal Bestie (bridal look change for hair & makeup, onsite touch ups for you and bridal party, content creation, travel back to site, support all day alongside your coordinator) $850", "Bridal Look Change (Hair) - $200", "Bridal Look Change (Makeup) - $200", "Outside Calgary: $1.00 CAD/ 1 km round trip.", "Bridal Look Change (Hair&Makeup) - $375", "Content Creation $85/hr"]} /></Card>}
      </div>
    </section>
  </>
}
