import {Icon} from './icons'
import {t,label} from './shared'
import {Planner,Speech} from './demos'

function Calendar(){
 const blocks=[[0,0,1],[2,0,0],[4,0,2],[1,1,2],[3,1,1],[0,2,0],[2,2,2],[4,2,1]]
 return <svg viewBox="0 0 560 300" aria-hidden="true">
   <defs>
    <pattern id="isometric" width="56" height="28" patternUnits="userSpaceOnUse" x="0" y="10">
      <path fill="none" stroke="#cfdeef" stroke-width=".7" d="M0 0 56 28M0 28 56 0"/>
    </pattern>
    <g id="page">
      <rect width="230" height="164" rx="13" fill="white" stroke="#6989bd" stroke-width="1.5"/>
    </g>
    <g id="ring" fill="none" stroke-linecap="round" stroke-linejoin="round">
      <path d="M-5-3C-6-22 8-37 13-22C19-8 8 14-1 11" stroke="#153a79" stroke-width="5"/>
      <path d="M-5-3C-6-22 8-37 13-22C19-8 8 14-1 11" stroke="#799ad2" stroke-width="2"/>
    </g>
   </defs>
   <rect width="560" height="300" fill="url(#isometric)" opacity=".75"/>
   <g transform="translate(247 60)">
     <g transform="translate(1 24) matrix(.96 .48 -.96 .48 0 0)" fill="#abcae8"><rect width="230" height="164" rx="13" opacity=".65"/></g>
     {[13,9,5,0].map((d,i)=><g transform={'translate(0 '+d+') matrix(.96 .48 -.96 .48 0 0)'}>
       <use href="#page"/>
       {i===3&&<>
        <path d="M0 34V13Q0 0 13 0H217Q230 0 230 13V34Z" fill="#2c62c9" stroke="#285298" stroke-width="1.2"/>
        {Array.from({length:6},(_,k)=><circle cx={20+k*38} cy={13} r="4.8" fill="#153675"/>)}
        <path d="M14 50H216M14 84H216M14 118H216M14 152H216M14 50V152M54 50V152M94 50V152M134 50V152M174 50V152M216 50V152" fill="none" stroke="#b8cbea" stroke-width="1.2"/>
        {Array.from({length:5},(_,k)=><path d={'M'+(28+k*40)+' 42h13'} stroke="#7991c0" stroke-width="2.6" stroke-linecap="round"/>)}
        {blocks.map(([x,y,c],i)=><g transform={'translate('+(17+x*40)+' '+(53+y*34)+')'}>
          <g class={'module m'+i} style={'--lag:'+i*.48+'s'}>
            <rect width="34" height="28" rx="4" y="1.5" fill={['#87aee4','#77b7bf','#315eb1'][c]}/>
            <rect width="34" height="28" rx="4" y="-1.5" stroke={['#a1c6f8','#80bbca','#346ed7'][c]} fill={['#cfe4ff','#b2e2e4','#4d84e2'][c]}/>
            <path d="M7 8h17M7 14h10" fill="none" stroke={c===2?'#f0f7ff':'#6190bc'} stroke-width="1.8" stroke-linecap="round"/>
          </g>
        </g>)}
       </>}
     </g>)}
     {Array.from({length:6},(_,i)=><use href="#ring" x={5+i*36.5} y={5+i*18.25}/>)}
   </g>
   <g transform="translate(362 182)">
     <g class="confirmed">
       <circle cx="2" cy="4" r="28" fill="#b7d2f5"/>
       <circle r="27" fill="white" stroke="#3c67b3" stroke-width="1.5"/>
       <path class="checkmark" d="m-12 0 8 8L13-9" stroke="#295ece" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="4"/>
     </g>
   </g>
 </svg>
}

