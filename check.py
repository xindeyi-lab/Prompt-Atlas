from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 browser=pw.chromium.launch(channel='chrome',headless=True)
 p=browser.new_page(viewport={'width':1360,'height':900},offline=True)
 errors=[]
 p.on('pageerror',lambda e: errors.append(str(e)))
 p.set_default_timeout(3000)
 p.goto(Path('stage.html').resolve().as_uri())
 assert not errors,errors
 p.screenshot(path='page.png')
 for w in [1360,390]:
  m=w==390
  p.set_viewport_size({'width':w,'height':860})
  p.click('.brand')
  if m:p.click('#category')
  prefix='#mcat ' if m else '#cat '
  for t in ['图片编辑','局部修图','选区控制','蒙版']:
   p.locator(prefix+'.cat').filter(has_text=t).first.click()
  assert p.inner_text('#detailTitle').startswith('蒙版')
  p.click('[data-v="1"]')
  assert p.input_value('#prompt')==p.evaluate('library[81].ex')
  p.click('#copyPrompt')
  p.wait_for_function("document.getElementById('status').textContent.includes('已复制')")
  p.click('[data-v="2"]')
  p.fill('[data-field="0"]','山海插画')
  p.fill('[data-field="1"]','美术编辑')
  p.fill('[data-field="2"]','修改清单')
  p.click('#applyFields')
  assert all(v in p.input_value('#prompt') for v in ['山海插画','美术编辑','修改清单'])
  p.click('#undo')
  assert '山海插画' not in p.input_value('#prompt')
  p.click('[data-v="0"]')
  p.screenshot(path='detail'+str(w)+'.png')
  p.click('#dialog [data-close]')
  p.click('[data-nav="daily"]')
  assert p.inner_text('#total')=='50'
  assert p.evaluate("rows.filter(d=>d.test).length")==5
  passed=p.evaluate("rows.filter(d=>d.status==='已实测').length")
  p.select_option('#scope','1')
  assert p.inner_text('#total')==str(passed)
  if passed:
   p.locator('#items .tit button').first.click()
  else:
   p.select_option('#scope','0')
   p.evaluate('openCard(rows.find(d=>d.test).id)')
  assert p.locator('.log pre').count()==1
  p.click('#dialog [data-close]')
  assert p.evaluate('document.body.scrollWidth<=innerWidth')
  p.click('.brand')
  p.fill('#query','月球天平动')
  p.click('[data-open="210"] .tit button')
  p.click('#dialog [data-fav]')
  p.keyboard.press('Escape')
  p.click('[data-nav="save"]')
  assert p.inner_text('#total')==('0' if m else '1')
 p.click('.brand')
 print(p.evaluate("""()=>{let cnt=0;for(let d of [...all.slice(0,173),...all.slice(-50),...templates].filter((d,i,a)=>a.indexOf(d)===i)){openCard(d.id);if(!dlg.querySelector('svg title')||!$('prompt').value||(!d.template&&!d.ex))throw Error(d.cn);cnt++}return cnt}"""))
 assert not errors,errors
 browser.close()
