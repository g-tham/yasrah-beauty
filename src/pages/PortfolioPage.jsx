import {useEffect,useRef,useState} from 'react'
import Link from '../components/SiteLink'
import SocialLinks from '../components/SocialLinks'
import './home-portfolio-editorial.css'

const media = id => `${import.meta.env.BASE_URL}images/portfolio/${id}.jpg`
const groups=[
 ['bridal','Luxury Bridal',[39,22,95,84,118,75,103,58,61,69,78,79,80,90,93,101,102,108,109]],
 ['makeup','Makeup Inspiration',[35,31,41,72,45,76,11,1,2,3,5,6,8,12,14,17,21,23,25,32,36,38,47,54,60,62,66,83,86,91,96,97,98,99,105,107,114,119]],
 ['hair','Hair Inspiration',[13,56,34,85,55,70,9,16,4,7,24,26,28,29,37,42,44,48,49,59,63,64,65,67,68,73,74,81,82,87,89,94,104,110,111,113,116]]
].map(([key,title,nums])=>({key,title,ids:nums.map(n=>'P'+String(n).padStart(2,'0'))}))
function DestinationBackground(){
 const ref=useRef(null)
 useEffect(()=>{
   const video=ref.current
   if(!video)return
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)')
   let visible=false
   const sync=()=>{if(visible&&!reduced.matches&&!document.hidden){video.muted=true;video.play().catch(()=>{})}else video.pause()}
   let observer
   if('IntersectionObserver' in window){observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:.15});observer.observe(video)}else{visible=true;sync()}
   reduced.addEventListener?.('change',sync)
   document.addEventListener('visibilitychange',sync)
   return ()=>{observer?.disconnect();reduced.removeEventListener?.('change',sync);document.removeEventListener('visibilitychange',sync);video.pause()}
 },[])
 return <video ref={ref} className="yp-destination-water" muted loop playsInline preload="none" poster={`${import.meta.env.BASE_URL}editorial/destination-beach.jpg`} src={`${import.meta.env.BASE_URL}editorial/destination-beach.mp4`} aria-hidden="true" tabIndex={-1}/>
}
function Spotlight({group,number,onView}){
 const [active,setActive]=useState(1)
 const rail=useRef(null)
 const preferred=()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'
 function move(index,behavior=preferred()){
   const node=rail.current, slide=node?.children[index]
   if(!slide)return
   node.scrollTo({left:slide.offsetLeft+(slide.offsetWidth-node.clientWidth)/2,behavior})
   setActive(index)
 }
 useEffect(()=>{move(1,'instant')},[])
 function onScroll(){
   const node=rail.current;if(!node)return
   const center=node.scrollLeft+node.clientWidth/2
   let nearest=0,distance=Infinity
   Array.from(node.children).forEach((el,i)=>{const d=Math.abs(el.offsetLeft+el.offsetWidth/2-center);if(d<distance){distance=d;nearest=i}})
   setActive(nearest)
 }
 return <section id={group.key} className={`yp-group ${number%2?'yp-dark':'yp-light'}`} aria-label={group.title}>
  <div className="yp-head"><div><p className="eyebrow">{String(number).padStart(2,'0')} / The portfolio</p><h2>{group.title}</h2></div><div className="yp-controls"><span>{String(active+1).padStart(2,'0')} / {String(group.ids.length).padStart(2,'0')}</span><button type="button" disabled={active===0} aria-label="Previous photograph" onClick={()=>move(active-1)}>←</button><button type="button" disabled={active===group.ids.length-1} aria-label="Next photograph" onClick={()=>move(active+1)}>→</button></div></div>
  <div className="yp-rail" ref={rail} onScroll={onScroll} tabIndex={0} aria-label={group.title+' carousel'} onKeyDown={e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(Math.max(0,Math.min(group.ids.length-1,active+(e.key==='ArrowRight'?1:-1))))}}}>
  {group.ids.map((id,i)=><button key={id} type="button" className={`yp-slide ${i===active?'is-active':''}${id==='P79'?' yp-slide-bridal-crop':''}${['P22','P17','P105','P34','P89','P104'].includes(id)?' yp-slide-approved-crop':''}`} aria-label={`View ${group.title} photograph ${i+1}`} onClick={()=>i===active?onView(id,group.title):move(i)}><img src={media(id)} alt={`${group.title} photograph ${i+1}`} loading={i<3?'eager':'lazy'} decoding="async"/></button>)}
  </div><div className="yp-progress" aria-hidden="true"><i style={{width:`${100*(active+1)/group.ids.length}%`}}/></div>
 </section>
}
export default function PortfolioPage(){
 const dialog=useRef(null);const [view,setView]=useState(null)
 function onView(id,title){setView({id,title});dialog.current.showModal()}
 return <div className="yp-page"><section className="yp-intro"><p className="eyebrow">The Yasrah portfolio</p><h1>Our Work</h1><p>A celebration of beauty, individuality and artistry.</p></section>
 <section className="yp-social-edit" aria-labelledby="ys-social-title"><div className="yp-social-inner"><p className="eyebrow">Beyond the Portfolio</p><h2 id="ys-social-title">The Social Edit</h2><p>Behind the scenes, bridal artistry and more.</p><SocialLinks variant="feature"/><p className="ys-social-handle">@yasrahbeauty</p></div></section>
 <nav className="yp-tabs" aria-label="Portfolio categories"><a href="#bridal">Luxury Bridal</a><a href="#makeup">Makeup</a><a href="#hair">Hair</a></nav>
 <Spotlight group={groups[0]} number={1} onView={onView}/>
 <section className="yp-destination yp-destination-cinematic"><DestinationBackground/><img src={media('P100')} alt="Destination wedding photography" loading="lazy" decoding="async"/><div><p className="eyebrow">Destination Weddings</p><h2>Love, wherever it takes you.</h2><p>Explore the Yasrah destination experience.</p><Link to="/services/destination" className="editorial-link">Destination Weddings</Link></div></section>
 <Spotlight group={groups[1]} number={2} onView={onView}/><Spotlight group={groups[2]} number={3} onView={onView}/>
 <section className="yh-cta"><h2>Ready to get started?</h2><Link to="/inquire" className="btn-dark">Inquire Now</Link></section>
 <dialog className="yp-lightbox" ref={dialog} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}} onClose={()=>setView(null)}><button type="button" aria-label="Close enlarged photograph" onClick={()=>dialog.current.close()}>×</button>{view&&<img src={media(view.id)} alt={view.title+' enlarged photograph'}/>}</dialog></div>
}
