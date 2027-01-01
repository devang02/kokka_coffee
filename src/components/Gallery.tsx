import {useEffect, useRef, useState} from 'react'
const gallery = [
  {name:'The rooftop', detail:'Walnut, white granite and a light fabric canopy.',file:'rooftop-interior-01',alt:'Rooftop café with rectangular wooden coffee counter, curved wooden chairs and signature semicircle wall'},
  {name:'A place to pause',detail:'Considered seating and a quiet reading corner.',file:'rooftop-interior-02',alt:'Daylit rooftop café with reading alcove and spaced white granite tables'},
  {name:'Under the canopy',detail:'A warm, open setting beneath woven fabric.',file:'rooftop-interior-03',alt:'Rooftop interior with flowing canopies, furniture and dessert displays'},
  {name:'The arrival',detail:'Our signature entrance in natural daylight.',file:'entrance-day',alt:'Kokka rooftop arched entrance with heritage logo and side arc'},
  {name:'After hours',detail:'The same signature, softly illuminated.',file:'entrance-night',alt:'Kokka Coffee entrance and rooftop illuminated at night'},
]
export function Gallery() {
 const [active,setActive]=useState<number|null>(null)
 const dialog = useRef<HTMLDialogElement>(null)
 const trigger = useRef<HTMLButtonElement|null>(null)
 const close = () => dialog.current?.close()
 const navigate = (dir:number) => setActive(i=>i===null?null:(i+dir+gallery.length)%gallery.length)
 useEffect(() => {if(active!==null && dialog.current && !dialog.current.open) dialog.current.showModal()},[active])
 useEffect(()=>{if(active===null) return; const before=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=before}},[active===null])
 return <section id="gallery" className="gallery section-space">
  <div className="section-heading wrap"><div><p className="eyebrow">The Kokka experience</p><h2>A space to stay.</h2></div><p>Five perspectives on our rooftop coffee house, from daylight to evening.</p></div>
  <div className="gallery-grid wrap">
   {gallery.map((g,i)=><button className={'gallery-card gallery-card-'+i} key={g.file} onClick={e=>{trigger.current=e.currentTarget;setActive(i)}} aria-label={'View '+g.name+' in gallery'}>
     <div className="gallery-photo"><img loading="lazy" src={'/images/'+g.file+'.webp'} alt={g.alt}/><span className="zoom" aria-hidden="true"><span className="arrow"/></span></div>
     <div className="gallery-caption"><div><h3>{g.name}</h3><p>{g.detail}</p></div></div>
   </button>)}
  </div>
  <dialog ref={dialog} className="lightbox" aria-label="Rooftop image gallery" onClose={()=>{setActive(null);trigger.current?.focus()}} onClick={e=>{if(e.target===dialog.current)close()}} onKeyDown={e=>{if(e.key==='ArrowLeft'){e.preventDefault();navigate(-1)}if(e.key==='ArrowRight'){e.preventDefault();navigate(1)}}}>
    {active!==null && <div className="lightbox-panel"><div className="lightbox-top"><span>{active+1} / {gallery.length}</span><button className="icon-button" aria-label="Close gallery" onClick={close}><span className="close-icon" aria-hidden="true"/></button></div><img src={'/images/'+gallery[active].file+'.png'} alt={gallery[active].alt}/><div className="lightbox-bottom"><button className="icon-button" aria-label="Previous image" onClick={()=>navigate(-1)}><span className="arrow arrow-back" aria-hidden="true"/></button><div><h3>{gallery[active].name}</h3><p>{gallery[active].detail}</p></div><button className="icon-button" aria-label="Next image" onClick={()=>navigate(1)}><span className="arrow" aria-hidden="true"/></button></div></div>}
  </dialog>
 </section>
}
