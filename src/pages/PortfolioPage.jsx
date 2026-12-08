import Link from '../components/SiteLink'
import PageHero from '../components/PageHero'
import PlaceholderImage from '../components/PlaceholderImage'

const groups = [
  ['Bridal Makeup & Hair inspiration',[1,2,3]],
  ['Non Bridal inspiration',[4,5,6]],
  ['Hair Inspiration',[7,8,9]],
]

export default function PortfolioPage(){
  return <>
    <PageHero title="Our Work" />
    <section className="mx-auto max-w-7xl px-5 py-8 text-right lg:px-8"><span className="text-[10px] uppercase tracking-[0.22em] text-ink/50">@yasrahbeauty</span></section>
    {groups.map(([title,items],gi)=><section key={title} className={gi%2?'bg-smoke text-bone':''}><div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8"><h2 className="font-display text-4xl sm:text-5xl">{title}</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{items.map(n=><PlaceholderImage key={n} label={`Portfolio ${n}`} className="aspect-[4/5]" />)}</div></div></section>)}
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8"><div className="flex flex-col items-start justify-between gap-8 border-t border-ink/10 pt-10 sm:flex-row sm:items-center"><h3 className="font-display text-3xl sm:text-4xl">Ready to book?</h3><Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link></div></section>
  </>
}
