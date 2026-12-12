import {ProjectArt} from './art'
import {Download,Social,scholar,email,t,outside,label} from './shared'
import {Icon} from './icons'
const professor='https://www.fit.hcmus.edu.vn/~ctduc/'
const school='https://hcmus.edu.vn/'
const study='https://ustudy.unopia.io.vn/setup'
const security='https://ustudy.unopia.io.vn/privacy'
function Tech({items}:{items:string[]}){
 return <ul class="tech" role="list" {...label('Technology','Công nghệ')}>{items.map(word=><li>
   <svg width="17" height="17" viewBox="0 0 20 20" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" fill="none">
   {({
     'AES-256-GCM':<path d="M3 4 10 1l7 3v5q0 6-7 10-7-4-7-10ZM7 10l2 2 4-5"/>,
     PBKDF2:<><circle cx="6" cy="7" r="4"/><path d="m9 10 8 8m-1-6-3 3m6 0-3 3"/></>,
     'Cloudflare D1':<><ellipse cx="10" cy="4" rx="7.4" ry="2.8"/><path d="M2.6 4v12a7.4 2.8 0 0 0 14.8 0V4M2.6 10a7.4 2.8 0 0 0 14.8 0"/></>,
     PhoWhisper:<path d="M2 8v4m4-7v10m4-13v16m4-12v8m4-7v6"/>,
     Parakeet:<path d="M2 10h3l2-7 4 14 3-10 1 3h3"/>,
     EnViT5:<path d="M2 7h15l-4-4m5 10H3l4 4"/>,
     'Hexagon NPU':<path d="M4 4h12v12H4ZM7 1v3m6-3v3M7 16v3m6-3v3M1 7h3m-3 6h3m12-6h3m-3 6h3M8 8h4v4H8z"/>
   } as Record<string,import('preact').ComponentChildren>)[word]}
   </svg>{word==='Cloudflare D1'?<a href={security} {...outside}>{word}</a>:word}</li>)}</ul>
}
export function Projects(){
 return <section class="block wrap" id="projects">
   <h2>{t('Projects','Dự án')}</h2>
   <div class="projects">
    <article>
      <ProjectArt app="UStudy"/>
      <div class="description">
       <div class="project-heading"><h3><a href={study} {...outside}>UStudy <Icon name="upRight" size={24}/></a></h3>
       <span class="project-role">{t('Team lead','Trưởng nhóm')}</span></div>
       <p>{t(<>Students at <b>HCMUS use UStudy</b> to plan their semesters. I led the team that built and launched the web and Android app. Students can put a tentative schedule next to their degree requirements and see how a course or a retake could change their GPA.</>,<><b>Sinh viên HCMUS đang dùng UStudy</b> để lên kế hoạch từng học kỳ. Mình dẫn dắt nhóm xây dựng và đưa ứng dụng lên web và Android. Các bạn có thể xếp lịch, đối chiếu với lộ trình riêng của ngành và thử xem điểm một môn hoặc lần học lại sẽ ảnh hưởng thế nào đến GPA.</>)}</p>
       <p>{t('We encrypted students’ academic records on their own devices and kept usage statistics in a separate database.','Nhóm mã hóa hồ sơ học tập chính ngay trên thiết bị của sinh viên và tách riêng cơ sở dữ liệu thống kê lượt dùng.')}</p>
       <Tech items={['AES-256-GCM','PBKDF2','Cloudflare D1']}/>
       <div class="project-links"><a class="textlink" {...outside} href={study}>{t('Open UStudy','Mở UStudy')}<Icon name="upRight" size={15}/></a><button class="textlink" data-open="UStudy" aria-haspopup="dialog">{t('Try scheduling','Thử xếp lịch')}<Icon name="expand" size={15}/></button></div>
      </div>
    </article>
    <article>
     <ProjectArt app="VoxBridge"/>
     <div class="description">
       <div class="project-heading"><h3>VoxBridge</h3>
       <span class="project-role">{t('OneVoice · Phase 3','OneVoice · Vòng 3')}</span></div>
       <p>{t('What happens when two people need a translator and neither has a signal? Our team built an Android app for two-way speech translation between Vietnamese and English. In the third round of the OneVoice AI Challenge, we demonstrated a conversation with airplane mode on.',
       'Hai người cần phiên dịch nhưng cả hai đều mất sóng thì sao? Nhóm mình phát triển ứng dụng Android dịch giọng nói hai chiều Việt–Anh. Ở vòng ba OneVoice AI Challenge, nhóm trình diễn một cuộc hội thoại khi điện thoại đang ở chế độ máy bay.')}</p>
       <p>{t('PhoWhisper transcribes Vietnamese and Parakeet handles English. EnViT5 translates the text, then Piper reads it aloud. The pipeline runs on a Snapdragon 8 Gen 3 device, with the Hexagon NPU accelerating inference.',
       'PhoWhisper nhận dạng tiếng Việt, Parakeet nhận dạng tiếng Anh. EnViT5 dịch văn bản rồi Piper đọc bản dịch thành tiếng. Toàn bộ quá trình diễn ra trên máy dùng Snapdragon 8 Gen 3, với bộ xử lý Hexagon NPU tăng tốc suy luận.')}</p>
       <Tech items={['PhoWhisper','Parakeet','EnViT5','Hexagon NPU']}/>
       <div class="project-links"><button class="textlink" data-open="VoxBridge" aria-haspopup="dialog">{t('See a conversation','Xem hội thoại mẫu')}<Icon name="expand" size={15}/></button></div>
     </div>
    </article>
   </div>
 </section>
}

