type Frame = (seconds:number) => void
const q=<T extends Element=HTMLElement>(el:ParentNode,sel:string)=>el.querySelector<T>(sel)!
const isVi=()=>document.documentElement.lang==='vi'
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
const clamp=(x:number)=>Math.min(1,Math.max(0,x))
function ease(x:number){const u=clamp(x);return u*u*(3-2*u)}
const P=Math.PI
const {sin,cos}=Math

// Each scene owns its clock. The page has no active frame callbacks off screen.
function clock(node:HTMLElement,draw:Frame,maxFps:number){
 const button=q<HTMLButtonElement>(node,'.playback')
 let handle=0,previous=0,seen=false,time=0,held=reduced.matches,disabled=false
 const live=()=>seen&&!document.hidden&&!held&&!disabled
 function animate(now:number){
   if(!live()){handle=0;return}
   if(!previous||now-previous>=1000/maxFps-1.5){
     if(previous)time+=Math.min(.08,(now-previous)/1000)
     previous=now
     draw(time)
   }
   handle=requestAnimationFrame(animate)
 }
 function sync(){
   if(live()){
     if(!handle){previous=0;handle=requestAnimationFrame(animate)}
   }else{
     cancelAnimationFrame(handle);handle=previous=0
   }
   button.hidden=disabled
   button.setAttribute('aria-pressed',String(held))
   const label=(isVi()?(held?'Phát ':'Tạm dừng '):(held?'Play ':'Pause '))+node.dataset.app
   button.setAttribute('aria-label',label)
   button.title=label
 }
 button.onclick=()=>{held=!held;sync()}
 const observer=new IntersectionObserver(([e])=>{seen=e.isIntersecting;sync()})
 observer.observe(node)
 document.addEventListener('visibilitychange',sync)
 reduced.addEventListener('change',()=>{held=reduced.matches;sync()})
 sync()
 return {
  sync,
  get paused(){return held},
  seek(value:number){time=value;draw(time);previous=0},
  suspend(value:boolean){disabled=value;sync()},
  pause(value:boolean){held=value;sync()},
  refresh(){draw(time);sync()}
 }
}

