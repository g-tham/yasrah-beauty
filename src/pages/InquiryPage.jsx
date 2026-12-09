import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import EditorialPhoto from '../components/EditorialPhoto'
import '../editorial-photos.css'
import Icon from '../components/Icon'

const storageKey = 'yasrah-inquiry-v1'
const inputClass = 'inquiry-input'
const steps = [
  { title: 'About you', subtitle: 'Let’s start with your contact details.' },
  { title: 'Your event', subtitle: 'Tell us what you’re envisioning.' },
  { title: 'The details', subtitle: 'A few final details to help us understand your inquiry.' },
]
const services = ['Bridal Hair & Makeup','Non-Bridal Hair & Makeup','Clinical Esthetics','Destination Bridal','South Asian Bridal','Other / Not sure yet']
const fieldGroups = [
  [
    ['name','First and last name','text',true,'name'],
    ['phone','Phone number','tel',true,'tel'],
    ['email','Email','email',true,'email'],
  ],
  [
    ['service','Service of interest','service'],
    ['event','Type of event(s)','text'],
    ['date','Date of event','date'],
    ['days','If you have multiple event days, please list them below.','textarea'],
    ['readyLocation','Getting-ready location','text'],
    ['eventLocation','Location of event','text'],
    ['city','Which city is your event taking place in?','text'],
  ],
  [
    ['nonBridal','Number of non-bridal makeup and hair services','number'],
    ['bridal','Number of bridal makeup and hair services','number'],
    ['both','Are you receiving both hair and makeup services?','yesno'],
    ['who','Who are you inquiring on behalf of?','text'],
    ['social','Social media','text'],
    ['referral','How did you hear about us?','text'],
    ['waitlist','Would you like to be added to our 2028 waitlist?','yesno'],
  ],
]

function readDraft() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null')
    if (saved && typeof saved.values === 'object' && saved.values) return {
      values: saved.values, step: Number.isInteger(saved.step) ? Math.min(2, Math.max(0, saved.step)) : 0,
    }
  } catch {}
  return { values: {}, step: 0 }
}
function saveDraft(values, step) {
  try { sessionStorage.setItem(storageKey, JSON.stringify({ values, step })) } catch {}
}
function clearDraft() { try { sessionStorage.removeItem(storageKey) } catch {} }

function Field({ field, value, update }) {
  const [key, label, type, required, autoComplete] = field
  const props = { id: `inquiry-${key}`, name: key, value: value || '', className: inputClass, required, autoComplete, onChange: e => update(key, e.target.value) }
  const fullWidth = ['textarea','email'].includes(type) || key === 'service'
  return (
    <div className={fullWidth ? 'sm:col-span-2' : ''}>
      <label htmlFor={props.id} className="inquiry-label">{label}{required && <span aria-hidden="true"> *</span>}</label>
      {type === 'textarea' ? <textarea {...props} rows={3} /> :
       type === 'yesno' || type === 'service' ? <select {...props}><option value="">Select</option>{(type === 'service' ? services : ['Yes','No']).map(option => <option key={option}>{option}</option>)}</select> :
       <input {...props} type={type} min={type === 'number' ? 0 : undefined} />}
    </div>
  )
}

