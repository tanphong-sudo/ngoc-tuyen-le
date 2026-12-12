// Static artwork rendered at build time. Coordinates are in a 560 × 340 view.
// Objects share the same axonometric projection and light from the upper left.
import type {ComponentChildren} from 'preact'
import {renderToString} from 'preact-render-to-string'

const colors = {
 paper:['#ffffff','#f2f7ff','#c4d8fa','#96b7e8','#789ccd'],
 sky:['#eef7ff','#bddbff','#92bafc','#5c88d4','#4d75b2'],
 blue:['#85b9ff','#4287f6','#2862cc','#173d8e','#204c9a'],
 aqua:['#91e4db','#54c7bd','#259f9c','#147379','#187689'],
 ice:['#e9fffc','#b4e7e4','#73c6c8','#4da1ad','#459fa9'],
 slate:['#7696cb','#4572b0','#264778','#1b3667','#254679']
}
type Tone=keyof typeof colors
type Props={x:number;y:number;w:number;d:number;h:number;tone?:Tone;line?:number}
function Block({x,y,w,d,h,tone='paper',line=.9}:Props){
 const [, , , ,edge]=colors[tone]
 return <g transform={`translate(${x} ${y})`} stroke={edge} stroke-width={line} stroke-linejoin="round">
  <path fill={'url(#'+tone+'Left)'} d={`M${-d} ${d/2-h}l${w} ${w/2}v${h}l${-w} ${-w/2}Z`}/>
  <path fill={'url(#'+tone+'Right)'} d={`M${w-d} ${(w+d)/2-h}l${d} ${-d/2}v${h}l${-d} ${d/2}Z`}/>
  <path fill={'url(#'+tone+'Top)'} d={`M0 ${-h}l${w} ${w/2} -${d} ${d/2} -${w} ${-w/2}Z`}/>
 </g>
}
function Paint(){
 return <defs>
  {Object.entries(colors).flatMap(([name,c])=>['Top','Left','Right'].map((dir,j)=>
    <linearGradient id={name+dir} x2={j===1?'12%':'82%'} y2={j===0?'70%':'100%'}>
      <stop stop-color={c[j]}/><stop offset="1" stop-color={c[j+1]}/>
    </linearGradient>))}
  <linearGradient id="water" x1="0" y1="0" x2="1" y2=".23">
   <stop stop-color="#a1dbf7"/><stop offset=".43" stop-color="#4cafe6"/><stop offset="1" stop-color="#84d6ec"/>
  </linearGradient>
  <pattern id="checks" width="44" height="22" patternUnits="userSpaceOnUse">
    <path d="M0 0 44 22M0 22 44 0" fill="none" stroke="#a0bedc" stroke-width=".7" opacity=".38"/>
  </pattern>
  <pattern id="honey" width="39" height="22.52" patternUnits="userSpaceOnUse">
   <path d="M0 0H6.5L13 11.26H26L32.5 0H39M6.5 22.52 13 11.26M26 11.26 32.5 22.52" fill="none" stroke="white" stroke-width="1.7"/>
  </pattern>
  <radialGradient id="base-shadow"><stop stop-color="#4465a0" stop-opacity=".27"/><stop offset="1" stop-color="#658abb" stop-opacity="0"/></radialGradient>
  <linearGradient id="rim" x2=".15" y2="1"><stop stop-color="#d9eaff"/><stop offset="1" stop-color="#93b6e6"/></linearGradient>
 </defs>
}
function Plane({x=280,y,children}:{x?:number;y:number;children:ComponentChildren}){
 return <g transform={`matrix(1 .5 -1 .5 ${x} ${y})`}>{children}</g>
}
function Base({size=206,level=81,map=false}:{size?:number;level?:number;map?:boolean}){
 const edge=map?16:10
 const shape=`M280 ${level}l${size} ${size/2} -${size} ${size/2} -${size} ${-size/2}Z`
 return <>
   <ellipse cx="282" cy={level+size*.62+edge} rx={size+24} ry={size*.59} fill="url(#base-shadow)"/>
   <path d={shape} transform={`translate(2 ${edge+7})`} fill="#83a2d2" opacity=".18"/>
   <Block x={280} y={level+edge} w={size} d={size} h={edge} tone={map?'ice':'paper'} line={1.15}/>
   <path d={shape} fill={map?'#dcf1ea':'url(#checks)'} stroke="#a1bdd9" stroke-width="1"/>
   <path d={`M${280-size} ${level+size/2+edge-3}l${size} ${size/2} ${size} ${-size/2}`} fill="none" stroke="#fff" stroke-width="1.25" opacity=".8"/>
 </>
}
function Tree(){
 return <g>
   <ellipse cx="5" rx="13" ry="4.3" fill="#438b9f" opacity=".23"/>
   <path d="M0 0V-15" stroke="#245579" stroke-width="2.6" stroke-linecap="round"/>
   <path fill="url(#aquaLeft)" d="M0-5Q-11-6-8-18C-3-40 4-37 8-20Q12-7 0-5"/>
   <path fill="#0f6473" opacity=".56" d="M0-5Q6-17 0-32Q6-29 8-20Q12-7 0-5"/>
 </g>
}
function TreeRow({points}:{points:number[][]}){
 return <>{points.map(([x,y,s=1])=><use href="#tree" transform={`translate(${x} ${y}) scale(${s})`}/>)}</>
}
function House(){
 return <g stroke-linejoin="round">
   <path d="m-12 7 21-10 20 9-21 11z" fill="#6b9aa8" opacity=".3"/>
   <Block x={0} y={0} w={17} d={13} h={14} line={.65}/>
   <path d="M-13-7.5-4.5-17.5 4 1Z" fill="#fff" stroke="#6893b7" stroke-width=".65"/>
   <path d="m-15-7 10.5-10.5L10-24.75 0-14.5Z" fill="#86bbff" stroke="#29569f" stroke-width=".8"/>
   <path d="m-4.5-17.5 14.5-7.25L20-5.75 5.5 1.5Z" fill="url(#blueLeft)" stroke="#2053a9" stroke-width=".8"/>
   <path d="M-8 9v-9l5 2.5v9M9 4v-6l5-2.5v6" fill="#597fc0"/>
  </g>
}
function Apartments({h,n}:{h:number;n:number}){
 return <g>
  <Block x={0} y={0} w={25} d={21} h={h}/>
  <Block x={0} y={-h+1} w={26} d={22} h={3} tone="blue"/>
  <Block x={1} y={-h+2} w={11} d={10} h={7} line={.7}/>
  {Array.from({length:n},(_,i)=><g transform={`translate(-17 ${8-h+10*i})`}>
     <path fill="#669bdc" d="M0 4v5l5 2.5v-5zm8 4v5l5 2.5v-5z"/>
     <path fill="#3569ac" d="M25 10v5l14-7V3Z"/>
  </g>)}
 </g>
}
function Population(){
 const river="M-10 79C43 54 38 118 88 114S155 71 178 125 203 168 249 143"
 const roads="M-4 158H73V131H119V51H170V-10M134 241V183H65V149M46 164V236M111 45H243M188 45V94H242M197 176V242"
 const trees=[[183,121,.78],[195,128,1],[154,137,.73],[182,134,.71],[152,149,.8],[114,161,1],[126,166,.8],[96,178,.72],[140,192,1.1],[175,221,.9],[161,219,.7],[197,232,.62],[427,146,1.12],[443,149,.74],[466,172,.88],[449,184,1.17],[414,197,.8],[382,215,1],[397,215,.71],[203,243,.8],[219,248,1.05],[252,264,.74]]
 return <>
   <defs>
     <g id="house"><House/></g>
     <g id="tree"><Tree/></g>
     <clipPath id="land"><rect width="236" height="236"/></clipPath>
     <pattern id="crop" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M0 0v9" stroke="#83c5b5" stroke-width="2.5"/></pattern>
   </defs>
   <Base level={55} size={236} map/>
   <Plane y={55}>
    <g clip-path="url(#land)">
     <path d="M0 0H57V65H0ZM72 132H122V178H72ZM145 186H234V236H145Z" fill="#a7dcd0"/>
     <path d="M8 169H119V232H8ZM62 0H116V68H62ZM176 66H245V101H176Z" fill="#c8dcef"/>
     <path d="M132 10H225V77H132ZM80 208H180V233H80Z" fill="#8bbce7" opacity=".5"/>
     <path d="M0 0H88V94H0ZM0 116H44V187H0ZM48 184H128V242H48ZM151 142H245V245H151Z" fill="url(#crop)"/>
     <path fill="url(#honey)" opacity=".8" d="M0 0H241V242H0Z"/>
     <g fill="none" stroke-linejoin="round">
       <path d={roads} stroke="#acc8db" stroke-width="8"/>
       <path d={roads} stroke="#fff" stroke-width="6.5"/>
       <path d={river} stroke="#fff" stroke-width="47"/>
       <path d={river} stroke="#7dc6cb" stroke-width="41"/>
       <path d={river} stroke="url(#water)" stroke-width="37"/>
       <path d={river} stroke="#dbffff" stroke-width="1.6" stroke-dasharray="10 88 4 44"/>
       <path d={river} transform="translate(1 8)" stroke="white" opacity=".7" stroke-width="1" stroke-dasharray="21 57"/>
      </g>
    </g>
   </Plane>
   <TreeRow points={trees.slice(0,4)}/>
   <g transform="translate(323 209) rotate(49)">
     <path d="M-15 1Q-5-6 11 0Q-5 6-15 1" fill="white" stroke="#417cb6"/>
     <path d="M-8 0h9" stroke-width="3" stroke="#3876cd"/>
     <path d="M-14 1l-11-4m11 4-9 4" fill="none" stroke="#c7f8ff" stroke-width="1.8"/>
   </g>
   {[[261,87,.75],[282,104,.74],[299,110,.67],[335,125,.8],[400,154,.86],[429,173,.88]].map(([x,y,s])=><use href="#house" transform={`translate(${x} ${y}) scale(${s})`}/>)}
   {[[303,93,48,4],[332,106,70,6],[372,128,54,5],[315,124,39,3],[348,139,30,2],[403,160,39,3]].map(([x,y,h,n])=>
     <g transform={`translate(${x} ${y}) scale(.92)`}><Apartments h={h} n={n}/></g>)}
   <g transform="translate(275 153)">
     <path d="M-31 23 25-5" stroke="#177cad" stroke-width="11" opacity=".43"/>
     <path d="M-25 13v7m42-28v7" stroke="#6287ba" stroke-width="5"/>
     <path d="M-34 17 31-15.5" stroke="#396894" stroke-width="14"/>
     <path d="M-34 14 31-18.5" stroke="white" stroke-width="12"/>
     <path d="M-34 14 31-18.5" stroke="#8faeca" stroke-width="7"/>
     <path d="M-34 14 31-18.5" stroke="white" stroke-width="1" stroke-dasharray="5 4"/>
   </g>
   {[[161,148,.7],[180,158,.85],[218,170,.82],[231,179,.7],[147,170,1],[174,183,1.1],[202,196,.95],[226,210,.8],[255,206,.81],[271,214,.73],[388,175,.95],[420,187,.65],[403,195,.93],[380,204,.75]].map(([x,y,s])=><use href="#house" transform={`translate(${x} ${y}) scale(${s})`}/>)}
   <TreeRow points={trees.slice(4)}/>
   <g stroke="#2374bd" stroke-width="1.6" stroke-linejoin="round" fill="none">
    <path d="m234 240 18-9 24 2 6 11-18 9-24-2Z" fill="#d4efff"/>
    <path d="m282 244 24 2 6 11-18 9-24-2-6-11Z" fill="#ecfbff" opacity=".9"/>
    <path d="m234 240 -6-11 18-9 24 2 6 11" stroke-dasharray="4 4"/>
   </g>
 </>
}

