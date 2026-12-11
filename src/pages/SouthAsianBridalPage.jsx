import EditorialList from '../components/EditorialList'
import Link from '../components/SiteLink'
import LongFormChrome from '../components/LongFormChrome'
import './south-asian-bridal.css'

const media = n => `${import.meta.env.BASE_URL}images/south-asian-bridal/${n}.webp`
const descriptions = {
  1:'Wedding portrait framed by trees',2:'Black-and-white portrait of a bride in traditional attire',3:'Black-and-white couple portrait',
  4:'Traditional bridal attire and jewellery detail',5:'Indoor wedding celebration with family and friends',6:'Couple celebrating together outdoors',
  7:'Wedding couple among greenery',8:'Couple in traditional attire walking together',9:'Bride adjusting her jewellery',
  10:'Wedding ceremony with family',12:'Bride in a white gown',13:'Bridal bouquet and attire detail',14:'Henna and bridal adornments',
  15:'Black-and-white portrait of a wedding couple',16:'Colourful wedding celebration',17:'Pre-wedding celebration with family',
  18:'Henna and jewellery detail during the celebration',19:'Black-and-white portrait of a bride twirling in her gown',20:'Wedding celebration in golden evening light',
  21:'Bride in red traditional attire surrounded by greenery'
}
function Photo({ n, eager=false }) {
  const photo = <img src={media(n)} alt={descriptions[n] || ''} loading={eager?'eager':'lazy'} decoding="async"/>
  return [1,12,20].includes(n) ? <div className={`sab-approved-crop sab-crop-${n}`}>{photo}</div> : photo
}
const layouts = {
  'South Asian Bridal': { images:[1,8], tone:'sab-olive', id:'story' },
  'More than glam': { images:[2,9], reverse:true },
  'Beauty rooted in education': { tone:'sab-dark' },
  'Your features come first': { mode:'quote' },
  'Every event deserves its own look': { images:[16,17,14], mode:'events' },
  'The Science of Long-Wear Bridal Beauty': { images:[18,5], tone:'sab-dark' },
  'Jewellery, Dupattas & the Complete Bridal Look': { images:[4,13], reverse:true },
  'Hair Extensions & Bridal Structure': { images:[12,19], tone:'sab-olive' },
  'A bridal experience built around you': { images:[10] },
  'Why Yasrah?': { images:[6,15], tone:'sab-dark' },
  'Your beauty. Your heritage. Your story.': { images:[3,7,20], mode:'gallery' },
}
function Section({title,children}) {
  const {images=[],tone='',reverse=false,mode='',id}=layouts[title] || {}
  const special=mode==='events'||mode==='gallery'
  const visual=images.length>0 && <div className={mode==='events'?'sab-events-images':mode==='gallery'?'sab-gallery':`sab-visual ${images.length===1?'sab-visual--single':''}`}>{images.map(n=><Photo key={n} n={n}/>)}</div>
  const fullWidth=images.length===0 && mode!=='quote'
  return <section id={id} data-editorial-section={title} className={`sab-band ${mode==='quote'?'sab-features':''} ${tone} ${reverse?'sab-reverse':''} ${mode==='events'?'sab-events':mode==='gallery'||fullWidth?'sab-gallery-section':''}`}>
    <div className="sab-band-inner">
      {!special && visual}
      {mode==='quote' && <HeritageQuote/>}
      <div className="sab-text">
        <p className="eyebrow">{mode==='events'?'One beautifully considered bridal story':mode==='gallery'?'Your bridal experience':'The Yasrah experience'}</p>
        <h2>{title}</h2>
        {special && visual}
        <div className="sab-copy">{children}</div>
      </div>
    </div>
  </section>
}
function HeritageQuote() {
  return <figure className="sab-quote">
    <img src={media(11)} alt="" width="678" height="1124" loading="lazy" decoding="async"/>
    <blockquote>The goal is not to cover you.<br/>The goal is to reveal you beautifully.</blockquote>
  </figure>
}
export default function SouthAsianBridalPage(){
  return <div className="sab-page">
    <section className="sab-hero">
      <Photo n={21} eager/>
      <div className="sab-hero-copy">
        <p className="eyebrow hero-kicker">South Asian Bridal</p>
        <h1 className="hero-title">Where heritage, artistry, and beauty are thoughtfully brought together.</h1>
        <p className="hero-copy">Your wedding is more than a single day.</p>
        <a className="btn-light hero-actions" href="#story">The Experience</a>
      </div>
    </section>
    <LongFormChrome label="South Asian Bridal" />
    <Section title="South Asian Bridal">
      <p>South Asian weddings are filled with tradition, celebration, family, colour, emotion, and countless meaningful moments. From intimate pre-wedding ceremonies to grand receptions, every event has its own atmosphere, attire, jewellery, photography, and beauty aesthetic.</p>
      <p>Your hair and makeup should evolve with you throughout each one.</p>
      <p>At Yasrah Beauty, our approach to South Asian bridal artistry is rooted in education, technique, cultural awareness, and personalization.</p>
      <p>We don't believe in recreating the same bridal look for every bride.</p><p>We believe in understanding you first.</p>
    </Section>
    <Section title="More than glam" dark>
      <p>South Asian bridal beauty requires more than simply creating a glam makeup or hair look.</p>
      <p>It requires an understanding of facial structure, skin, undertones, colour theory, complexion, texture, dimension, lighting, photography, hair structure, hair density, styling foundation, longevity, and proportion, as well as how all of these elements work together with your cultural attire and overall wedding aesthetic.</p>
      <p>Your lehenga, saree, sharara, gharara, salwar suit, jewellery, dupatta, tikka, matha patti, nath, earrings, neckline, colour palette, venue, lighting, and photography all influence the final beauty look.</p>
      <p>Our role is to bring those elements together so your hair and makeup feel cohesive, elevated, intentional, and uniquely yours.</p>
    </Section>
    <Section title="Beauty rooted in education">
      <p>We believe the strongest artistry begins with understanding the fundamentals.</p>
      <p>Our makeup approach is grounded in:</p><EditorialList variant="grid" items={["Makeup fundamentals", "Colour theory", "Undertone analysis", "Skin preparation", "Complexion matching", "Facial structure", "Facial balancing", "Texture", "Dimension", "Highlight and contour", "Blending", "Product compatibility", "Long-wear techniques", "Photography", "Lighting", "Finishing"]} />
      <p>For hair, we focus on the foundations that allow a style to remain beautiful and supported throughout long celebrations:</p><EditorialList variant="grid" items={["Hair structure", "Hair texture", "Hair density", "Preparation", "Foundation techniques", "Volume", "Support", "Direction", "Pinning", "Extensions", "Veil placement", "Jewellery placement", "Styling longevity"]} />
      <p>This education allows us to make informed decisions rather than simply following a trend.</p>
    </Section>
    <Section title="Your features come first" dark>
      <p>South Asian bridal makeup does not have to mean looking completely different from yourself.</p>
      <p>We believe your features should remain recognizable, beautiful, and celebrated.</p>
      <p>Rather than applying a predetermined bridal formula, we consider your:</p>
      <EditorialList variant="grid" items={["Facial structure", "Eye shape", "Skin tone and undertone", "Skin texture and needs", "Natural features", "Hair texture and density", "Personal style", "Cultural background and traditions", "Outfit and jewellery", "Event aesthetic", "Photography and lighting"]} />
      <p>From there, we create a look that enhances your natural beauty while giving you the level of definition, dimension, and refinement appropriate for your celebration.</p>
    </Section>
    <Section title="Every event deserves its own look">
      <p>One of the most beautiful parts of South Asian weddings is the celebration itself.</p>
      <p>Your Mehndi may feel vibrant and playful.</p><p>Your Sangeet may call for something glamorous and expressive.</p><p>Your ceremony may honour tradition and cultural symbolism.</p><p>Your reception may feel sophisticated, romantic, dramatic, or editorial.</p><p>Your beauty should move with each moment.</p>
      <p>We thoughtfully consider how your hair and makeup can complement each event while still creating a cohesive bridal identity across your entire wedding experience.</p>
      <p>This may mean changing your:</p><EditorialList variant="grid" items={["Makeup intensity", "Lip colour", "Eye shape", "Complexion finish", "Hair silhouette", "Volume", "Texture", "Parting", "Extensions", "Accessories", "Jewellery placement", "Veil styling"]} />
      <p>The result is not four completely disconnected looks.</p><p className="font-display text-2xl">It's one beautifully considered bridal story.</p>
    </Section>
    <Section title="The Science of Long-Wear Bridal Beauty" dark>
      <p>South Asian wedding celebrations can be long, energetic, emotional, and often span multiple events.</p>
      <p>Your beauty may need to transition through:</p><p>Getting ready, ceremony, portraits, family photographs, reception, dancing and celebrations</p>
      <p>That requires more than simply applying more product.</p>
      <p>Long-wear bridal makeup begins with proper skin preparation, product compatibility, strategic layering, texture management, complexion balance, setting techniques, and understanding how the skin is likely to behave throughout the day.</p>
      <p>The same applies to hair.</p><p>A beautiful hairstyle requires a strong foundation.</p>
      <p>Hair preparation, sectioning, structure, support, volume, pinning, product selection, extensions, and accessory placement all contribute to how a style holds throughout hours of movement, photography, celebration, and dancing.</p>
      <p>Our goal is to create beauty that remains polished, dimensional, comfortable, photographable, and resilient throughout the celebration.</p>
    </Section>
    <Section title="Jewellery, Dupattas & the Complete Bridal Look">
      <p>South Asian bridal beauty is inherently connected to styling.</p><p>Your makeup does not exist separately from your outfit.</p><p>Your hair does not exist separately from your jewellery.</p><p>Everything contributes to the final image.</p>
      <p>We consider how your dupatta placement, tikka, matha patti, maang tikka, nath, earrings, necklaces, hair accessories, veil, neckline, embroidery, colour palette, and hairstyle work together.</p>
      <p>This allows us to create a bridal look that feels balanced from every angle—not only from the front, but through your photographs, portraits, ceremony, and reception.</p>
    </Section>
    <Section title="Hair Extensions & Bridal Structure" dark>
      <p>Extensions are not necessary for every bride, but they can make a significant difference in South Asian bridal styling.</p>
      <p>Additional length, density, volume, and support can provide greater flexibility for:</p><EditorialList variant="grid" items={["Intricate updos", "Braids", "Ponytails", "Long waves", "Traditional hairstyles", "Veil placement", "Jewellery support", "Fuller silhouettes", "Dimensional styling"]} />
      <p>For brides with fine, short, layered, or lower-density hair, extensions can also create the foundation needed for a fuller, more structured bridal hairstyle.</p>
      <p>Our goal is never to add extensions simply for the sake of it.</p><p>We recommend them when they will meaningfully improve the shape, proportion, volume, support, or longevity of your desired style.</p>
    </Section>
    <Section title="A bridal experience built around you">
      <p>Your consultation is where everything begins.</p><p>We take the time to understand your:</p><EditorialList variant="grid" items={["Vision", "Features", "Wedding aesthetic", "Cultural traditions", "Events", "Outfits", "Jewellery", "Hair", "Skin", "Photography", "Timeline", "Personal preferences"]} />
      <p>Together, we can determine what makes sense for each celebration and how your looks can work together as a complete bridal experience.</p>
      <p>Because your wedding should not feel like a collection of appointments.</p><p className="font-display text-2xl">It should feel like a beautifully planned experience.</p>
    </Section>
    <Section title="Why Yasrah?" dark>
      <p>Choosing your bridal beauty team is about more than finding someone who can create a beautiful look.</p><p>You're choosing the people who will be beside you during some of the most emotional and memorable moments of your wedding.</p><p>At Yasrah, we bring together:</p>
      <p><strong className="text-bone">Education</strong><br/>A strong foundation in makeup fundamentals, colour theory, facial structure, skin preparation, hair structure, styling techniques, and bridal artistry.</p>
      <p><strong className="text-bone">Personalization</strong><br/>Beauty designed around your individual features, preferences, cultural traditions, attire, jewellery, and wedding aesthetic.</p>
      <p><strong className="text-bone">Technical artistry</strong><br/>Thoughtful techniques designed for definition, dimension, photography, longevity, and movement.</p>
      <p><strong className="text-bone">Cultural understanding</strong><br/>An appreciation for the traditions, details, and beauty expectations that make South Asian weddings so meaningful.</p>
      <p><strong className="text-bone">Attention to detail</strong><br/>From complexion and hair structure to jewellery, dupatta placement, lighting, photography, and the smallest finishing touches.</p>
      <p><strong className="text-bone">A genuine connection</strong><br/>Because we want you to feel comfortable, cared for, understood, and completely yourself throughout the experience.</p>
    </Section>
    <Section title="Your beauty. Your heritage. Your story.">
      <p>There is no single definition of a South Asian bride.</p><p>Your traditions may be deeply rooted in generations before you. Your style may be modern. Your wedding may blend cultures. Your beauty may be soft and understated or bold and dramatic.</p>
      <p>Whatever your vision looks like, our job is not to place you inside a formula.</p><p>It is to understand your story and create the beauty that belongs to you.</p><p>From your first event to your final celebration, Yasrah Beauty is here to create an experience that feels as beautiful, personal, and meaningful as the memories you're creating.</p>
    </Section>
    <section className="sab-closing">
      <p className="eyebrow">Yasrah Beauty</p>
      <h2>Your heritage deserves artistry as thoughtful as your love story.</h2>
      <Link to="/inquire" className="btn-light">Inquire Now</Link>
    </section>
  </div>
}
