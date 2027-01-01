export function Logo({className = ''}: {className?:string}) {
 return <span className={'brand-logo '+className}><img src="/images/kokka-emblem.webp" alt="Kokka Coffee" width="1774" height="887"/></span>
}
export function Arc({className = ''}: {className?:string}) {
 // Four concentric semicircles, centred on the right-hand edge.
 return <div className={'arc '+className} aria-hidden="true"><span/><span/><span/><span/></div>
}
export function Arrow({back = false}: {back?:boolean}) {return <span aria-hidden="true" className={'arrow '+(back?'arrow-back':'')}/>}
