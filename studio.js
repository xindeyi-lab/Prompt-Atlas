const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const levels=['全部状态','已实测','已核出处','待复测','已失效']
let level=0,fields=[]
function record(d){
 const r=d.test
 const practice=d.cases?'<details class="log"><summary>练习题 · 三种输入</summary>'+d.cases.map((v,i)=>'<p><b>'+['正常','缺材料','易混淆'][i]+'</b>　'+esc(v)+'</p>').join('')+'</details>':''
 return practice+`<details class="log"  ${r?'open':''}><summary>${d.status} · ${d.reviewed} ${r?' · '+(r.field==='p'?'基础版':'场景版'):''}</summary>${r?`<p>${esc(r.model)} · ${esc(r.verdict)}</p><p>${esc(r.result)}</p><details><summary>改写前后与实测输出</summary><b>初稿</b><p>${esc(r.previous)}</p><b>修改原因</b><p>${esc(r.issue)}</p><b>实际输入</b><p>${esc(r.input)}</p><b>模型输出</b><pre>${esc(r.output)}</pre></details>`:'<p>可回查原始资料。尚无此版本的模型实测记录。</p>'}</details>`
}
function switchPrompt(d,v){
 if(!d.template)drafts[variant]=$('prompt').value
 variant=v
 $('prompt').value=drafts[v]
 dlg.querySelectorAll('[data-v]').forEach(x=>{x.classList.toggle('chosen',+x.dataset.v===v);x.setAttribute('aria-pressed',+x.dataset.v===v)})
 $('params').hidden=v!==2
}
function controls(d){
 if(d.template)return ''
 return `<div id="variants"><button data-v="0" class="chosen" aria-pressed="true">基础版</button><button data-v="1">场景版</button><button data-v="2">进阶填空</button></div>
 <div id="params" hidden>${['任务场景','面向读者','交付形式'].map((title,i)=>`<label>${title}<input data-field="${i}" value="${esc(fields[i])}" maxlength="300"></label>`).join('')}<button id="applyFields">生成并替换下方草稿 ↓</button></div>`
}
function buildCustom(d){
 let i=0
 const values=[...dlg.querySelectorAll('[data-field]')].map((e,j)=>e.value.trim()||fields[j])
 $('prompt').value=d.pro.replace(/【[^】]+】/g,()=>values[i++])
}
function lab(d){
 if(![73,77,78,82,95,96,215,241].includes(d.id))return ''
 const [a,b,note]=({
 73:['居中','右上交点','固定山景，只移动日轮，观察左侧留白。'],
 77:['浅景深','深景深','椅子始终清晰，比较远处山脊。'],
 78:['左侧光','右侧光','只改变光源方向，影子向背光处延伸。'],
 82:['局部换色','整图染色','对比背景，选区外的像素应保持不变。'],
 95:['推镜头','变焦','对比相机是否移动，以及视角是否变化。'],
 96:['推镜头','变焦','机位固定时，改变焦距就能改变取景范围。'],
 215:['#777777','#767676','白底普通正文，AA 对比度门槛为 4.5∶1。'],
 241:['80 BPM','120 BPM','四个拍点从零开始，听觉间隔用横向距离表示。']
 })[d.id]
 return `<div class="lab"><strong>单变量对照 · 示意图</strong><div class="pair">${[a,b].map((name,j)=>`<div>${sample(d.id,j)}<small>${name}</small></div>`).join('')}</div>${note}</div>`
}
function sample(id,j){
 if(id===95||id===96)return picture(library[94+j])
 let v=''
 if(id===73)v=rect(0,0,360,194,D)+circ(j?240:180,j?65:97,28,R)+path('M0 111L100 147L260 126L360 99V194H0Z',G)+[120,240].map(x=>line(x,0,x,194,W,2)).join('')+[65,129].map(y=>line(0,y,360,y,W,2)).join('')
 if(id===77){let b=landscape(0,0,360,194);v=(j?b:group(b,'style="filter:blur(5px)"'))+chair(180,124,O,1.5)}
 if(id===78)v=circ(j?295:65,35,22,O)+path(j?'M190 125L58 155H145L207 132Z':'M170 125L302 155H215L153 132Z',M)+rect(148,70,64,65,G,9)+rect(j?190:151,76,18,52,W,7)
 if(id===82)v=rect(0,0,360,194,j?'#a4c4c0':'#f6ebd7')+chair(180,95,G,1.65)
 if(id===215)v=rect(0,0,360,194,'white')+tx(180,88,'阅读样本',32,j?'#767676':'#777777')+tx(180,147,j?'4.54  ✓':'4.48  ×',28,K)
 if(id===241)v=line(34,98,320,98,G,3)+many(4,i=>circ(38+i*(j?60:90),98,13,i?G:R))+tx(180,158,j?'0.50 s':'0.75 s',28)
 return `<svg viewBox="0 0 360 194" aria-hidden="true">${v}</svg>`
}
