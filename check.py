"""Exercise the real offline file on desktop and mobile before publishing."""
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel="chrome", headless=True)
    p = browser.new_page(viewport={"width": 1360, "height": 900}, offline=True)
    errors = []
    p.on("pageerror", lambda e: errors.append(str(e)))
    p.set_default_timeout(3500)
    p.goto(Path("stage.html").resolve().as_uri())
    assert not errors, errors
    assert p.title() == "一词 · Prompt Atlas"
    assert p.inner_text("h1") == p.title()
    assert p.inner_text(".tagline") == "用自己的话，找到专业的说法。"
    assert Path("stage.md").read_text(encoding="utf-8").startswith("# " + p.title() + "\n")
    p.screenshot(path="page.png")
    assert p.inner_text("#total") == str(p.evaluate("all.length"))
    for width in (360, 390, 720, 768, 875, 990, 1180, 1360):
        p.set_viewport_size({"width": width, "height": 860})
        assert p.evaluate("document.body.scrollWidth <= innerWidth"), width
    for w in (1360, 390):
        mobile = w == 390
        p.set_viewport_size({"width": w, "height": 860})
        for phrase, answer in [("把背景拍虚", 77), ("只改衣服颜色", 82), ("声音先出来", 63)]:
            p.click(f'[data-try="{answer}"]')
            assert p.evaluate("active") == answer, phrase
            if answer == 82:
                assert '衣服' in p.inner_text('#plain')
            p.click("#dialog [data-close]")
        for phrase, answer in [("我想把背景变模糊", 77), ("只给衣服换颜色", 82),
                               ("声音先于画面", 63), ("BPM", 241), ("月球天平动", 210)]:
            p.fill("#query", phrase)
            assert p.evaluate("rows[0]?.id") == answer, phrase
        p.keyboard.press("Escape")
        p.click(".brand")
        if mobile:
            p.click("#category")
        prefix = "#mcat " if mobile else "#cat "
        for term in ("图片编辑", "局部修图", "选区控制", "蒙版"):
            p.locator(prefix + ".cat").filter(has_text=term).first.click()
        assert p.inner_text("#detailTitle").startswith("蒙版")
        p.screenshot(path=f"detail{w}.png")
        p.click("#compare")
        assert p.locator("#pair").is_visible()
        p.click("#compare")
        p.click('[data-v="1"]')
        assert p.input_value("#prompt") == p.evaluate("library[81].ex")
        p.click("#edit")
        p.fill("#prompt", "只调整蒙版选区 <b>文字</b>")
        p.click("#edit")
        assert p.locator("#professional b").count() == 0
        p.click('[data-v="0"]')
        p.click('[data-v="1"]')
        assert p.inner_text("#professional") == "只调整蒙版选区 <b>文字</b>"
        p.click("#undo")
        assert p.input_value("#prompt") == p.evaluate("library[81].ex")
        p.click("#copyPrompt")
        p.wait_for_function("document.getElementById('status').textContent.includes('已复制')")
        p.click("#dialog [data-close]")
        p.click('[data-nav="edition"]')
        assert p.inner_text("#total") == "500"
        p.click("#next")
        assert p.locator("#items .card").count() == 36
        for phrase in ("饼图", "反向引用", "圆周长", "按颜色选择", "第一人称叙事", "交叉轴对齐", "数值格式化"):
            p.fill("#query", phrase)
            assert p.evaluate("rows[0]?.cn") == phrase, phrase
        p.keyboard.press("Enter")
        assert "数值格式化" in p.inner_text("#detailTitle")
        assert p.get_attribute("#dialog [data-fav]", "aria-pressed") == "false"
        p.click("[data-v='1']")
        p.click("#copyPrompt")
        p.wait_for_function("document.getElementById('status').textContent.includes('已复制')")
        p.click("#dialog [data-fav]")
        p.keyboard.press("Escape")
        p.click('[data-nav="save"]')
        p.locator('[data-open="100257"] .pin').click()
        assert p.locator('[data-open="100257"]').count() == 0
        p.click('[data-nav="daily"]')
        assert p.inner_text("#total") == "50"
        assert p.evaluate("document.body.scrollWidth<=innerWidth")
        p.click(".brand")
        p.fill("#query", "月球天平动")
        p.click('[data-open="210"] .tit button')
        p.click("#dialog [data-fav]")
        p.keyboard.press("Escape")
        p.click('[data-nav="save"]')
        assert p.inner_text("#total") == ("0" if mobile else "1")
        p.click('[data-nav="templates"]')
        p.locator("#items .tit button").first.click()
        assert p.locator("#professional mark").count() == 1
        p.keyboard.press("Escape")
        p.click(".brand")
        # Visit every card and each paired example, including independent collections.
        print(w, p.evaluate("""()=>{
          let count=0
          for(const d of catalog){
            openCard(d.id)
            if(!dlg.querySelector('svg title')||dlg.scrollWidth>dlg.clientWidth+1) throw Error(d.cn)
            if(d.edition && (!dlg.querySelector('.figure svg > :not(defs,title)') ||
               (d.topic==='design' && !designDiagram(d))))throw Error('Missing diagram: '+d.cn)
            for(let n=0;n<d.names.length;n++){
              switchPrompt(n)
              if(dlg.scrollWidth>dlg.clientWidth+1)throw Error('Overflow: '+d.cn)
              const expected=d[n?'ex':'p']
              if($('professional').textContent!==expected || $('prompt').value!==expected ||
                 $('plain').textContent!==d.plain[n] || $('result').textContent!==d.results[n] ||
                 dlg.querySelector('mark')?.textContent!==d.key[n])throw Error(d.cn)
              count++
            }
          }
          dlg.close()
          return count
        }"""), "paired examples")
    assert not errors, errors
    browser.close()
