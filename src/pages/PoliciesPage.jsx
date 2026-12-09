import Link from '../components/SiteLink'
import EditorialPhoto from '../components/EditorialPhoto'
import '../client-care-photos.css'

const Section = ({title,children}) => <section className="cc-policy-block"><h2 className="cc-section-title font-display">{title}</h2><div className="mt-5 space-y-5">{children}</div></section>
const P = ({children}) => <p className="body-copy max-w-4xl">{children}</p>

export default function PoliciesPage() {
  return <>
    <section className="cc-wrap cc-split cc-policy-hero"><div><h1 className="cc-page-title font-display">Policies</h1><p className="body-copy mt-5">These are a few policies that you will find in your Yasrah Beauty bridal contract. These are in place to protect Yasrah Beauty and our artists. If you have any questions or concerns, please feel free to reach out.</p></div><EditorialPhoto file="policy-2.webp" alt="Wedding stationery and rings" eager /></section>
    <div className="cc-wrap cc-policy-content">
      <Section title="Booking Policy">
        <div className="cc-policy-booking"><div className="cc-policy-paragraphs"><P>Your date is reserved exclusively for you once a 25% non-refundable retainer has been received. Until the retainer and signed agreement are completed, your date and requested services remain available to other clients. The retainer fee is non-refundable and non-transferable. The retainer amount will always be applied towards the client’s final total amount. The remaining total must be paid 14 days prior to the start date of your event.</P>
        <P>If your event is less than 3 months (90 days) away at the time of booking, 100% of payment is due upon signing your final contract.</P>
        <P>Your final service details, including the number of people receiving services and the wedding-day timeline, should be confirmed prior to your event. We ensure careful planning with each booking to ensure your morning feels calm, organized, and seamless.</P>
        <P>Any additions or changes to services after booking are subject to availability and will result in additional fees. Last-minute services cannot be guaranteed and will only be accommodated when time and staffing allow.</P>
        <P>We reserve the right to decline additional services or changes that may affect the agreed-upon timeline or the quality of service provided.</P>
        </div><EditorialPhoto file="policy-1.webp" alt="Wedding couple cutting their cake" /></div>
        <div className="mt-8 border-l border-ink/20 pl-5 cc-policy-late"><h3 className="font-display text-3xl">Late Appointments</h3><P>If a client does not attend their scheduled appointment, the full agreed-upon service amount remains due. Yasrah Beauty reserves the right to decline or shorten a service when a client arrives late and the delay would interfere with appointments or services scheduled immediately afterward. This policy helps us respect the time reserved for each client and maintain a smooth experience throughout the day.</P></div>
      </Section>

      <Section title="Cancellation Policy">
        <P>At Yasrah Beauty, we value our clients and the time dedicated to preparing for each appointment and event. To ensure availability and protect the time reserved exclusively for each client, the following cancellation and booking policies apply to all services.</P>
        <div className="cc-policy-cards">
          <div className="cc-policy-card"><h3 className="font-display text-3xl">Wedding Services</h3><P>Once a wedding service contract has been signed, the booking arrangement is considered final and cannot be changed.</P><P>Wedding service cancellations, for any reason whatsoever, must be made at least 90 days (3 months) prior to the client’s reserved date. If any wedding services are cancelled with less than 90 days’ notice, the client remains responsible for 100% of the total service amount stated in the signed contract, regardless of the reason for cancellation.</P></div>
          <div className="cc-policy-card"><h3 className="font-display text-3xl">Individual Services</h3><P>Individual services must be cancelled or rescheduled at least 14 days prior to the scheduled appointment date. Cancellations or rescheduling requests made with less than 14 days’ notice will result in 100% of the service payment being due.</P></div>
          <div className="cc-policy-card"><h3 className="font-display text-3xl">Short-Notice Bookings</h3><P>Bookings made with less than 90 days’ notice are considered short-notice bookings.</P><P>For short-notice wedding or contracted services, 100% of the total contracted service amount is due at the time the contract is signed. Once a short-notice booking has been confirmed and the contract has been signed, if any services are cancelled for any reason whatsoever, the client remains responsible for 100% of the total amount outlined in the contract.</P></div>
        </div>
        <P>Cancellations made within 89 days of a bridal booking or within 14 days of a non-bridal event are subject to payment of the full agreed-upon amount, including any changes or reductions to the final number of services. Cancellations made outside of these notice periods will not incur additional fees or penalties. Any outstanding balance that remains unpaid may result in legal action through Small Claims Court.</P>
      </Section>

      <Section title="Incomplete Invoice">
        <P>The final balance is due 14 days prior to your scheduled service date. The client(s) whose name(s) appear on the contract are responsible for the full balance and all payments associated with the booking. Any outstanding balance not paid by the time the stylist or artist departs the service location will be subject to a $100 late fee for each day past the service date. If payment has not been completed by the end of the wedding, event, or appointment day, a 7-day notice will be issued requiring the outstanding balance to be paid by the specified deadline; failure to do so may result in the account being sent to collections. For any last-minute services or additions verbally agreed upon on the day of the service, the contract holder (bride/client) is responsible for ensuring they understand and agree to all applicable Yasrah Beauty policies.</P>
      </Section>

      <section className="cc-policy-end bg-smoke text-bone">
        <div className="space-y-5">
          <p className="text-sm leading-7 text-bone/75">When requesting or confirming a service, all verbal communication, email, text message, or direct message (DM) confirmations are considered valid forms of agreement to your booking and the applicable Yasrah Beauty policies.</p>
          <p className="text-sm leading-7 text-bone/75">We kindly ask that every client take the time to read and understand our policies before requesting or confirming a service. By moving forward with a booking, you acknowledge that you have read, understood, and agreed to the policies outlined by Yasrah Beauty, including our cancellation, rescheduling, payment, and booking terms.</p>
          <p className="text-sm leading-7 text-bone/75">Our policies are in place to protect the time, preparation, and care dedicated to each client and to ensure we can continue providing the elevated, personalized experience Yasrah Beauty is committed to.</p>
          <p className="font-display text-2xl">We appreciate your understanding, trust, and respect for the time reserved especially for you.</p>
        </div>
      </section>

      <div className="mt-10"><Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link></div>
    </div>
  </>
}
