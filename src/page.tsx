import {renderToString} from 'preact-render-to-string'
import {Icon} from './icons'
import {Wordmark,Social,t,Download,label} from './shared'
import {Research,Readers} from './research'
import {Projects,Profile,Footer} from './life'
const nav=[
  ['research','Research','Nghiên cứu'],['projects','Projects','Dự án'],['about','About','Giới thiệu'],['contact','Contact','Liên hệ']
]
function Header(){
  return <header><div class="wrap bar">
    <Wordmark/>
    <nav id="nav" {...label('Main','Điều hướng chính')}>
      {nav.map(([id,en,vi])=><a href={'#'+id}>{t(en,vi)}</a>)}
    </nav>
    <div class="preferences">
    <div class="languages">
      <button lang="en" data-lang="en" aria-label="EN · English" aria-pressed="true">EN</button>
      <span aria-hidden="true">/</span>
      <button lang="vi" data-lang="vi" aria-label="VI · Tiếng Việt" aria-pressed="false">VI</button>
    </div>
    <button type="button" id="theme" aria-label="Switch to dark mode">
      <Icon name="sun" size={20}/><Icon name="moon" size={20}/>
    </button>
    </div>
    <button id="toggle" aria-controls="nav" aria-expanded="false" aria-label="Menu"><Icon name="menu" size={23}/><Icon name="close" size={22}/></button>
  </div></header>
}
function Topography(){
  const layers=[
    [[155,310],[68,287],[90,183],[170,165],[232,150],[215,70],[320,60],[406,53],[411,136],[470,113],[548,83],[594,76],[604,151],[619,250],[505,260],[531,328],[563,408],[416,475],[357,430],[260,354],[231,446],[185,408],[136,369],[224,328],[155,310]],
    [[108,380],[-38,336],[-38,132],[74,92],[141,68],[152,2],[268,-15],[349,-27],[403,16],[500,-12],[595,-41],[731,23],[708,130],[682,233],[633,248],[694,352],[733,426],[578,535],[440,506],[326,481],[254,547],[141,493],[8,435],[214,412],[108,380]]
  ]
  return <svg viewBox="0 0 700 510" class="terrain" aria-hidden="true">
    <defs>
      <radialGradient id="sky"><stop stop-color="#d9ebff"/><stop offset=".65" stop-color="#eaf4ff"/><stop offset="1" stop-color="white" stop-opacity="0"/></radialGradient>
      <pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="8" cy="8" r=".76" fill="#6f99d9"/></pattern>
    </defs>
    <ellipse cx="346" cy="263" rx="348" ry="255" fill="url(#sky)"/>
    <path fill="url(#dots)" opacity=".5" d="M30 58h640v384H30z"/>
    <g fill="none" stroke="#75a8ec">
      {Array.from({length:24},(_,i)=>{
        const a=i/24
        const pts=layers[0].map((p,j)=>p.map((v,k)=>Math.round(v*(1-a)+layers[1][j][k]*a)))
        return <path d={'M'+pts[0]+'C'+pts.slice(1).join(' ')} stroke-width={i%5===0?1.15:.75} opacity={.7-a*.35}/>
      })}
    </g>
    <g stroke="#3265be" stroke-width="1.3" stroke-dasharray="3 5" fill="none">
      <path d="M53 312Q206 361 302 153Q393 20 525 141T656 178"/>
      <path d="M45 194Q150 128 209 259T488 303T670 382"/>
    </g>
    {[[150,301],[199,241],[525,141],[544,284],[592,208]].map(([x,y],i)=><g transform={'translate('+x+' '+y+')'} class="station" style={'--delay:'+(-i*.78)+'s'}>
      <circle r="13" fill="#3072e9" opacity=".14"/><circle r="5.8" fill="#215ad2" stroke="white" stroke-width="2"/>
    </g>)}
  </svg>
}
function Hero(){
  return <section class="hero wrap" aria-labelledby="name">
    <div class="intro">
      <h1 id="name">Lê Ngọc Tuyền<span>.</span></h1>
      <p class="field">{t('Trustworthy ML & Geospatial AI','Học máy đáng tin cậy & AI địa không gian')}</p>
      <p>{t(<>I’m a third-year Computer Science student at <b><a href="https://hcmus.edu.vn/" target="_blank" rel="noopener noreferrer">HCMUS</a></b> and a member of the <b>Knowledge Technology Laboratory</b>.</>,<>Mình là sinh viên năm ba ngành Khoa học Máy tính tại <b><a href="https://hcmus.edu.vn/" target="_blank" rel="noopener noreferrer">HCMUS</a></b> và là thành viên <b>Phòng thí nghiệm Công nghệ Tri thức</b>.</>)}</p>
      <p>{t('I want to pursue a PhD in machine learning. I’m drawn to problems where a better map could change a decision, from where to open a clinic to which communities to check on after a storm.','Mình muốn học lên tiến sĩ về học máy. Mình thích tìm hiểu cách bản đồ và dữ liệu mở có thể giúp ta quyết định nên đặt phòng khám ở đâu hay ưu tiên kiểm tra khu dân cư nào sau bão.')}</p>
      <div class="actions"><Download/><Social/></div>
    </div>
    <figure class="portrait">
      <div class="portrait-art"><Topography/><img class="photo" width="787" height="1181" src="tuyen.webp" alt="Lê Ngọc Tuyền" fetchpriority="high"/></div>
      <figcaption><Icon name="pin" size={16}/>{t('Ho Chi Minh City, Vietnam','TP. Hồ Chí Minh, Việt Nam')}</figcaption>
    </figure>
  </section>
}
export function renderPage(url?:string){
  const title='Lê Ngọc Tuyền — Trustworthy ML & Geospatial AI'
  const description='Computer Science student at HCMUS and member of the Knowledge Technology Laboratory. Research on population mapping in Vietnam, edge control and evidence in software engineering.'
  return '<!doctype html>'+renderToString(<html lang="en"><head>
    <meta charset="UTF-8"/><meta name="viewport" content="width=device-width, initial-scale=1"/>
    <title>{title}</title><meta name="description" content={description}/><meta name="author" content="Lê Ngọc Tuyền"/>
    <meta name="color-scheme" content="light"/><meta name="theme-color" content="#ffffff"/><meta property="og:title" content={title}/><meta property="og:description" content={description}/><meta property="og:type" content="profile"/>
    {url&&<><link rel="canonical" href={url}/><meta property="og:url" content={url}/><meta property="og:image" content={url+'cover.jpg'}/></>}
    <link rel="icon" href="mark.svg" type="image/svg+xml"/>
    <script dangerouslySetInnerHTML={{__html:`(()=>{const root=document.documentElement;root.className='js';if(new URLSearchParams(location.search).get('lang')==='vi')root.lang='vi';
let pref;try{pref=localStorage.getItem('ngoc-tuyen.theme')}catch{}
if(pref==='dark'||pref==='light')root.dataset.preference=pref;
root.dataset.theme=root.dataset.preference||'light'})()`}}/>
    <style dangerouslySetInnerHTML={{__html:'/*styles*/'}}/>
  </head><body id="home">
    <a class="skip" href="#research">{t('Skip to research','Đến phần nghiên cứu')}</a>
    <Header/><main><Hero/><Research/><Projects/><Profile/></main><Footer/><Readers/>
    <script dangerouslySetInnerHTML={{__html:'/*client*/'}}/>
  </body></html>)
}

export {ids,renderScene} from './scenes'
