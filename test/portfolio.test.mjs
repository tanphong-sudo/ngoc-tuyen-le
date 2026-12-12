import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
const html=read('dist/index.html','utf8')
const standalone=read('Portfolio.html','utf8')
const txt=s=>s.replace(/<(style|script)[\s\S]*?<\/\1>/g,'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim()

test('the same portfolio is available offline',()=>{
 assert.equal(txt(standalone),txt(html))
 assert.doesNotMatch(standalone,/<(?:script|img|source) [^>]*src(?:set)?="(?!data:)/)
 for(const match of standalone.matchAll(/href="data:application\/pdf;base64,([^"]+)"/g)){
  assert.deepEqual(Buffer.from(match[1],'base64'),read('dist/Le-Ngoc-Tuyen-CV.pdf'))
 }
 assert.equal(standalone.match(/href="data:application\/pdf/g).length,2)
})
test('URLs refer to the owner, the app and the academic reference',()=>{
 for(const target of ['https://github.com/lengoc-tuyen','mailto:lengoctuyen30032006@gmail.com','https://ustudy.unopia.io.vn/setup','https://www.fit.hcmus.edu.vn/~ctduc/','https://scholar.google.com/citations?user=kQRqaIUAAAAJ']){
  assert.ok(html.includes('href="'+target+'"'))
 }
 assert.match(html,/<a [^>]*class="wordmark"[^>]*>Ngoc-Tuyen Le<\/a>/)
 assert.match(html,/<h1 id="name">Lê Ngọc Tuyền/)
 assert.ok(html.includes('linkedin.com/in/'))
 assert.doesNotMatch(txt(html),/Lorem ipsum|TODO|Coming soon/i)
})
test('every internal link and control has one target',()=>{
 const ids=Array.from(html.matchAll(/\sid="([^"]+)"/g),v=>v[1])
 assert.equal(ids.length,new Set(ids).size)
 for(const m of html.matchAll(/(?:href="#|aria-controls="|aria-labelledby=")([^"]+)"/g))assert.ok(ids.includes(m[1]),m[1])
})
test('no project data is loaded from third parties',()=>{
 assert.doesNotMatch(html,/<(?:script|img|iframe|source) [^>]*src="https?:\/\//)
 assert.doesNotMatch(html,/sessionStorage|navigator\.sendBeacon|fetch\(|XMLHttpRequest|\/Users\//)
 assert.equal((html.match(/localStorage\./g)??[]).length,2)
 assert.match(html,/localStorage\.getItem\(['"]ngoc-tuyen\.theme['"]\)/)
 assert.match(html,/localStorage\.setItem\(/)
 assert.ok(html.includes('tel:+84335921266'))
 assert.match(html,/prefers-reduced-motion/)
})
test('all four research notes have methods, interpretation and comparisons',()=>{
 assert.equal(html.match(/class="reader"/g).length,4)
 assert.equal(html.match(/class="comparison"/g).length,9)
 for(const id of ['population','edge','repairs','measurements']){
  assert.ok(html.includes('id="'+id+'" class="reader"'))
  assert.ok(html.includes('href="#'+id+'" class="stretched"'))
 }
 assert.equal(txt(html).split('Preparing submission').length-1,2)
 assert.equal(txt(html).split('Under review').length-1,6)
})
test('comparison statistics can be recomputed',()=>{
 const reduction=(a,b)=>Math.round(100*(1-a/b))
 assert.equal(reduction(13.21,17.42),24)
 assert.equal(reduction(7.60,9.76),22)
 assert.equal((26.27-22.06).toFixed(2),'4.21')
 assert.equal((3596-2867)/3600*100,20.25)
 assert.equal((705/708*100).toFixed(2),'99.58')
 assert.equal((3/735*100).toFixed(2),'0.41')
 assert.equal(355+292,647)
 for(const metric of ['13.21%','17.42%','7.60%','9.76%','26.27%','22.06%','43 / 43','96 / 96','705 / 708','3 / 735','20.25','0.1922'])assert.ok(txt(html).includes(metric),metric)
})
test('project interactions and all CV sections are present',()=>{
 for(const key of ['UStudy','VoxBridge','Education','Academic reference','OneVoice AI Challenge','Bosch CodeRace Challenge','8.61','Knowledge Technology Laboratory','Linux','Whisper','Cloudflare','Transformers','2028','C/C++'])assert.ok(txt(html).includes(key),key)
 for(const region of ['#population','#edge','#repairs','#measurements','#research','#projects','#about','#contact'])assert.ok(html.includes('href="'+region+'"'))
})

test('all four illustrated studies load the same artwork offline and on the web',()=>{
 const embedded=[...standalone.matchAll(/<img [^>]*src="data:image\/svg\+xml;base64,([^"]+)"/g)]
 const ids=['population','edge','repairs','measurements']
 assert.equal(embedded.length,ids.length)
 for (const [i,id] of ids.entries()){
  const name='scene-'+id+'.svg'
  const svg=read('dist/'+name,'utf8')
  assert.ok(html.includes('src="'+name+'"'))
  assert.equal(Buffer.from(embedded[i][1],'base64').toString(),svg)
  assert.match(svg,/viewBox="0 0 560 340"/)
  assert.doesNotMatch(svg,/<script|href="https?:|<foreignObject/)
  const shapes=new Set([...svg.matchAll(/\sid="([^"]+)"/g)].map(m=>m[1]))
  for(const link of svg.matchAll(/(?:href="#|url\(#)([a-zA-Z0-9-]+)/g))assert.ok(shapes.has(link[1]),name+': '+link[1])
 }
})
