import {Icon} from './icons'
import {studies,type Study} from './studies'
import {t,label} from './shared'
import {Plate} from './plates'
import {Chart} from './charts'

function Credit({study}:{study:Study}){
 const main=study.id==='population'
 return <div class="credit">
   <strong>{main?t('First author','Tác giả chính'):t('Co-author','Đồng tác giả')}</strong>
   <span>{main?t('Preparing submission','Đang chuẩn bị nộp bài'):t('Under review','Đang phản biện')}</span>
 </div>
}
function Stack({study}:{study:Study}){
 const vi:Record<string,string>={'Randomized paired study':'Thực nghiệm ghép cặp ngẫu nhiên','Repository mining':'Khai thác kho mã','LLM evaluation':'Đánh giá LLM','Conformal prediction':'Dự báo conformal','Gradient boosting':'Tăng cường gradient'}
 return <ul class="stack" role="list">{study.tools.map(s=><li>{vi[s]?t(s,vi[s]):s}</li>)}</ul>
}
export function Research(){
 return <section class="block wrap" id="research">
   <div class="study-header">
     <h2>{t('Research','Nghiên cứu')}</h2>
     <button class="art-toggle" aria-pressed="false" {...label('Pause research animations','Dừng chuyển động minh họa')}>
       <Icon name="pause" size={16}/><Icon name="play" size={16}/>
     </button>
   </div>
   {studies.map(s=><article class={'study '+s.id}>
     <div class="visual"><Plate id={s.id}/></div>
     <div class="synopsis">
       <Credit study={s}/>
       <h3><a href={'#'+s.id} class="stretched">{t(...s.title)}</a></h3>
       <p>{t(...s.summary)}</p>
       <Stack study={s}/>
       <span class="textlink" aria-hidden="true">{t('Read research note','Đọc bài nghiên cứu')}<Icon name="right" size={17}/></span>
     </div>
   </article>)}
 </section>
}
export function Readers(){
 return <div class="library">
   {studies.map((s,i)=>{
    const next=studies[(i+1)%studies.length]
    return <article id={s.id} class="reader" aria-labelledby={'title-'+s.id}>
     <div class="reader-bar"><div class="reading">
       <a href="#research" class="back"><Icon name="left"/>{t('All research','Tất cả nghiên cứu')}</a>
       <button class="close" {...label('Close article','Đóng bài viết')}><Icon name="close" size={23}/></button>
     </div><div class="progress"/></div>
     <div class="reading prose">
       <div class="byline"><Credit study={s}/><span>{t(s.month[0]+' – present',s.month[1]+' – nay')}</span></div>
       <h1 tabIndex={-1} id={'title-'+s.id}>{t(...s.title)}</h1>
       <Stack study={s}/>
       <h2>{t(...s.question)}</h2>
       <p>{t(...s.lead)}</p>
       <h2>{t(...s.approach)}</h2>
       <p>{t(...s.work)}</p><p>{t(...s.test)}</p>
       <Chart id={s.id}/>
       <p>{t(...s.analysis)}</p>
       <h2>{t('What the results leave open','Điều còn bỏ ngỏ')}</h2>
       <p>{t(...s.caveat)}</p>
       {s.note&&<aside><h2>{t('Trying the map during storms','Thử dùng bản đồ khi có bão')}</h2><p>{t(...s.note)}</p></aside>}
       <a class="next" href={'#'+next.id}><small>{t('Next study','Bài tiếp theo')}</small><span>{t(...next.title)}<Icon name="right" size={22}/></span></a>
     </div>
    </article>
   })}
 </div>
}
