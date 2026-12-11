import EditorialList from '../components/EditorialList'
import { useId, useState } from 'react'
import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../editorial-photos.css'
import '../clinical-photos.css'

const treatments = [
  {name:'Laser Hair Removal',summary:'A cosmetic procedure using concentrated light energy to target unwanted hair at the follicle for progressive, long-lasting hair reduction.',pricing:['Small body part (2 zones) — $88','Medium body part — $177','Large body part (2 zones) — $222','2 small body parts — $155','Full body — $555'],benefits:['Long-lasting hair reduction','Targeted precision','Less routine shaving or waxing','Smoother-feeling skin over time','Customizable treatment settings']},
  {name:'Laser Skin Rejuvenation',summary:'A non-invasive rejuvenation treatment using targeted light energy to support pigmentation removal, collagen and elastin production, with the goal of improving texture, tone and overall radiance.',pricing:['Small body part / zone — $111','Medium body part / zone — $222','Large body part / zone — $333','Spot treatment — $88'],benefits:['Supports collagen and elastin production','Softens the look of fine lines','Improves tone and texture','Minimizes the appearance of pores','Progressive, natural-looking results']},
  {name:'Microneedling',summary:'A skincare treatment using a specialized device with fine needles to create controlled micro-injuries that stimulate the skin’s natural repair response.',pricing:['Face — $150','Chest — $160','Neck — $135','Hands — $120','Spot treatment (2 small spots) — $100','I Feel Rich Package — $400','Triple Threat Package — $350','Add-on body part — $75'],benefits:['Improves overall skin texture and tone','Helps reduce the appearance of fine lines','Supports improvement in the appearance of acne scars','Minimizes the look of enlarged pores','Promotes firmer, smoother-looking skin']},
  {name:'Dermaplaning',summary:'A non-invasive exfoliation treatment that gently removes dead skin cells and fine facial hair from the skin’s surface, helping the complexion look smoother, brighter and more refreshed.',pricing:['Glow Baby Face Treatment — $111','Luxury Bridal Treatment — $99'],benefits:['Gently removes dead skin cells and peach fuzz.','Instantly reveals smoother, softer skin.','Enhances skin radiance and brightness.','Creates a flawless, smoother makeup application.','Helps skincare products absorb more effectively.','Leaves skin looking fresh, polished and refreshed.']},
  {name:'Radio Frequency',summary:'A non-invasive aesthetic treatment that uses controlled radiofrequency energy to gently heat deeper layers of the skin, with the goal of supporting collagen production and improving firmness, texture and overall skin appearance.',pricing:['Face — $111','Small body part — $222','Medium body part — $333','Large body part — $444'],benefits:['Stimulates natural collagen and elastin production.','Helps firm and tighten the skin.','Improves the appearance of fine lines and wrinkles.','Enhances skin texture and elasticity.','Helps reduce the appearance of sagging skin.','Promotes a smoother, more youthful looking complexion.']},
]

function Treatment({t}) {
  const [open,setOpen]=useState(false)
  const panelId = useId()
  return <article className="border-t border-ink/15 py-6 sm:py-8">
    <h2><button type="button" aria-expanded={open} aria-controls={panelId} onClick={()=>setOpen(!open)} className="group flex w-full items-center justify-between gap-5 py-1 text-left"><span className="font-display text-3xl transition group-hover:translate-x-1 sm:text-5xl">{t.name}</span><span className={`accordion-icon ${open ? 'is-open' : ''}`} aria-hidden="true"><i/><i/></span></button></h2>
    <p className="body-copy mt-4 max-w-3xl">{t.summary}</p>
    <div id={panelId} aria-hidden={!open} className={`accordion-panel ${open ? 'is-open' : ''}`}>
      <div className="overflow-hidden">
        <div className={`mt-6 grid gap-7 border-t border-ink/10 pt-6 ${t.benefits?.length ? 'md:grid-cols-2 md:gap-10' : ''}`}>{t.benefits?.length > 0 && <div><p className="eyebrow text-ink/65">Benefits</p><EditorialList className="mt-4 text-sm text-ink/70" items={t.benefits} /></div>}<div><p className="eyebrow text-ink/65">Pricing</p><EditorialList className="mt-4 text-sm text-ink/70" items={t.pricing} /></div></div>
      </div>
    </div>
  </article>
}

export default function ClinicalPage() {
  return <>
    <section className="photo-section clinical-photo-hero">
      <div className="clinical-photo-copy">
        <h1 className="section-title">Clinical Esthetics</h1>
        <p className="font-display mt-5 text-3xl sm:text-4xl leading-tight">Where science meets holistic practices</p>
        <p className="body-copy mt-5 max-w-3xl">Yasrah Beauty specializes in a range of clinical services, including laser hair removal, laser skin rejuvenation, microneedling and more.</p>
        <Link to="/about/artist" className="editorial-link mt-7">About Your Clinical Esthetician</Link>
      </div>
      <div className="clinical-photo-stack clinical-photo-single">
        <EditorialPhoto file="clinical-2.webp" alt="Clinical esthetics treatment equipment" className="clinical-photo-main" eager />
      </div>
    </section>
    <section className="mx-auto max-w-6xl px-5 py-9 sm:py-14 lg:px-8 lg:py-16">
      {treatments.map(t=><Treatment key={t.name} t={t} />)}
      <div className="mt-8"><Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link></div>
    </section>
  </>
}
