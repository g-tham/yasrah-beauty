import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../client-care-photos.css'

const bridalSteps = [
  ['Inquire','Complete the online bridal intake form to share your date and service needs.'],
  ['Consult','Yasrah Beauty will reach out by email to arrange a virtual consultation, finalize your quote and review contract details.'],
  ['Secure Your Date','Receive and complete your Yasrah Beauty contract. Your date is secured once the signed contract and retainer are received.'],
  ['Final Details','Receive the final invoice, timeline and calendar information, and pay the non-refundable 25% retainer.'],
]

const clinicalSteps = [
  ['Discover','Discover our clinical esthetic services.'],
  ['Consult','If you are a first-time client with Yasrah Beauty, please book a virtual consultation to help us recommend and customize the right treatment plan for you.'],
  ['Book','Visit our booking site to find the services that suit your needs.'],
  ['Secure','Find an available date and time, fill out our online waiver and pay a 25% retainer fee to secure your appointment date.'],
]

const Steps = ({items}) => <ol className="cc-steps">{items.map(([title,text],i)=><li key={title} className="cc-step"><span className="cc-step-index font-display" aria-hidden="true">{String(i+1).padStart(2,'0')}</span><div><h3 className="font-display">{title}</h3><p className="body-copy mt-2">{text}</p></div></li>)}</ol>

export default function BookingProcessPage() {
  return <div className="cc-photo-page">
    <section className="cc-wrap cc-booking-title">
      <h1 className="cc-page-title font-display">Our Booking Process</h1>
      <p className="body-copy mt-4">Discover our booking process for luxury bridal services and clinical esthetics.</p>
    </section>
    <section className="cc-wrap cc-split cc-booking-section">
      <div className="cc-booking-collage">
        <EditorialPhoto file="booking-4.webp" alt="Wedding couple and bouquet" className="cc-booking-main" eager />
        <div className="cc-booking-side"><EditorialPhoto file="booking-3.webp" alt="Bride and groom celebrating" /><EditorialPhoto file="booking-1.webp" alt="Bridal shoes" /></div>
      </div>
      <div className="cc-booking-copy"><h2 className="cc-section-title font-display">Luxury Bridal Booking Process</h2><Steps items={bridalSteps}/><div className="cc-booking-actions"><Link to="/inquire" className="btn-dark w-full sm:w-auto">Start an Inquiry</Link></div></div>
    </section>
    <section className="cc-clinical-section"><div className="cc-wrap cc-split">
      <div className="cc-booking-copy"><h2 className="cc-section-title font-display">Clinical Esthetics Booking Process</h2><Steps items={clinicalSteps}/><div className="cc-booking-actions"><Link to="/services/clinical" className="btn-outline w-full sm:w-auto">Discover Clinical Esthetics</Link><Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link></div></div>
      <EditorialPhoto file="booking-2.webp" alt="Clinical esthetics treatment" className="cc-clinical-image" />
    </div></section>
  </div>
}
