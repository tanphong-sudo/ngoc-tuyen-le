import type {Pair} from './shared'
export interface Study {
  id:string
  month:Pair
  title:Pair
  summary:Pair
  tools:readonly string[]
  question:Pair
  lead:Pair
  approach:Pair
  work:Pair
  test:Pair
  analysis:Pair
  caveat:Pair
  note?:Pair
}
export const studies:Study[]=[
{
 id:'population', month:['Aug 2026','08/2026'],
 title:['Mapping where people live in Vietnam','Lập bản đồ phân bố dân cư Việt Nam'],
 summary:['A commune can contain both a busy town and miles of farmland. I used open geographic data to distribute population counts from 3,321 communes across 2.85 million H3 cells. The model reduced commune-level error by 24% compared with WorldPop 2025.',
 'Một xã có thể gồm cả khu phố đông đúc và những cánh đồng rộng. Mình dùng dữ liệu địa lý mở để phân bổ dân số của 3.321 xã vào 2,85 triệu ô H3. Sai số cấp xã giảm 24% so với WorldPop 2025.'],
 tools:['H3','Open Buildings 2.5D','OpenStreetMap','Gradient boosting'],
 question:['What can a headcount tell us about who lives near a river?','Từ dân số cả xã, làm sao ước tính có bao nhiêu người sống ven sông?'],
 lead:['Suppose a flood forecast covers a strip of land along a river. The census gives us the population of the whole commune. Dividing that number by area would put just as many people in a hectare of rice fields as in a hectare of housing. The difficult part is deciding how to distribute a total when the only labels available for training are the totals themselves.',
 'Giả sử vùng dự báo ngập chỉ là một dải đất ven sông. Ta biết cả xã có bao nhiêu dân. Nếu chia đều theo diện tích, một hecta ruộng lúa sẽ có số người bằng một hecta nhà ở. Khó nhất là học cách phân bổ dân cư bên trong từng xã khi dữ liệu huấn luyện chỉ có tổng dân số của cả xã.'],
 approach:['Learning from totals, checking the distribution','Học từ số tổng, kiểm tra từng phần'],
 work:['I led the study and built a model with two distinct jobs. A nonnegative linear model assigns each H3 cell a weight using signals such as building height, roads and nighttime light. A provincial adjustment and a gradient-boosted model then refine the total for each commune. These corrections scale every cell in the commune by the same factor, preserving the relative shares. With features prepared, one training run and grid export took 1 minute 46 seconds on a laptop CPU.',
 'Mình chủ trì nghiên cứu và xây dựng mô hình với hai nhiệm vụ riêng. Mô hình tuyến tính không âm gán trọng số cho từng ô H3 dựa trên chiều cao công trình, đường sá, ánh sáng ban đêm và các tín hiệu khác. Hệ số cấp tỉnh và mô hình tăng cường gradient sau đó hiệu chỉnh tổng dân số từng xã. Các ô trong cùng xã được nhân với cùng một hệ số nên vẫn giữ nguyên tỷ trọng. Khi đã có sẵn đặc trưng, một lượt huấn luyện và xuất lưới mất 1 phút 46 giây trên CPU máy tính xách tay.'],
 test:['To check the map at a finer scale, we went back to public records of the 2025 administrative mergers. We found 79 new communes where the earlier counts added up exactly to the new total. We gave every method that total, then tested whether it could recover the population of the 230 former communes inside them.',
 'Để kiểm tra ở quy mô nhỏ hơn, nhóm tìm lại hồ sơ sáp nhập đơn vị hành chính năm 2025. Ở 79 xã mới, dân số các xã cũ cộng lại khớp đến từng người với tổng mới. Nhóm cho mọi phương pháp cùng một tổng dân số rồi đối chiếu kết quả phân bổ với số liệu của 230 xã cũ.'],
 analysis:['I also organized 1.64 million points of interest into 14 groups by function. A market and an apartment building can both look like a large roof from space. Giving the satellite model POPCORN information about how places are used cut its error by 4.21 percentage points. The gain was much smaller for our model, which already had detailed building features.',
 'Mình cũng phân loại 1,64 triệu địa điểm thành 14 nhóm theo công năng. Từ ảnh vệ tinh, một khu chợ và một chung cư đều có thể trông như một mái nhà lớn. Bổ sung thông tin về công năng giúp mô hình ảnh vệ tinh POPCORN giảm 4,21 điểm phần trăm sai số. Mô hình của nhóm cải thiện ít hơn nhiều vì đã có thông tin chi tiết về công trình.'],
 caveat:['The finer test covers mostly low-rise areas in four provinces. Even a simple building count performed similarly there. The results tell us how well the map reconstructs those former communes. The exact population of any individual cell remains an estimate.',
 'Phép thử ở cấp nhỏ hơn chủ yếu bao phủ vùng nhà thấp tầng thuộc bốn tỉnh. Ngay cả cách chia theo số công trình cũng cho kết quả tương đương ở đây. Ta kiểm chứng được dân số của các xã cũ, còn số người trong từng ô lưới vẫn là một ước tính.'],
 note:['I later tried matching this map to public storm and hazard feeds. A warning could overlap a populated area without telling me whether anyone there needed help. That unfinished experiment is why I now ask what observation could confirm an impact before I build a model to detect it.',
 'Sau đó, mình thử ghép bản đồ với các nguồn cảnh báo bão và thiên tai công khai. Vùng cảnh báo có thể trùng với một khu dân cư, nhưng mình vẫn chưa biết người ở đó có cần cứu trợ hay không. Thử nghiệm ấy còn dang dở. Từ đó, trước khi xây mô hình phát hiện tác động, mình luôn tự hỏi có thể kiểm chứng tác động ấy bằng quan sát nào.']
},
{
 id:'edge', month:['Nov 2026','11/2026'],
 title:['Controlling edge systems with unreliable data','Điều khiển hệ thống biên khi dữ liệu thiếu tin cậy'],
 summary:['A sudden dip in network traffic could mean fewer users or a faulty reading. I worked on safeguards for edge and O-RAN controllers and a provisioning model that lowered ten-minute cost by 7.2% versus HPA.',
 'Lưu lượng giảm đột ngột có thể do ít người dùng hơn, cũng có thể do số đo bị lỗi. Mình cùng nhóm phát triển cơ chế bảo vệ cho hệ thống biên và O-RAN. Mô hình cấp phát tài nguyên giảm 7,2% chi phí trong 10 phút so với HPA.'],
 tools:['Random Forest','LightGBM','Conformal prediction','O-RAN'],
 question:['When should a controller act on a change in traffic?','Khi nào hệ thống nên điều chỉnh tài nguyên theo lưu lượng?'],
 lead:['Consider a service that releases computing capacity when demand falls. If a meter stops reporting part of the traffic, cutting capacity could make things worse for the very users the meter missed. Waiting too long has a cost as well. The controller has to decide how much capacity to reserve and how much confidence to place in the signal.',
 'Hãy hình dung một dịch vụ tự giảm tài nguyên khi nhu cầu đi xuống. Nếu bộ đo bỏ sót một phần lưu lượng, việc cắt tài nguyên có thể ảnh hưởng trực tiếp đến chính những người dùng bị bỏ sót. Giữ tài nguyên dư quá lâu cũng tốn kém. Hệ thống phải cân nhắc cả nhu cầu lẫn độ tin cậy của tín hiệu.'],
 approach:['Two costs and an uncertain forecast','Hai loại chi phí và một dự báo có sai số'],
 work:['I built a cost-sensitive Random Forest for provisioning. The distinction matters because reserving one unit too many and reserving one too few have different consequences. I also built prediction bounds with LightGBM and conformal calibration, using observed errors to express uncertainty around a forecast.',
 'Mình xây dựng mô hình Random Forest có tính đến chi phí cấp phát. Dự trù dư một đơn vị tài nguyên và thiếu một đơn vị có thể gây ra hai mức thiệt hại rất khác nhau. Mình cũng dùng LightGBM kết hợp hiệu chỉnh conformal để xây dựng các cận dự báo từ những sai số đã quan sát.'],
 test:['Alongside the forecasting work, I helped develop a safeguard for controllers that receive unreliable measurements. We kept the cost comparison separate from two sets of tests on controller behavior. A lower cost by itself tells us very little about recovery when a reading goes wrong.',
 'Song song với phần dự báo, mình cùng nhóm xây dựng cơ chế bảo vệ khi bộ điều khiển nhận số đo thiếu tin cậy. Nhóm đánh giá chi phí riêng với hai nhóm kiểm thử hành vi của bộ điều khiển. Chỉ nhìn vào chi phí thấp hơn thì khó biết hệ thống có phục hồi được khi số đo sai hay không.'],
 analysis:['At a ten-minute horizon, the provisioning model reduced cost by 7.2% relative to HPA and 10.6% relative to Chronos-2. On CESNET, the system recovered in all 43 cases with no recorded harm. In the separate ColO-RAN evaluation, it contained all 96 test cases.',
 'Ở kỳ dự báo 10 phút, mô hình giảm 7,2% chi phí so với HPA và 10,6% so với Chronos-2. Trên CESNET, hệ thống phục hồi trong cả 43 trường hợp và nhóm không ghi nhận thiệt hại. Trong phép thử riêng trên ColO-RAN, cơ chế bảo vệ giới hạn được tác động trong cả 96 trường hợp.'],
 caveat:['Recovery on CESNET and containment on ColO-RAN measure different outcomes. Combining them into one success rate would hide that difference. New traffic patterns would also require a fresh check of the prediction bounds.',
 'Khôi phục hoạt động trên CESNET và giới hạn tác động trên ColO-RAN là hai tiêu chí khác nhau. Gộp chúng vào một tỷ lệ thành công sẽ làm mất sự phân biệt đó. Khi lưu lượng thay đổi quy luật, cần đánh giá lại độ tin cậy của các cận dự báo.']
},
{
 id:'repairs', month:['Oct 2026','10/2026'],
 title:['Can an AI code review predict future repairs?','AI có dự báo được mô-đun nào sẽ cần sửa lỗi?'],
 summary:['I traced 21 months of changes across 647 Apache modules. LLMs recognized structural problems in code, but their architecture scores added little to forecasts that already used code metrics and direct risk ratings.',
 'Mình lần theo 21 tháng thay đổi của 647 mô-đun Apache. Các mô hình ngôn ngữ nhận ra nhiều vấn đề về cấu trúc mã, nhưng điểm kiến trúc chỉ cải thiện nhẹ dự báo khi đã có chỉ số mã nguồn và đánh giá rủi ro trực tiếp.'],
 tools:['JVM','Repository mining','LLM evaluation','Elastic Net'],
 question:['Would a separate architecture review change which modules a team inspects first?','Chấm điểm kiến trúc có giúp nhóm biết nên kiểm tra mô-đun nào trước?'],
 lead:['A reviewer can spot a cycle in a dependency graph. A maintainer has a different question. Given a limited week of engineering time, where should the team look for problems? We tested whether adding an architecture score helps predict which modules will later receive a repair.',
 'Người đọc mã có thể nhận ra một vòng phụ thuộc. Còn người phụ trách bảo trì phải quyết định nên dành một tuần làm việc có hạn để kiểm tra phần nào trước. Nhóm thử xem điểm kiến trúc có giúp dự báo mô-đun nào sẽ cần sửa lỗi về sau hay không.'],
 approach:['Following the code through 21 months of changes','Lần theo mã nguồn qua 21 tháng thay đổi'],
 work:['I assembled 647 JVM modules from 17 Apache repositories, starting with the last source snapshot before January 2025. I then traced changes through September 2026 and set up human review for every module. Scripts surfaced candidates from commit messages, linked issues and changed files. A reviewer had to find the actual fix in production code and connect it to the original module, including through renames.',
 'Mình xây dựng bộ dữ liệu gồm 647 mô-đun JVM thuộc 17 kho mã Apache, lấy phiên bản cuối trước tháng 1/2025 làm mốc. Mình theo dõi các thay đổi đến hết tháng 9/2026 và tổ chức rà soát thủ công cho cả 647 mô-đun. Chương trình lọc các bản sửa tiềm năng từ mô tả commit, báo lỗi liên quan và tệp đã đổi. Người kiểm tra phải tìm được đoạn mã thực sự sửa lỗi và lần về đúng mô-đun ban đầu, kể cả khi tệp đã đổi tên.'],
 test:['We gave three language models identical source evidence for two tasks. One asked about architecture, the other about maintenance risk directly. We developed six predictors on 355 modules from three repositories and reserved all 292 modules from the other 14 repositories for evaluation. That split tests transfer to unfamiliar projects.',
 'Nhóm đưa cùng một bộ bằng chứng mã nguồn cho ba mô hình ngôn ngữ, lần lượt yêu cầu chấm kiến trúc và đánh giá trực tiếp rủi ro bảo trì. Nhóm phát triển sáu mô hình dự báo trên 355 mô-đun thuộc ba kho mã. Toàn bộ 292 mô-đun ở 14 kho còn lại được dành riêng để đánh giá khả năng áp dụng sang dự án mới.'],
 analysis:['Architecture ratings tracked properties such as dependency cycles, yet five of the six predictors saw only small reductions in log loss. Each of those five uncertainty intervals included zero. The apparent exception, Elastic Net, started from a weak baseline and lost much of its advantage when we fixed model settings or calibrated probabilities.',
 'Điểm kiến trúc phản ánh được một số đặc điểm như vòng phụ thuộc. Tuy vậy, năm trong sáu mô hình chỉ giảm nhẹ log loss và cả năm khoảng tin cậy đều chứa giá trị 0. Ngoại lệ có vẻ nổi bật là Elastic Net, nhưng mô hình đối chứng ban đầu khá yếu. Lợi thế thu hẹp đáng kể khi nhóm cố định cấu hình hoặc hiệu chỉnh xác suất.'],
 caveat:['The label records a repair that actually reached the main branch. A module with no recorded repair may still contain a defect. That distinction matters whenever we use public project histories to train or evaluate a model.',
 'Nhãn ghi nhận một bản sửa đã được đưa vào nhánh chính. Mô-đun chưa ghi nhận lần sửa nào vẫn có thể chứa lỗi. Đây là giới hạn quan trọng khi dùng lịch sử dự án công khai để huấn luyện hoặc đánh giá mô hình.']
},
{
 id:'measurements',month:['Oct 2026','10/2026'],
 title:['When benchmarks change an AI’s design choice','Khi số liệu đo khiến AI thay đổi lựa chọn kiến trúc'],
 summary:['After seeing measurements from a real workload, language models corrected 705 of 708 initially wrong choices. With a second chance alone, they corrected 3 of 735. I built Java and gRPC benchmarks and Linux resource measurements for the experiment.',
 'Khi được xem kết quả đo với tải thực nghiệm, mô hình ngôn ngữ sửa được 705 trong 708 lựa chọn sai ban đầu. Khi chỉ được trả lời lại, các mô hình sửa được 3 trong 735. Mình xây dựng bộ đo Java và gRPC cùng công cụ đo tài nguyên trên Linux.'],
 tools:['Java','gRPC','Linux','Randomized paired study'],
 question:['If a model has already chosen a design, will it reconsider when the measurements arrive?','Khi đã chọn một kiến trúc, AI có đổi ý nếu được xem kết quả đo?'],
 lead:['Should an application compress its own responses or leave that job to an edge server? The answer depends on the link and the resources we care about. We wanted to isolate the value of giving a model actual measurements after it has committed to a choice.',
 'Ứng dụng nên tự nén dữ liệu trả về hay giao việc đó cho máy chủ biên? Câu trả lời tùy thuộc vào đường truyền và loại tài nguyên cần ưu tiên. Nhóm muốn biết việc đưa số liệu đo cho mô hình sau khi nó đã chọn phương án có giúp ích đến đâu.'],
 approach:['A second chance, with and without measurements','Cùng được chọn lại, chỉ một bên có số liệu'],
 work:['I implemented Java and gRPC workloads and Linux tooling to measure CPU time and memory use. We ran both alternatives for eight design decisions under two workloads each. For every one of these 16 setups, a fixed rule first checked that the work was completed correctly and then compared resource use. We removed the winning choice from the evidence shown to the models.',
 'Mình triển khai các bài đo tải bằng Java và gRPC, đồng thời viết công cụ đo thời gian CPU và bộ nhớ trên Linux. Nhóm chạy cả hai phương án cho tám bài toán, mỗi bài có hai chế độ tải. Trong 16 cấu hình này, một quy tắc cố định kiểm tra việc hoàn thành đúng yêu cầu trước khi so chi phí tài nguyên. Nhóm loại đáp án khỏi dữ liệu đưa cho mô hình.'],
 test:['Each pair began with two independent sessions using the same model and task. We recorded both initial answers before randomly choosing which session would receive the measurements. The other learned that the measurements were unavailable. Both then answered again. Across three model configurations this gave us 3,600 pairs, or 7,200 sessions.',
 'Mỗi cặp gồm hai phiên độc lập, cùng mô hình và đề bài. Nhóm lưu cả hai câu trả lời đầu tiên rồi mới chọn ngẫu nhiên phiên được xem số liệu. Phiên còn lại nhận thông báo chưa có kết quả đo. Cả hai cùng trả lời lại. Với ba cấu hình mô hình, nhóm thu được 3.600 cặp, tức 7.200 phiên.'],
 analysis:['The share of final choices that matched the reference rose from 79.64% to 99.89%, a gain of 20.25 percentage points. Looking only at initially wrong answers tells a different part of the story. Almost every wrong choice was corrected with measurements, while only three changed to the right answer without them.',
 'Tỷ lệ lựa chọn cuối trùng với đáp án theo quy tắc tăng từ 79,64% lên 99,89%, tức 20,25 điểm phần trăm. Nếu chỉ xét các lượt ban đầu chọn sai, nhóm quan sát một khía cạnh khác. Gần như mọi lựa chọn sai đều được sửa khi có số liệu, trong khi nhóm không có số liệu chỉ sửa được ba lượt.'],
 caveat:['Each workload was benchmarked once. The 3,600 pairs measure how models respond to those records. They give us no estimate of how often the same design would win on a different machine or under a changing production workload.',
 'Mỗi cấu hình tải chỉ được đo một lần. 3.600 cặp phiên cho biết mô hình phản ứng ra sao với các bản ghi đó. Chúng chưa cho biết cùng một kiến trúc sẽ thắng bao nhiêu lần trên máy khác hoặc khi tải thực tế thay đổi.']
}
]
