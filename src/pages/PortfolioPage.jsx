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
    <section className="mx-auto max-w-7xl px-5 py-8 lg:px-8">
      <div className="flex justify-end gap-5 text-[10px] uppercase tracking-[0.22em] text-ink/50">
        <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer" className="transition hover:text-ink">Instagram</a>
        <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer" className="transition hover:text-ink">TikTok</a>
      </div>
    </section>
    {groups.map(([title,items],gi)=><section key={title} className={gi%2?'bg-smoke text-bone':''}><div className="mx-auto max-w-7xl px-5 py-12 sm:py-16 lg:px-8"><h2 className="font-display text-4xl sm:text-5xl">{title}</h2><div className="mt-8 grid gap-4 md:grid-cols-3">{items.map(n=><PlaceholderImage key={n} label={`Portfolio ${n}`} className="aspect-[4/5]" />)}</div></div></section>)}
    <section className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <div className="border-t border-ink/10 pt-10">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:items-center">
          <h3 className="font-display text-3xl sm:text-4xl">Follow our work.</h3>
          <div className="flex w-full gap-3 sm:w-auto">
            <a href="https://www.instagram.com/yasrahbeauty?gwpx=b3d3amhtejZ6bjBy" target="_blank" rel="noreferrer" className="btn-outline flex-1 sm:flex-none">Instagram</a>
            <a href="https://www.tiktok.com/@yasrahbeauty?_r=1&_t=ZS-9C3L80s8mua" target="_blank" rel="noreferrer" className="btn-outline flex-1 sm:flex-none">TikTok</a>
          </div>
        </div>
        <div className="mt-10 flex flex-col items-start justify-between gap-8 border-t border-ink/10 pt-10 sm:flex-row sm:items-center">
          <h3 className="font-display text-3xl sm:text-4xl">Ready to book?</h3>
          <Link to="/inquire" className="btn-dark w-full sm:w-auto">Inquire Now</Link>
        </div>
      </div>
    </section>
  </>
}
