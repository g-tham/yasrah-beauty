import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../client-care-photos.css'

const paragraphs = [
  'My love for makeup began in childhood, when I was surrounded by hair, beauty, and aesthetics. I watched my mom pour her heart, hard work, and love into creating a better future for my sister and me. Her strength and dedication have shaped who I am, and Yasrah Beauty is, in many ways, a tribute to her and my sister.',
  'Yasrah is a combination of their names, with a double meaning in Arabic: to be rich. To me, richness has never been about material wealth. It represents family, love, confidence, creativity, experiences, and the life we create for ourselves.',
  'For me, makeup has always been about far more than beauty. I was drawn to the artistry and the process—the ability to create, transform, and express something through my own hands. But my relationship with makeup has evolved over the years. What once became a way of hiding and trying to fit in eventually became a way of finding myself.',
  "As I grew into my own confidence, I began to see makeup differently. It wasn't about changing who I was or hiding the parts of myself I didn't love. It was about embracing my natural beauty, enhancing the features that make me uniquely me, and allowing makeup to become an expression of creativity rather than a mask.",
  "My professional journey began at Sephora, where I had the privilege of working with hundreds of clients across different face shapes, features, complexions, and skin tones. Those experiences opened my eyes to something I couldn't ignore: there was still a significant gap in the beauty industry when it came to people of colour and true representation.",
  'As a visible minority myself, I found it heartbreaking to see how often people were left searching for products, services, and experiences that made them feel genuinely seen. I knew there was an opportunity to create something different.',
  'Before Yasrah Beauty was born, I also returned to school to pursue hairstyling, building on an industry I had grown up around my entire life. As my passion for bridal artistry grew, I became especially drawn to the refinement and structure of European bridal hairstyling. I continued investing in my craft by learning from European bridal stylists and studying the techniques, foundations, and artistry that would eventually become an important part of the Yasrah Beauty experience.',
  'From there, the vision for Yasrah Beauty began to take shape—bringing together personalized makeup and elevated bridal hairstyling with an approach rooted in artistry, education, and individuality.',
  'As Yasrah Beauty continued to evolve, I decided to fully invest in my education and vision once again by pursuing clinical esthetics. This opened the door to a new passion for the science behind skin health and advanced treatments, and I fell in love with the way esthetics brings together science, education, and a holistic approach to beauty.',
  'Today, Yasrah Beauty is a reflection of that journey. It is a space where artistry, education, beauty, and individuality come together to create an experience that feels personal and intentional.',
  'Because I believe beauty is art. It is creativity. It is self-expression. But most importantly, you should never have to change who you are to feel beautiful. Beauty should enhance what is already there, celebrate what makes you uniquely you, and leave you feeling like the very best version of yourself.',
]

export default function MeetArtistPage() {
  return (
    <div className="cc-photo-page">
      <section className="cc-artist-hero">
        <div className="cc-wrap cc-split">
          <div className="cc-artist-headline">
            <p className="eyebrow text-ink/70">Meet the Artist</p>
            <h1 className="font-display cc-artist-title mt-4">Hi, I’m Nikeeta, the heart and soul behind Yasrah Beauty.</h1>
          </div>
          <EditorialPhoto file="artist-2.webp" alt="Portrait of Nikeeta" className="cc-artist-portrait" eager />
        </div>
      </section>
      <section className="cc-wrap cc-reading">{paragraphs.slice(0,4).map((text,i)=><p key={i} className="body-copy">{text}</p>)}</section>
      <section className="cc-artist-story">
        <div className="cc-wrap cc-split">
          <EditorialPhoto file="artist-1.webp" alt="Nikeeta styling a bride" className="cc-artist-work" />
          <div className="cc-reading">{paragraphs.slice(4,8).map((text,i)=><p key={i} className="body-copy">{text}</p>)}</div>
        </div>
      </section>
      <section className="cc-wrap cc-reading">{paragraphs.slice(8,10).map((text,i)=><p key={i} className="body-copy">{text}</p>)}</section>
      <section className="cc-artist-end">
        <div className="cc-wrap">
          <p className="font-display">{paragraphs[10]}</p>
          <Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link>
        </div>
      </section>
    </div>
  )
}
