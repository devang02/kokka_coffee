import {useEffect, useState} from 'react'
import {motion, useReducedMotion} from 'framer-motion'
import {Arc, Arrow, Logo} from './components/Brand'
import {Gallery} from './components/Gallery'
import {useContent} from './content'
const sections = [['home','Home'],['story','Our Story'],['rooftop','The Rooftop'],['gallery','Gallery'],['visit','Visit Us']] as const
function safeUrl(value:string) { try {const u=new URL(value);return u.protocol==='https:'?u.href:''}catch{return ''} }
function Header() {
 const [open,setOpen] = useState(false)
 const [section,setSection] = useState('home')
 useEffect(()=>{
  const observer=new IntersectionObserver(entries=>{const hit=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];if(hit)setSection(hit.target.id)},{rootMargin:'-20% 0px -50% 0px',threshold:0})
  sections.forEach(([id])=>{const el=document.getElementById(id);if(el)observer.observe(el)})
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{const close=(e:KeyboardEvent)=>{if(e.key==='Escape')setOpen(false)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[])
 return <header className="site-header"><div className="header-inner wrap">
  <a className="home-link" href="#home" aria-label="Kokka Coffee home" onClick={()=>setOpen(false)}><Logo/></a>
  <button className="nav-toggle" aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open} aria-controls="main-navigation" onClick={()=>setOpen(!open)}><span/><span/></button>
  <nav id="main-navigation" className={open?'navigation open':'navigation'} aria-label="Main navigation">
   {sections.map(([id,label])=><a key={id} href={'#'+id} aria-current={section===id?'location':undefined} onClick={()=>setOpen(false)}>{label}</a>)}
  </nav>
  <a className="header-cta" href="#visit">Plan your visit <Arrow/></a>
 </div></header>
}
const features=[['01','Specialty coffee','A focus on the craft of coffee.'],['02','Rooftop ambience','Above the everyday, close to the sky.'],['03','Reading corner','A quiet place to settle into a book.'],['04','Thoughtful spaces','Warm materials and room to stay.']]
export default function App(){
 const content=useContent()
 const reduce=useReducedMotion()
 const [night,setNight]=useState(false)
 return <>
 <a href="#main" className="skip-link">Skip to content</a>
 <Header/>
 <main id="main">
  <section id="home" className="hero">
   <div className="hero-image"><img src="/images/rooftop-interior-01.webp" alt="Kokka Coffee's airy sixth-floor rooftop concept with a woven canopy and signature arc" fetchPriority="high"/><div className="hero-image-shade"/></div>
   <div className="hero-content wrap">
    <motion.div className="hero-copy" initial={reduce?false:{opacity:0,y:18}} animate={{opacity:1,y:0}} transition={{duration:.75,ease:'easeOut'}}>
      <p className="eyebrow">A rooftop coffee house</p><h1>{content.heroTitle}</h1><p className="hero-subtitle">{content.heroSubtitle}</p>
      <a href="#rooftop" className="button button-light">Discover the rooftop <Arrow/></a>
    </motion.div>
   </div>
   <Arc className="hero-arc"/>
   <div className="hero-note"><span>THE KOKKA ROOFTOP</span></div>
  </section>
  <div className="features wrap">
   {features.map(([n,h,b])=><div className="feature" key={n}><span className="feature-symbol" aria-hidden="true">{n==='01'?'✦':n==='02'?'◠':n==='03'?'◇':'✧'}</span><div><h3>{h}</h3><p>{b}</p></div></div>)}
  </div>
  <section className="story section-space" id="story"><div className="wrap story-layout">
   <div className="story-image"><img loading="lazy" src="/images/collection.webp" alt="Approved Kokka signature arc collection with ceramic coffee cups, takeaway packaging and glassware"/><div className="image-tag">THE KOKKA COLLECTION</div></div>
   <div className="story-copy"><p className="eyebrow">Our story</p><h2>{content.storyTitle}</h2><p>{content.storyBody}</p><div className="story-rule"/><a href="#rooftop" className="text-link">Explore our space <Arrow/></a><Arc className="story-arc"/></div>
  </div></section>
  <section className="rooftop" id="rooftop">
   <div className="wrap rooftop-heading"><div><p className="eyebrow">The rooftop at Kokka</p><h2>{content.rooftopTitle}</h2></div><p>{content.rooftopBody}</p></div>
   <div className="wrap rooftop-view"><div className="rooftop-photo">
    <img key={night?'night':'day'} src={'/images/'+(night?'entrance-night':'entrance-day')+'.webp'} alt={night?'Kokka rooftop entrance illuminated in the evening':'Kokka rooftop entrance during daylight'} loading="lazy"/>
    <div className="viewbar"><span>{night?'Evening at Kokka':'Daylight at Kokka'}</span><div className="day-toggle" aria-label="Rooftop appearance"><button aria-pressed={!night} onClick={()=>setNight(false)}>Day</button><button aria-pressed={night} onClick={()=>setNight(true)}>Night</button></div></div>
   </div></div>
   <Arc className="rooftop-arc"/>
  </section>
  <Gallery />
  <section className="visit" id="visit"><div className="wrap visit-layout"><div><p className="eyebrow">Visit Kokka</p><h2>{content.visitTitle}</h2><p>{content.visitBody}</p>{content.address && <p className="visit-detail"><strong>Find us</strong><br/>{content.address}</p>}{content.hours && <p className="visit-detail"><strong>Opening hours</strong><br/>{content.hours}</p>}<div className="visit-actions">{safeUrl(content.mapsUrl)&&<a className="button button-light" href={safeUrl(content.mapsUrl)} target="_blank" rel="noopener noreferrer">Directions <Arrow/></a>}{content.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(content.email)&&<a className="button button-light" href={'mailto:'+content.email}>Contact us <Arrow/></a>} {!safeUrl(content.mapsUrl)&&!content.email&&<a href="#gallery" className="button button-light">Explore the concept <Arrow/></a>}</div></div><div className="visit-image"><img loading="lazy" src="/images/rooftop-interior-03.webp" alt="Sunlit Kokka Coffee rooftop seating with white granite tops and warm fabric canopy"/></div></div><Arc className="visit-arc"/></section>
 </main>
 <footer className="footer"><div className="wrap footer-inner"><a href="#home" aria-label="Back to top"><Logo/></a><p>A rooftop coffee house.<br/>A timeless spirit.</p><nav aria-label="Footer navigation">{sections.slice(1).map(([id,label])=><a key={id} href={'#'+id}>{label}</a>)}{safeUrl(content.instagram)&&<a href={safeUrl(content.instagram)} target="_blank" rel="noopener noreferrer">Instagram</a>}</nav></div><div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Kokka Coffee</span><span>Interior and exterior imagery: design concepts.</span><a href="#home">Back to top</a></div></footer>
 </>
}
