const comparisons={
 73:['居中','右上交点'],78:['左侧光','右侧光'],
 82:['只改选区','整图染色'],95:['移动机位','改变焦距'],96:['移动机位','改变焦距'],
 215:['#777777','#767676'],241:['80 BPM','120 BPM']
}
function openCard(id,scene){
 document.body.append($('status'))
 active=id
 const d=library[id-1],m=rows.findIndex(r=>r.id===id)
 const pict=picture(d,true),moving=pict.includes('<animate')
 const nav=rows.length>1
 const views=comparisons[id]
 dlg.innerHTML=`<div class="detailbar">
    <div>${d.path.join('　/　')}</div>
    ${pin(d.id)}<button class="small" data-close aria-label="关闭">${icon('close')}</button>
  </div>
  <div class="lesson" ${attr(d)}>
   <div class="introterm">
    <h2 id="detailTitle">${d.cn}<small>${esc(d.en)}</small></h2>
    <p>${esc(d.desc)}</p>
   </div>
   <div class="lessonpic">
    <div id="visual">${pict}${d.writing?'':`<button id="zoom" aria-label="放大${d.cn}图解" title="放大图解"></button>`}</div>
    ${views?`<div id="pair" hidden>${views.map((name,i)=>`<div>${sample(id,i)}<div>${name}</div></div>`).join('')}</div>`:''}
    ${moving||views?`<div class="labtools">${moving?'<button id="motion"></button>':''}${views?'<button id="compare" aria-pressed="false">看对比 ⇄</button>':''}</div>`:''}
   </div>
   ${d.template?'':`<p class="why">${esc(d.why)}</p>`}
   <div class="examples">
    ${d.template?'':`<div id="variants" role="group" aria-label="使用场景">${d.names.map((n,i)=>`<button data-v="${i}">${esc(n)}</button>`).join('')}</div>`}
    <section class="common"><h3>日常说法</h3><p id="plain"></p></section>
    <section class="expert"><h3>专业说法</h3>
      <p id="professional"></p>
      <textarea id="prompt" aria-label="修改专业说法" spellcheck="false" hidden></textarea>
      <div class="act"><button id="copyPrompt" class="btn primary">${icon('copy')}复制提示词</button>
       <button id="edit">改写</button><button id="undo" hidden>还原</button></div></section>
    <section class="outcome"><h3>效果示例</h3><p id="result"></p></section>
   </div>
  </div>
  <div class="navfoot">${d.url?`<a target="_blank" rel="noopener noreferrer" href="${esc(d.url)}">${esc(d.label)} ↗</a>`:'<span>组合示例</span>'}
   ${nav?`<div><button data-step="-1" aria-label="上一条">←</button><span>${m+1} / ${rows.length}</span><button data-step="1" aria-label="下一条">→</button></div>`:''}
  </div>`
 variant=0
 drafts=[d.p,d.ex]
 switchPrompt(scene??matchingScene(d),true)
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 if(moving){paused=matchMedia('(prefers-reduced-motion: reduce)').matches;updatePlay()}
}
function toggleComparison(){
 const on=$('pair').hidden
 $('pair').hidden=!on
 $('visual').hidden=on
 if($('motion'))$('motion').hidden=on
 $('compare').setAttribute('aria-pressed',on)
 $('compare').textContent=on?'返回图解 ↶':'看对比 ⇄'
}
function switchPrompt(v,initial=false){
 if(!initial)drafts[variant]=$('prompt').value
 const d=library[active-1]
 variant=v
 $('plain').textContent=d.plain[v]
 $('result').textContent=d.results[v]
 $('prompt').value=drafts[v]
 dlg.querySelectorAll('[data-v]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.v===v))
 editMode(false)
}
function editMode(on){
 const d=library[active-1],txt=$('prompt').value,key=d.key[variant]
 $('professional').hidden=on
 $('prompt').hidden=!on
 $('edit').textContent=on?'完成':'改写'
 $('undo').hidden=!on&&txt===d[variant?'ex':'p']
 if(on){$('prompt').focus();return}
 const index=txt.indexOf(key)
 $('professional').innerHTML=index<0?esc(txt):esc(txt.slice(0,index))+'<mark>'+esc(key)+'</mark>'+esc(txt.slice(index+key.length))
}
function sample(id,j){
 if(id===95||id===96)return picture(library[94+j])
 let v=''
 if(id===73)v=rect(0,0,360,194,D)+circ(j?240:180,j?65:97,28,R)+path('M0 111L100 147L260 126L360 99V194H0Z',G)+[120,240].map(x=>line(x,0,x,194,W,2)).join('')+[65,129].map(y=>line(0,y,360,y,W,2)).join('')
 if(id===78)v=circ(j?295:65,35,22,O)+path(j?'M190 125L58 155H145L207 132Z':'M170 125L302 155H215L153 132Z',M)+rect(148,70,64,65,G,9)+rect(j?190:151,76,18,52,W,7)
 if(id===82)v=rect(0,0,360,194,j?'#a4c4c0':'#f6ebd7')+chair(180,95,G,1.65)
 if(id===215)v=rect(0,0,360,194,'white')+tx(180,88,'阅读样本',32,j?'#767676':'#777777')+line(91,144,269,144,G,2)+line(180,134,180,154,K,2)+(j?check(250,144):cross(143,144))+tx(180,128,j?'4.542':'4.478',18,K)
 if(id===241)v=line(34,98,320,98,G,3)+many(4,i=>circ(38+i*(j?60:90),98,13,i?G:R))+tx(180,158,j?'0.50 s':'0.75 s',28)
 return `<svg viewBox="0 0 360 194" aria-hidden="true">${v}</svg>`
}

function enlargeDiagram(){
 const d=library[active-1],area=$('enlarged')
 $('viewName').textContent=d.cn
 area.style.setProperty('--bg',backgrounds[d.ch])
 area.innerHTML=picture(d,true)
 $('viewer').classList.remove('fit')
 $('fitDiagram').textContent='查看全图'
 $('viewer').showModal()
 $('viewer').classList.toggle('overflowing',area.scrollWidth>area.clientWidth)
 area.scrollLeft=0
 if(paused)area.querySelector('svg').pauseAnimations()
}
