import {installScenes} from './motion'
const root = document.documentElement
const one = <T extends HTMLElement=HTMLElement>(sel:string, base:ParentNode=document) => base.querySelector<T>(sel)!
const all = <T extends HTMLElement=HTMLElement>(sel:string, base:ParentNode=document) => Array.from(base.querySelectorAll<T>(sel))
const listeners = (target:EventTarget,events:string[],fn:()=>void) => events.forEach(name=>target.addEventListener(name,fn))
const press=(node:HTMLElement,selected:boolean)=>node.setAttribute('aria-pressed',String(selected))
const vi=()=>root.lang==='vi'
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const header=one('header'), menu=one('#toggle'), nav=all('#nav a')
const readers=all('.reader')
let current:HTMLElement|undefined
let opener:HTMLElement|undefined
let lastScroll:number|undefined
let lastPage=''
const originalTitle=document.title
function expand(show=false){
 header.classList.toggle('open',show)
 menu.setAttribute('aria-expanded',String(show))
}
menu.onclick=()=>expand(!header.classList.contains('open'))
document.addEventListener('click',e=>{if(e.target instanceof Element&&!header.contains(e.target))expand()})
document.addEventListener('focusin',e=>{if(e.target instanceof Element&&!header.contains(e.target))expand()})
matchMedia('(max-width:740px)').addEventListener('change',()=>expand())
document.addEventListener('keydown',e=>{
 if(e.key!=='Escape'||document.querySelector('dialog[open]'))return
 if(header.classList.contains('open')){expand();menu.focus()}
 else if(current)exitStudy()
})

const progressNodes = all('.progress')
const sections=nav.map(a=>one(a.getAttribute('href')!))
let ticking=false
function scrollUI(){
 ticking=false
 if(current){
  const distance=Math.max(1,root.scrollHeight-innerHeight)
  progressNodes[readers.indexOf(current)].style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/distance))+')'
  return
 }
 const active = (scrollY+innerHeight>=root.scrollHeight-4)
  ?sections.length-1:sections.reduce((best,s,i)=>s.getBoundingClientRect().top<innerHeight*.32+30?i:best,-1)
 header.classList.toggle('scrolled',scrollY>5)
 nav.forEach((item,i)=>{
   if(i===active)item.setAttribute('aria-current','location')
   else item.removeAttribute('aria-current')
 })
}
function schedule(){if(!ticking){ticking=true;requestAnimationFrame(scrollUI)}}
listeners(window,['scroll','resize','pageshow'],schedule)
function setTitle(){
 const text=current?.querySelector('h1 .'+root.lang)?.textContent
 document.title=text?text+' — Lê Ngọc Tuyền':vi()?'Lê Ngọc Tuyền — Học máy đáng tin cậy và AI địa không gian':originalTitle
}
function scrollToY(y:number){window.scrollTo({top:y,behavior:'instant' as ScrollBehavior})}
function showPage(){
 const key=location.hash.slice(1)
 const prev=current
 current=readers.find(el=>el.id===key)
 const changed=lastPage!==location.href
 lastPage=location.href
 root.classList.toggle('in-note',Boolean(current))
 const library=one('.library')
 if(current)library.setAttribute('role','main')
 else library.removeAttribute('role')
 readers.forEach(el=>el.classList.toggle('active',el===current))
 expand()
 setTitle()
 if(current){
   if(changed||prev!==current){
     scrollToY(0)
     one('h1',current).focus({preventScroll:true})
     requestAnimationFrame(()=>{if(current)scrollToY(0)})
   }
 }else if(prev&&opener&&lastScroll!==undefined&&key!=='home'&&(!key||key==='research'||key===history.state?.from)){
   scrollToY(lastScroll)
   opener.focus({preventScroll:true})
   lastScroll=undefined
   opener=undefined
 }else{
   const node=document.getElementById(key)
   if(node&&!node.matches('.comparison')){
     if(prev)scrollToY(node.getBoundingClientRect().top+scrollY-header.offsetHeight-12)
     else node.scrollIntoView({block:'start'})
   }else if(prev)scrollToY(0)
 }
 schedule()
}
function go(hash:string,replace=false){
 const url=new URL(location.href)
 url.hash=hash
 if(url.href!==location.href){
  const state={from:hash,reading:readers.some(r=>r.id===hash)&&Boolean(opener)}
  try{history[replace?'replaceState':'pushState'](state,'',url)}catch{location.hash=hash;return}
 }
 showPage()
}
function exitStudy(){
 if(opener&&history.state?.reading)history.back()
 else go('research',true)
}
for(const a of all<HTMLAnchorElement>('a[href^="#"]')){
 a.onclick=e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||e.button!==0)return
  e.preventDefault()
  const hash=a.hash.slice(1)
  if(a.classList.contains('back'))return exitStudy()
  if(a.classList.contains('stretched')){
    opener=a
    lastScroll=scrollY
  }
  if(hash==='home'){opener=undefined;lastScroll=undefined}
  go(hash,Boolean(current))
  if(!current&&a.closest('nav,.skip')){
    const target=document.getElementById(hash)
    if(target){target.tabIndex=-1;target.focus({preventScroll:true})}
  }
 }
}
all('.close').forEach(b=>b.onclick=exitStudy)
history.scrollRestoration='manual'
listeners(window,['popstate','hashchange'],()=>{if(lastPage!==location.href)showPage()})
all('.chart').forEach(chart=>{
 const buttons=all('button',chart), figures=all('.comparison',chart)
 const choose=(i:number)=>{
   buttons.forEach((b,j)=>press(b,i===j))
   figures.forEach((fig,j)=>fig.hidden=i!==j)
 }
 buttons.forEach((b,i)=>b.onclick=()=>choose(i))
 choose(0)
})

