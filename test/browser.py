"""Run from the project root after npm run build. Optionally set URL to a local server."""
from pathlib import Path
import os,sys
from playwright.sync_api import sync_playwright
from hashlib import sha256
offline=Path('Portfolio.html').resolve().as_uri()
online=os.environ.get('URL',Path('dist/index.html').resolve().as_uri())
pdf=sha256(Path('static/Le-Ngoc-Tuyen-CV.pdf').read_bytes()).hexdigest()
ids=['population','edge','repairs','measurements']

def check(b,engine,w,url):
 mobile=w<741
 errors=[]
 p=b.new_page(viewport={'width':w,'height':844},reduced_motion='reduce',offline=url==offline)
 p.set_default_timeout(4400)
 p.on('pageerror',lambda e:errors.append(str(e)[:100]))
 p.goto(url,wait_until='networkidle')
 assert p.locator('.wordmark').inner_text()=='Ngoc-Tuyen Le'
 assert p.locator('.photo').evaluate('e=>e.complete&&e.naturalWidth>=154')
 assert p.locator('.i-pause').first.is_hidden()
 def action(target):
  if mobile:p.locator('#toggle').click()
  p.locator('nav a[href="#'+target+'"]').click()
  assert p.locator('#'+target).evaluate('e=>e.getBoundingClientRect().top<innerHeight')
 def lang(l):
  p.locator('[data-lang='+l+']').click()
  assert p.locator('html').get_attribute('lang')==l
  assert p.locator('[data-lang='+l+']').get_attribute('aria-pressed')=='true'
 if mobile:
  p.locator('#toggle').click()
  p.keyboard.press('Escape')
  assert p.locator('nav').is_hidden()
 with p.expect_download() as f:
  p.locator('.intro a[download]').click()
 download=f.value
 assert download.suggested_filename=='Ngoc-Tuyen-Le-CV.pdf',download.suggested_filename[:50]
 assert sha256(download.path().read_bytes()).hexdigest()==pdf
 for l in ['vi','en']:
  lang(l)
  action('research')
  for i,name in enumerate(ids):
   drawing=p.locator('.study.'+name+' .drawing img')
   drawing.scroll_into_view_if_needed()
   drawing.evaluate('el=>el.decode()')
   assert drawing.evaluate('el=>el.naturalWidth===1120 && el.naturalHeight===680')
   a=p.locator('a.stretched[href="#'+name+'"]')
   a.scroll_into_view_if_needed()
   p.wait_for_timeout(65)
   y=p.evaluate('scrollY')
   a.click()
   note=p.locator('.active.reader')
   note.wait_for()
   assert note.get_attribute('id')==name
   assert p.evaluate('scrollY')<3
   assert p.locator('h1:visible').count()==1
   assert p.locator('.wordmark').is_visible()
   assert p.url.endswith('#'+name)
   assert note.locator('p:visible').count()>=5
   for j,btn in enumerate(note.locator('.switch button').all()):
    btn.click()
    assert btn.get_attribute('aria-pressed')=='true'
    assert note.locator('.comparison:visible').count()==1
    assert note.locator('.comparison:visible').get_attribute('id')==name+'-'+str(j)
   if i==0:
    lang('vi' if l=='en' else 'en')
    lang(l)
    assert note.locator('.comparison:visible').get_attribute('id')=='population-2'
    note.locator('a.next').click()
    assert p.locator('.reader.active').get_attribute('id')=='edge'
    p.keyboard.press('Escape')
   elif i==1:p.go_back()
   elif i==2:note.locator('.back').click()
   else:note.locator('.close').click()
   p.locator('.hero').wait_for()
   p.wait_for_timeout(120)
   assert abs(p.evaluate('scrollY')-y)<6,(l,name,y,p.evaluate('scrollY'),p.url)
  action('projects')
  p.locator('.open-demo[data-open=UStudy]').click()
  p.locator('#demo-UStudy[open]').wait_for()
  p.locator('button[data-slot="0"]').click()
  assert p.locator('.alert').is_visible()
  p.locator('button[data-slot="2"]').click()
  assert p.locator('.clear').is_visible()
  p.locator('button[data-slot="1"]').click()
  p.locator('[data-demo=gpa]').click()
  p.locator('#mark').fill('6')
  assert p.locator('#average').inner_text() in ['7,35','7.35']
  p.locator('#mark').fill('9')
  assert p.locator('#average').inner_text() in ['8,55','8.55']
  p.locator('[data-demo=calendar]').click()
  p.keyboard.press('Escape')
  p.locator('#demo-UStudy').wait_for(state='hidden')
  p.locator('.textlink[data-open=VoxBridge]').click()
  p.locator('#reverse').click()
  assert p.locator('.direction span').first.inner_text()=='EN'
  assert p.locator('.source b').inner_text()=='EN'
  prev=p.locator('.target span').inner_text()
  p.locator('#example').click()
  assert p.locator('.target span').inner_text()!=prev
  p.locator('#reverse').click()
  p.locator('#demo-VoxBridge .dismiss').click()
  action('about')
  assert p.locator('.ref a[href*="ctduc"]').count()==2
  assert p.locator('.ref a[href*="kQRqaIUAAAAJ"]').count()==1
  action('contact')
  assert p.locator('.email a').get_attribute('href')=='mailto:'+p.locator('.email a').inner_text()
  p.locator('#copy').click()
  p.locator('.copy-message').wait_for()
  assert p.locator('.copy-message').inner_text()
  p.locator('.bottom a').click()
  assert p.evaluate('scrollY')<5
 for target in ids:
  p.goto(url+'?lang=vi#'+target,wait_until='load')
  assert p.locator('.reader.active').get_attribute('id')==target
  assert p.locator('html').get_attribute('lang')=='vi'
  p.locator('.active .close').click()
  p.locator('.hero').wait_for()
  assert p.url.endswith('#research')
 p.emulate_media(reduced_motion='no-preference')
 p.locator('.art-toggle').wait_for()
 p.locator('.art-toggle').click()
 assert not p.locator('.visual.running').count()
 p.locator('.art-toggle').click()
 p.locator('.visual.running').first.wait_for()
 p.locator('.project-art').first.evaluate("e=>e.scrollIntoView({block:'center',behavior:'instant'})")
 p.locator('.project-art.running').first.wait_for()
 for app in ['speech','planner']:
  p.locator('.open-demo[data-open='+('UStudy' if app=='planner' else 'VoxBridge')+']').click()
  toggle=p.locator('.'+app+' .playback')
  if toggle.get_attribute('aria-pressed')=='true':toggle.click()
  toggle.click()
  assert toggle.get_attribute('aria-pressed')=='true'
  toggle.click()
  assert toggle.get_attribute('aria-pressed')=='false'
  p.keyboard.press('Escape')
 assert not errors,errors
 print(engine,w,'offline' if url==offline else 'site','OK',flush=True)
 p.close()

with sync_playwright() as pw:
 for engine in sys.argv[1:] or ['chromium','webkit']:
  b=getattr(pw,engine).launch(**({'channel':'chrome'} if engine=='chromium' else {}))
  for url in [online,offline]:
   for w in [1440,390]:
    print('testing',engine,w,'offline' if url==offline else 'site',flush=True)
    check(b,engine,w,url)
  b.close()
