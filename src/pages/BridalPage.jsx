import { useEffect, useRef, useState } from 'react'
import Icon from '../components/Icon'
import Link from '../components/SiteLink'
import PlaceholderImage from '../components/PlaceholderImage'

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
  const [expanded, setExpanded] = useState(false)
  return <div className="comparison">
    <button type="button" className="comparison-toggle" onClick={() => setExpanded(v => !v)} aria-expanded={expanded}>
      <div><p className="eyebrow text-ink/65">At a glance</p><p className="mt-1 font-display text-2xl">Compare packages</p></div>
      <Icon name="chevron-down" className={expanded ? 'rotate-180' : ''}/>
    </button>
    {expanded && <div className="comparison-grid">
      {packageGroups[group].map(([name, scope, price]) => <div className="comparison-row" key={name}>
        <div><p className="font-display text-xl leading-tight">{name}</p><p className="mt-1 text-xs leading-5 text-ink/65">{scope}</p></div>
        <div className="text-right"><p className="font-display text-2xl leading-none">{price}</p><Link to={inquiryPath(name, group)} className="editorial-link mt-2">Inquire</Link></div>
      </div>)}
    </div>}
  </div>
}

const Card = ({title,price,children}) => {
  const group = Object.keys(packageGroups).find(key => packageGroups[key].some(([name]) => name === title))
  return <div className={`surface p-6 sm:p-8 ${price ? 'package-card' : ''}`}><h3 className="font-display text-3xl">{title}</h3>{price && <PriceLine price={price} />}<div className="body-copy mt-5 space-y-2">{children}</div>{group && <Link to={inquiryPath(title, group)} className="editorial-link mt-6">Inquire about package</Link>}</div>
}
const Bullet = ({children}) => <p>• {children}</p>