const places=[[10,50],[50,83.3333],[90,16.6667]]
const weekly = [0,1,2,0,2,1]
function planner(){
 const node=q<HTMLElement>(document,'.planner')
 const grid=q<HTMLElement>(node,'.schedule')
 const ml=q<HTMLElement>(grid,'.ml'),ghost=q<HTMLElement>(grid,'.ghost')
 const sql=q<HTMLElement>(grid,'.tile-0')
 const cursor=q<HTMLElement>(grid,'.pointer'),burst=q<HTMLElement>(grid,'.pop')
 const trail=q<SVGPathElement>(grid,'.trail path')
 const status=q<HTMLElement>(grid,'.slot-status')
 const buttons=Array.from(grid.querySelectorAll<HTMLButtonElement>('button[data-slot]'))
 const gpa=q<HTMLElement>(node,'.grades')
 const input=q<HTMLInputElement>(gpa,'input')
 let current=-1,last=-1
 // The 72.8 × 30 grid is defined in container-width units. Keep motion on
 // transforms so the schedule itself never needs to be laid out per frame.
 const shift=(x:number,y:number)=>'translate3d('+(x*.728).toFixed(3)+'cqw,'+(y*.30).toFixed(3)+'cqw,0) '
 ml.style.left=ml.style.top='0'
 function select(i:number){
   if(i===current)return
   current=i
   grid.dataset.slot=String(i)
   sql.classList.toggle('conflict',i===0)
   ml.classList.toggle('conflict',i===0)
   buttons.forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)))
 }
 function render(time:number){
   const step=Math.floor(time/3.1)%weekly.length
   const i=weekly[step],j=weekly[(step+1)%weekly.length]
   const s=time%3.1
   const [x,y]=places[i],[ex,ey]=places[j]
   const f=ease((s-1.75)/1.02)
   const flying=f>0&&f<1
   const z=sin(f*P)
   const ghostA=ease((s-1.33)*5)*(1-ease((s-2.58)*4.5))
   const curA=ease((s-.95)*3)*(1-ease((s-2.66)*2.8))
   const click=ease((s-1.28)*4)
   if(last!==step){
     ghost.style.left=ex-10+'%';ghost.style.top=ey-16.6667+'%'
     trail.setAttribute('d','M'+x+','+y+' Q'+(x+ex)/2+','+((y+ey)/2-38)+' '+ex+','+ey)
     last=step
   }
   select(f>.6?j:i)
   const conflict=i===0?1-f:j===0?f:0
   const a=x+(ex-x)*f
   const b=y+(ey-y)*f-19*z+conflict*18
   ml.style.transform=shift(a-10,b-16.6667)+'scale('+(1+z*.14-conflict*.13).toFixed(3)+') rotate('+((flying?(x>ex?-6:6):0)*z).toFixed(2)+'deg)'
   ghost.style.opacity=String(ghostA)
   trail.style.opacity=String(ghostA*.7)
   cursor.style.display=curA>0?'block':'none'
   cursor.style.opacity=String(curA)
   if(curA>0)cursor.style.transform=shift(a+3+11*(1-click),b+3+17*(1-click))
   const after=s>2.68?s-2.68:s+.42
   const pop=ease(after/.76)
   burst.style.display=pop===1||!current?'none':'block'
   burst.style.opacity=String((1-pop)*Number(current!==0))
   if(pop!==1&&current)burst.style.transform=shift(a,b)+'scale('+(pop*.94+.48)+') rotate('+pop*22+'deg)'
 }
 const timer=clock(node,render,60)
 timer.seek(3.95)
 buttons.forEach((btn,i)=>btn.onclick=()=>{
    ml.getAnimations().forEach(anim=>anim.cancel())
    const from=ml.getBoundingClientRect()
    timer.pause(true)
    timer.seek(weekly.indexOf(i)*3.1+.86)
    const dest=ml.getBoundingClientRect()
    if(!reduced.matches){
      const target=ml.style.transform.split('scale(')[0]
      ml.animate([{transform:target+'translate('+(from.left-dest.left)+'px,'+(from.top-dest.top)+'px) scale(1.06)'},{transform:target+'translate('+(from.left-dest.left)*.44+'px,'+((from.top-dest.top)*.44-23)+'px) rotate(-5deg) scale(1.2)'},{}],{duration:480,easing:'cubic-bezier(.2,.75,.25,1)'})
    }
    status.textContent=btn.innerText+' · '+q<HTMLElement>(grid,i===0?'.alert':'.clear').innerText
 })
 function grade(){
   const v=input.valueAsNumber
   const avg=(8*3+8.5*3+v*4)/10
   const fmt=(v:number,n:number)=>v.toFixed(n).replace('.',isVi()?',':'.')
   q(gpa,'#average').textContent=fmt(avg,2)
   q(gpa,'#grade').textContent=fmt(v,1)
   q(gpa,'#arc').setAttribute('stroke-dasharray',(avg/10*2*P*52)+' 327')
 }
 input.oninput=grade
 const tabs=Array.from(node.querySelectorAll<HTMLButtonElement>('[data-demo]'))
 tabs.forEach((tab,i)=>tab.onclick=()=>{
   if(tab.getAttribute('aria-pressed')==='true')return
   tabs.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)))
   timer.suspend(i===1)
   gpa.hidden=i===0;grid.hidden=i===1
   if(!reduced.matches){
     const sheet=i?gpa:grid
     q(sheet,'.paper').animate([{transform:'perspective(700px) rotateX(-10deg) translateY(12px)',opacity:.4},{}],{duration:420,easing:'cubic-bezier(.2,.75,.25,1)'})
     if(i)q(sheet,'#arc').animate([{strokeDasharray:'0 327'},{}],{duration:760,easing:'ease-out'})
   }
 })
 return ()=>{grade();timer.sync()}
}
// Interference between two waves visualizes the hand-off from one language to the other.
function voice(){
 const node=q<HTMLElement>(document,'.speech')
 const canvas=q<HTMLCanvasElement>(node,'.ribbon')
 const ctx=canvas.getContext('2d')!
 const source=q<HTMLElement>(node,'.source'),target=q<HTMLElement>(node,'.target')
 const stages=Array.from(node.querySelectorAll<HTMLElement>('.stages>span'))
 const reverse=q<HTMLButtonElement>(node,'#reverse')
 const example=q<HTMLButtonElement>(node,'#example')
 const samples=[
  ['Trạm xe buýt gần nhất ở đâu?','Where’s the nearest bus stop?'],
  ['Tôi muốn đến nhà ga.','I’d like to go to the station.'],
  ['Tàu khởi hành lúc mấy giờ?','What time does the train leave?']
 ]
 let sample=0,swap=false,prevStage=-1,prevSample=-1
 let ink:CanvasGradient,lights:CanvasGradient
 function size(){
   const width=Math.min(1080,Math.round(canvas.clientWidth*Math.min(devicePixelRatio,2)))
   if(!width)return
   canvas.width=width;canvas.height=Math.round(width*.3774)
   ctx.setTransform(width/540,0,0,canvas.height/204,0,0)
   ink=ctx.createLinearGradient(0,0,540,0)
   for(const [pos,c] of [[0,'#00c6fa00'],[.12,'#2451bc'],[.34,'#3678cd'],[.52,'#2a92b0'],[.69,'#088e9e'],[.84,'#107482'],[1,'#7f88fa00']] as const)ink.addColorStop(pos,c)
   lights=ctx.createRadialGradient(0,0,0,0,0,85)
   lights.addColorStop(0,'#90c4f51c');lights.addColorStop(1,'#617cff00')
 }
 function paint(t:number,phase:number){
   if(!ink)return
   ctx.clearRect(0,0,540,204)
   ctx.globalCompositeOperation='source-over'
   const walk=.14+.72*ease(phase/5.8)
   ctx.save()
   ctx.translate(walk*540,102)
   ctx.fillStyle=lights;ctx.fillRect(-85,-85,170,170)
   ctx.restore()
   const drift=t*1.8
   const amplitude= .82+.12*cos(phase*3)+.05*sin(phase*7)
   ctx.strokeStyle=ink
   const steps=canvas.width<570?78:104
   const layers=canvas.width<560?20:28
   for(let i=0;i<layers;i++){
     const k=i/(layers-1),offset=(k-.5)*2
     ctx.beginPath()
     for(let n=0;n<=steps;n++){
       const u=n/steps
       const center=u-.5
       const w1=sin(19*u-2.1*drift+k*3.6)
       const w2=sin(27*u+drift*1.8+offset*1.7)
       const w3=sin(9*u+drift*.72-k*2)
       const y=(w1*37+w2*14+w3*38)*sin(P*u)*amplitude
       const y2=9*sin(38*center+drift*3.2)*(1-Math.abs(offset))**2
       ctx.lineTo(u*540,102+y+y2)
     }
     ctx.lineWidth=i===0||i===layers-1?1.6:.92
     ctx.globalAlpha=i===0||i===layers-1?.76:.19
     ctx.stroke()
   }
   ctx.fillStyle=ink
   for(let i=0;i<86;i++){
     const f=i/86
     const x=((i*97.13+t*14)%540)
     const y=102+sin(1.7*i+t*.65)*(70+16*sin(i*8))*sin(P*x/540)
     ctx.globalAlpha=.35+.3*sin(3*t+i*17)
     const r=1.1+f*1.25
     ctx.fillRect(x,y,r,r)
   }
   ctx.globalAlpha=1
   ctx.globalCompositeOperation='source-over'
 }
 function setText(row:HTMLElement,i:number){
   const lang=i?'en':'vi'
   q(row,'b').textContent=lang.toUpperCase()
   const span=q(row,'span')
   span.lang=lang
   span.textContent=samples[sample][i]
 }
 function render(time:number){
   const phase=time%8.4
   const stage=phase<2.1?0:phase<4?1:2
   sample=Math.floor(time/8.4)%samples.length
   if(prevSample!==sample){
     setText(source,swap?1:0);setText(target,swap?0:1)
     prevSample=sample
   }
   if(stage!==prevStage){
     stages.forEach((el,i)=>el.classList.toggle('active',i===stage))
     prevStage=stage
   }
   const end=ease((phase-7.8)/.6)
   function reveal(row:HTMLElement,x:number){
     const value=clamp(x)*(1-end)
     row.style.opacity=String(Math.min(1,value*6))
     row.style.clipPath='inset(0 '+(100-value*100).toFixed(2)+'% 0 0)'
   }
   reveal(source,phase/1.6)
   reveal(target,(phase-2.1)/1.94)
   paint(time,phase)
 }
 const timer=clock(node,render,36)
 size()
 new ResizeObserver(()=>{size();timer.refresh()}).observe(canvas)
 timer.seek(4.85)
 function direction(){
   q(node,'.direction span:first-child').textContent=swap?'EN':'VI'
   q(node,'.direction span:last-child').textContent=swap?'VI':'EN'
   q(node,'.reverse-label').textContent=isVi()?'Đảo chiều dịch':'Reverse translation direction'
 }
 function change(){
   prevSample=-1
   timer.seek(sample*8.4+(timer.paused?4.85:.35))
   direction()
 }
 reverse.onclick=()=>{swap=!swap;change()}
 example.onclick=()=>{sample=(sample+1)%samples.length;change()}
 reduced.addEventListener('change',()=>{if(reduced.matches)change()})
 return ()=>{timer.sync();direction()}
}

export function installScenes(){
 const plannerLang=planner(),voiceLang=voice()
 return ()=>{plannerLang();voiceLang()}
}