const updateScenes=installScenes()
const enters=new IntersectionObserver(entries=>{
 for(const item of entries)if(item.isIntersecting){
   item.target.classList.add('arrived')
   enters.unobserve(item.target)
 }
},{threshold:.18})
all('.portrait').forEach(n=>enters.observe(n))

const copy=one('#copy')
const copyMessage=one('.copy-message')
let reset:number
copy.onclick=async()=>{
 const anchor=one('.email a')
 const address=anchor.textContent!
 let ok=false
 try{await navigator.clipboard.writeText(address);ok=true}catch{
   const range=document.createRange()
   range.selectNodeContents(anchor)
   const sel=getSelection()
   sel?.removeAllRanges()
   sel?.addRange(range)
   try{ok=document.execCommand('copy')}catch{}
   if(ok)sel?.removeAllRanges()
 }
 copy.classList.toggle('copied',ok)
 copyMessage.textContent=ok?(vi()?'Đã sao chép email':'Email copied'):(vi()?'Hãy sao chép địa chỉ đã chọn':'Copy the selected address')
 clearTimeout(reset)
 reset=window.setTimeout(()=>{copy.classList.remove('copied');copyMessage.textContent=''},2600)
}
const themeButton=one<HTMLButtonElement>('#theme')
const themeKey='ngoc-tuyen.theme'
function applyTheme(){
 const dark=root.dataset.preference==='dark'
 root.dataset.theme=dark?'dark':'light'
 const action=vi()
  ? (dark?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối')
  : (dark?'Switch to light mode':'Switch to dark mode')
 themeButton.setAttribute('aria-label',action)
 themeButton.title=action
 one<HTMLMetaElement>('meta[name="theme-color"]').content=dark?'#0c1422':'#ffffff'
}
themeButton.onclick=()=>{
 const choice=root.dataset.theme==='dark'?'light':'dark'
 root.dataset.preference=choice
 applyTheme()
 try{localStorage.setItem(themeKey,choice)}catch{/* Keep the active choice in this tab. */}
}
window.addEventListener('storage',e=>{
 if(e.key!==null&&e.key!==themeKey)return
 if(e.newValue==='dark'||e.newValue==='light')root.dataset.preference=e.newValue
 else delete root.dataset.preference
 applyTheme()
})

const langs=all('[data-lang]')
function language(lang:string,save=false){
 const areas=all('main>section,footer,.study,.prose>p,.prose>h2,.chart,.prose>aside')
 const view=areas.filter(el=>el.offsetHeight&&el.getBoundingClientRect().top<=innerHeight*.4&&el.getBoundingClientRect().bottom>innerHeight*.4).pop()
 const y=view?.getBoundingClientRect().top||0
 const bottom=scrollY+innerHeight>=root.scrollHeight-3
 root.lang=lang
 applyTheme()
 langs.forEach(a=>press(a,a.dataset.lang===lang))
 all('[data-vi]').forEach(el=>el.setAttribute('aria-label',el.dataset[lang]!))
 one('meta[name="description"]').setAttribute('content',vi()?'Sinh viên Khoa học Máy tính tại HCMUS. Nghiên cứu bản đồ dân số Việt Nam, điều khiển hệ thống biên và ứng dụng AI trong kỹ thuật phần mềm.':'Computer Science student at HCMUS researching population mapping in Vietnam, edge control and evidence in software engineering.')
 copyMessage.textContent=''
 updateScenes()
 setTitle()
 if(save){
   const url=new URL(location.href)
   url.searchParams.set('lang',lang)
   try{history.replaceState(history.state,'',url);lastPage=location.href}catch{/* Local file viewers may forbid changing the query. */}
   if(bottom)scrollToY(root.scrollHeight)
   else if(view&&scrollY>10)scrollToY(scrollY+view.getBoundingClientRect().top-y)
 }
 schedule()
}
langs.forEach(b=>b.onclick=()=>language(b.dataset.lang!,true))
language(vi()?'vi':'en')
showPage()

const artButton=one<HTMLButtonElement>('.art-toggle')
const figures=new Set<Element>()
let artPaused=false
function artSync(){
  const enabled=!artPaused&&!motion.matches&&!document.hidden&&!current&&!document.querySelector('dialog[open]')
  all('.visual').forEach(el=>el.classList.toggle('running',enabled&&figures.has(el)))
  press(artButton,artPaused)
  const words=vi()?['Dừng chuyển động minh họa','Phát chuyển động minh họa']:['Pause research animations','Play research animations']
  artButton.title=words[+artPaused]
  artButton.setAttribute('aria-label',artButton.title)
}
const plateObserver=new IntersectionObserver(entries=>{
 for(const entry of entries){
  if(entry.isIntersecting)figures.add(entry.target)
  else figures.delete(entry.target)
 }
 artSync()
},{threshold:.08})
all('.visual').forEach(el=>plateObserver.observe(el))
artButton.onclick=()=>{artPaused=!artPaused;artSync()}
motion.addEventListener('change',artSync)
document.addEventListener('visibilitychange',artSync)
langs.forEach(a=>a.addEventListener('click',artSync))
artSync()

const projects=all('.project-art')
const onScreen=new Set<Element>()
function projectSync(){
 artSync()
 for(const node of projects){
  const button=one<HTMLButtonElement>('.art-pause',node)
  const paused=button.getAttribute('aria-pressed')==='true'
  const name=one('[data-open]',node).dataset.open
  const caption=(vi()?(paused?'Phát minh họa ':'Dừng minh họa '):(paused?'Play illustration for ':'Pause illustration for '))+name
  button.setAttribute('aria-label',caption)
  button.title=caption
  node.classList.toggle('running',onScreen.has(node)&&!paused&&!motion.matches&&!document.hidden&&!document.querySelector('dialog[open]'))
 }
}
const observer=new IntersectionObserver(entries=>{
 for(const e of entries){
  if(e.isIntersecting)onScreen.add(e.target)
  else onScreen.delete(e.target)
 }
 projectSync()
})
for(const node of projects){
 observer.observe(node)
 const pause=one('.art-pause',node)
 pause.onclick=()=>{press(pause,pause.getAttribute('aria-pressed')!=='true');projectSync()}
}
for(const el of all('[data-open]')){
 const modal=one<HTMLDialogElement>('#demo-'+el.dataset.open)
 el.onclick=()=>{modal.showModal();projectSync()}
}
for(const modal of all<HTMLDialogElement>('dialog')){
 one('.dismiss',modal).onclick=()=>modal.close()
 modal.onclose=projectSync
 modal.onclick=e=>{
  if(e.target!==modal)return
  const b=modal.getBoundingClientRect()
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)modal.close()
 }
}
motion.addEventListener('change',projectSync)
langs.forEach(el=>el.addEventListener('click',projectSync))
document.addEventListener('visibilitychange',projectSync)
projectSync()
