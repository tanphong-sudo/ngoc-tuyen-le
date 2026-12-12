"""Theme startup, keyboard operation, navigation, persistence and fallback."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os, sys
def run(b,engine,uri,width,offline):
    p=b.new_page(offline=offline,color_scheme='dark',reduced_motion='reduce',viewport=dict(width=width,height=820))
    p.set_default_timeout(3700)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)[:120]))
    def expect(mode):
        p.wait_for_function('m=>document.documentElement.dataset.theme===m',arg=mode)
        assert p.locator('meta[name="theme-color"]').get_attribute('content')==('#0c1422' if mode=='dark' else '#ffffff')
        icon='sun' if mode=='dark' else 'moon'
        assert p.locator('#theme .i-'+icon).is_visible()
        assert p.evaluate('getComputedStyle(document.documentElement).colorScheme')==mode
    p.goto(uri+'?lang=vi',wait_until='load')
    expect('light')
    assert 'tối' in p.locator('#theme').get_attribute('aria-label')
    p.emulate_media(color_scheme='light')
    expect('light')
    p.locator('#theme').focus()
    p.keyboard.press('Space')
    expect('dark')
    p.locator('[data-lang=en]').click()
    assert p.locator('#theme').get_attribute('aria-label')=='Switch to light mode'
    p.reload(wait_until='load')
    expect('dark')
    p.locator('.study.population .stretched').click()
    p.locator('.reader.active').wait_for()
    p.locator('#population .switch button').last.click()
    y=p.evaluate('scrollY')
    p.locator('#theme').click()
    expect('light')
    assert p.locator('#population-2').is_visible()
    assert abs(y-p.evaluate('scrollY'))<4
    p.emulate_media(color_scheme='dark')
    p.wait_for_timeout(80)
    expect('light')
    p.locator('.active .close').click()
    p.locator('.hero').wait_for()
    p.locator('#theme').click()
    expect('dark')
    for app in ['UStudy','VoxBridge']:
        p.locator('.open-demo[data-open='+app+']').click()
        assert p.locator('dialog[open]').evaluate('n=>getComputedStyle(n).backgroundColor')=='rgb(18, 31, 50)'
        p.keyboard.press('Escape')
    p.reload(wait_until='load')
    expect('dark')
    assert not errors,errors
    print(engine,width,'offline' if offline else 'web','OK',flush=True)
    p.close()

with sync_playwright() as pw:
 for engine in sys.argv[1:] or ['chromium','webkit']:
    b=getattr(pw,engine).launch(**({'channel':'chrome'} if engine=='chromium' else {}))
    for url,offline in [(os.environ.get('URL',Path('dist/index.html').resolve().as_uri()),False),(Path('Portfolio.html').resolve().as_uri(),True)]:
        for width in [320,1440]:run(b,engine,url,width,offline)
    p=b.new_page(reduced_motion='reduce',color_scheme='dark')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.add_init_script("""Object.defineProperty(window,'localStorage',{get(){throw new Error('storage blocked')}})""")
    p.goto(url+'?lang=vi#population')
    assert p.locator('html').get_attribute('data-theme')=='light'
    p.locator('#theme').click()
    assert p.locator('html').get_attribute('data-theme')=='dark'
    p.locator('.active .back').click()
    p.locator('.hero').wait_for()
    assert not errors,errors
    print(engine,'storage blocked OK',flush=True)
    b.close()
