import {Icon} from './icons'
import {label,t} from './shared'

function Playback({app}:{app:string}){
 return <button class="playback" aria-pressed="false" {...label('Pause '+app,'Tạm dừng '+app)}>
   <Icon name="pause" size={16}/><Icon name="play" size={16}/>
 </button>
}

const courses=[
  [0,1,'SQL','#d8e8ff','#2756b0'],
  [1,0,'UX','#f8e0ed','#a63670'],
  [1,2,'OOP','#dde6ff','#444fb1'],
  [2,1,'DSA','#e3defd','#6c48a1'],
  [3,0,'AI','#c8f1e6','#076860'],
  [3,2,'OS','#ffebcd','#9c530e'],
  [4,1,'Web','#d8e8ff','#2756b0']
] as const
export function Planner(){
 return <div class="demo planner" data-app="UStudy" role="group" {...label('Interactive UStudy example','Minh họa tương tác UStudy')}>

   <div class="demo-head">
      <b><Icon name="school" size={20}/>UStudy</b>
      <div class="demo-tabs">
        <button data-demo="calendar" aria-pressed="true">{t('Schedule','Xếp lịch')}</button>
        <button data-demo="gpa" aria-pressed="false">GPA</button>
      </div>
      <Playback app="UStudy"/>
   </div>
   <div class="scene schedule" data-slot="1">
     <div class="paper">
       <div class="sheet-top">
         <b>{t('Weekly timetable','Lịch học trong tuần')}</b>
         <span class="alert">{t('Time conflict','Trùng lịch')}</span>
         <span class="clear"><Icon name="check" size={14}/>{t('No conflicts','Lịch hợp lệ')}</span>
       </div>
       <div class="calendar" aria-hidden="true">
        <div class="days"><i/>{['Mon','Tue','Wed','Thu','Fri'].map((day,i)=><span>{t(day,'T'+(i+2))}</span>)}</div>
        {['07:30','09:30','13:30'].map(tm=><div class="period"><time>{tm}</time><i/><i/><i/><i/><i/></div>)}
        <div class="grid-cells">
          {courses.map(([x,y,code,bg,ink],i)=>
            <span class={'tile tile-'+i} style={`left:${x*20}%;top:${y/3*100}%;--tint:${bg};--color:${ink}`}>{code}</span>)}
          <span class="tile ghost"/>
          <span class="tile ml">ML</span>
          <div class="trail" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path fill="none" stroke="#2562de" stroke-dasharray="4 4" stroke-width="1.8" vector-effect="non-scaling-stroke"/></svg></div>
          <div class="pointer" aria-hidden="true"><svg viewBox="0 0 26 30"><path fill="#112d62" stroke="white" stroke-width="2" stroke-linejoin="round" d="M2 2 23 15 14 17 10 27Z"/></svg></div>
          <div class="pop" aria-hidden="true">{Array.from({length:12},(_,i)=><i style={'--a:'+i*30+'deg;--r:'+(i%2?6:9)+'cqw'}/>)}</div>
        </div>
       </div>
     </div>
     <div class="demo-foot schedule-foot">
       <span>{t('ML section','Ca học ML')}</span>
       <div class="slots">
         {['Mon 09:30','Wed 13:30','Fri 07:30'].map((day,i)=><button data-slot={i} aria-pressed={i===1?'true':'false'}>{t(day,['T2 09:30','T4 13:30','T6 07:30'][i])}</button>)}
       </div>
     </div>
     <span class="sr-only slot-status" role="status"></span>
   </div>
   <div class="scene grades" hidden>
     <div class="paper">
      <div class="sheet-top"><b>{t('GPA forecast','Dự báo GPA')}</b><span>{t('10 credits','10 tín chỉ')}</span></div>
      <div class="courses"><div>
        <p>{t('Databases','Cơ sở dữ liệu')}<span>3</span><b>8.0</b></p>
        <p>{t('Algorithms','Thuật toán')}<span>3</span><b>8.5</b></p>
        <p class="live">{t('Machine learning','Học máy')}<span>4</span><b id="grade">9.0</b></p>
        <small>{t('Course · credits · grade','Môn học · tín chỉ · điểm')}</small>
      </div>
      <div class="gpa">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="52" stroke="#e9eef7" stroke-width="9" fill="none"/>
          <circle id="arc" cx="60" cy="60" r="52" stroke="#2660cf" stroke-width="9" stroke-linecap="round" fill="none" stroke-dasharray="279.35 327" transform="rotate(-90 60 60)"/>
        </svg>
        <div class="gpa-label"><small>GPA</small><output for="mark" id="average" aria-live="polite">8.55</output></div>
      </div></div>
     </div>
     <label class="demo-foot mark">{t('Try an ML grade','Thử điểm Học máy')}<input type="range" id="mark" min="0" max="10" value="9" step=".1"/></label>
   </div>
 </div>
}
export function Speech(){
 return <div class="demo speech" data-app="VoxBridge" role="group" {...label('VoxBridge translation animation','Minh họa dịch giọng nói VoxBridge')}>
   <div class="demo-head">
     <b><svg aria-hidden="true" width="21" height="21" viewBox="0 0 22 22"><path d="M2 8v6m4-9v12M11 2v18m5-15v12m4-9v6" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>VoxBridge</b>
     <span class="offline"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 3q-1.2-1.2-3.5 1L14 7.5 4 5 2 7l8 5-4 5-3-.5-1 1.5 4 1 1 4 1.5-1-.5-3 5-4 5 8 2-2-2.5-10L21 7q1.2-2.4 0-4Z"/></svg>{t('Offline','Ngoại tuyến')}</span>
     <Playback app="VoxBridge"/>
   </div>
   <div class="scene voice">
     <div class="dialogue">
       <div class="phrase source"><b>VI</b><span lang="vi">Trạm xe buýt gần nhất ở đâu?</span></div>
       <canvas class="ribbon" width="640" height="202" aria-hidden="true"/>
       <div class="phrase target"><b>EN</b><span lang="en">Where’s the nearest bus stop?</span></div>
     </div>
     <div class="demo-foot">
       <button id="reverse"><span class="direction"><span>VI</span> <Icon name="right" size={15}/> <span>EN</span></span><span class="sr-only reverse-label">Reverse translation direction</span>
       <svg class="swap" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="M3 8h17l-4-4m5 12H4l4 4"/></svg></button>
       <div class="stages" aria-hidden="true">{[['Listen','Nhận âm'],['Translate','Dịch'],['Speak','Đọc']].map(([en,vi])=><span>{t(en,vi)}</span>)}</div>
       <button id="example" {...label('Next conversation example','Câu hội thoại tiếp theo')}><Icon name="right" size={19}/></button>
     </div>
   </div>
 </div>
}
