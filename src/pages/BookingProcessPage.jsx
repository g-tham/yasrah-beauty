import Link from '../components/SiteLink'
import PageHero from '../components/PageHero'

const bridalSteps = [
  ['Inquire','Complete the online bridal intake form to share your date and service needs.'],
  ['Consult','Yasrah Beauty will reach out by email to arrange a virtual consultation, finalize your quote and review contract details.'],
  ['Secure Your Date','Receive and complete your Yasrah Beauty contract. Your date is secured once the signed contract and retainer are received.'],
  ['Final Details','Receive the final invoice, timeline and calendar information, and pay the non-refundable 25% retainer.'],
]

const clinicalSteps = [
  ['Discover','Discover our clinical esthetic services.'],
  ['Consult','If you are a first time client with Yasrah beauty, please book a virtual consultation to help us recommend and customize the right treatment plan for you.'],
  ['Book','Visit our booking site to find the services that fit you.'],
  ['Secure','Find an available date and time, fill out our online waiver and pay a 25% retainer fee to secure your appointment date.'],
]

const Steps = ({items}) => <div className="mt-8 grid gap-px bg-ink/10 md:grid-cols-2 lg:grid-cols-4">{items.map(([title,text],i)=><div key={title} className="bg-bone p-6 sm:p-8"><div className="text-[10px] uppercase tracking-[0.24em] text-ink/35">0{i+1}</div><h3 className="mt-5 font-display text-3xl">{title}</h3><p className="body-copy mt-4">{text}</p></div>)}</div>

export default function BookingProcessPage() {
  return <>
    <PageHero title="Our Booking Process" body="Luxury Bridal Booking Process and Clinical Esthetics Booking Process." />
    <section className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8">
      <h2 className="section-title">Luxury Bridal Booking Process</h2>
      <Steps items={bridalSteps} />
      <div className="mt-8"><Link to="/inquire" className="btn-dark w-full sm:w-auto">Start an Inquiry</Link></div>
    </section>
    <section className="bg-white/30"><div className="mx-auto max-w-7xl px-5 py-10 sm:py-14 lg:px-8"><h2 className="section-title">Clinical Esthetics Booking Process</h2><Steps items={clinicalSteps} /><div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link to="/services/clinical" className="btn-outline w-full sm:w-auto">Discover Clinical Esthetics</Link><Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link></div></div></section>
  </>
}
