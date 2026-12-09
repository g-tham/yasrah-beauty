import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../editorial-photos.css'

const values = ['Trustworthy','Loyal','Client-centricity','Integrity','Innovation','Collaboration','Transparency','Authenticity','Respect','Compassion']
const story = [
  "At Yasrah Beauty, we believe your wedding morning should feel just as beautiful as the day you’ve spent so much time dreaming about. Our approach to bridal beauty is rooted in luxury, intention, and genuine connection. From the very beginning, our goal is to create an experience that feels seamless, thoughtful, and completely personal to you.",
  "From your first inquiry and consultation to your bridal preview, beauty timeline, and wedding morning, every detail is thoughtfully considered. We take the time to understand your vision, your personal style, your features, and how you want to feel when you look in the mirror. We also consider the flow of your morning, your photography schedule, your comfort, and all those little details that can make such a difference. Our goal is simple: to take some of the weight off your shoulders so you can be present and truly enjoy your day.",
  "We never believe in a one-size-fits-all approach to beauty. Your look should feel like you—just elevated. Through facial structure analysis, thoughtful foundation techniques, colour theory, and a meticulous attention to detail, we create a look that enhances your natural features and complements who you are. We’re not here to change you; we’re here to bring out the beauty that is already yours.",
  "While we specialize in luxury bridal hair and makeup, Yasrah Beauty extends beyond the wedding day. We offer special event glam, photoshoots, private one-on-one and group education, as well as clinical esthetics including laser treatments, radio frequency, microneedling, and holistic facials.",
  "At the heart of Yasrah Beauty is compassion, authenticity, and heart. We want you to feel seen, understood, and genuinely cared for throughout your experience. We’re not just here to create your hair and makeup—we’re here to be your wedding-day bestie, your calm in the room, and someone you can trust to help make the entire experience feel a little easier.",
  "Because to us, this is about so much more than beauty. You’re trusting us with one of the most meaningful days of your life, and it is an honour to be part of it. Our hope is that when you finally see yourself in the mirror, you don’t just see a beautiful bride—you see yourself, feeling confident, radiant, and completely at home in who you are."
]

export default function AboutPage() {
  return (
    <div className="photo-about">
      <section className="photo-about-hero">
        <EditorialPhoto file="about-waterfront.webp" alt="Bride and groom walking beside the water at sunset" eager />
        <div className="photo-about-hero-content"><h1 className="font-display">About Yasrah Beauty.</h1></div>
      </section>
      <div className="photo-intro"><p>Luxury Bridal Styling, Makeup Artistry &amp; Clinical Esthetics, with a focus on elevated intention &amp; personalized attention to detail.</p></div>
      <section className="photo-section photo-split">
        <EditorialPhoto file="about-portrait.webp" alt="Bridal beauty portrait" className="photo-mission" />
        <div className="photo-text">
          <h2 className="section-title">Beauty should feel like you.</h2>
          <p className="body-copy mt-5">The mission of Yasrah Beauty is to create a space where every individual feels embraced, valued and celebrated for their unique essence.</p>
          <p className="body-copy mt-4">Its vision is to set a standard where beauty becomes an expression of authenticity — not something that replaces it.</p>
          <Link to="/inquire" className="editorial-link mt-5">Inquire Now</Link>
        </div>
      </section>
      <section className="photo-story">
        <div className="photo-section photo-split photo-story-lead">
          <div className="photo-text">
            <p className="eyebrow text-ink/65">Our Back Story</p>
            <h2 className="section-title mt-3">How Yasrah Beauty Was Born</h2>
            {story.slice(0,2).map((p,n)=><p className="body-copy mt-5" key={n}>{p}</p>)}
          </div>
          <div className="photo-story-collage">
            <EditorialPhoto file="about-couple.webp" alt="Bride and groom sharing a moment together" className="photo-story-main" />
            <EditorialPhoto file="about-brand.webp" alt="Yasrah Beauty signature quote displayed on a decorative tray" className="photo-story-inset" />
          </div>
        </div>
        <div className="photo-section photo-split photo-story-middle">
          <div className="photo-story-secondary">
            <EditorialPhoto file="about-wedding-moment.webp" alt="Wedding photography by the water" />
            <EditorialPhoto file="about-makeup-mirror.webp" alt="Behind the scenes of bridal makeup" />
          </div>
          <div className="photo-text">{story.slice(2,4).map((p,n)=><p className="body-copy" key={n}>{p}</p>)}</div>
        </div>
        <div className="photo-section photo-story-close">{story.slice(4).map((p,n)=><p className="body-copy" key={n}>{p}</p>)}</div>
      </section>
      <section className="photo-section photo-split photo-values">
        <EditorialPhoto file="about-shoes.webp" alt="Bridal shoes and wedding details" />
        <div className="photo-text"><h2 className="section-title">Our Values</h2>
          <ul className="photo-values-list">{values.map(value=><li key={value}>{value}</li>)}</ul>
        </div>
      </section>
      <section className="photo-section photo-artist">
        <div className="photo-split">
          <EditorialPhoto file="about-meet-artist.webp" alt="Nikeeta, the artist behind Yasrah Beauty" className="photo-artist-image" />
          <div className="photo-text">
            <h2 className="section-title">Meet the artist.</h2>
            <p className="body-copy mt-5">Hi, I’m Nikeeta, the heart and soul behind Yasrah Beauty.</p>
            <Link to="/about/artist" className="btn-dark mt-6 w-full sm:w-auto">About the Artist</Link>
            <div className="photo-what-do"><h3 className="font-display text-3xl">What we do.</h3><p className="body-copy mt-3">Yasrah Beauty currently centres its website experience around Luxury Bridal Styling, Makeup Artistry &amp; Clinical Esthetics.</p></div>
          </div>
        </div>
      </section>
    </div>
  )
}
