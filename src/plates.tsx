// Animate a handful of foreground details only. All static geometry is built once.
function MapMarker(){
 return <>
  <g transform="translate(194 151)">
   <ellipse fill="#073d7d" opacity=".18" cx="5" cy="2" rx="25" ry="9"/>
   <g stroke="#1d5cc6" stroke-width="1.6" fill="none">
    <ellipse class="echo" rx="31" ry="14"/>
    <ellipse class="echo follow" rx="31" ry="14"/>
   </g>
   <ellipse cx="0" cy="0" rx="12" ry="5.4" fill="#fff" stroke="#1f60b9" stroke-width="2"/>
   <g class="marker">
    <defs><linearGradient id="pin" x2=".28" y2="1"><stop stop-color="#548eff"/><stop offset="1" stop-color="#1753ce"/></linearGradient></defs>
    <path d="M0-4C-8-19-35-40-35-61A35 35 0 0 1 35-61C35-40 8-19 0-4Z" fill="#143c94" transform="translate(2 2)"/>
    <path d="M0-4C-8-19-35-40-35-61A35 35 0 0 1 35-61C35-40 8-19 0-4Z" fill="url(#pin)" stroke="#0c4abe" stroke-width="1.5"/>
    <circle cy="-61" r="15.5" fill="white" stroke="#2c65cf" stroke-width="2"/>
   </g>
  </g>
  <g transform="translate(258 242)">
    <path class="land-unit" d="M-24-2 -6-11 18-9 24 2 6 11 -18 9Z" fill="#458fff" stroke="#2465c4" stroke-width="1.8"/>
  </g>
 </>
}
function Radio(){
 return <>
   <g transform="translate(201 67)" stroke-width="4.6">
    {[0,1,2].map((n)=><g class={'waves phase'+n} stroke={n===0?'#2061c7':'#269aa7'}>
     {[-1,1].map(sign=><path transform={'scale('+sign+' 1)'} d={`M${43+n*14} ${-18-n*8}q${16+n*5} ${18+n*8} 0 ${36+n*16}`}/>)}
    </g>)}
   </g>
   <g transform="matrix(1 -.5 0 1 250 197)">
    <circle cx="47" cy="10" r="4.2" fill="#abfff8" stroke="#08697c" stroke-width="1.5"/>
    <circle class="anomaly" cx="47" cy="10" r="9" stroke="#62ffe0" stroke-width="2"/>
   </g>
   <path d="m243 176 18-11 31 15" stroke="#259cae" stroke-width="3" class="transmit" stroke-dasharray="12 65"/>
 </>
}

function CodeLens(){
 return <g transform="translate(254 164)">
  <defs>
   <linearGradient id="glass" x2="0.45" y2="1">
    <stop stop-color="#ffffff"/>
    <stop offset="1" stop-color="#d0e9ff"/>
   </linearGradient>
   <linearGradient id="handle" x2=".8" y2=".1">
    <stop stop-color="#16448e"/><stop offset=".48" stop-color="#3674d1"/><stop offset="1" stop-color="#173f85"/>
   </linearGradient>
  </defs>
  <g class="loupe">
   <g transform="rotate(-43)">
    <path d="M0 54V86" stroke="#1c478d" stroke-width="16"/>
    <path d="M-2 57V85" stroke="#81b9f0" stroke-width="9"/>
    <rect x="-13" y="78" width="26" height="70" rx="11" fill="url(#handle)" stroke="#143c82" stroke-width="2"/>
    <path d="M-7 83v52" stroke="#99caff" stroke-width="2.5"/>
    <path d="M-11 86H11" stroke="#c5defd" stroke-width="5"/>
   </g>
   <circle cx="3" cy="3" r="63" fill="#1e4075" stroke="#1d4379" stroke-width="2"/>
   <circle r="63" fill="#82b6ff" stroke="#1a509f" stroke-width="2.5"/>
   <circle r="55" fill="url(#glass)" stroke="#3366aa" stroke-width="3"/>
   <path d="M-46-14A47 47 0 0 1 0-47" stroke="#fff" stroke-width="6"/>
   <g stroke-width="7.2">
    <path d="M-20-14-35 0-20 14M20-14 35 0 20 14" stroke="#2458b9"/>
    <path d="M7-24-7 24" stroke="#199b9f"/>
   </g>
  </g>
 </g>
}

function Stopwatch(){
 return <g>
   <g transform="translate(280 126)">
    <g class="hand">
     <path d="M-4 12 0-51 4 12Z" fill="#1b56bf" stroke="#1b56bf" stroke-width="3"/>
     <circle r="8.5" fill="#fff" stroke="#1e55ae" stroke-width="5"/>
    </g>
    <path d="M-79 82-58 92-38 82M38 82 58 92 79 82" stroke="#2e6ebf" stroke-width="3.5" stroke-dasharray="6 25" class="board-trace"/>
   </g>
   {[176,384].map((x,i)=>
    <ellipse class={i?'test-b':'test-a'} cx={x} cy="241" rx="7.5" ry="3.8" stroke={i?'#298488':'#2a5ac2'} stroke-width="1.7" fill={i?'#4ed9c8':'#5798ff'}/>)}
 </g>
}

export function Plate({id}:{id:string}){
 return <div class="drawing" aria-hidden="true">
  <img width="560" height="340" alt="" src={'scene-'+id+'.svg'} loading="lazy" decoding="async"/>
  <svg viewBox="0 0 560 340" fill="none" stroke-linejoin="round" stroke-linecap="round">
    {id==='population'?<MapMarker/>:id==='edge'?<Radio/>:id==='repairs'?<CodeLens/>:<Stopwatch/>}
  </svg>
 </div>
}
