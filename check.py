"""Exercise the real offline file on desktop and mobile before publishing."""
from pathlib import Path
import json
import re
import sys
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
    # Decode exactly what a Markdown reader loads. Re-render without text so a
    # title, captions and a background alone cannot pass the illustration test.
    figures = json.load(sys.stdin)
    expected = p.evaluate("all.filter(d=>!d.writing).map(d=>String(d.id))")
    embedded = re.findall(r"!\[.*?\]\(figures/(\d+)\.svg\)", Path("stage.md").read_text())
    assert sorted(figures) == sorted(embedded) == sorted(expected)
    print(p.evaluate("""async drawings=>{
      const canvas = document.createElement('canvas')
      canvas.width=180
      canvas.height=97
      const ctx=canvas.getContext('2d',{willReadFrequently:true})
      const parser=new DOMParser(), encode=new XMLSerializer()
      for(const [id, svg] of Object.entries(drawings)){
        const img=new Image()
        const decode=async s=>{
          img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s)
          try{await img.decode()}catch{throw Error('Unreadable illustration '+id)}
        }
        await decode(svg)
        if(img.naturalWidth!==360||img.naturalHeight!==194)throw Error('Wrong dimensions '+id)
        const doc=parser.parseFromString(svg,'image/svg+xml')
        doc.querySelectorAll('text,title,desc').forEach(e=>e.remove())
        await decode(encode.serializeToString(doc))
        ctx.clearRect(0,0,180,97)
        ctx.drawImage(img,0,0,180,97)
        const pixels=ctx.getImageData(0,0,180,97).data
        let visible=0
        for(let k=0;k<pixels.length;k+=4){
          const delta=Math.abs(pixels[k]-pixels[0])+Math.abs(pixels[k+1]-pixels[1])+Math.abs(pixels[k+2]-pixels[2])
          if(delta>55)visible++
        }
        if(visible<40)throw Error('No visible shapes after removing text '+id)
      }
      return Object.keys(drawings).length
    }""", figures), "standalone illustrations")

    assert p.locator("nav button").all_text_contents() == ["词条图鉴", "每日上新"]
    assert p.evaluate("!('templates' in chapters) && all.some(d=>d.edition)")
    # Follow every branch, including direct cards that share a parent with subgroups.
    assert p.evaluate("""()=>{
      function checkTree(tree){
        const todo=[[tree,'']],seen=new Set(),box=document.createElement('div')
        while(todo.length){
          const [group,path]=todo.pop()
          box.innerHTML=catalogTree(tree,path)
          const buttons=new Map([...box.querySelectorAll('[data-node]')].map(b=>[b.dataset.node,b]))
          if(path && buttons.get(path)?.getAttribute('aria-current')!=='true')throw Error(path)
          for(const [name,child] of group.children){
            const key=path+name+'/',button=buttons.get(key)
            if(!button || +button.querySelector('small').textContent!==child.count)throw Error(key)
            todo.push([child,key])
          }
          for(const d of group.terms){
            const term=box.querySelector('[data-leaf="'+d.id+'"]')
            if(!term||term.querySelector('span').textContent!==d.cn||seen.has(d.id))throw Error(d.cn)
            seen.add(d.id)
          }
        }
        return seen.size===tree.count
      }
      const deep=Array.from({length:40},(_,i)=>'分支 '+i)
      const sample=[['甲'],['甲','同名'],['甲',...deep],['甲',...deep,'同名'],['甲乙','同名']]
      const mixed=groupCards(sample.map((path,id)=>({path,id,cn:'词条 '+id})))
      return checkTree(mixed)&&checkTree(directory)&&directory.count===all.length
    }""")
    assert "组合示例" not in Path("stage.md").read_text(encoding="utf-8")
    p.screenshot(path="page.png")
    # An old bookmark to a retired card must not hide a valid professional term.
    p.evaluate("localStorage.setItem(key,JSON.stringify([151,100257]))")
    p.reload()
    p.click('[data-nav="save"]')
    assert p.inner_text("#nSave") == p.inner_text("#total") == "1"
    p.locator('[data-open="100257"] .pin').click()
    p.click(".brand")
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
        for term in ("图像与摄影", "图片编辑", "局部修图", "蒙版"):
            p.get_by_text(term, exact=True).and_(p.locator(prefix + ".cat span")).first.click()
        assert p.inner_text("#detailTitle").startswith("蒙版")
        p.screenshot(path=f"detail{w}.png")
        p.click("#zoom")
        assert p.locator("#viewer").is_visible()
        assert p.locator("#enlarged svg").bounding_box()["width"] > p.locator("#visual svg").bounding_box()["width"]
        if mobile:
            p.click("#fitDiagram")
            assert p.evaluate("$('enlarged').scrollWidth===$('enlarged').clientWidth")
            p.click("#fitDiagram")
            assert p.evaluate("$('enlarged').scrollWidth>$('enlarged').clientWidth")
        p.keyboard.press("Escape")
        assert p.locator("#dialog").is_visible() and not p.locator("#viewer").is_visible()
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
        p.click('#trail [data-path="图像与摄影/图片编辑/"]')
        assert p.evaluate("rows.some(d=>d.cn==='蒙版')&&rows.some(d=>d.cn==='正片叠底')")
        if mobile:
            p.click("#category")
        route = ""
        for term in ("编程与网站", "网页制作", "网页前端", "页面布局", "弹性排列"):
            route += term + "/"
            p.click(prefix + f'[data-node="{route}"]')
        assert p.evaluate("rows.length>0 && rows.every(d=>d.path.includes('弹性排列'))")
        p.locator(prefix + "[data-leaf]").first.click()
        p.click('#dialog [data-path="编程与网站/"]')
        assert p.evaluate("branch==='编程与网站/' && rows.every(d=>d.path[0]==='编程与网站')")
        p.fill("#query", "选区控制")
        assert p.evaluate("rows.some(d=>d.cn==='蒙版')")
        p.keyboard.press("Escape")
        p.click(".brand")
        assert p.inner_text("#total") == str(p.evaluate("all.length"))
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
        p.click(".brand")
        # Visit every card and each paired example, including independent collections.
        print(w, p.evaluate("""()=>{
          let count=0
          for(const d of all){
            openCard(d.id)
            if(!dlg.querySelector('svg title')||dlg.scrollWidth>dlg.clientWidth+1) throw Error(d.cn)
            const svg=dlg.querySelector('#visual svg')
            if(!d.writing && (!dlg.querySelector('#zoom') || ![...svg.querySelectorAll('path,circle,rect,ellipse,polygon,line,polyline')].some(el=>!el.closest('defs'))))
              throw Error('Missing diagram: '+d.cn)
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