function Sound(){
 const strokes=[]
 for(let i=0;i<103;i++){
   const x=78+3.96*i
   const peak=(c:number,r:number)=>Math.exp(-(((i-c)/r)**2))
   const range=(6+peak(13,5)*22+peak(31,8)*75+peak(42,5)*49+peak(62,6)*68+peak(72,8)*43+peak(86,4)*30)
   const h=range*(.83+.17*cos(i*2.26))
   strokes.push(<path d={'M'+x.toFixed(1)+' '+(-h).toFixed(1)+'v'+(h*1.96).toFixed(1)}/>)
 }
 return <svg viewBox="0 0 560 300" aria-hidden="true">
   <defs>
    <pattern id="voice-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".92" fill="#a6bed1"/></pattern>
    <linearGradient id="vox-ink" gradientUnits="userSpaceOnUse" x1="78" x2="486"><stop stop-color="#2460cb"/><stop offset=".42" stop-color="#3367ce"/><stop offset=".64" stop-color="#148584"/><stop offset="1" stop-color="#0a767d"/></linearGradient>
    <g id="sound-form" stroke="url(#vox-ink)" stroke-width="2.5" stroke-linecap="round">{strokes}</g>
    <clipPath id="sound-clip"><rect class="excerpt" x="124" y="-100" width="81" height="200"/></clipPath>
   </defs>
   <rect width="560" height="300" fill="url(#voice-dots)" opacity=".6"/>
   <g transform="translate(0 150)">
     <path d="M0 0H560" stroke="#8fb6cb" stroke-dasharray="3 5"/>
     <path d="M110 -90H450M110 90H450" fill="none" stroke="#cde2eb" stroke-dasharray="4 6"/>
     <g class="speaking">
       <use href="#sound-form" opacity=".85"/>
       <g clip-path="url(#sound-clip)"><use href="#sound-form" transform="scale(1 1.23)"/></g>
     </g>
     <g class="sweep" stroke="#176b91" opacity=".55">
       <path d="M164 -89V89" stroke-width="1.3"/>
       <circle cx="164" cy="-90" r="3" fill="#3387ae"/><circle cx="164" cy="90" r="3" fill="#3387ae"/>
     </g>
     {[0,1].map((i)=><g transform={'translate('+(i?516:44)+' 0)'} stroke={i?'#469a9b':'#5683cb'}>
       <circle r="19" stroke-width="1.2" fill="#fff"/>
       <path d={i?'M-2-5H-8V5H-2M-8 0H-3M1 5V-5L8 5V-5':'M-7-5 -3 5 1-5M5-5V5'} fill="none" stroke={i?'#08676c':'#235abe'} stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"/>
     </g>)}
   </g>
 </svg>
}
const {cos}=Math

export function ProjectArt({app}:{app:'UStudy'|'VoxBridge'}){
 const plan=app==='UStudy'
 const heading=plan?t('Schedule & GPA','Xếp lịch và GPA'):t('Offline translation','Dịch ngoại tuyến')
 return <>
  <div class={'project-art '+(plan?'u-art':'v-art')}>
    <button class="open-demo" data-open={app} aria-haspopup="dialog" {...label(plan?'Try the UStudy demo':'Try the VoxBridge demo',plan?'Xem minh họa UStudy':'Xem minh họa VoxBridge')}>
     {plan?<Calendar/>:<Sound/>}
    </button>
    <button class="art-pause" aria-pressed="false" {...label('Pause '+app+' illustration','Dừng minh họa '+app)}><Icon name="pause" size={15}/><Icon name="play" size={15}/></button>
  </div>
  <dialog id={'demo-'+app} aria-labelledby={'demo-title-'+app}>
   <div class="modal-head"><h3 id={'demo-title-'+app}>{heading}</h3>
    <button class="dismiss" {...label('Close demo','Đóng minh họa')}><Icon name="close" size={20}/></button>
   </div>
   {plan?<Planner/>:<Speech/>}
   <p class="note">{plan?t('Try a different machine learning (ML) section, or change its grade in the GPA tab. This example uses sample courses.','Thử chọn ca học khác cho môn Học máy (ML) hoặc thay đổi điểm ở thẻ GPA. Các môn học dùng dữ liệu minh họa.'):t('Switch languages or advance to the next example. These prepared translations illustrate the on-device workflow.','Đảo chiều ngôn ngữ hoặc chuyển sang câu tiếp theo. Các bản dịch mẫu minh họa cách ứng dụng xử lý trên thiết bị.')}</p>
  </dialog>
 </>
}