export default function BridalPage() {
  const [active,setActive]=useState('Brides to Be')
  const strip = useRef(null)
  useEffect(() => {
    const container = strip.current
    const selected = container?.querySelector('[aria-pressed="true"]')
    if (container && selected) {
      const left = selected.offsetLeft - container.offsetLeft - (container.clientWidth - selected.offsetWidth) / 2
      container.scrollTo({ left, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
    }
  }, [active])

  return <>
    <section className="relative min-h-[70vh] overflow-hidden bg-ink text-bone">
      <PlaceholderImage label="Luxury Bridal Artistry & Styling" className="mobile-hero-image absolute inset-0" />
      <div className="absolute inset-0 z-[1] bg-black/50" />
      <div className="relative z-10 mx-auto flex min-h-[70vh] max-w-7xl items-end px-5 pb-12 lg:px-8 lg:pb-20">
        <div className="max-w-3xl">
          <p className="eyebrow text-bone/55">Yasrah Beauty</p>
          <h1 className="display-title mt-4">Luxury Bridal Artistry & Styling</h1>
          <p className="mt-6 max-w-2xl text-sm leading-7 text-bone/80">Welcome to Yasrah Beauty. Where beauty meets art. It is creativity. It is self-expression. But most importantly, you should never have to change who you are to feel beautiful. Luxury at your finger tips, naturally enhanced & explicitly you</p>
          <Link to="/inquire" className="btn-light mt-8 w-full sm:w-auto">Inquire Now</Link>
        </div>
      </div>
    </section>

    <section className="border-b border-ink/10 bg-[#ded9d2]"><div className="mx-auto max-w-7xl px-5 py-8 text-right lg:px-8"><p className="font-display text-2xl">“we know you want to book your bridal glam, keep scrolling”</p></div></section>

    <section className="mx-auto max-w-7xl px-5 py-14 sm:py-20 lg:px-8">
      <div className="flex items-end justify-between gap-6"><div><p className="eyebrow text-ink/45">Investment</p><h2 className="section-title mt-3">Bridal Services & Packages</h2></div></div>
      <p className="mt-6 text-xs uppercase tracking-[0.18em] text-ink/50">All prices are subject to a 5% gst fee.</p>

      <div className="bridal-tabs sticky z-30 -mx-5 mt-10 border-y border-ink/10 bg-bone/95 px-5 py-2 backdrop-blur-xl sm:mx-0 sm:px-0">
        <div ref={strip} className="relative overflow-x-auto" aria-label="Bridal service categories">
          <div className="flex min-w-max gap-2 sm:gap-3">
            {tabs.map((tab,index)=><button key={tab} type="button" onClick={()=>setActive(tab)} aria-pressed={active===tab} className={`bridal-tab ${active===tab ? 'is-current' : ''}`}><span aria-hidden="true">{String(index+1).padStart(2,'0')}</span>{tab}</button>)}
          </div>
        </div>
      </div>

      <div key={active} className="tab-panel mt-10">
        {active==='Brides to Be' && <div className="space-y-6">
          <p className="body-copy max-w-3xl">The minimum booking requirement for weekends is either The Yasrah Signature package (minimum package price of $1,900), or a Bride-only booking at a flat rate of $800.</p>
          <Card title="Bridal Services"><p>This investment is specifically for our brides receiving luxury services with at least a minimum 2 or more guests receiving both luxury Makeup and Hair services or equivalent to a minimum $1900</p><Bullet>Bridal Hair and Makeup $500 +gst</Bullet><Bullet>Bridal Hair and Makeup Preview $500 +gst</Bullet><Bullet>Bridal Pre Event Makeup $275 + gst</Bullet><Bullet>Bridal Pre Event Hair $275+ gst</Bullet></Card>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Bridal Services Only — weekends"><p>This investment is for brides receiving services during our peak season May - October, Saturdays 6am - 3pm</p><p>this includes inner city travel only, other destinations maybe subject to an additional travel fee</p><Bullet>Bridal Hair and Makeup $800 + gst</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet><br/><Bullet>Bridal Hair and Makeup + Bridal Preview $1300 + gst</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
            <Card title="Bridal Services Only — weekday package"><p>The perfect elopement style package for brides only, Monday to Thursday</p><Bullet>Bridal Hair and Makeup</Bullet><Bullet>Bridal Preview</Bullet><Bullet>Travel within calgary — $1200 + gst</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
          </div>
        </div>}

        {active==='Non-Bridal Services' && <div><Card title="Non-Bridal Services"><p>For every celebration beyond the wedding day, Yasrah Beauty offers elevated hair and makeup artistry designed to make you feel effortlessly beautiful and completely yourself. From intimate celebrations and milestone moments to galas, photoshoots, cultural events, and special occasions, each look is thoughtfully tailored to your features, personal style, and the occasion.</p><p>Our approach is refined yet personal—enhancing what makes you uniquely you while creating polished, camera-ready beauty that lasts from the first moment to the final celebration.</p><Bullet>Hairstyling Services $185 + gst</Bullet><Bullet>Makeup services $185 +gst</Bullet><p>mobile services will require an additional travel fee</p></Card><Link to="/services/non-bridal" className="editorial-link mt-8">Non-Bridal Services</Link></div>}

        {active==='Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="body-copy max-w-4xl">All Yasrah Beauty packages include Bridal Hair and Makeup, Bridal preview, local travel within the city only, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non bridal services, touch up kits and lashes.</p>
          <p className="text-xs uppercase tracking-[0.18em] text-ink/50">All prices are subject to a 5% gst fee. Out of city travel will require an additional fee. Fees are per event.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <Card title="The Yasrah Signature Package" price="Bride + 2 guests — $1900 + gst"><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet><Bullet>Non Bridal Hair and Makeup</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
            <Card title="The Muse Package" price="Bride + 3 guests — $2400"><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet><Bullet>Non Bridal Hair and Makeup</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
            <Card title="The Heirloom Package" price="Bride + 4 guests — $2850"><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet><Bullet>Non Bridal Hair and Makeup</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
            <Card title="The Amour Package" price="Bride + 5 guests — $3500"><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet><Bullet>Non Bridal Hair and Makeup</Bullet><Bullet>Travel within calgary</Bullet><Bullet>Touch up Kits</Bullet><Bullet>Lashes</Bullet><Bullet>Western Veil setting / Eastern Bridal Setting and Pinning</Bullet><Bullet>Content Creation (1hr) (optional)</Bullet></Card>
          </div>
        </div>}

        {active==='South Asian Bridal Packages' && <div className="space-y-6">
          <PackageComparison key={active} group={active} />
          <p className="body-copy max-w-4xl">Extra Services, touch-ups, or additional services can be added if needed. If there are more than 6 services needed, an extra assistant/ artist will be required.</p>
          <p className="body-copy max-w-4xl">All Yasrah Beauty packages include Bridal Hair and Makeup, Bridal preview, local travel within the city ONLY, fees for additional artists if necessary, extension installation, pinning, setting, dressing, non bridal services hair and makeup, touch up kits and lashes.</p>
          <p className="text-xs uppercase tracking-[0.18em] text-ink/50">Prices are subject to increase as final number of services increase.</p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            <Card title="The Ayah Package" price="3 Event Days · Bride + minimum of 2+ guests · $3,949+"><Bullet>Guest hair + makeup</Bullet><Bullet>Local city travel (Outside of Calgary and BC travel are subject to changes)</Bullet><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet></Card>
            <Card title="The Noor Package" price="4 Event Days · Bride + minimum of 2+ guests · $5,099+"><Bullet>Guest hair + makeup</Bullet><Bullet>Local city travel (Outside of Calgary and BC travel are subject to changes)</Bullet><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet></Card>
            <Card title="The Rooh Package" price="5 Event Days · Bride + minimum of 2+ guests · $5,749+"><Bullet>Guest hair + makeup</Bullet><Bullet>Local city travel (Outside of Calgary and BC travel are subject to changes)</Bullet><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet></Card>
            <Card title="The Yasrah Rani Package" price="7 Event Days · Bride + minimum of 2+ guests · $7,999+"><Bullet>Guest hair + makeup</Bullet><Bullet>Local city travel (Outside of Calgary and BC travel are subject to changes)</Bullet><Bullet>Bridal Hair and Makeup + Bridal Preview</Bullet></Card>
          </div>
          <Link to="/services/south-asian-bridal" className="btn-dark w-full sm:w-auto">South Asian Bridal FAQ</Link>
        </div>}

        {active==='Travel' && <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Card title="Travel Fees"><Bullet>Calgary $80</Bullet><Bullet>Outside Calgary: $1.00 CAD/ 1 km round trip.</Bullet><Bullet>KANANASKIS $200</Bullet><Bullet>CANMORE $200</Bullet><Bullet>BANFF $250</Bullet><Bullet>LAKE LOUISE $300</Bullet><Bullet>OLDS $200</Bullet><Bullet>RED DEER $250</Bullet><Bullet>EDMONTON $300</Bullet><Bullet>LETHBRIDGE $300</Bullet><Bullet>Vancouver, bc $800</Bullet><Bullet>INVERMERE, BC $500</Bullet><Bullet>Fernie, bc $400</Bullet><Bullet>Kelowna, bc $800</Bullet></Card>
          <Card title="Travel Information"><p>All travel FEES ARE charged PER SERVICE PROVIDER</p><p>Hotel accommodations may possibly be required for weddings with very early start times, locations more than two hours outside Calgary, or when weather conditions may impact safe travel.</p><p>Flights and overnight accommodations are the responsibility of the client when required.</p><p>Travel fees apply for locations outside the standard service area and are calculated per stylist based on distance. Travel will be confirmed during the booking process once the wedding location and beauty timeline have been finalized.</p><p>When the beauty schedule requires services to begin earlier in the morning to accommodate larger groups or early photography timelines, an early start fee may apply - Early Start Time (anytime before 6:00am) - $75</p><p>Weddings in Banff and surrounding areas are subject to a standard destination fee of $200- 300.</p><Link to="/services/destination" className="editorial-link mt-4">Destination Bridal</Link></Card>
        </div>}

        {active==='Destination Weddings' && <div><Card title="All-Inclusive Destination Packages" price="starting at $1200+gst · Additional travel accommodations costs will apply"><p>Our Destination Bridal Experience is designed for brides who want the comfort of bringing their trusted Yasrah Beauty team with them. From your pre-wedding celebrations to the moment you walk down the aisle, we create a seamless and personalized beauty experience that allows you to feel confident, cared for, and completely yourself throughout every celebration.</p><p>Travel accommodations for the beauty team are required and are incorporated into your destination planning, including:</p><Bullet>Round-trip flights for each artist</Bullet><Bullet>Hotel accommodations for the duration of the event schedule</Bullet><Bullet>Transportation between the airport, accommodations, and wedding venues</Bullet><Bullet>Applicable professional kit and luggage fees</Bullet><p>Travel arrangements are customized according to your destination, wedding schedule, and number of artists required.</p><p>Your destination may change. Your beauty experience doesn't have to.</p><p>Wherever your wedding takes you, bring the team you trust, the artistry you love, and the people who will be there to share in the memories with you.</p></Card><Link to="/services/destination" className="editorial-link mt-8">Destination Weddings More Info</Link></div>}

        {active==='Additional Services' && <Card title="Additional Services"><p>all fees are subject to an additional 5% gst cost</p><Bullet>Additional artist service fee - $150</Bullet><Bullet>Early morning start fee - $75</Bullet><Bullet>On Site touch up fees - $100/ per hour</Bullet><Bullet>Bridal Bestie (bridal look change for hair & makeup, onsite touch ups for you and bridal party, content creation, travel back to site, support all day alongside your coordinator) $850</Bullet><Bullet>Bridal Look Change (Hair) - $200</Bullet><Bullet>Bridal Look Change (Makeup) - $200</Bullet><Bullet>Outside Calgary: $1.00 CAD/ 1 km round trip.</Bullet><Bullet>Bridal Look Change (Hair&Makeup) - $375</Bullet><Bullet>Content Creation $85/hr</Bullet></Card>}
      </div>
    </section>
  </>
}
