from pathlib import Path
from playwright.sync_api import sync_playwright,expect
import os
root=Path(__file__).parent
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_EXECUTABLE'),args=['--no-sandbox','--disable-dev-shm-usage'])
 p=b.new_page(viewport={'width':1024,'height':768})
 web_requests=[];errors=[]
 p.on('request',lambda r:web_requests.append(r.url) if r.url.startswith(('http://','https://')) else None)
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto((root/'index.html').as_uri());p.evaluate("document.fonts.ready")
 assert p.evaluate("document.fonts.check('500 10px Vazirmatn')")
 def geometry():
  return p.evaluate("""()=>{let b=document.querySelector('#badge').getBoundingClientRect(),t=document.querySelector('.preview-image-container').getBoundingClientRect(),g=document.querySelector('.guide-line').getBoundingClientRect(),stat=document.querySelector('#statusMessage');return {width:b.width,guide:g.left,tileRight:t.right,overflow:b.right-g.left,actual:stat.classList.contains('overflow'),text:stat.textContent}}""")
 def settle():
  p.evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))")
 def validate(s):
  p.locator('#badgeText').fill(s);settle();g=geometry();assert g['actual']==(g['overflow']>.01),(s,g);return g
 # Width-based rather than character-count judgment: two eight-character strings with very different widths.
 a=validate('iiiiiiii');c=validate('WWWWWWWW');assert a['width']<c['width'] and a['actual']==False and c['actual']==True,(a,c)
 print('PASS same 8 characters, different widths',a['width'],c['width'])
 text='ارسال رایگان'
 p.locator('#badgeText').fill(text);settle()
 for val in ['medium','small','medium']:
  p.locator('#badgeSize').select_option(val);settle();assert p.locator('#badgeText').input_value()==text;assert p.locator('#badgeTextDisplay').inner_text()==text;g=geometry();assert g['actual']==(g['overflow']>.01)
 print('PASS preserves Persian copy while changing size')
 p.locator('#badgeText').fill('می‌روم');settle();assert int(p.locator('#charCount').inner_text())==5
 p.locator('#badgeText').fill('👩‍💻');settle();assert int(p.locator('#charCount').inner_text())==1
 print('PASS grapheme counts ZWNJ and joined emoji')
 # exact guide-to-tile relationship preserved across screens, both badge sizes and actual pass/fail.
 for w in [320,390,768,1024,1440]:
  p.set_viewport_size({'width':w,'height':844});settle()
  for size in ['small','medium']:
   p.locator('#badgeSize').select_option(size);settle()
   for txt in ['تخفیف','ارسال رایگان ویژه','WWWWWWWW']:
    g=validate(txt);assert abs((g['guide']-g['tileRight'])+2)<.1,(w,g)
  assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),w
 print('PASS 30 responsive size/text checks 320–1440px')
 p.set_viewport_size({'width':1024,'height':768});p.locator('#badgeSize').select_option('medium')
 validate('ارسال رایگان ویژه');p.screenshot(path=str(root/'badge-overflow.png'),animations='disabled')
 validate('تخفیف');p.screenshot(path=str(root/'badge-fit.png'),animations='disabled')
 assert not errors,errors;assert not web_requests,web_requests
 print('PASS bundled font, zero external requests and no page errors')
 b.close()
