import { useEffect, useRef, useState } from 'react'
import EditorialList from '../components/EditorialList'
import Link from '../components/SiteLink'
import Icon from '../components/Icon'
import './destination-postcard.css'

const media = name => `${import.meta.env.BASE_URL}editorial/destination-${name}`
function Photo({n,alt,className='',eager=false}){
  return <img className={`dp-photo ${className}`} src={media(`photo-${n}.webp`)} alt={alt} loading={eager?'eager':'lazy'} decoding="async"/>
}
function LoopVideo({name,label}){
  const ref=useRef(null)
  const manual=useRef(false)
  const [playing,setPlaying]=useState(false)
  useEffect(()=>{
    const video=ref.current
    if(!video)return
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
    let visible=false
    const sync=()=>{
      if(visible&&!manual.current&&!reduced.matches&&!document.hidden) video.play().catch(()=>{})
      else video.pause()
    }
    video.muted=true
    video.defaultMuted=true
    let observer
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:0.15})
      observer.observe(video)
    }else{visible=true;sync()}
    reduced.addEventListener?.('change',sync)
    document.addEventListener('visibilitychange',sync)
    return ()=>{observer?.disconnect();reduced.removeEventListener?.('change',sync);document.removeEventListener('visibilitychange',sync);video.pause()}
  },[])
  const toggle=()=>{
    const video=ref.current
    if(!video)return
    if(video.paused){manual.current=false;video.play().catch(()=>{})}
    else{manual.current=true;video.pause()}
  }
  return <><video ref={ref} className="dp-video" aria-label={label} muted loop playsInline preload="metadata" poster={media(name+'.jpg')} src={media(name+'.mp4')} onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/><button type="button" className="dp-motion-toggle" aria-label={`${playing?'Pause':'Play'} ${label.toLowerCase()}`} onClick={toggle}>{playing?'Ⅱ':'▶'}</button></>
}
function Postcard(){
  return <section className="dp-postcard" style={{'--dp-postcard-image':`url(${media('photo-00.webp')})`}}>
    <div className="dp-postcard-top"><span>The Yasrah Destination Experience</span><span>01 / DESTINATION</span></div>
    <div className="dp-composition">
      <div className="dp-travel-card" aria-hidden="true"><span>POSTCARD</span><i className="dp-postcard-rule"/><div className="dp-address-lines"/><div className="dp-postmark"><span>YASRAH<br/>BEAUTY</span><b>✦</b><span>DESTINATION</span></div></div>
      <figure className="dp-polaroid dp-castle"><Photo n="13" alt="Wedding couple overlooking the mountains"/></figure>
      <figure className="dp-polaroid dp-candid"><Photo n="07" alt="Wedding couple beside the water"/></figure>
      <div className="dp-video-card"><LoopVideo name="beach" label="Waves gently washing onto the beach"/><div className="dp-video-caption">Destination Weddings</div></div>
    </div>
    <blockquote>You're bringing a team you already know, trust, and feel comfortable with.</blockquote>
  </section>
}
const Section=({title,children,dark=false,className=''})=><section className={`dp-section ${dark?'dp-dark':''} ${className}`} id={className==='dp-intro'?'destination-experience':undefined}><h2>{title}</h2><div className="dp-copy">{children}</div></section>

