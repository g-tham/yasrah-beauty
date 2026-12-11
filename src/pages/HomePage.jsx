import {useEffect,useRef,useState} from 'react'
import EditorialList from '../components/EditorialList'
import Link from '../components/SiteLink'
import './home-portfolio-editorial.css'

const media = f => `${import.meta.env.BASE_URL}images/home/${f}`
function Photo({id,alt,eager=false,src}){return <img src={src || media(id+'.jpg')} alt={alt} loading={eager?'eager':'lazy'} decoding="async"/>}
function Motion({id,label}){
  const ref=useRef(null), manual=useRef(false)
  const [playing,setPlaying]=useState(false)
  useEffect(()=>{
    const v=ref.current, reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible=false
    const sync=()=>{if(visible&&!manual.current&&!reduced.matches&&!document.hidden)v.play().catch(()=>{});else v.pause()}
    let observer
    if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.15});observer.observe(v)}else{visible=true;sync()}
    reduced.addEventListener?.('change',sync);document.addEventListener('visibilitychange',sync)
    return ()=>{observer?.disconnect();reduced.removeEventListener?.('change',sync);document.removeEventListener('visibilitychange',sync);v.pause()}
  },[])
  return <div className="yh-motion"><video ref={ref} muted loop playsInline preload="metadata" poster={media(id+'.jpg')} src={media(id+'.mp4')} aria-label={label} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><button type="button" className="yh-motion-button" aria-label={playing?'Pause video':'Play video'} onClick={()=>{const v=ref.current;if(v.paused){manual.current=false;v.play().catch(()=>{})}else{manual.current=true;v.pause()}}}>{playing?'Ⅱ':'▶'}</button></div>
}
const services=[
 ['H15','01 / Bridal','Elevated Bridal Makeup & Hair','/services/bridal'],
 ['H04','02 / Heritage','South Asian Bridal','/services/south-asian-bridal'],
 ['H09','03 / Celebrations','Non-Bridal Services','/services/non-bridal',`${import.meta.env.BASE_URL}images/non-bridal/hero-right.webp`]
]
function Pair({ids,labels}){return <div className="yh-pair">{ids.map((id,i)=><Photo key={id} id={id} alt={labels[i]}/>)}</div>}
const weddingMoments=[
 ['P88','Bride and groom sharing a kiss beneath a stone arch'],
 ['P92','Wedding couple photographed from above beside the water'],
 ['P120','Behind the scenes of a bridal portrait session'],
 ['P33','Black-and-white portrait of a couple beside a luggage trolley'],
 ['P117','Black-and-white wedding morning photograph of a bride being helped with her shoe'],
 ['P52','Seated bride being helped with her shoes before the wedding']
]
const weddingMedia = id => `${import.meta.env.BASE_URL}images/portfolio/${id}.jpg`
function WeddingMoments(){
 const dialog=useRef(null);const [view,setView]=useState(null)
 function onView(id,alt){setView({id,alt});dialog.current.showModal()}
 return <>
 <section className="yp-moments" id="wedding-moments">
  <div className="yp-moments-intro"><p className="eyebrow">Beyond the beauty</p><h2>Wedding Moments</h2><p>A glimpse into the celebrations and quiet moments surrounding the artistry.</p></div>
  <div className="yp-moments-grid">{weddingMoments.map(([id,alt])=><button type="button" key={id} className="yp-moment" onClick={()=>onView(id,alt)} aria-label={'Enlarge: '+alt}><img src={weddingMedia(id)} alt={alt} loading="lazy" decoding="async"/></button>)}</div>
 </section>
 <dialog className="yp-lightbox" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}} onClose={()=>setView(null)}><button type="button" aria-label="Close enlarged photograph" onClick={()=>dialog.current.close()}>×</button>{view&&<img src={weddingMedia(view.id)} alt={view.alt}/>}</dialog>
 </>
}
export default function HomePage(){
 return <div className="yh-page">
  <section className="yh-hero">
   <div className="yh-hero-copy"><p className="eyebrow hero-kicker">Yasrah Beauty · Calgary & Vancouver</p><h1 className="hero-title">Luxury beauty, authentically yours.</h1><p className="yh-sub">Enhanced luxury, accessible to you</p><p>Based in Calgary & Vancouver · Available worldwide</p><div className="yh-actions"><Link to="/inquire" className="btn-dark">Inquire Now</Link><Link to="/services/bridal" className="editorial-link">Bridal Services</Link><Link to="/services/clinical" className="editorial-link">Clinical Esthetics</Link></div></div>
   <div className="yh-hero-portrait"><img src={media("hero-bridal-portrait.webp")} alt="Bride in a white gown seated on a velvet sofa" width={1007} height={1460} loading="eager" fetchPriority="high" decoding="async"/></div>
  </section>
  <section className="yh-quote"><blockquote>“YOU ARE LOVE, TO FEEL LOVE, TO SEE LOVE, TO BE LOVE”</blockquote></section>
  <section className="yh-wrap yh-split"><Pair ids={['H01','H03']} labels={['Yasrah bridal artistry','Wedding beauty detail']}/><div><p className="eyebrow">The Yasrah experience</p><h2>Where bridal artistry and clinical esthetics meet elevated luxury that feels like home.</h2><p>Yasrah Beauty offers luxury bridal makeup and hair alongside clinical esthetic treatments, uniquely tailored to each client.</p></div></section>
  <section className="yh-dark"><div className="yh-wrap"><div className="yh-service-head"><div><p className="eyebrow">Explore our services</p><h2>Beauty for every chapter.</h2></div><p>Thoughtful artistry designed around your features, your traditions and your vision.</p></div><div className="yh-tiles">{services.map(([id,kicker,title,to,src])=><article key={id}><Link to={to} className="yh-service-card" aria-label={`View details for ${title}`}><Photo id={id} alt={title} src={src}/><p className="eyebrow">{kicker}</p><h3>{title}</h3><span className="editorial-link-light yh-service-cta">View Details</span></Link></article>)}</div></div></section>
  <section className="yh-clinical yh-wrap yh-split"><img src={`${import.meta.env.BASE_URL}editorial/clinical-1.webp`} alt="Clinical esthetics laser treatment in progress" loading="lazy" decoding="async"/><div><p className="eyebrow">Clinical Esthetics</p><h2>Where science meets holistic practices</h2><p>Personalized clinical treatments designed around your skin. Explore laser hair removal, laser skin rejuvenation, microneedling and more.</p><Link to="/services/clinical" className="btn-dark">Clinical Esthetics</Link></div></section>
  <section className="yh-inclusive"><div className="yh-wrap yh-split"><Pair ids={['H07','H25']} labels={['Inclusive beauty artistry','Yasrah makeup portrait']}/><div><p className="eyebrow">Beauty for everyone</p><h2>Authentically yours.</h2><p>Your features, your heritage, your individuality. Our artistry begins with understanding what makes you feel like yourself.</p><Link to="/about" className="editorial-link">Discover Our Approach</Link></div></div></section>
  <section className="yh-destination yh-sand"><Photo id="H05" alt="Destination wedding portrait"/><div><p className="eyebrow">Destination Weddings</p><h2>Wherever your love story takes you.</h2><p>Your destination may change. Your beauty experience doesn't have to.</p><Link to="/services/destination" className="btn-dark">Destination Weddings</Link></div></section>
  <WeddingMoments/>
  <section className="yh-wrap yh-split yh-discover"><div><p className="eyebrow">Discover Yasrah</p><h2>What matters to us.</h2><p>Trust, transparency, authenticity, respect and compassion guide how Yasrah Beauty brings your unique vision to life.</p><Link to="/about" className="editorial-link">Discover Yasrah</Link></div><Pair ids={['H08','H14']} labels={['Yasrah branding photograph','Black and white Discover Yasrah portrait']}/></section>
  <section className="yh-dark"><div className="yh-wrap yh-split yh-education"><Motion id="H27" label="Yasrah artistry film"/><div><p className="eyebrow">Beauty rooted in education</p><h2>Our artistry is built on more than trends or techniques.</h2><p>At Yasrah Beauty, our artistry is rooted in education, fundamentals, theory, and an understanding of why beauty works the way it does.</p><EditorialList variant="education" className="mt-6 text-sm text-bone/55" items={["Makeup fundamentals","Facial structure","Hair structure","Colour theory","Proportion","Hair texture","Skin preparation","Texture","Hair density","Skin analysis","Dimension","Volume","Undertones","Light","Support","Complexion matching","Photography","Movement","Product compatibility","Long-wear techniques","Longevity"]}/><Link to="/about" className="editorial-link-light">Our Artistry</Link></div></div></section>
  <section className="yh-wrap yh-split yh-artist yh-sand"><Photo id="H20" alt="Meet the Yasrah Beauty artist"/><div><p className="eyebrow">Meet the artist</p><h2>The person behind the artistry.</h2><p>Get to know Yasrah and the approach behind your beauty experience.</p><Link to="/about/artist" className="editorial-link">Meet the Artist</Link></div></section>
  <section className="yh-wrap yh-heritage"><p className="eyebrow">South Asian Bridal</p><h2>Your heritage deserves artistry as thoughtful as your love story.</h2><p>Where heritage, artistry, and beauty are thoughtfully brought together.</p><Link to="/services/south-asian-bridal" className="editorial-link">South Asian Bridal</Link></section>
  <section className="yh-wrap"><p className="eyebrow">The moments in between</p><h2>A little more of our world.</h2><div className="yh-details">{['H06','H10','H13','H16','H17','H18','H21','H30','H12','H26'].map((id,i)=><Photo key={id} id={id} alt={'Yasrah Beauty editorial photograph '+(i+1)}/>)}</div><Link to="/portfolio" className="editorial-link">View Portfolio</Link></section>
  <section className="yh-cta"><p className="eyebrow">Let’s create something beautiful</p><h2>Ready to get started?</h2><Link to="/inquire" className="btn-dark">Inquire Now</Link></section>
 </div>
}
