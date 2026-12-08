import Link from '../components/SiteLink'
import PageHero from '../components/PageHero'
import PlaceholderImage from '../components/PlaceholderImage'
import Reveal from '../components/Reveal'

const values = ['Trustworthy','Loyal','Client-centricity','Integrity','Innovation','Collaboration','Transparency','Authenticity','Respect','Compassion']

export default function AboutPage() {
  return (
    <>
      <PageHero title="About Yasrah Beauty." body="Luxury Bridal Styling, Makeup Artistry & Clinical Esthetics, with a focus on elevated intention & personalized attention to detail." />

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:py-16 lg:grid-cols-[0.95fr_1.05fr] lg:px-8 lg:py-28">
        <Reveal className="order-2 lg:order-1"><PlaceholderImage label="About Yasrah Beauty" className="aspect-[5/4] sm:aspect-[4/5]" /></Reveal>
        <Reveal className="order-1 lg:order-2 lg:pt-12">
          <h2 className="section-title">Beauty should feel like you.</h2>
          <p className="body-copy mt-6">The mission of Yasrah Beauty is to create a space where every individual feels embraced, valued and celebrated for their unique essence.</p>
          <p className="body-copy mt-4">Its vision is to set a standard where beauty becomes an expression of authenticity — not something that replaces it.</p>
          <Link to="/inquire" className="btn-outline mt-8 w-full sm:w-auto">Inquire Now</Link>
        </Reveal>
      </section>

      <section className="bg-white/30">
        <div className="mx-auto max-w-5xl px-5 py-14 sm:py-20 lg:px-8 lg:py-24">
          <p className="eyebrow text-ink/45">Our Back Story</p>
          <h2 className="section-title mt-4">How Yasrah Beauty Was Born</h2>
          <div className="mt-8 space-y-5">
            <p className="body-copy">At Yasrah Beauty, we believe your wedding morning should feel just as beautiful as the day you’ve spent so much time dreaming about. Our approach to bridal beauty is rooted in luxury, intention, and genuine connection. From the very beginning, our goal is to create an experience that feels seamless, thoughtful, and completely personal to you.</p>
            <p className="body-copy">From your first inquiry and consultation to your bridal preview, beauty timeline, and wedding morning, every detail is thoughtfully considered. We take the time to understand your vision, your personal style, your features, and how you want to feel when you look in the mirror. We also consider the flow of your morning, your photography schedule, your comfort, and all those little details that can make such a difference. Our goal is simple: to take some of the weight off your shoulders so you can be present and truly enjoy your day.</p>
            <p className="body-copy">We never believe in a one-size-fits-all approach to beauty. Your look should feel like you—just elevated. Through facial structure analysis, thoughtful foundation techniques, colour theory, and a meticulous attention to detail, we create a look that enhances your natural features and complements who you are. We’re not here to change you; we’re here to bring out the beauty that is already yours.</p>
            <p className="body-copy">While we specialize in luxury bridal hair and makeup, Yasrah Beauty extends beyond the wedding day. We offer special event glam, photoshoots, private one-on-one and group education, as well as clinical esthetics including laser treatments, radio frequency, microneedling, and holistic facials.</p>
            <p className="body-copy">At the heart of Yasrah Beauty is compassion, authenticity, and heart. We want you to feel seen, understood, and genuinely cared for throughout your experience. We’re not just here to create your hair and makeup—we’re here to be your wedding-day bestie, your calm in the room, and someone you can trust to help make the entire experience feel a little easier.</p>
            <p className="body-copy">Because to us, this is about so much more than beauty. You’re trusting us with one of the most meaningful days of your life, and it is an honour to be part of it. Our hope is that when you finally see yourself in the mirror, you don’t just see a beautiful bride—you see yourself, feeling confident, radiant, and completely at home in who you are.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="surface p-6 sm:p-10">
            <h3 className="font-display text-4xl">What we do.</h3>
            <p className="body-copy mt-5">Yasrah Beauty currently centres its website experience around Luxury Bridal Styling, Makeup Artistry & Clinical Esthetics.</p>
          </div>
          <div className="surface p-8 sm:p-10">
            <h3 className="font-display text-4xl">Meet the artist.</h3>
            <p className="body-copy mt-5">Hi, I’m Nikeeta, the heart and soul behind Yasrah Beauty.</p>
            <Link to="/about/artist" className="btn-outline mt-7 w-full sm:w-auto">About the Artist</Link>
          </div>
        </div>
      </section>

      <section className="bg-[#ded9d2]">
        <div className="mx-auto max-w-7xl px-5 py-14 sm:py-16 lg:px-8 lg:py-24">
          <p className="eyebrow text-center text-ink/45">Our Values</p>
          <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-7 sm:grid-cols-3 lg:grid-cols-5">
            {values.map((value) => <div key={value} className="border-t border-ink/15 pt-5 text-center"><div className="font-display text-2xl">{value}</div></div>)}
          </div>
        </div>
      </section>
    </>
  )
}
