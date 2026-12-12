from pathlib import Path
import sys
from playwright.sync_api import sync_playwright
sizes=[(320,568),(340,690),(352,820),(360,760),(375,667),(390,844),(393,852),(412,915),(430,932),(473,991),(480,700),(520,820),(540,760),(568,320),(600,800),(667,375),(700,940),(736,414),(740,730),(741,775),(750,580),(768,1024),(800,600),(820,1180),(834,1194),(852,393),(870,1056),(871,950),(900,520),(912,1368),(960,740),(961,810),(992,824),(1000,900),(1024,768),(1080,740),(1100,900),(1101,740),(1152,864),(1180,820),(1280,720),(1366,768),(1440,900),(1512,982),(1600,900),(1728,1117),(1920,1080),(2048,1280),(2560,1440)]
inspector="""(viewport)=>{
 const [w,h]=viewport, errors=[]
 const box = el=>el.getBoundingClientRect()
 function bad(s){if(!errors.includes(s))errors.push(s)}
 if(document.documentElement.scrollWidth>w+1)bad('root overflow')
 for(const e of document.querySelectorAll('body *:not(svg *)')){
   const b=box(e)
   if(e.closest('dialog')&&!e.closest('dialog[open]'))continue
   if(!b.width||!b.height||b.x<-100||e.matches('.terrain,.skip,.visual svg,.glints,.sr-only'))continue
   if((b.left< -2||b.right>w+2)&&!e.closest('.portrait-art'))bad(e.tagName+'.'+e.className+' outside')
   if(e instanceof HTMLElement&&e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&!e.matches('main,.demo,.glints,.portrait-art,.portrait,.hero'))bad(e.tagName+'.'+e.className+' overflow '+(e.scrollWidth-e.clientWidth))
 }
 const disjoint=(left,right)=>{
   for(let el of document.querySelectorAll(left)){
     const other=el.parentElement.querySelector(right)
     if(!other)continue
     const a=box(el),b=box(other)
     if(a.width&&b.width&&Math.min(a.right,b.right)>Math.max(a.left,b.left)+2&&Math.min(a.bottom,b.bottom)>Math.max(a.top,b.top)+2)bad(left+' overlaps '+right)
   }
 }
 disjoint('.intro','.portrait')
 disjoint('nav','.wordmark')
 disjoint('.wordmark','.preferences')
 disjoint('nav','.preferences')
 disjoint('.preferences','#toggle')
 disjoint('.languages','.wordmark')
 disjoint('.synopsis','.visual')
 disjoint('.courses>div:first-child','.gpa')
 disjoint('.demo-head>b','.demo-tabs')
 disjoint('.project-heading h3','.project-role')
 disjoint('.story','.facts')
 disjoint('.awards','.reference')
 disjoint('.contact-links','.contact>div:first-child')
 const name=document.querySelector('#name')
 if(name.offsetHeight>parseFloat(getComputedStyle(name).lineHeight)*1.25)bad('name wraps')
 for(const e of document.querySelectorAll('.scene,.dialogue,.courses,.demo-head,.mark,.demo-foot,.sheet-top,.slots,.phrase,.stages,.days,.period,.paper,.tile,.demo-tabs')){
   if(e.clientHeight&&e.scrollHeight>e.clientHeight+2)bad(e.className+' height')
 }
 return errors
}"""
def main(engine):
 with sync_playwright() as pw:
  browser=getattr(pw,engine).launch(**({'channel':'chrome'} if engine=='chromium' else {}))
  scheme=sys.argv[2] if len(sys.argv)>2 else 'light'
  page=browser.new_page(reduced_motion='reduce',color_scheme=scheme)
  reports=[]
  page.on('pageerror',lambda e:reports.append(str(e)[:160]))
  page.goto(Path('dist/index.html').resolve().as_uri(),wait_until='networkidle')
  assert page.locator('html').get_attribute('data-theme')=='light'
  if scheme=='dark':page.locator('#theme').click()
  assert page.locator('html').get_attribute('data-theme')==scheme
  total=0
  for lang in ['vi','en']:
   page.locator('[data-lang='+lang+']').click()
   page.evaluate('document.fonts.ready')
   for width,height in sizes:
    page.set_viewport_size(dict(width=width,height=height))
    result=page.evaluate(inspector,[width,height])
    if result:reports.append((lang,width,result))
    total+=1
    if width in [320,360,390,430,740,741,820,1024,1440]:
     for id in ['UStudy','VoxBridge']:
      page.evaluate("name=>document.querySelector('#demo-'+name).showModal()",id)
      mod=page.evaluate(inspector,[width,height])
      if mod:reports.append((lang,id,width,mod))
      total+=1
      page.evaluate("name=>document.querySelector('#demo-'+name).close()",id)
     page.evaluate("document.querySelector('#demo-UStudy').showModal();document.querySelector('[data-demo=gpa]').click()")
     other=page.evaluate(inspector,[width,height])
     if other:reports.append((lang,'gpa',width,other))
     total+=1
     page.evaluate("document.querySelector('[data-demo=calendar]').click();document.querySelector('#demo-UStudy').close()")
   for article in ['population','edge','repairs','measurements']:
    page.evaluate("id=>document.querySelector('a.stretched[href=\"#'+id+'\"]').click()",article)
    page.locator('.reader.active').wait_for()
    for width,height in sizes[::4]:
     page.set_viewport_size(dict(width=width,height=height))
     result=page.evaluate(inspector,[width,height])
     if result:reports.append((lang,article,width,result))
     total+=1
    page.locator('.reader.active .back').click()
    page.locator('.hero').wait_for()
  print(engine,scheme,total,'checks, errors',len(reports))
  for item in reports[:12]:print(item)
  browser.close()
  assert not reports
if __name__=='__main__': main(sys.argv[1] if len(sys.argv)>1 else 'chromium')
