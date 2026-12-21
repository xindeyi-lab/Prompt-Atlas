const $=id=>document.getElementById(id)
const icons={
search:'M17 17l5 5 M19 10.7a8.3 8.3 0 1 1-16.6 0 8.3 8.3 0 1 1 16.6 0',
bookmark:'M5 4q0-2 2-2h10q2 0 2 2v18l-7-5-7 5Z',
grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
list:'M8 5h13M8 12h13M8 19h13M3 5h.8M3 12h.8M3 19h.8',
shuffle:'M3 6h2c6 0 7 12 13 12h3l-3-3m3 3-3 3M3 18h2q3 0 5-4M14 9q2-3 4-3h3l-3-3m3 3-3 3',
help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M9 9a3 3 0 1 1 5 2q-2 1-2 3m0 3v.2',
copy:'M10 8h9q2 0 2 2v9q0 2-2 2h-9q-2 0-2-2v-9q0-2 2-2M15 5V4q0-2-2-2H4Q2 2 2 4v9q0 2 2 2h1',
down:'M6 9l6 6 6-6',close:'M5 5l14 14M19 5L5 19',check:'M4 13l5 5L20 6',
ai:'M10 3Q9 12 2 12q7 0 8 9 1-9 8-9-7 0-8-9ZM19 2v6M16 5h6M19 17v4m-2-2h4',
book:'M12 6Q6 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15',
house:'M2 10l10-8 10 8M5 8v13h5v-7h4v7h5V8',
build:'M3 21h18M5 21V4h9v17M14 10h5v11M8 8h3M8 12h3M8 16h3',
shield:'M12 2L3 6q0 13 9 16 9-3 9-16ZM8 12l3 3 5-6',
film:'M3 4h18v16H3ZM7 4v16M17 4v16M7 12h10M3 9h4m-4 6h4M17 9h4m-4 6h4',
audio:'M2 10v4M6 6v12M10 3v18M14 8v8M18 5v14M22 10v4',
image:'M3 3h18v18H3ZM3 17l5-5 4 4 4-6 5 7M11 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
layers:'M2 7l10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
video:'M2 5h13v14H2ZM15 10l7-4v12l-7-4Z',
play:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M10 8l6 4-6 4Z',
chart:'M3 3v18h18M6 15l5-6 4 3 6-8',
mag:'M2 9v6h6l12 5V4L8 9Zm6 0v6M4 15l2 6h4l-2-6',
bar:'M2 21h20M5 17v-5h3v5M11 17V4h3v13M17 17V8h3v9',
edit:'M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8'}
function icon(n){return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
const indexIcons=['ai','book','house','build','shield','film','audio','image','layers','video','play','chart','mag','bar','edit']
const all=chapters.rows,templates=chapters.templates,library=[]
for(const d of all.concat(templates))library[d.id-1]=d
const picks=[73,202,95,63,1,115,78,239,82,15,131,91,122,88,109,241,148,102]
const order=[...picks.map(i=>library[i-1]),...all.filter(d=>!picks.includes(d.id))]
let page='all',ch=-1,q='',list=false,limit=18,active=0,rows=[],marks=new Set,paused=true,saveOK=true
const dlg=$('dialog'),key='prompt-atlas-favorites-v1',input=$('query')
try{marks=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>library[i-1]))}catch{saveOK=false}
function status(msg){let n=$('status');(dlg.open?dlg:$('info').open?$('info'):document.body).append(n);n.textContent=msg;n.className='show';clearTimeout(window.st);window.st=setTimeout(()=>n.className='',1800)}
for(const el of [dlg,$('info')])el.addEventListener('close',()=>{let n=$('status');if(el.contains(n)){document.body.append(n);n.className=''}})
function fav(id){
 if(marks.has(id))marks.delete(id);else marks.add(id)
 try{localStorage.setItem(key,JSON.stringify([...marks]))}catch{saveOK=false}
 $('nSave').textContent=marks.size||''
 document.querySelectorAll('[data-fav="'+id+'"]').forEach(el=>{el.classList.toggle('marked',marks.has(id));el.setAttribute('aria-pressed',marks.has(id));el.title=marks.has(id)?'取消收藏':'收藏';if(el.classList.contains('btn'))el.innerHTML=icon('bookmark')+(marks.has(id)?'已收藏':'收藏')})
 if(page==='save'&&!dlg.open)render()
 status((marks.has(id)?'已收藏':'已取消收藏')+(saveOK?'':' · 仅本次打开有效'))
}
async function copy(v,el){
 let ok=false
 try{await navigator.clipboard.writeText(v);ok=true}catch{
 let t=document.createElement('textarea');t.value=v;t.style='position:fixed;opacity:0;top:0;left:0';(document.querySelector('dialog[open]')||document.body).append(t);t.select()
 try{ok=document.execCommand('copy')}catch{}
 t.remove();el?.focus({preventScroll:true})
 }
 if(ok)status('已复制到剪贴板')
 else if(dlg.open){$('prompt').focus();$('prompt').select();status('请按 ⌘C 或 Ctrl+C 复制')}
 else window.prompt('请手动复制以下内容',v)
}
function attr(d){return `style="--bg:${backgrounds[d.ch]};--dot:${dots[d.ch]}"`}
function pin(id,large=false){const a=marks.has(id);return `<button class="${large?'btn':'pin'} ${a?'marked':''}" data-fav="${id}" title="${a?'取消收藏':'收藏'}" aria-label="收藏 ${library[id-1].cn}" aria-pressed="${a}">${icon('bookmark')}${large?(a?'已收藏':'收藏'):''}</button>`}
function card(d){
 return `<section class="card ${d.template?'template':''}" ${attr(d)} data-open="${d.id}">${picture(d)}${pin(d.id)}<div class="cardtext"><div class="tit"><button aria-label="打开${d.cn}">${d.cn}</button><span>${d.en}</span></div><p>${d.template?esc(d.p):d.desc}</p><div class="cardbase"><span>${d.template?'组合模板 '+String(d.ch+1).padStart(2,'0'):d.path[0]}</span>${d.template?'':`<em class="stamp s${levels.indexOf(d.status)}">${d.status}</em>`}<button class="copy" data-copy="${d.id}" aria-label="复制${d.cn}提示词">${icon('copy')}复制</button></div></div></section>`
}
function norm(s){return s.toLowerCase().replace(/[\s_–\-·]/g,'')}
let branch='',dates=[...new Set(all.map(d=>d.date).filter(Boolean))].reverse(),day=dates[0],variant=0,drafts=[]
function catalogTree(src,k=0,p=''){
 let num=i=>String(i+1).padStart(2,'0')
 if(k===3)return src.map((d,i)=>`<button class="cat depth3" data-leaf="${d.id}"><i>${num(i)}</i>${d.cn}</button>`).join('')
 return [...new Set(src.map(d=>d.path[k]))].map((v,i)=>{
 let key=p+v+'/',items=src.filter(d=>d.path[k]===v),expanded=branch.startsWith(key)
 return `<button class="cat depth${k} ${branch===key?'on':''}" data-node="${key}" aria-expanded="${expanded}"><i>${num(i)}</i>${v}<small>${items.length}</small>${icon('down')}</button>`+(expanded?catalogTree(items,k+1,key):'')
 }).join('')
}
function render(){
 $('nSave').textContent=marks.size||''
 for(let b of document.querySelectorAll('nav button,.save'))b.classList.toggle('on',b.dataset.nav===page)
 let src=page==='all'?all:page==='daily'?all.filter(d=>d.date===day):page==='templates'?templates:library.filter(d=>marks.has(d.id))
 if(page==='templates')level=0
 $('scope').hidden=page==='templates'
 $('scope').innerHTML=levels.map((name,i)=>`<option value="${i}" ${i===level?'selected':''}>${name} · ${i?src.filter(d=>d.status===name).length:src.length}</option>`).join('')
 if(level)src=src.filter(d=>d.status===levels[level])
 let full=q?src.filter(d=>q.split(/\s+/).every(w=>norm([d.cn,d.en,d.desc,d.p,d.ex,d.alias,d.scene,d.fix,d.tool,d.check,d.path.join(''),d.guide,d.check,aliases[d.id]].join(' ')).includes(norm(w)))):src
 rows=full.filter(d=>(d.path.join('/')+'/').startsWith(branch))
 if(!level&&!q&&!branch&&page==='all')rows=order
 if(!q && page==='daily')rows.sort((a,b)=>Number(!!b.test)-Number(!!a.test))
 let cats=`<button class="cat ${branch?'':'on'}" data-node="">${icon('grid')} 全部专业<small>${full.length}</small></button>`+catalogTree(full)
 $('cat').innerHTML=$('mcat').innerHTML=cats
 $('heading').textContent=branch?branch.split('/').at(-2):q?'搜索结果':({all:'全部词条',save:'我的收藏',templates:'组合模板',daily:'每日上新'})[page]
 $('total').textContent=rows.length
 $('random').hidden=rows.length<2
 $('intro').innerHTML=(page==='daily'?`<p>收录日期　<select id="day">${dates.map(t=>`<option ${t===day?'selected':''}>${t}</option>`).join('')}</select>　每日 50 条</p>`:'')+(branch?'<p>'+branch.slice(0,-1).split('/').join('　/　')+'</p>':page==='save'?'<p>收藏保存在当前浏览器中。</p>':'')
 if($('day'))$('day').onchange=e=>{day=e.target.value;level=0;branch='';limit=18;render()}

 $('items').className=list?'list':''
 for(let t of ['list','grid']){$(t).classList.toggle('on',(t==='list')===list);$(t).setAttribute('aria-pressed',(t==='list')===list)}
 $('items').innerHTML=rows.slice(0,limit).map(card).join('')||`<div class="empty"><h2>${page==='save'&&!marks.size?'还没有收藏':'没有匹配的词条'}</h2><p>${page==='save'&&!marks.size?'点击卡片上的书签，可以随时回到这里。':'试试“运镜”“月相”或“留存”，也可以查看全部主题。'}</p><button class="btn" data-nav="all">查看全部词条</button></div>`
 more()
}
function more(){$('more').innerHTML=limit<rows.length?`<button id="next" class="btn">加载更多 · 剩余 ${rows.length-limit} 条 ${icon('down')}</button>`:''}
function jumpGallery(){let y=$('gallery').getBoundingClientRect().top;if(y<document.querySelector('header').offsetHeight||innerWidth<721)window.scrollTo(0,scrollY+y-document.querySelector('header').offsetHeight)}
function navigate(p){level=0;page=p;input.value=q='';branch='';limit=18;render();window.scrollTo(0,0)}
function openCard(id){
 if($('status'))document.body.append($('status'))
 active=id
 const d=library[id-1],m=rows.findIndex(r=>r.id===id),c=d
 fields=[d.scene,'初学者',d.form]
 let pict=picture(d,true),canMove=pict.includes('<animate')
 dlg.innerHTML=`<div class="detailbar"><i>${icon(indexIcons[d.ch])}</i>  ${d.path.join(' › ')}<button class="small" style="margin-left:auto" data-close aria-label="关闭">${icon('close')}</button></div>
 <div class="detail" ${attr(d)}><div class="leftpane">${canMove?'<button class="playbtn" id="motion"></button>':''}${pict}${lab(d)}<p><b>读图</b>${caption(d)}</p><p><b>使用要领</b>${d.guide}</p>${d.template?'':`<p><b>适配工具</b>${d.tool}</p>`}</div>
 <div class="detailtext"><h2 id="detailTitle">${d.cn}<small>${d.en}</small></h2>${d.template?'':`<div class="subhead">${d.alias}　/　${d.scene}</div>`}<p>${d.desc}</p>${controls(d)}<label for="prompt">${d.template?'组合模板':'提示词'} · 可编辑<button id="undo">还原</button></label><textarea id="prompt" spellcheck="false"></textarea><div class="act"><button id="copyPrompt" class="btn primary">${icon('copy')}复制提示词</button>${pin(id,true)}</div>
 ${d.check?`<p class="test"><b>检查要点</b>　${d.check}</p>`:''}${d.template?'':`<details class="log"><summary>常见误用与修正</summary><p><b class="avoid">误用</b>　${d.bad}</p><p><b>改写</b>　${d.fix}。</p></details>${record(d)}`}${d.url?`<a class="source" target="_blank" rel="noopener noreferrer" href="${d.url}">${d.label} ↗</a>`:''}</div></div>
 ${rows.length>1?`<div class="navfoot"><button data-step="-1">← 上一条</button><span>${m+1} / ${rows.length}</span><button data-step="1">下一条 →</button></div>`:''}`
 variant=0;drafts=[d.p,d.ex,d.pro];$('prompt').value=d.p
 if(!dlg.open)dlg.showModal()
 dlg.scrollTop=0
 if(canMove){paused=matchMedia('(prefers-reduced-motion:reduce)').matches;updatePlay()}
 if(d.template)$('prompt').style.height='195px'
}
function updatePlay(){
 let el=dlg.querySelector('.figure svg')
 if(paused)el.pauseAnimations();else el.unpauseAnimations()
 $('motion').textContent=paused?'▷ 播放演示':'Ⅱ 暂停演示'
}
function step(k){openCard(rows[(rows.findIndex(r=>r.id===active)+k+rows.length)%rows.length].id)}
document.addEventListener('click',e=>{
 let b=e.target.closest('button'),data=b?.dataset||{},cardEl=e.target.closest('[data-open]')
 if(e.target.tagName==='DIALOG'){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();return}
 if(data.nav)return navigate(data.nav)
 if(data.fav)return fav(+data.fav)
 if(data.copy)return copy(library[+data.copy-1].p,b)
 if(data.step)return step(+data.step)
 if(b?.hasAttribute('data-close'))return b.closest('dialog').close()
 if(data.node!==undefined){
 branch=branch.startsWith(data.node)&&data.node?data.node.split('/').slice(0,-2).map(t=>t+'/').join(''):data.node
 limit=18;render();if(!data.node)$('filter').close();if(!$('filter').open)jumpGallery();return
 }
 if(data.leaf){$('filter').close();return openCard(+data.leaf)}
 if(data.v!==undefined)return switchPrompt(library[active-1],+data.v)
 if(b?.id==='applyFields')return buildCustom(library[active-1])
 if(cardEl)return openCard(+cardEl.dataset.open)
 switch(b?.id){
 case 'grid':case 'list':list=b.id==='list';render();break
 case 'next':$('items').insertAdjacentHTML('beforeend',rows.slice(limit,limit+18).map(card).join(''));limit+=18;more();break
 case 'random':openCard(rows[Math.floor(Math.random()*rows.length)].id);break
 case 'up':window.scrollTo(0,0);break
 case 'help':$('info').showModal();break
 case 'category':$('filter').showModal();break
 case 'copyPrompt':copy($('prompt').value,b);break
 case 'undo':$('prompt').value=library[active-1][['p','ex','pro'][variant]];if(variant===2)dlg.querySelectorAll('[data-field]').forEach((x,i)=>x.value=fields[i]);break
 case 'motion':paused=!paused;updatePlay();break
 }
})
dlg.addEventListener('close',()=>{if(page==='save')render();dlg.innerHTML=''})
input.oninput=()=>{q=input.value.trim();branch='';limit=18;render();if(scrollY>90)window.scrollTo(0,0)}
document.addEventListener('keydown',e=>{
 if(dlg.open){if(!/textarea|input|select/i.test(e.target.tagName)&&rows.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}return}
 if(document.querySelector('dialog[open]')||e.isComposing)return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();input.focus();input.select()}
 if(e.key==='Escape'&&document.activeElement===input){input.value='';input.oninput();input.blur()}
 if(e.key==='Enter'&&document.activeElement===input&&q&&rows.length){input.blur();openCard(rows[0].id)}
})
if(!/Mac/.test(navigator.platform))document.querySelector('kbd').textContent='Ctrl K'
document.querySelectorAll('article blockquote').forEach(el=>{let t=el.innerText||el.textContent;let b=document.createElement('button');b.innerHTML=icon('copy')+'复制';b.className='copy';b.onclick=()=>copy(t.trim(),b);el.append(b)})
const aliases={95:'推镜头 拉镜头 dolly',96:'推镜头 光学变焦',63:'声画分离 J剪',64:'声画分离 L剪',121:'归因 UTM',51:'黄金三秒 hook',77:'背景虚化 模糊 光圈',7:'JSON',11:'RAG',135:'转化率 漏斗',115:'完播率',114:'完播率'}
$('scope').onchange=e=>{level=Number(e.target.value);branch='';limit=18;render()}
render()
