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
}
function icon(n){return `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${icons[n]}"/></svg>`}
document.querySelectorAll('[data-i]').forEach(e=>e.innerHTML=icon(e.dataset.i))
const all=chapters.rows,library=Object.create(null)
for(const d of all)library[d.id-1]=d
const picks=[77,281,132,63,278,82,100462,100001,100222,95,100314,137,78,100408,100331,100466,253,100390]
const order=[...picks.map(i=>library[i-1]).filter(Boolean),...all.filter(d=>!picks.includes(d.id))]
let page='all',q='',list=false,limit=18,active=0,rows=[],marks=new Set,paused=true,saveOK=true
const dlg=$('dialog'),key='prompt-atlas-favorites-v1',input=$('query')
try{marks=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(i=>library[i-1]))}catch{saveOK=false}
function status(msg){let n=$('status');(dlg.open?dlg:document.body).append(n);n.textContent=msg;n.className='show';clearTimeout(window.st);window.st=setTimeout(()=>n.className='',1800)}
for(const el of [dlg])el.addEventListener('close',()=>{let n=$('status');if(el.contains(n)){document.body.append(n);n.className=''}})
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
 else if(dlg.open){editMode(true);$('prompt').select();status('请按 ⌘C 或 Ctrl+C 复制')}
 else window.prompt('请手动复制以下内容',v)
}
function attr(d){return `style="--bg:${backgrounds[d.ch]};--dot:${dots[d.ch]}"`}
function pin(id,large=false){const a=marks.has(id);return `<button class="${large?'btn':'pin'} ${a?'marked':''}" data-fav="${id}" title="${a?'取消收藏':'收藏'}" aria-label="收藏 ${library[id-1].cn}" aria-pressed="${a}">${icon('bookmark')}${large?(a?'已收藏':'收藏'):''}</button>`}
function card(d){
 return `<section class="card" ${attr(d)} data-open="${d.id}">
  ${picture(d)}${pin(d.id)}
  <div class="cardtext">
    <div class="tit"><button aria-label="打开${d.cn}">${d.cn}</button><span>${esc(d.en)}</span></div>
    <p>${esc(d.desc)}</p>
    <div class="cardbase"><span>${esc(d.subject)}</span><span class="morelink">看例子 ↗</span></div>
  </div>
 </section>`
}
const everyday={
 77:'把背景拍虚 背景虚 背景糊 让背景模糊 突出人物 虚化背景 拍人像 焦外',
 82:'只改衣服颜色 只给衣服换颜色 换衣服颜色 只改局部 局部修图 蒙板 遮罩',
 63:'声音先来 声音先出来 先听到声音 提前听到下一场 声音先于画面',
 64:'画面先切 声音延后 说话声接到下个镜头',
 78:'窗边拍照 日光 阴影柔和 自然光',
 87:'品牌颜色一致 颜色不对 色号 取色',
 89:'去背景 抠出主体 去掉白底 抠图 透明底',
 95:'镜头往前走 镜头推进 慢慢靠近',96:'镜头不动放大 拉近画面',
 115:'观众看到第几秒 观众流失',116:'观众在哪一秒离开 为什么掉人',
 211:'不用鼠标 纯键盘',241:'每分钟几拍 这首歌有多快'
}
function norm(s){return s.toLowerCase().replace(/[\s_–\-·，。？！、!?]/g,'')}
function compact(s){
 return s.replace(/^(我想要?|请帮我|怎么才能|怎样才能|怎么|如何|可不可以|我希望|帮我)/,'')
   .replaceAll('变得','').replaceAll('变模糊','模糊').replace(/[的把让给要了呢吗]/g,'').replaceAll('换','改')
   .replaceAll('模糊','虚化').replaceAll('拍虚','虚化')
}
function matchingScene(d){
 if(!q)return 0
 const key=compact(norm(q))
 if(d.id===82&&/衣服|衣裳|衣物|衬衫|恤/.test(key))return 1
 if(!key)return 0
 const scores=d.names.map((name,i)=>{
  const hay=compact(norm(name+d.plain[i]+d[i?'ex':'p']+d.results[i]))
  if(hay.includes(key))return key.length+2
  let count=0
  for(let n=1;n<key.length;n++)if(hay.includes(key.slice(n-1,n+1)))count++
  return count
 })
 return scores[1]>scores[0]?1:0
}
function search(src,text){
 const query=norm(text),parts=text.split(/\s+/).map(norm)
 const key=compact(query)
 const hits=[]
 for(const d of src){
  const title=norm([d.cn,d.en,d.alias,aliases[d.id]].join(' '))
  const phrases=norm([everyday[d.id],d.intent,...d.plain].join(' '))
  const material=norm([title,phrases,d.desc,d.path.join(''),...(d.topics||[]),...d.names,d.why,d.p,d.ex,...d.results].join(' '))
  let score=0
  if(query===norm(d.cn)||query===norm(d.en))score=100
  else if(title.includes(query))score=90
  else if(phrases.includes(query))score=80
  else if(parts.every(v=>material.includes(v)))score=60
  else if(key.length>1&&compact(phrases).includes(key))score=70
  else if(key.length>=4&&/^[一-鿿]+$/.test(key)){
   const body=compact(phrases+' '+d.desc+' '+d.cn)
   let count=0
   for(let i=1;i<key.length;i++)if(body.includes(key.slice(i-1,i+1)))count++
   if(count>=Math.max(2,(key.length-1)*.55))score=30*count/(key.length-1)
  }
  if(score)hits.push({d,score})
 }
 return hits.sort((a,b)=>b.score-a.score).map(h=>h.d)
}
let branch='',dates=[...new Set(all.map(d=>d.date).filter(Boolean))].reverse(),day=dates[0],variant=0,drafts=[]
// A node can have both direct entries and further categories. Keep paths
// independent of the current search results so selections stay predictable.
const subjectOrder=new Map(chapters.subjects.map((name,i)=>[name,i]))
const bySubject=[...all].sort((a,b)=>subjectOrder.get(a.subject)-subjectOrder.get(b.subject))
function groupCards(cards){
 const node=()=>({children:new Map,terms:[],count:0})
 const root=node()
 for(const d of cards){
  let group=root
  group.count++
  for(const name of d.path){
   if(!group.children.has(name))group.children.set(name,node())
   group=group.children.get(name)
   group.count++
  }
  group.terms.push(d)
 }
 return root
}
const directory=groupCards(bySubject)
function catalogTree(root,selected){
 const num=i=>String(i+1).padStart(2,'0')
 const html=[],todo=[{group:root,path:'',level:0}]
 while(todo.length){
  const {group,path,level,row}=todo.pop()
  if(row)html.push(row)
  if(!group)continue
  const entries=group.terms.map((d,i)=>
   `<button class="cat term" style="--level:${level}" data-leaf="${d.id}"><i>${num(i)}</i><span>${esc(d.cn)}</span></button>`).join('')
  if(entries)todo.push({row:entries})
  const children=[...group.children]
  for(let i=children.length-1;i>=0;i--){
   const [name,child]=children[i],id=path+name+'/',expanded=selected.startsWith(id)
   const cls='cat '+(level?'sub ':'')+(selected===id?'on':'')
   const row=`<button class="${cls}" style="--level:${level}" data-node="${esc(id)}" aria-expanded="${expanded}"${selected===id?' aria-current="true"':''}><i>${num(i)}</i><span>${esc(name)}</span><small>${child.count}</small>${icon('down')}</button>`
   todo.push({row,level:level+1,path:id,group:expanded?child:null})
  }
 }
 return html.join('')
}
function breadcrumbs(parts){
 let path=''
 return ['全部专业',...parts].map((name,i)=>{
  if(i)path+=name+'/'
  return `<button data-path="${esc(path)}">${esc(name)}</button>`
 }).join('<span aria-hidden="true">›</span>')
}
function choosePath(next,source){
 const mobile=$('filter').open
 const wasKeyboard=document.activeElement===source
 branch=next
 limit=18
 render()
 if(mobile&&!next)$('filter').close()
 if(!mobile||!next)jumpGallery()
 const panel=mobile&&next?$('mcat'):$('cat')
 const button=[...panel.querySelectorAll('[data-node]')].find(b=>b.dataset.node===next)
 if(button&&button.offsetWidth){
  if(wasKeyboard)button.focus({preventScroll:true})
  const area=mobile&&next?panel:panel.parentElement
  const top=button.getBoundingClientRect().top-area.getBoundingClientRect().top
  if(top<38||top+155>area.clientHeight)area.scrollTop+=top-67
 }
}
function render(){
 $('nSave').textContent=marks.size||''
 for(let b of document.querySelectorAll('nav button,.save'))b.classList.toggle('on',b.dataset.nav===page)
 let src=page==='daily'?all.filter(d=>d.date===day):page==='save'?all.filter(d=>marks.has(d.id)):all
 let full=q?search(src,q):src
 const tree=full===all?directory:groupCards([...full].sort((a,b)=>subjectOrder.get(a.subject)-subjectOrder.get(b.subject)))
 if(branch&&!full.some(d=>(d.path.join('/')+'/').startsWith(branch)))branch=''
 rows=branch?full.filter(d=>(d.path.join('/')+'/').startsWith(branch)):full
 if(!q&&!branch&&page==='all')rows=order

 let cats=`<button class="cat ${branch?'':'on'}" data-node="">${icon('grid')} 全部专业<small>${full.length}</small></button>`+catalogTree(tree,branch)
 $('cat').innerHTML=$('mcat').innerHTML=cats
 $('filter').querySelector('.done').textContent=`查看 ${rows.length} 条词条`
 const trail=branch?branch.slice(0,-1).split('/').slice(0,-1):[]
 $('trail').innerHTML=branch?breadcrumbs(trail):''
 $('heading').textContent=branch?branch.split('/').at(-2):q?'搜索结果':({all:'全部词条',save:'我的收藏',daily:'每日上新'})[page]
 $('total').textContent=rows.length
 $('random').hidden=rows.length<2
 $('intro').innerHTML=page==='daily'?`<select id="day" aria-label="选择收录日期">${dates.map(t=>`<option ${t===day?'selected':''}>${t}</option>`).join('')}</select>`:''
 if($('day'))$('day').onchange=e=>{day=e.target.value;branch='';limit=18;render()}

 $('items').className=list?'list':''
 for(let t of ['list','grid']){$(t).classList.toggle('on',(t==='list')===list);$(t).setAttribute('aria-pressed',(t==='list')===list)}
 $('items').innerHTML=rows.slice(0,limit).map(card).join('')||`<div class="empty"><h2>${page==='save'&&!marks.size?'还没有收藏':'没有匹配的词条'}</h2><p>${page==='save'&&!marks.size?'点击卡片上的书签，可以随时回到这里。':'试试“运镜”“月相”或“留存”，也可以查看全部主题。'}</p><button class="btn" data-nav="all">查看全部词条</button></div>`
 more()
}
function more(){$('more').innerHTML=limit<rows.length?`<button id="next" class="btn">加载更多 · 剩余 ${rows.length-limit} 条 ${icon('down')}</button>`:''}
function jumpGallery(){let y=$('gallery').getBoundingClientRect().top;if(y<document.querySelector('header').offsetHeight||innerWidth<721)window.scrollTo(0,scrollY+y-document.querySelector('header').offsetHeight)}
function navigate(p){page=p;input.value=q='';branch='';limit=18;render();window.scrollTo(0,0)}
function updatePlay(){
 let el=dlg.querySelector('.figure svg')
 if(paused)el.pauseAnimations();else el.unpauseAnimations()
 $('motion').textContent=paused?'▷ 播放演示':'Ⅱ 暂停演示'
}
function step(k){openCard(rows[(rows.findIndex(r=>r.id===active)+k+rows.length)%rows.length].id)}
document.addEventListener('click',e=>{
 let b=e.target.closest('button'),data=b?.dataset||{},cardEl=e.target.closest('[data-open]')
 if(e.target.tagName==='DIALOG'){let r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();return}
 if(data.try){if(!rows.some(d=>d.id===+data.try))navigate('all');return openCard(+data.try,+data.scene)}
 if(data.nav)return navigate(data.nav)
 if(data.fav)return fav(+data.fav)
 if(data.step)return step(+data.step)
 if(b?.hasAttribute('data-close')){
  b.closest('dialog').close()
  if(b.classList.contains('done'))jumpGallery()
  return
 }
 if(data.path!==undefined){
  if(dlg.open){
   dlg.close()
   if(page==='all')input.value=q=''
  }
  return choosePath(data.path,b)
 }
 if(data.node!==undefined){
  const path=data.node
  const next=path===branch?path.slice(0,path.lastIndexOf('/',path.length-2)+1):path
  return choosePath(next,b)
 }
 if(data.leaf){$('filter').close();return openCard(+data.leaf)}
 if(data.v!==undefined)return switchPrompt(+data.v)

 if(cardEl)return openCard(+cardEl.dataset.open)
 switch(b?.id){
 case 'grid':case 'list':list=b.id==='list';render();break
 case 'next':$('items').insertAdjacentHTML('beforeend',rows.slice(limit,limit+18).map(card).join(''));limit+=18;more();break
 case 'random':openCard(rows[Math.floor(Math.random()*rows.length)].id);break
 case 'up':window.scrollTo(0,0);break
 case 'edit':editMode($('prompt').hidden);break
 case 'compare':toggleComparison();break
 case 'category':
  $('filter').showModal()
  if(!branch)$('mcat').scrollTop=0
  else $('mcat').querySelector('[aria-current]')?.scrollIntoView({block:'nearest'})
  break
 case 'copyPrompt':copy($('prompt').value,b);break
 case 'undo':$('prompt').value=library[active-1][variant?'ex':'p'];editMode(false);break
 case 'zoom':enlargeDiagram();break
 case 'fitDiagram':
  b.textContent=$('viewer').classList.toggle('fit')?'放大细节':'查看全图'
  break
 case 'motion':paused=!paused;updatePlay();break
 }
})
$('viewer').addEventListener('close',()=>$('enlarged').replaceChildren())
dlg.addEventListener('close',()=>{if(page==='save')render();dlg.innerHTML=''})
input.oninput=()=>{q=input.value.trim();branch='';limit=18;render();if(scrollY>90)window.scrollTo(0,0)}
document.addEventListener('keydown',e=>{
 if($('viewer').open)return
 if(dlg.open){if(!/textarea|input|select/i.test(e.target.tagName)&&rows.length>1&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();step(e.key==='ArrowLeft'?-1:1)}return}
 if(document.querySelector('dialog[open]')||e.isComposing)return
 if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();input.focus();input.select()}
 if(e.key==='Escape'&&document.activeElement===input){input.value='';input.oninput();input.blur()}
 if(e.key==='Enter'&&document.activeElement===input&&q&&rows.length){e.preventDefault();input.blur();openCard(rows[0].id)}
})
if(!/Mac/.test(navigator.platform))document.querySelector('kbd').textContent='Ctrl K'
const aliases={95:'推镜头 拉镜头 dolly',96:'推镜头 光学变焦',63:'声画分离 J剪',64:'声画分离 L剪',121:'归因 UTM',51:'黄金三秒 hook',77:'背景虚化 模糊 光圈',7:'JSON',11:'RAG',135:'转化率 漏斗',115:'完播率',114:'完播率'}
render()
