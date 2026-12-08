import { useState } from 'react'
import PageHero from '../components/PageHero'

const inputClass="mt-2 w-full border border-ink/20 bg-transparent px-4 py-3 normal-case tracking-normal outline-none focus:border-ink"
const Label=({children,label})=><label className="text-xs uppercase tracking-[0.14em]">{label}{children}</label>

export default function InquiryPage(){
  const [sent,setSent]=useState(false)
  const submit=e=>{e.preventDefault();setSent(true)}
  return <>
    {!sent && <PageHero title="Start an inquiry" body="Tell us a little about what you’re looking for." />}
    <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20 lg:px-8">
      {sent ? <div className="surface p-7 text-center sm:p-10"><h2 className="font-display text-4xl">Thank you.</h2><p className="body-copy mt-4">Demo submitted — this form does not send data anywhere yet.</p></div> :
      <form onSubmit={submit} className="grid gap-5 sm:gap-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="First and Last name"><input required className={inputClass}/></Label>
          <Label label="Phone number"><input required type="tel" className={inputClass}/></Label>
        </div>
        <Label label="Email"><input required type="email" className={inputClass}/></Label>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="Type of event(s)"><input className={inputClass}/></Label>
          <Label label="Date of event"><input type="date" className={inputClass}/></Label>
        </div>
        <Label label="If you have multiple event days please list them below"><textarea rows="3" className={inputClass}/></Label>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="Getting ready location"><input className={inputClass}/></Label>
          <Label label="Location of event"><input className={inputClass}/></Label>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="Number of non bridal makeup and hair services"><input type="number" min="0" className={inputClass}/></Label>
          <Label label="Number of bridal makeup and hair services"><input type="number" min="0" className={inputClass}/></Label>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="Are you receiving both hair and makeup services?"><select className={inputClass}><option value="">Select</option><option>Yes</option><option>No</option></select></Label>
          <Label label="Who are you inquiring for"><input className={inputClass}/></Label>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="Social media"><input className={inputClass}/></Label>
          <Label label="How did you hear about us"><input className={inputClass}/></Label>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Label label="What city is your event taking place in"><input className={inputClass}/></Label>
          <Label label="Would you like to be added to our 2028 waitlist?"><select className={inputClass}><option value="">Select</option><option>Yes</option><option>No</option></select></Label>
        </div>
        <button className="btn-dark w-full sm:w-fit" type="submit">Submit Inquiry</button>
        <p className="text-xs leading-5 text-ink/45">Preview only — submissions are not being sent yet.</p>
      </form>}
    </section>
  </>
}