export default function DestinationPage(){
  return <div className="destination-postcard">
    <section className="dp-hero">
      <div className="dp-hero-visual"><Photo n="21" alt="Couple walking by the water beneath a bridge" eager/></div>
      <div className="dp-hero-type"><p className="dp-eyebrow">Destination Weddings</p><h1>The Yasrah<br/><em>Destination</em><br/>Experience</h1><p className="dp-sub">Your destination may change.<br/>Your beauty experience doesn't have to.</p><a className="btn-dark" href="#destination-experience">Explore the Experience<Icon className="link-arrow"/></a></div>
    </section>
    <div className="dp-opening-spread"><Postcard/><Section className="dp-intro" title="Your wedding may take you somewhere extraordinary.">
      <p>When it does, your beauty experience should feel just as intentional, personalized, and unforgettable.</p>
      <p>When you choose Yasrah Beauty for your destination wedding, you're not simply booking a destination hair and makeup artist. You're bringing a team you already know, trust, and feel comfortable with.</p>
      <p>A team that understands your vision, your features, your hair, your skin, your personal style, and how you want to feel when you look back at your wedding photographs years from now.</p>
      <p>Because when you're travelling somewhere new for one of the most meaningful celebrations of your life, there is something incredibly valuable about having familiar faces beside you.</p>
    </Section></div>
    <Section className="dp-trust" title="Why Bring Yasrah With You?">
      <h3>The Uncertainty</h3><div className="dp-layer "><Photo n="19" alt="Bride and groom by a mountain window"/><Photo n="12" alt="Black-and-white bridal preparation"/></div>
      <p>Destination weddings naturally come with a lot of unknowns. Your beauty team should not be one of them.</p>
      <p>Rather than arriving at your destination and hoping to find artists who understand your aesthetic, your features, your cultural beauty traditions, your expectations, or the level of artistry you desire, you can bring the people who already know you.</p>
      <EditorialList items={["We know what we created together at your bridal preview.", "We know what makes you feel beautiful.", "We understand weather changes and how they can affect overall function, finish and longevity.", "We know your hair texture and type, and how your hair responds to styling.", "We understand your makeup preferences, skin needs, and desired finish.", "We understand the aesthetic you're creating for your wedding."]} />
      <p className="dp-quote">And most importantly, we understand you.</p>
      <h3 className="dp-trust-heading">Trust</h3>
      <p>You can settle into your wedding morning knowing the people helping you get ready are people you've already connected with, planned with, laughed with, and trusted with one of the most photographed days of your life.</p>
    <div className="dp-layer dp-layer-right"><Photo n="16" alt="Wedding dress preparation"/><Photo n="18" alt="Bride beside a window"/></div></Section>
    <Section title="Beauty Rooted in Education" dark className="dp-education">
      <p>At Yasrah Beauty, our artistry is built on more than trends or techniques. It is rooted in education, fundamentals, theory, and an understanding of why beauty works the way it does.</p>
      <p>Our approach draws from foundational knowledge in:</p>
      <EditorialList variant="education"  items={["Makeup fundamentals","Facial structure","Hair structure","Colour theory","Proportion","Hair texture","Skin preparation","Texture","Hair density","Skin analysis","Dimension","Volume","Undertones","Light","Support","Complexion matching","Photography","Movement","Product compatibility","Long-wear techniques","Longevity"]} />
      <p>This foundation allows us to create looks that are not only beautiful, but also intentionally designed for you, your wedding, and your environment.</p>
      <p>And that becomes even more important when your wedding takes place somewhere different from home.</p>
    </Section><Photo n="05" alt="Wedding beside a mountain lake" className="dp-landscape"/>
    <Section title="Your Destination Changes the Way Beauty Performs" className="dp-climate">
      <p>Every destination has its own environment.</p>
      <p>Humidity. Heat. Dryness. Moisture. Coastal air. Sun exposure. Temperature changes. Outdoor ceremonies. Long wedding days. Resort environments. Mountain climates. Tropical destinations.</p>
      <p>These conditions can affect both skin and hair in ways that aren't always predictable.</p>
      <p>Humidity can influence texture, shine, foundation wear, and hair movement. Heat can affect skin, complexion products, and longevity. Dry climates can change the way skin holds hydration and how makeup sits on the surface. Moisture in the air can influence hair texture, volume, shape, and hold.</p>
      <p>This is where education and experience matter.</p>
      <p>We don't believe in taking one formula and applying it identically everywhere.</p>
      <p>Instead, we consider the destination, climate, weather, skin, hair, venue, photography, timeline, lighting, and overall wedding aesthetic when developing your beauty plan.</p>
      <div className="dp-layer "><Photo n="20" alt="Blue ocean and beach"/><Photo n="08" alt="Palm trees beside the coast"/></div><p>Your makeup application can be thoughtfully adapted through skin preparation, product selection, complexion techniques, layering, setting, texture management, and long-wear application.</p>
      <p>Your hairstyle can be adapted through hair preparation, foundational techniques, product selection, structure, support, volume, texture management, and styling methods designed to help maintain the integrity of your look throughout the celebration.</p>
      <p>The goal isn't simply to create a beautiful look when you leave the chair.</p>
      <p className="dp-quote dp-climate-quote">The goal is to create beauty that is thoughtfully prepared for the experience ahead.</p>
    </Section>
    <Section title="Your Beauty, Your Way" className="dp-beauty dp-taupe"><div className="dp-layer "><Photo n="15" alt="Bridal veil and embroidered attire"/><Photo n="03" alt="Bride in a garden"/></div>
      <p>Your features will always be at the centre of our artistry.</p>
      <p>We don't believe destination beauty should mean changing who you are to fit a particular aesthetic.</p>
      <p>Whether your vision is refined and timeless, soft and romantic, editorial and elevated, glamorous and luxurious, culturally traditional, or a modern interpretation of your heritage, our approach begins with understanding what makes you feel like yourself.</p>
      <p>We consider your:</p>
      <EditorialList variant="grid" items={["Facial structure", "Skin type and needs", "Natural features", "Hair texture and density", "Personal style", "Wedding aesthetic", "Dress and accessories", "Cultural traditions", "Photography and lighting", "Destination and climate", "Wedding-day timeline"]} />
      <p>Everything works together to create a cohesive beauty experience that feels intentional, personalized, and completely yours.</p>
    </Section>
    <Section title="It’s About More Than Beauty. It’s About the Memories." dark className="dp-memories"><div className="dp-gallery "><Photo n="14" alt="Black-and-white wedding party" className="dp-wide"/><Photo n="01" alt="Wedding bouquet"/><Photo n="02" alt="Bridal party preparing together"/></div>
      <p>We believe your wedding morning should feel just as beautiful as the finished result.</p>
      <p>There will be the excitement of your welcome celebration.</p><p>The laughter while everyone gets ready.</p><p>The quiet moments before you put on your dress.</p><p>The anticipation before you walk down the aisle.</p><p>The final touch-up before you leave.</p><p>The photographs.</p><p>The unexpected moments.</p><p>The memories you never could have planned.</p>
      <p>We get to share those moments with you.</p><p>And that is something we don't take lightly.</p>
      <p>Years from now, you may not remember every detail of your wedding morning—but you'll remember how you felt.</p><p>You'll remember who was there.</p><p>You'll remember the people who helped calm your nerves, make you laugh, fix the little things, and remind you to take a moment and actually enjoy what was happening around you.</p><p>We want Yasrah Beauty to be part of those memories.</p><p>Not simply the team who created your hair and makeup, but the people you are grateful you brought with you.</p>
    <div className="dp-gallery dp-gallery-second"><Photo n="04" alt="Wedding party walking"/><Photo n="11" alt="Wedding party group photograph"/><Photo n="06" alt="Wedding party walking across a lawn" className="dp-wide"/></div></Section>
    <Section title="The Destination Experience" className="dp-investment">
      <p>Your Yasrah Destination Experience is designed to provide continuity from your initial planning through your wedding celebrations.</p>
      <div className="dp-service-cards">
        <div className="dp-service-card"><h3 className="font-display text-2xl text-ink">Bridal Hair & Makeup Preview</h3><p className="body-copy mt-3">Refine your vision, explore your options, and perfect the details before your destination wedding.</p></div>
        <div className="dp-service-card"><h3 className="font-display text-2xl text-ink">Welcome Party or Pre-Wedding Celebration</h3><p className="body-copy mt-3">Begin your destination celebrations feeling polished, confident, and completely yourself.</p></div>
        <div className="dp-service-card"><h3 className="font-display text-2xl text-ink">Wedding-Day Bridal Hair & Makeup and Reception Look Change</h3><p className="body-copy mt-3">A fully personalized bridal beauty experience created around your features, vision, timeline, environment, and photography.</p></div>
        <div className="dp-service-card"><h3 className="font-display text-2xl text-ink">Additional Wedding Services</h3><p className="body-copy mt-3">Extension installation, pinning, setting, dressing, non-bridal hair and makeup services, touch-up kits and lashes, and content creation for all days.</p></div>
      </div>
      <h3 className="pt-5 font-display text-3xl">Wedding Party & Guest Artistry</h3><p>Extend the Yasrah experience to the people closest to you. Additional hair and makeup services are available at $330 per person, allowing your bridal party and guests to experience the same elevated, personalized artistry throughout your celebration.</p>
      <h3 className="pt-5 font-display text-3xl">Pricing: The Yasrah Destination Experience</h3><p>Designed for the bride who wants to bring the artistry, expertise, and people she already trusts wherever her celebration takes her.</p><p className="dp-price">Destination experiences begin at $1,200 CAD.</p>
      <p>Throughout the experience, your beauty plan is thoughtfully considered around your destination, climate, skin, hair, wedding aesthetic, photography, timeline, and overall vision.</p>
    <Photo n="17" alt="Bride and groom beside a lake" className="dp-investment-photo"/></Section>
    <Section title="Travelling with Yasrah" className="dp-travel dp-taupe">
      <p>Bringing your dedicated Yasrah Beauty team to your destination requires travel accommodations for each artist.</p>
      <p className="dp-quote">Did you know Yasrah Beauty works with an in-house travel agent? Inquire for more information!</p>
      <p>Destination travel accommodations include:</p>
      <EditorialList items={["Round-trip flights for artist(s)", "Hotel accommodations for the duration of the event schedule", "Transportation between the airport, accommodations, and wedding venues", "Applicable professional kit and luggage fees required to transport professional beauty equipment (flights, etc.)"]} />
      <p>Travel requirements are customized according to your destination, event schedule, and number of artists required.</p>
    <div className="dp-layer "><Photo n="09" alt="Church surrounded by greenery"/><Photo n="10" alt="Sunlight on water"/></div></Section>
    <Section title="Wherever Your Love Story Takes You" className="dp-last">
      <p>We have had the pleasure of travelling for our brides to Hawaii, Texas, Mexico, and throughout British Columbia, with Europe and beyond on the horizon.</p>
      <p>From tropical celebrations and luxury resorts to intimate escapes and destination weddings across the world, we are honoured to bring the Yasrah experience wherever your love story takes you.</p>
      <p>If your destination is somewhere we haven't been yet, we'd love for you to make it part of our next chapter.</p>
      </Section><section className="dp-closing" style={{backgroundImage:`url(${media("sunset.jpg")})`}}><LoopVideo name="sunset" label="Sunset over the water"/><div className="dp-closing-copy"><h2>Your destination may change. Your beauty experience doesn't have to.</h2>
      <p>Bring your vision.<br/>Bring your people.<br/>Bring the moments you'll remember forever.</p>
      <Link to="/inquire" className="btn-light mt-6">Inquire Now</Link></div></section>

  </div>
}
