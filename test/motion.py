from pathlib import Path
from playwright.sync_api import sync_playwright
import statistics,sys
def run(engine):
 with sync_playwright() as pw:
  browser=getattr(pw,engine).launch(**({'channel':'chrome'} if engine=='chromium' else {}))
  page=browser.new_page(viewport={'width':1440,'height':920})
  page.on('pageerror',lambda e:print(str(e)[:100]))
  page.goto(Path('dist/index.html').resolve().as_uri(),wait_until='networkidle')
  def check(name,sel):
   page.locator(sel).first.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
   page.wait_for_timeout(350)
   def sample():
    return page.evaluate("""s=>{const el=document.querySelector(s);return el.getAnimations({subtree:true}).filter(a=>a.playState==='running').map(a=>a.currentTime)}""",sel)
   a=sample()
   page.wait_for_timeout(240)
   b=sample()
   assert a and b and a!=b,(name,len(a),len(b))
   print(engine,name,len(b),'animations',flush=True)
  for id in ['population','edge','repairs','measurements']:
   check(id,'.'+id+' .visual')
  check('UStudy','.u-art')
  check('VoxBridge','.v-art')
  page.locator('.v-art .art-pause').click()
  assert not page.locator('.v-art.running').count()
  page.locator('.v-art .art-pause').click()
  def measure(place):
   d=page.evaluate("""async()=>{let last,frames=[]
    return await new Promise(done=>{
     const frame=t=>{if(last)frames.push(t-last);last=t;if(frames.length>=96)done(frames);else requestAnimationFrame(frame)}
     requestAnimationFrame(frame)
    })
   }""")
   print(engine,place,'median frame ms',round(statistics.median(d),2),'P95',round(sorted(d)[91],2),'frames >50ms',len([x for x in d if x>50]),flush=True)
  measure('project list')
  for name in ['UStudy','VoxBridge']:
   page.locator('.open-demo[data-open='+name+']').click()
   page.wait_for_timeout(290)
   assert page.locator('.project-art.running').count()==0
   if name=='VoxBridge':
    pixels="document.querySelector('.ribbon').toDataURL().slice(-45000)"
    a=page.evaluate(pixels)
    page.wait_for_timeout(200)
    assert page.evaluate(pixels)!=a
   measure(name)
   page.keyboard.press('Escape')
  page.locator('#research').evaluate("e=>e.scrollIntoView({behavior:'instant'})")
  page.wait_for_timeout(380)
  measure('research')
  page.locator('#contact').evaluate("e=>e.scrollIntoView({behavior:'instant'})")
  page.wait_for_timeout(450)
  assert page.locator('.running').count()==0
  page.emulate_media(reduced_motion='reduce')
  page.locator('#projects').evaluate("e=>e.scrollIntoView({behavior:'instant'})")
  page.wait_for_timeout(250)
  assert page.locator('.running').count()==0
  print(engine,'offscreen and reduced motion OK')
  browser.close()
if __name__=='__main__':run(sys.argv[1] if len(sys.argv)>1 else 'chromium')