function Reference(){
 return <section class="reference">
   <h3>{t('Academic reference','Người tham chiếu')}</h3>
   <div class="ref">
     <a class="person" href={professor} {...outside}>{t('Dr. Chau Thanh Duc','TS. Châu Thành Đức')}<Icon name="upRight" size={19}/></a>
     <p>{t('Head of the Knowledge Technology Laboratory, University of Science, VNU-HCM','Trưởng Phòng thí nghiệm Công nghệ Tri thức, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM')}</p>
     <div class="project-links">
       <a class="textlink" href={professor} {...outside}>{t('Faculty page','Trang giảng viên')}<Icon name="upRight" size={15}/></a>
       <a class="textlink" href={scholar} {...outside}>Google Scholar<Icon name="upRight" size={15}/></a>
     </div>
   </div>
 </section>
}
export function Profile(){
 return <section class="block wrap" id="about">
  <h2>{t('About me','Về mình')}</h2>
  <div class="bio">
    <div class="story">
      <p>{t('I spent my first years at university trying to work out what I wanted to do. Hackathons gave me a reason to build things quickly. Leading UStudy meant staying with a product long enough to see other students use it.',
      'Những năm đầu đại học, mình dành nhiều thời gian để thử xem bản thân hợp với điều gì. Các cuộc thi hackathon cho mình cơ hội làm ra một sản phẩm trong vài ngày. Với UStudy, mình được đi cùng sản phẩm đủ lâu để thấy các bạn sinh viên dùng nó trong việc học hằng ngày.')}</p>
      <p>{t(<>In 2026, I joined the Knowledge Technology Laboratory at HCMUS. Working with <a href={professor} {...outside}>Dr. Chau Thanh Duc</a> and the lab made me want to spend more time on the questions that come before building a product. Who will act on a prediction? What evidence would make it trustworthy enough for that decision?</>,<>Năm 2026, mình gia nhập Phòng thí nghiệm Công nghệ Tri thức tại HCMUS. Làm việc cùng <a href={professor} {...outside}>thầy Châu Thành Đức</a> và các anh chị trong nhóm, mình muốn dành nhiều thời gian hơn cho những câu hỏi có trước khi xây sản phẩm. Ai sẽ dùng dự báo này để ra quyết định? Và họ cần bằng chứng gì để có thể tin vào dự báo đó?</>)}</p>
      <p>{t('That led me to population mapping in Vietnam. I’m now interested in how public records can help us check a forecast against what happens on the ground. When a storm crosses a district, can we trace which roads closed, which clinics became harder to reach and which reports still need someone to verify them?',
      'Những câu hỏi ấy đưa mình đến bài toán lập bản đồ dân số Việt Nam. Mình muốn đi xa hơn một bước, từ dự báo đến những gì thực sự xảy ra. Khi bão đi qua một địa phương, ta có thể xác định đường nào bị chia cắt, trạm y tế nào trở nên khó tiếp cận và thông tin nào vẫn cần người kiểm chứng không?')}</p>
    </div>
    <div class="facts">
      <h3>{t('Education','Học vấn')}</h3>
      <dl>
        <div><dt>{t('2024 – 2028 (expected)','2024 – 2028 (dự kiến)')}</dt>
        <dd><a {...outside} href={school}>{t('University of Science, VNU-HCM','Trường ĐH Khoa học Tự nhiên, ĐHQG-HCM')} <Icon name="upRight" size={15}/></a>
        <span>{t('B.Sc. in Computer Science','Cử nhân Khoa học Máy tính')}</span><span>{t('GPA 8.61 / 10.0','GPA 8,61 / 10,0')}</span></dd></div>
        <div><dt>2026</dt><dd><strong>{t('Knowledge Technology Laboratory','Phòng thí nghiệm Công nghệ Tri thức')}</strong><span>{t('Research member · HCMUS','Thành viên nghiên cứu · HCMUS')}</span></dd></div>
      </dl>
    </div>
  </div>
  <div class="recognition">
   <div class="awards facts">
     <h3>{t('Competitions & awards','Cuộc thi và giải thưởng')}</h3>
     <dl>
      <div><dt>{t('Nov 2026','11/2026')}</dt><dd><strong>OneVoice AI Challenge 2026</strong><span>{t('Phase 3 · VoxBridge','Vòng 3 · VoxBridge')}</span></dd></div>
      <div><dt>{t('Jul 2025','07/2025')}</dt><dd><strong>Bosch CodeRace Challenge 2025</strong><span>{t('Top 15 · Team Hello World','Top 15 · Đội Hello World')}</span></dd></div>
     </dl>
   </div>
   <Reference/>
  </div>
  <div class="skills">
    <h3>{t('Technical skills','Kỹ năng chuyên môn')}</h3>
    <dl>
      <div><dt>{t('Programming','Lập trình')}</dt><dd>Python, C/C++, Java, R</dd></div>
      <div><dt>{t('Machine learning','Học máy')}</dt><dd>PyTorch, scikit-learn, LightGBM, Transformers, CNN, RNN, Whisper, LLM APIs</dd></div>
      <div><dt>{t('Data & systems','Dữ liệu và hệ thống')}</dt><dd>pandas, NumPy, H3, Linux, gRPC, AWS, Cloudflare, Vercel</dd></div>
    </dl>
  </div>
 </section>
}
export function Footer(){
 return <footer id="contact"><div class="wrap">
  <div class="contact">
    <div><h2>{t('Get in touch','Liên hệ')}</h2>
     <p>{t('I’d love to hear from people working on geospatial ML, public data and climate research.','Mình rất mong được trao đổi với những ai quan tâm đến học máy trên dữ liệu địa lý, dữ liệu mở và nghiên cứu khí hậu.')}</p>
    </div>
    <div class="contact-links">
      <div class="email"><a href={'mailto:'+email}>{email}</a><button id="copy" {...label('Copy email address','Sao chép địa chỉ email')}><Icon name="copy"/><Icon name="check"/></button></div>
      <div class="copy-message" role="status"/>
      <a class="phone" href="tel:+84335921266">+84 335 921 266</a>
      <div class="actions"><Download/><Social/></div>
    </div>
  </div>
  <div class="bottom"><span>© 2026 Lê Ngọc Tuyền</span><a href="#home">{t('Back to top','Về đầu trang')}<Icon name="up" size={17}/></a></div>
 </div></footer>
}
