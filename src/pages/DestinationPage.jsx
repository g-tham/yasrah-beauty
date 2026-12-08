import EditorialList from '../components/EditorialList'
import Link from '../components/SiteLink'
import PageHero from '../components/PageHero'
import LongFormChrome from '../components/LongFormChrome'

const Section=({title,children,dark=false})=><section data-editorial-section={title} className={`editorial-section relative overflow-hidden ${dark?'editorial-dark grain bg-smoke text-bone':''}`}><div className="relative z-10 mx-auto max-w-5xl px-5 py-10 sm:py-14 lg:px-8 lg:py-16"><div className="editorial-section-number" aria-hidden="true"/><h2 className="mt-3 font-display text-4xl sm:text-6xl">{title}</h2><div className={`mt-5 space-y-4 text-sm leading-7 sm:text-base ${dark?'text-bone/70':'text-ink/70'}`}>{children}</div></div></section>

export default function DestinationPage(){
  return <>
    <PageHero eyebrow="Destination Weddings" title="The Yasrah Destination Experience" body="Your destination may change. Your beauty experience doesn't have to." />
    <LongFormChrome label="Destination Weddings" />
    <div className="editorial-longform">
    <Section title="Your wedding may take you somewhere extraordinary.">
      <p>When it does, your beauty experience should feel just as intentional, personalized, and unforgettable.</p>
      <p>When you choose Yasrah Beauty for your destination wedding, you're not simply booking a destination hair and makeup artist. You're bringing a team you already know, trust, and feel comfortable with.</p>
      <p>A team that understands your vision, your features, your hair, your skin, your personal style, and how you want to feel when you look back at your wedding photographs years from now.</p>
      <p>Because when you're travelling somewhere new for one of the most meaningful celebrations of your life, there is something incredibly valuable about having familiar faces beside you.</p>
    </Section>
    <Section title="Why Bring Yasrah With You?" dark>
      <h3 className="font-display text-3xl text-bone">The Uncertainty</h3>
      <p>Destination weddings naturally come with a lot of unknowns. Your beauty team should not be one of them.</p>
      <p>Rather than arriving at your destination and hoping to find artists who understand your aesthetic, your features, your cultural beauty traditions, your expectations, or the level of artistry you desire, you can bring the people who already know you.</p>
      <EditorialList items={["We know what we created together at your Bridal Preview.", "We know what makes you feel beautiful.", "We understand weather changes and how that can affect overall function, finish and longevity", "We know your hair, texture, type and how it responds to styling.", "We understand your makeup preferences, skin needs, and desired finish.", "We understand the aesthetic you're creating for your wedding."]} />
      <p className="font-display text-2xl text-bone">And most importantly, we understand you.</p>
      <h3 className="pt-5 font-display text-3xl text-bone">Trust</h3>
      <p>You can settle into your wedding morning knowing the people helping you get ready are people you've already connected with, planned with, laughed with, and trusted with one of the most photographed days of your life.</p>
    </Section>
    <Section title="We Are Beauty Rooted in Education">
      <p>At Yasrah Beauty, our artistry is built on more than trends or techniques. It is rooted in education, fundamentals, theory, and an understanding of why beauty works the way it does.</p>
      <p>Our approach draws from foundational knowledge in:</p>
      <EditorialList variant="grid" items={["Makeup fundamentals", "Colour theory", "Skin preparation", "Skin analysis", "Undertones", "Complexion matching", "Facial structure", "Proportion", "Texture", "Dimension", "Light", "Photography", "Product compatibility", "Long-wear techniques", "Hair structure", "Hair texture", "Hair density", "Styling foundation", "Volume", "Support", "Movement", "Longevity"]} />
      <p>This foundation allows us to create beauty that is not only visually beautiful, but intentionally designed for you, your wedding, and your environment.</p>
      <p>And that becomes even more important when your wedding takes place somewhere different from home.</p>
    </Section>
    <Section title="Your Destination Changes the Way Beauty Performs" dark>
      <p>Every destination has its own environment.</p>
      <p>Humidity. Heat. Dryness. Moisture. Coastal air. Sun exposure. Temperature changes. Outdoor ceremonies. Long wedding days. Resort environments. Mountain climates. Tropical destinations.</p>
      <p>These conditions can affect both skin and hair in ways that aren't always predictable.</p>
      <p>Humidity can influence texture, shine, foundation wear, and hair movement. Heat can affect skin, complexion products, and longevity. Dry climates can change the way skin holds hydration and how makeup sits on the surface. Moisture in the air can influence hair texture, volume, shape, and hold.</p>
      <p>This is where education and experience matter.</p>
      <p>We don't believe in taking one formula and applying it identically everywhere.</p>
      <p>Instead, we consider the destination, climate, weather, skin, hair, venue, photography, timeline, lighting, and overall wedding aesthetic when developing your beauty plan.</p>
      <p>Your makeup application can be thoughtfully adapted through skin preparation, product selection, complexion techniques, layering, setting, texture management, and long-wear application.</p>
      <p>Your hairstyle can be adapted through hair preparation, foundational techniques, product selection, structure, support, volume, texture management, and styling methods designed to help maintain the integrity of your look throughout the celebration.</p>
      <p>The goal isn't simply to create a beautiful look when you leave the chair.</p>
      <div className="editorial-pullquote editorial-pullquote-dark"><p>The goal is to create beauty that is thoughtfully prepared for the experience ahead.</p></div>
    </Section>
    <Section title="Your Beauty, Your Way">
      <p>Your features will always be at the centre of our artistry.</p>
      <p>We don't believe destination beauty should mean changing who you are to fit a particular aesthetic.</p>
      <p>Whether your vision is refined and timeless, soft and romantic, editorial and elevated, glamorous and luxurious, culturally traditional, or a modern interpretation of your heritage, our approach begins with understanding what makes you feel like yourself.</p>
      <p>We consider your:</p>
      <EditorialList variant="grid" items={["Facial structure", "Skin type and needs", "Natural features", "Hair texture and density", "Personal style", "Wedding aesthetic", "Dress and accessories", "Cultural traditions", "Photography and lighting", "Destination and climate", "Wedding-day timeline"]} />
      <p>Everything works together to create a cohesive beauty experience that feels intentional, personalized, and completely yours.</p>
    </Section>
    <Section title="More Than the Beauty Its the Memories" dark>
      <p>We believe your wedding morning should feel just as beautiful as the finished result.</p>
      <p>There will be the excitement of your welcome celebration.</p><p>The laughter while everyone gets ready.</p><p>The quiet moments before you put on your dress.</p><p>The anticipation before you walk down the aisle.</p><p>The final touch-up before you leave.</p><p>The photographs.</p><p>The unexpected moments.</p><p>The memories you never could have planned.</p>
      <p>We get to share those moments with you.</p><p>And that is something we don't take lightly.</p>
      <p>Years from now, you may not remember every detail of your wedding morning—but you'll remember how you felt.</p><p>You'll remember who was there.</p><p>You'll remember the people who helped calm your nerves, make you laugh, fix the little things, and remind you to take a moment and actually enjoy what was happening around you.</p><p>We want Yasrah Beauty to be part of those memories.</p><p>Not simply the team who created your hair and makeup, but the people you are grateful you brought with you.</p>
    </Section>
    <Section title="The Destination Experience">
      <p>Your Yasrah Destination Experience is designed to provide continuity from your initial planning through your wedding celebrations.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="surface p-6"><h3 className="font-display text-2xl text-ink">Bridal Hair & Makeup Preview</h3><p className="body-copy mt-3">Refine your vision, explore your options, and perfect the details before your destination wedding.</p></div>
        <div className="surface p-6"><h3 className="font-display text-2xl text-ink">Welcome Party or Pre-Wedding Celebration</h3><p className="body-copy mt-3">Begin your destination celebrations feeling polished, confident, and completely yourself.</p></div>
        <div className="surface p-6"><h3 className="font-display text-2xl text-ink">Wedding Day Bridal Hair & Makeup & Reception Look Change</h3><p className="body-copy mt-3">A fully personalized bridal beauty experience created around your features, vision, timeline, environment, and photography.</p></div>
        <div className="surface p-6"><h3 className="font-display text-2xl text-ink">Additional Wedding Services</h3><p className="body-copy mt-3">extension installation, pinning, setting, dressing, non bridal services hair and makeup, touch up kits and lashes, content creation for all days.</p></div>
      </div>
      <h3 className="pt-5 font-display text-3xl">Wedding Party & Guest Artistry</h3><p>Extend the Yasrah experience to the people closest to you. Additional hair and makeup services are available at $330 per person, allowing your bridal party and guests to experience the same elevated, personalized artistry throughout your celebration.</p>
      <h3 className="pt-5 font-display text-3xl">Pricing: The Yasrah Destination Experience</h3><p>Designed for the bride who wants to bring the artistry, expertise, and people she already trusts wherever her celebration takes her.</p><p className="font-display text-3xl">Destination experiences begin at $1,200 CAD.</p>
      <p>Throughout the experience, your beauty plan is thoughtfully considered around your destination, climate, skin, hair, wedding aesthetic, photography, timeline, and overall vision.</p>
    </Section>
    <Section title="Traveling With Yasrah" dark>
      <p>Bringing your dedicated Yasrah Beauty team to your destination requires travel accommodations for each artist.</p>
      <p className="font-display text-2xl text-bone">Did you know Yasrah Beauty works with an inhouse travel agent? Inquire for more info!</p>
      <p>Destination travel accommodations include:</p>
      <EditorialList items={["Round-trip flights for artist(s)", "Hotel accommodations for the duration of the event schedule", "Transportation between the airport, accommodations, and wedding venues", "Applicable professional kit and luggage fees required to transport professional beauty equipment (flights etc.)"]} />
      <p>Travel requirements are customized according to your destination, event schedule, and number of artists required.</p>
    </Section>
    <Section title="Wherever Your Love Story Takes You">
      <p>We have had the pleasure of travelling for our brides to Hawaii, Texas, Mexico, and throughout British Columbia, with Europe and beyond on the horizon.</p>
      <p>From tropical celebrations and luxury resorts to intimate escapes and destination weddings across the world, we are honoured to bring the Yasrah experience wherever your love story takes you.</p>
      <p>If your destination is somewhere we haven't been yet, we'd love for you to make it part of our next chapter.</p>
      <h3 className="pt-6 font-display text-3xl">Your destination may change. Your beauty experience doesn't have to.</h3>
      <p>Bring your vision.<br/>Bring your people.<br/>Bring the moments you'll remember forever.</p>
      <Link to="/inquire" className="btn-dark mt-6 w-full sm:w-auto">Inquire Now</Link>
    </Section>
    </div>
  </>
}
