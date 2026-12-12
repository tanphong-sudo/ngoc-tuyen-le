import {t,label,type Pair} from './shared'
type Row=[label:Pair|string,value:number,count?:string]
type Panel={
  name:Pair
  heading:Pair
  rows:Row[]
  max:number
  caption:Pair
  unit?:string
}
const charts:Record<string,Panel[]>={
 population:[
  {name:['Communes','Cấp xã'],heading:['Population error across 1,664 held-out communes','Sai số dân số trên 1.664 xã kiểm thử'],max:30,
   rows:[['MOCHI',13.21],['WorldPop 2025',17.42],['popRF · OB 2.5D',18.16],['POPCORN',26.27]],
   caption:['WAPE divides the sum of absolute errors by the observed population. Lower is better. MOCHI reduced this error by 24% relative to WorldPop 2025.','WAPE là tổng sai số tuyệt đối chia cho tổng dân số thực tế. Giá trị càng thấp càng tốt. WAPE của MOCHI thấp hơn 24% so với WorldPop 2025.']},
  {name:['Within communes','Dưới cấp xã'],heading:['Reconstructing 230 former communes','Ước tính lại dân số 230 xã trước sáp nhập'],max:22,
   rows:[['MOCHI',7.60],['WorldPop 2025',9.76],[['Building counts','Số công trình'],7.43],[['Land area','Diện tích đất'],20.36]],
   caption:['All methods use the same totals for 79 merged communes. WAPE fell by 22% relative to WorldPop. A building count was competitive in these mostly low-rise areas.','Các phương pháp cùng dùng tổng dân số của 79 xã mới. WAPE giảm 22% so với WorldPop. Phân bổ theo số công trình cũng hiệu quả ở những vùng ít nhà cao tầng này.']},
  {name:['Places','Địa điểm'],heading:['Adding points of interest to POPCORN','Bổ sung địa điểm cho POPCORN'],max:30,
   rows:[[['By function','Theo công năng'],22.06],[['Counts only','Chỉ đếm số lượng'],24.10],[['Without POIs','Không có địa điểm'],26.27]],
   caption:['Mean WAPE across three folds on the same 1,664 communes. The functional features cut error by a further 2.04 percentage points over counts alone.','WAPE trung bình của ba lượt kiểm định trên cùng 1.664 xã. Thông tin công năng giúp giảm thêm 2,04 điểm phần trăm so với chỉ đếm số lượng.']}
 ],
 edge:[
  {name:['Cost','Chi phí'],heading:['Cost reduction over ten minutes','Mức giảm chi phí trong 10 phút'],max:12,
   rows:[[['vs HPA','So với HPA'],7.2],[['vs Chronos-2','So với Chronos-2'],10.6]],
   caption:['Each reduction uses the named baseline as its denominator. A longer bar means a larger saving.','Mức giảm được tính riêng theo chi phí của từng phương pháp đối chứng. Thanh dài hơn biểu thị mức tiết kiệm cao hơn.']},
  {name:['Controller tests','Kiểm thử'],heading:['Recovery and containment','Phục hồi và giới hạn tác động'],max:100,
   rows:[['CESNET',100,'43 / 43'],['ColO-RAN',100,'96 / 96']],
   caption:['Top row shows recovery, with no harm recorded. Bottom row shows containment in a separate suite of tests.','Hàng trên ghi nhận các ca phục hồi, không ghi nhận thiệt hại. Hàng dưới ghi nhận các ca giới hạn được tác động trong bộ thử riêng.']}
 ],
 repairs:[
  {name:['Architecture score','Điểm kiến trúc'],heading:['Reduction in held-out log loss, in nats','Mức giảm log loss trên tập kiểm thử, đơn vị nat'],max:.2,unit:'',
   rows:[['Logistic regression',.0154],['Elastic Net',.1922],['HistGradientBoosting',.007],['XGBoost',.0129],['Random Forest',.0058],['Extra Trees',.0076]],
   caption:['Higher indicates a larger gain over code metrics and a direct risk assessment. All 95% intervals except Elastic Net’s include zero. The large Elastic Net result is sensitive to the baseline.','Số lớn hơn biểu thị cải thiện nhiều hơn so với dùng chỉ số mã và điểm rủi ro trực tiếp. Trừ Elastic Net, mọi khoảng tin cậy 95% đều chứa 0. Kết quả Elastic Net phụ thuộc nhiều vào mô hình đối chứng.']},
  {name:['Equal budget','Cùng số lượt chấm'],heading:['Architecture review vs a second risk rating','Chấm kiến trúc so với chấm rủi ro lần thứ hai'],max:.2,unit:'',
   rows:[['Logistic regression',.0009],['Elastic Net',.1694],['HistGradientBoosting',.007],['XGBoost',.0153],['Random Forest',.002],['Extra Trees',.0016]],
   caption:['Change in log loss in nats. Both options now use two assessments. Five of six gains remain below 0.016 nats, with intervals that include zero.','Mức giảm log loss tính bằng nat. Hai bên đều dùng hai lượt đánh giá. Năm trong sáu mức cải thiện vẫn dưới 0,016 nat, với khoảng tin cậy chứa 0.']}
 ],
 measurements:[
  {name:['Final choices','Lựa chọn cuối'],heading:['Agreement with the measured reference','Tỷ lệ trùng với đáp án từ phép đo'],max:100,
   rows:[[['With evidence','Có số liệu'],99.89],[['Without evidence','Không có số liệu'],79.64]],
   caption:['3,596 versus 2,867 matches in 3,600 sessions per group. The estimated gain was 20.25 percentage points, with a 95% interval of 18.93 to 21.57.','Hai nhóm có lần lượt 3.596 và 2.867 câu trả lời trùng đáp án trong 3.600 phiên mỗi nhóm. Mức tăng là 20,25 điểm phần trăm, với khoảng tin cậy 95% từ 18,93 đến 21,57.']},
  {name:['Corrections','Lượt sửa đúng'],heading:['Initially wrong choices corrected','Số lựa chọn sai được sửa đúng'],max:100,
   rows:[[['With evidence','Có số liệu'],705/708*100,'705 / 708'],[['Without evidence','Không có số liệu'],3/735*100,'3 / 735']],
   caption:['Here the denominator is the number of initially wrong answers in each group. Correction rates were 99.58% and 0.41%, respectively.','Mẫu số ở đây là số lượt trả lời sai ban đầu của từng nhóm. Tỷ lệ sửa đúng lần lượt là 99,58% và 0,41%.']}
 ]
}
export function Chart({id}:{id:string}){
 const entries=charts[id]
 return <div class="chart">
  <div class="switch" role="group" {...label('Select comparison','Chọn phép so sánh')}>{entries.map((p,i)=>
    <button aria-controls={id+'-'+i} aria-pressed={i===0?'true':'false'}>{t(...p.name)}</button>
  )}</div>
  <div aria-live="polite" aria-atomic="true">{entries.map((p,i)=><figure class="comparison" id={id+'-'+i}>
    <h3>{t(...p.heading)}</h3>
    <dl>{p.rows.map(([n,v,count],j)=>{
     const en=v.toFixed(p.unit===''?4:id==='edge'?1:2)+(p.unit??'%')
     return <div class="row">
       <dt>{typeof n==='string'?n:t(...n)}</dt>
       <dd><span class="track" aria-hidden="true"><i style={{width:(v/p.max*100).toFixed(3)+'%',backgroundColor:!j||id==='edge'||id==='repairs'?'var(--blue)':'var(--comparison,#91a9c8)'}}/></span>
       <span>{count||t(en,en.replace('.',','))}</span></dd>
     </div>
    })}</dl>
    <figcaption>{t(...p.caption)}</figcaption>
  </figure>)}</div>
 </div>
}