export default function InquiryPage() {
  const { search } = useLocation()
  const params = new URLSearchParams(search)
  const service = services.find(s => s === params.get('service'))
  const packageName = params.get('package')
  const [draft, setDraft] = useState(() => {
    const saved = readDraft()
    return { step: saved.step, values: { ...saved.values, ...(service ? { service, ...(service !== saved.values.service ? { package: '' } : {}) } : {}), ...(packageName ? { package: packageName } : {}) } }
  })
  const [sent, setSent] = useState(false)
  const heading = useRef(null)
  const { step, values } = draft
  const update = (key, value) => setDraft(d => ({ ...d, values: { ...d.values, [key]: value } }))
  useEffect(() => { if (!sent) saveDraft(values, step) }, [values, step, sent])
  const goTo = next => {
    setDraft(d => ({ ...d, step: next }))
    requestAnimationFrame(() => { heading.current?.focus({ preventScroll: true }); heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' }) })
  }
  const submit = e => {
    e.preventDefault()
    if (step < steps.length - 1) { goTo(step + 1); return }
    // Preserve the existing demo submission behavior until a real endpoint is supplied.
    clearDraft()
    setSent(true)
    window.scrollTo({ top: 0, behavior: 'instant' })
  }
  const restart = () => {
    clearDraft()
    setDraft({ step: 0, values: service ? { service } : {} })
    setSent(false)
  }
  return <>
    <section className={sent ? "mx-auto max-w-5xl px-5 py-10 sm:py-16 lg:px-8" : "photo-section photo-inquiry"}>
      {!sent && <><div className="photo-inquiry-images">
        <EditorialPhoto file="inquiry-bride.webp" alt="Bride getting ready for her wedding" className="photo-inquiry-main" eager />
        <EditorialPhoto file="inquiry-shoes.webp" alt="Bridal shoes beneath a veil" className="photo-inquiry-inset" />
      </div><div className="photo-inquiry-title"><h1 className="section-title">Start an inquiry</h1><p className="body-copy mt-4">Tell us a little about what you’re looking for.</p></div></>}
      {sent ? <div className="surface p-7 text-center sm:p-10"><Icon name="check" className="mx-auto mb-5 h-9 w-9" /><h2 className="font-display text-4xl">Thank you.</h2><p className="body-copy mt-4">Demo submitted — this form does not send data anywhere yet.</p><button type="button" className="btn-outline mt-7" onClick={restart}>Start another inquiry<Icon className="link-arrow" /></button></div> :
      <div className="inquiry-shell">
        <ol aria-label="Inquiry progress" className="inquiry-steps">
          {steps.map((item, index) => <li key={item.title} className={`inquiry-step ${index <= step ? 'is-filled' : ''}`} aria-current={index === step ? 'step' : undefined}>
            <span className="step-number">{index < step ? <Icon name="check" /> : String(index + 1).padStart(2,'0')}</span><span>{item.title}</span>
          </li>)}
        </ol>
        <div className="inquiry-form-body">
          <div ref={heading} tabIndex={-1} className="inquiry-heading">
            <p className="eyebrow text-ink/50">Step {step + 1} of {steps.length}</p>
            <h2 className="mt-2 font-display text-4xl sm:text-5xl">{steps[step].title}</h2>
            <p className="body-copy mt-3">{steps[step].subtitle}</p>
          </div>
          {values.package && <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-y border-ink/15 py-3 text-xs"><span>Selected package: <strong>{values.package}</strong></span><button className="underline underline-offset-4" type="button" onClick={() => update('package','')}>Remove</button></div>}
          <form onSubmit={submit}>
            <div key={step} className="tab-panel mt-7 grid gap-5 sm:grid-cols-2 sm:gap-6">
              {fieldGroups[step].map(field => <Field key={field[0]} field={field} value={values[field[0]]} update={update} />)}
            </div>
            <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-6">
              {step > 0 ? <button type="button" className="btn-outline" onClick={() => goTo(step - 1)}><Icon name="arrow-left"/>Back</button> : <span className="text-xs text-ink/60">* Required fields</span>}
              <button className="btn-dark" type="submit">{step === steps.length - 1 ? 'Submit Inquiry' : 'Continue'}<Icon className="link-arrow" /></button>
            </div>
            <p className="mt-6 text-xs leading-5 text-ink/60">Your draft stays in this browser tab until submitted or cleared. Preview only — submissions are not being sent yet.</p>
            <button type="button" className="mt-3 text-xs text-ink/65 underline underline-offset-4" onClick={restart}>Clear draft</button>
          </form>
        </div>
      </div>}
    </section>
  </>
}