export const ids=['population','edge','repairs','measurements'] as const
export type StudyId=typeof ids[number]
export function renderScene(id:StudyId){
 const part={population:Population,edge:Edge,repairs:Repairs,measurements:Trial}
 const View=part[id]
 return renderToString(<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 340" width="1120" height="680" stroke-linejoin="round" stroke-linecap="round"><Paint/><View/></svg>)
}


// The station, edge racks and telemetry console form a single connected site.
function Rack(){
 return <>
  <Block x={0} y={0} w={51} d={41} h={91} tone="slate"/>
  <Block x={0} y={-89} w={51} d={41} h={5} tone="paper"/>
  <g transform="matrix(1 .5 0 1 -41 -70)">
   {[0,1,2,3,4].map(i=><g transform={'translate(3 '+(3+i*17)+')'}>
      <rect width="45" height="14" rx="2" fill="url(#paperLeft)" stroke="#4572ad"/>
      <rect x="4" y="4" width="23" height="6" rx="2" fill="#2b5392"/>
      <path d="M8 6v2m4-2v2m4-2v2m4-2v2" stroke="#accbff" stroke-width="1.3"/>
      <circle cx="37" cy="7" r="2.3" fill="#0ba498"/>
   </g>)}
  </g>
  <g transform="matrix(1 -.5 0 1 10 -42)">
    <rect x="4" width="33" height="82" rx="2.5" fill="#4f78b9"/>
    <path d="M10 9H31M10 14H31M10 19H31M10 64H31M10 69H31M10 74H31" stroke="#b1c9f3" stroke-width="2"/>
  </g>
 </>
}
function Edge(){
 return <>
  <defs><g id="tree"><Tree/></g><g id="rack"><Rack/></g></defs>
  <Base level={88} size={206}/>
  <TreeRow points={[[283,130,.92],[293,122,1.32],[308,126,.75],[123,177,1.2],[139,182,.8],[110,183,.76],[431,192,1.12],[414,212,.84]]}/>
  <path d="m200 198 61-33 48 23 52-24m-160 35 64 32 83-41" stroke="#adc6da" stroke-width="8" fill="none"/>
  <path d="m200 198 61-33 48 23 52-24m-160 35 64 32 83-41" stroke="white" stroke-width="4" fill="none"/>
  <Block x={349} y={147} w={89} d={67} h={7} tone="sky"/>
  <use href="#rack" x="352" y="147"/>
  <use href="#rack" transform="translate(379 175) scale(.82)"/>
  <g transform="translate(201 191)">
   <Block x={0} y={-19} w={52} d={52} h={9} tone="sky"/>
   <path d="M-38 12 -7-112H7L38 12 0 27ZM0-102V27" fill="#d9ebff" fill-opacity=".5" stroke="#234d91" stroke-width="5"/>
   <g fill="none" stroke="#4574b3" stroke-width="2.5">
     <path d="M-36 9 0-13 26-26 0-52 -16-67 0-88 10-95M36 10 0-13 -26-26 0-52 16-67 0-88 -10-95"/>
     <path d="M0 25 26-26 0-13 -26-26 0 25M0-14 16-67 0-52 -16-67Z"/>
   </g>
   <path d="M-28-22 0-8 28-22M-18-65 0-56 18-65" stroke="#193f87" stroke-width="4" fill="none"/>
   <Block x={0} y={-118} w={25} d={25} h={5} tone="blue"/>
   <path d="M0-121V-151M-22-134V-107M22-134V-107" fill="none" stroke="#143c85" stroke-width="4"/>
   <path d="M-22-117H22" stroke="#496da7" stroke-width="4"/>
   <circle cy="-152" r="4.4" fill="#18acae" stroke="white" stroke-width="1.5"/>
   {[-1,1].map(sign=><g transform={'scale('+sign+' 1)'}>
    <rect x="18" y="-144" width="14" height="42" rx="5" fill="url(#paperRight)" stroke="#29609d" stroke-width="1.5"/>
    <rect x="15" y="-144" width="12" height="42" rx="4" fill="#feffff" stroke="#3c72b3" stroke-width="1.4"/>
    <path d="M19-110H23" stroke="#4ba3c6" stroke-width="2.5"/>
   </g>)}
   <rect x="-7" y="-130" width="14" height="40" rx="4" fill="white" stroke="#224e98" stroke-width="2"/>
   <path d="M-2-98H2" stroke="#3370cf" stroke-width="2.5"/>
  </g>
  <g transform="translate(292 248)">
   <Block x={-8} y={-9} w={32} d={25} h={4} tone="sky"/>
   <path d="M0 0V-25" stroke="#44679d" stroke-width="11"/>
   <path d="M-2 -1V-23" stroke="#83a7da" stroke-width="6"/>
   <g transform="matrix(1 -.5 0 1 -42 -51)">
    <rect width="84" height="52" x="4" y="-2" fill="url(#skyRight)" rx="6" stroke="#426fa9"/>
    <rect width="84" height="52" fill="#173e78" rx="6" stroke="#213c70"/>
    <path d="M11 12H74M11 26H74M11 40H74M27 9V43M43 9V43M59 9V43" stroke="#45669e" stroke-width="1.1" fill="none"/>
    <path d="M9 30H22L29 22 37 36 47 10 55 30 62 24H75" fill="none" stroke="#6cfae4" stroke-width="2.8"/>
   </g>
  </g>
  <TreeRow points={[[223,243,.72],[237,253,1.25],[360,238,.76]]}/>
 </>
}

function Editor(){
 const lines=[
  [0,33,52,13],[1,26,46,17],[1,40,35],[2,16,61],[2,58,24],[1,19,29,34],
  [1,44,20],[0,22,42,13],[1,54,35]
 ]
 return <g transform="matrix(1 .44 0 1 126 30)">
   <path d="M7 0 16-6H192Q204-6 204 6V137L194 144 187 37Z" fill="url(#skyRight)" stroke="#527db6" stroke-width="1.5"/>
   <rect width="194" height="146" rx="10" fill="url(#paperTop)" stroke="#547cae" stroke-width="1.6"/>
   <path d="M0 24V10Q0 0 10 0H184Q194 0 194 10V24Z" fill="url(#blueLeft)"/>
   <path d="M24 25V145" stroke="#d0e0fa"/>
   <path d="M74 12H167" stroke="#90b8fd" stroke-width="4"/>
   {[13,23,33].map(x=><circle cx={x} cy="12" r="3.1" fill={x===33?'#88e3d1':'white'}/>)}
   <path d="M26 78H191V103H26Z" fill="#e3eefe"/>
   {lines.map(([level,...widths],i)=>{
     let x=34+level*13
     return <g transform={'translate(0 '+(36+i*12)+')'}>
       <path d="M9 0H16" stroke="#bccfe5" stroke-width="3"/>
       {widths.map((w,j)=>{
        const start=x
        x+=w+8
        return <path d={'M'+start+' 0h'+w} stroke={['#285dcc','#36a9ab','#7c9cdb','#254d93'][(i+j)%4]} stroke-width="5"/>
       })}
     </g>
   })}
 </g>
}
function Repairs(){
 return <>
  <Base size={210} level={83}/>
  <g fill="none" stroke-width="2.5">
   <path d="M200 219 359 140 431 176 344 220 316 206" stroke="#6a91cf" stroke-dasharray="6 5"/>
   <path d="M208 214 288 254 411 193M300 187 392 141" stroke="#a0bfde"/>
   <g fill="#fff" stroke="#82a7d0">
    <ellipse cx="410" cy="194" rx="6.5" ry="3.5"/>
    <ellipse cx="291" cy="252" rx="7" ry="3.5"/>
   </g>
  </g>
  {[[354,132,'aqua'],[420,164,'sky'],[363,190,'blue']].map(([x,y,tone])=>
    <g transform={`translate(${x} ${y})`}>
      <Block x={0} y={-19} w={35} d={35} h={34} tone={tone as Tone}/>
      <path d="M-22-29 -9-22M-22-22 -14-18" fill="none" stroke="#e9f5ff" stroke-width="3"/>
      <path d="m-13-35 14-7 14 7-14 7Z" fill="none" stroke="white" opacity=".76" stroke-width="1.75"/>
    </g>)}
  <path fill="#2453a5" opacity=".12" d="m126 178 197 83 61-35-202-84Z"/>
  <Editor/>
  <g transform="translate(216 240)">
   <Block x={0} y={-10} w={36} d={33} h={6} tone="blue"/>
   <g stroke="white" stroke-width="2.8" fill="none" transform="matrix(1 .5 -1 .5 0 -16)">
    <path d="m12 12-6 5 6 5m10-10 6 5-6 5m-7 4 5-17"/>
   </g>
  </g>
 </>
}

function Chip({left}:{left:boolean}){
 const tone=left?'blue':'aqua'
 return <g transform={`translate(${left?176:384} 207)`}>
  <g fill="none" stroke="#6c8fb9" stroke-width="4.2">
   {[0,1,2,3,4].map(i=><g transform={`translate(${i*10-20} ${i*5-10})`}>
    <path d="m-24 12-9 4.5M24-12l9-4.5"/>
   </g>)}
   {[0,1,2,3,4].map(i=><g transform={`translate(${i*10-20} ${10-i*5})`}>
    <path d="m-24-12-9-4.5M24 12l9 4.5"/>
   </g>)}
  </g>
  <Block x={0} y={-27} w={54} d={54} h={10} tone="slate"/>
  <Block x={0} y={-34} w={46} d={46} h={10} tone="paper"/>
  <Block x={0} y={-37} w={39} d={39} h={13} tone={tone}/>
  <g transform="matrix(1 .45 -.72 .65 0 -30)" stroke="white" stroke-width="5.5" fill="none">
    {left?<path d="M-11 13 0-13 11 13M-7 5H7"/>:<path d="M-9 0H2Q11 0 11-6Q11-13 3-13H-9V13H2Q12 13 12 6Q12 0 2 0"/>}
  </g>
 </g>
}
function Trial(){
 return <>
   <Base size={215} level={80}/>
   <g transform="translate(280 126)">
    <ellipse fill="url(#base-shadow)" rx="100" ry="22" cy="91"/>
    <path d="M-104 69-58 92-19 73H20L58 92 104 69" stroke="#85afd8" fill="none" stroke-width="4"/>
    {[-1,1].map(side=><g transform={'scale('+side+' 1)'}>
      <path d="M128 60 105 48 50 76M106 91 61 113 31 98" stroke="#84a9d6" stroke-width="1.8" fill="none"/>
      <circle cx="31" cy="98" r="4" stroke="#5d8ddb" stroke-width="2" fill="white"/>
      <circle cx="105" cy="48" r="3" fill="#618bc5"/>
      <g transform="rotate(43)">
       <rect x="-7" y="-93" width="16" height="22" rx="2" fill="url(#skyRight)" stroke="#4e7abe" stroke-width="1.8"/>
       <rect x="-11" y="-97" width="24" height="11" rx="4" fill="url(#blueLeft)" stroke="#375a9c" stroke-width="1.7"/>
      </g>
    </g>)}
    <rect x="-9" y="-94" width="23" height="19" fill="url(#skyLeft)" stroke="#284b8c" stroke-width="2"/>
    <rect x="-17" y="-107" width="40" height="17" rx="5" fill="url(#blueLeft)" stroke="#284b8c" stroke-width="1.6"/>
    <path d="M-10-103v8m6-8v8m6-8v8m6-8v8m6-8v8" stroke="#91bdfa" stroke-width="2"/>
    <circle cx="9" cy="2" r="81" fill="url(#blueRight)" stroke="#1d4589" stroke-width="1.5"/>
    <circle r="81" fill="url(#skyTop)" stroke="#2963b4" stroke-width="2.2"/>
    <circle r="74" fill="url(#paperTop)" stroke="#4d7dcb" stroke-width="1.6"/>
    <circle r="65" stroke="#779bc5" stroke-width="5.8" fill="none" stroke-dasharray="1.45 5.357" stroke-linecap="butt"/>
    {Array.from({length:12},(_,i)=><path d="M0-68V-58" stroke="#285491" stroke-width="3.5" transform={'rotate('+i*30+')'}/>)}
    <path d="M0-52A52 52 0 0 1 49 17" fill="none" stroke="#32b7b0" stroke-width="6"/>
    <path d="M-40 33A52 52 0 0 1 -10-51" fill="none" stroke="#477fda" stroke-width="6"/>
    <g transform="translate(0 33)" stroke="#718db4" stroke-width="2">
     <circle r="14" fill="#e1edff"/>
     <path d="M0 0 6-6M0-14v4m10 10h4m-28 0h4" stroke="#486da3"/>
    </g>
   </g>
   <Chip left/><Chip left={false}/>
 </>
}
