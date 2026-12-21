// Offline illustrations. Text from the collection is escaped before going into SVG.
function editionDiagram(d) {
 const labels=d.flow.map(esc)
 if(d.topic==='geometry')return geometryDiagram(d)
 if(d.topic==='charts')return chartDiagram(d)
 if(d.topic==='creative'){
   const figure=creativeDiagram(d.id-100301)
   if(figure)return figure
 }
 if(d.topic==='design')return designDiagram(d)||trip(d.cn,labels)
 if(d.topic==='sheet'){
  const columns=['A','B','C']
  return rect(32,30,296,135,W,7)+rect(32,30,296,36,K,7)+rect(32,54,296,12,K)
    +tx(54,53,'ƒx',15,O,600)+tx(178,54,esc(d.en),16,W,600)
    +many(3,i=>tx(82+98*i,86,columns[i],11,G)+
       rect(34+i*98,95,96,52,i===2?'#d7e6dc':'none',3,i===2?G:'none',1.6)+
       tx(82+i*98,126,labels[i],13,i===2?K:G,600))
    +line(32,94,328,94,M)+line(32,148,328,148,M)
    +many(2,i=>line(131+98*i,67,131+98*i,164,M))
 }
 if(d.topic==='arts'){
  const phrase=d.results[0].split('／').join('　')
  const lines=Array.from(phrase).reduce((a,c)=>{
   if(a.at(-1).length>=16&&!/[。，！？、“”」]/.test(c))a.push('')
   a[a.length-1]+=c
   return a
  },[''])
  if(lines.length<=4)return rect(36,28,284,105,W,4)+rect(36,28,4,105,R,2)
    +lines.map((s,i)=>tx(180,86+21*(i-(lines.length-1)/2),esc(s),14,K,500)).join('')
    +tx(180,163,labels.join('　→　'),13,G,600)
 }
 if(d.topic==='code'){
  return rect(32,34,296,126,K,9)+many(3,i=>circ(52+i*13,50,3.7,[R,O,M][i]))
    +tx(180,80,esc(d.en),15,W,600)+line(50,94,310,94,G,1)
    +many(3,i=>tx(84+96*i,131,labels[i],13,i===2?O:W,550)+(i<2?tx(132+96*i,131,'›',18,M):''))
 }
 return trip(d.cn,labels)
}

function geometryDiagram(d){
 const n=d.id-100451
 const poly=(pts,fill=M,c=K,w=2)=>path('M'+pts.join(' L')+'Z',fill,c,w)
 const el=(y,rx,ry,c=W,edge=K)=>`<ellipse cx="180" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${edge}" stroke-width="2"/>`
 const fill=[0,2,8,11].includes(n)?W:M
 const label=(x,y,s)=>tx(x,y,s,14,K,600)
 const height=(x,y,b)=>line(x,y,x,b,R,2,'4 3')+label(x+13,(b+y)/2+4,'h')
 const reg=(m,r)=>Array.from({length:m},(_,i)=>[180+r*Math.cos(2*Math.PI*i/m-Math.PI/2),81+r*Math.sin(2*Math.PI*i/m-Math.PI/2)])
 let shape='',note=[
  '4 × 边长','边长 × 边长','2 × (长 + 宽)','长 × 宽','底 × 高 ÷ 2','底 × 高','(上底 + 下底) × 高 ÷ 2','a² + b² = c²',
  '2πr','πr²','π(R² − r²)','2πr × θ / 360°','πr² × θ / 360°','6 个全等的等边三角形','(n − 2) × 180°',
  '6 × 边长²','边长³','2 × (长×宽 + 宽×高 + 高×长)','长 × 宽 × 高','2πr × h','πr² × h','πr² × h ÷ 3','4πr²','4πr³ ÷ 3','底面积 × 高 ÷ 3'
 ][n]
 if(n<4){
  let x=n<2?134:101
  shape=rect(x,35,360-2*x,92,fill,0,n%2?K:R,n%2?2:4)+label(180,27,n<2?'边长':'长')+label(x-15,86,n<2?'边':'宽')
  if(n%2)shape+=many(3,i=>line(x+1,58+i*23,359-x,58+i*23,W,1))+many(3,i=>line(x+(i+1)*(90-x/2),36,x+(i+1)*(90-x/2),126,W,1))
 }else if(n<=6){
  const pts=n===4?[[93,125],[155,35],[267,125]]:n===5?[[86,125],[134,35],[274,35],[226,125]]:[[82,125],[136,35],[216,35],[278,125]]
  shape=poly(pts)+height(pts[1][0],35,125)+label(179,144,n===6?'下底':'底')+(n===6?label(176,26,'上底'):'')
 }else if(n===7){
  shape=poly([[108,30],[108,128],[252,128]])+path('M108 114H122V128','none',K,1.5)+label(95,86,'a')+label(180,144,'b')+label(190,73,'c')
 }else if(n<=12){
  shape=circ(180,80,57,n>=11?W:fill,n===8?R:K,n===8?4:2)
  if(n===10)shape+=circ(180,80,28,W,G,2)+line(180,80,180,52,R,2)+label(171,64,'r')
  if(n>=11)shape+=path('M180 23A57 57 0 0 1 237 80H180Z',n===12?O:'none',K,1.5)+path('M180 23A57 57 0 0 1 237 80','none',R,4)+label(192,68,'θ')
  shape+=line(180,80,237,80,R,2)+circ(180,80,3,K)+label(210,97,n===10?'R':'r')
 }else if(n<=14){
  const v=reg(n===13?6:5,62)
  shape=poly(v)+v.map((p,i)=>n===13?line(180,81,...p,W,2):i===2||i===3?line(...v[0],...p,R,2):'').join('')
 }else if(n<=18){
  const a=n<17?124:95,b=330-a
  shape=poly([[a,55],[b,55],[b,132],[a,132]],M)+poly([[a,55],[a+31,30],[b+31,30],[b,55]],W)
   +poly([[b,55],[b+31,30],[b+31,107],[b,132]],G)
  if(n%2)shape+=alpha(rect(a+1,56,b-a-2,75,O),.78)
  else shape+=many(3,i=>line(a+1,74+19*i,b-1,74+19*i,W,1.3))
 }else if(n<=21){
  shape=n===21?path('M180 22L120 123H240Z',M,K,2):rect(120,43,120,80,n===19?O:M,0,K,2)+el(43,60,18)
  shape+=el(123,60,18,n===19?W:M)+height(180,n===21?22:43,123)+line(180,123,240,123,R,2)+label(210,117,'r')
 }else if(n<24){
  shape=circ(180,81,58,n===22?W:M,K,2)+el(81,58,15,'none',G)+line(180,81,238,81,R,2)+label(209,74,'r')+circ(180,81,3,K)
  if(n===22)shape+=`<ellipse cx="180" cy="81" rx="21" ry="58" fill="none" stroke="${G}"/>`
 }else shape=poly([[102,105],[180,22],[259,102],[195,140]],M)+poly([[180,22],[195,140],[259,102]],G)+height(180,22,105)
 return shape+tx(180,173,note,15,K,650)
}

// These miniatures use the first example on the card.
function chartDiagram(d){
 const n=d.id-100476,cap=tx(180,173,d.flow.map(esc).join('　·　'),13,K,600)
 const caption=(x,y,v,c=K)=>tx(x,y,v,13,c,600)
 const axis=line(62,136,298,136,G,1.4)
 const pol=(pts,fill='none',c=K,w=2)=>path('M'+pts.join(' L')+(fill==='none'?'':'Z'),fill,c,w)
 const ring=(r,a,b,c,w)=>`<circle cx="180" cy="82" r="${r}" transform="rotate(-90 180 82)" stroke="${c}" fill="none" stroke-width="${w}" stroke-linecap="butt" stroke-dasharray="${2*Math.PI*r*(b-a)} ${2*Math.PI*r}" stroke-dashoffset="${-2*Math.PI*r*a}"/>`
 const points=(x,y,r,count)=>Array.from({length:count},(_,i)=>[x+r*Math.sin(i*Math.PI*2/count),y-r*Math.cos(i*Math.PI*2/count)])
 let s=''
 switch(n){
 case 0:{
  let pts=[60,90,75,80].map((v,i)=>[75+i*70,265-v*2.5])
  s=pol(pts,'none',K,3)+pts.map(([x,y],i)=>circ(x,y,6,i===1?R:G,W,1.5)+caption(x,y-15,[60,90,75,80][i])).join('')
  break
 }
 case 1: s=axis+many(3,i=>{let v=30-6*i;return rect(86+70*i,136-v*3,48,v*3,i?G:R,2)+caption(110+70*i,126-v*3,v)});break
 case 2: s=many(2,i=>rect(65,45+i*59,i?112.5:150,34,K)+rect(i?177.5:215,45+i*59,i?112.5:50,34,O)+caption(104,67+i*59,i?45:60,W)+caption(i?235:240,67+i*59,i?45:20));break
 case 3: s=axis+[80,60,75,90].map((v,i)=>{let x=84+36*i+48*Math.floor(i/2);return rect(x,136-v,33,v,i%2?O:K)+caption(x+17,126-v,v)}).join('');break
 case 4: s=axis+pol([[64,136],[64,40],[180,76],[296,52],[296,136]],M,G)+many(3,i=>caption(64+116*i,[31,67,43][i],[80,50,70][i]));break
 case 5: s=pol([[64,136],[64,64],[180,48],[296,36],[296,136]],O,W,1)+pol([[64,136],[64,96],[180,72],[296,56],[296,136]],G,W,1)+many(3,i=>caption(64+116*i,[57,41,29][i],[180,220,250][i]));break
 case 6: s=ring(29,0,.5,K,58)+ring(29,.5,5/6,O,58)+ring(29,5/6,1,G,58)+caption(208,86,'50%',W);break
 case 7: s=ring(45,0,1,M,22)+ring(45,0,.75,G,22)+tx(180,89,'75%',22,K,650);break
 case 8: s=axis+line(62,136,62,30,G)+circ(116,53,18,O)+circ(238,93,36,G)+caption(116,58,'甲')+caption(238,98,'乙',W);break
 case 9: s=axis+[2,4,1].map((v,i)=>rect(82+65*i,136-v*23,65,v*23,i===1?K:G,0,W,1.5)+caption(114+65*i,127-v*23,v)+caption(82+65*i,152,i*10)).join('')+caption(277,152,30);break
 case 10:s=line(64,83,112,83,K,2)+line(64,67,64,99,K,2)+rect(80,56,32,54,M,0,K,2)+line(96,56,96,110,K,3)+circ(304,83,6,R)+caption(64,125,'5')+caption(96,46,'7')+caption(112,125,'8')+caption(300,109,'20');break
 case 11:s=many(2,i=>at(117+126*i,84,path(i?'M0 -57C49 -4 49 4 0 57C-49 4 -49 -4 0 -57Z':'M0 -57Q58 -32 9 0Q58 32 0 57Q-58 32 -9 0Q-58 -32 0 -57Z',i?O:G)+line(0,-49,0,49,K,1)+many(6,j=>circ(0,i?j*7-17:(j<3?-37:19)+j%3*9,2.7,W))));break
 case 12:s=[120,80,90,150].map((v,i)=>at(78+104*(i%2),36+52*Math.floor(i/2),rect(0,0,100,49,W,3)+alpha(rect(0,0,100,49,K,3),v/150)+caption(50,30,v,W))).join('');break
 case 13:s=many(5,i=>path(`M${59+12*i} 33q28 20 0 54t0 50`,'none',G,2)+path(`M${152+36*i} 33q28 20 0 54t0 50`,'none',i?B:R,2));break
 case 14:{
  let pts=points(180,93,70,3)
  s=many(4,i=>{let v=points(180,93,17.5*(i+1),3);return pol([...v,v[0]],'none',M,1)})
  s+=pts.map(p=>line(180,93,...p,G,1)).join('')+[[9,6,7],[7,8,7]].map((v,j)=>{
   let coords=v.map((r,i)=>points(180,93,7*r,3)[i])
   return pol([...coords,coords[0]],'none',j?R:K,2.5)
  }).join('')+caption(180,17,'辨识')+caption(102,135,'排版')+caption(258,135,'配色')
  break
 }
 case 15:s=axis+[[0,100],[100,130],[118,130],[0,118]].map(([a,b],i)=>rect(71+i*58,136-b*.72,43,(b-a)*.72,[K,G,R,K][i])+caption(93+i*58,126-b*.72,[100,'+30','−12',118][i])).join('');break
 case 16:s=path('M92 120V86H178V120 M135 86V35H267V120','none',K,2.5)+line(59,62,295,62,R,2,'5 5')+many(3,i=>caption(92+87*i,141,'甲乙丙'[i]));break
 case 17:s=rect(60,32,192,108,G,2)+rect(60,32,192,81,K,2)+rect(252,32,48,108,O,2)+caption(154,77,'原片 60%',W);break
 case 18:s=ring(24,0,.6,K,23)+ring(24,.6,1,O,23)+ring(49,0,.45,G,21)+ring(49,.45,.6,M,21)+ring(49,.6,1,'#eac692',21);break
 case 19:s=path('M75 62C173 62 190 48 276 48','none',G,48,'stroke-linecap="butt"')+path('M75 98C173 98 190 98 276 98','none',O,24,'stroke-linecap="butt"')+path('M75 114C173 114 190 131 276 131','none',R,8,'stroke-linecap="butt"')+many(3,i=>caption(296,[53,103,136][i],[60,30,10][i]));break
 case 20:s=many(7,i=>caption(84+32*i,42,i+1))+alpha(rect(164,49,64,90,O),.5)+rect(68,57,160,28,G,3)+rect(164,98,128,28,K,3);break
 case 21:s=[100,60,30].map((v,i)=>rect(180-v*1.16,30+40*i,v*2.32,32,[K,G,O][i],4)+caption(180,51+40*i,v,i===2?K:W)).join('');break
 case 22:s=many(3,i=>line(78+102*i,28,78+102*i,133,G,2)+caption(78+102*i,149,['重量','容量','价格'][i]))+[[108,80,65],[45,36,92],[92,124,36]].map((p,i)=>pol(p.map((v,j)=>[78+102*j,v]),'none',[R,G,B][i],3)).join('');break
 case 23:s=many(2,i=>at(117+126*i,0,line(0,i?57:36,0,i?79:124,K,2)+many(2,j=>line(-14,i?57+j*22:36+j*88,14,i?57+j*22:36+j*88,K,2))+circ(0,i?68:80,6,R)+caption(0,146,i?'21 ± 1':'20 ± 4')));break
 case 24:s=many(3,i=>pol(points(107+73*i,85,42,6),[M,K,'#d8e4df'][i],W)+caption(107+73*i,90,[120,360,60][i],i===1?W:K));break
 }
 return s+cap
}

// Paired views use a common scale, with a short label beneath each state.
function creativeDiagram(index){
 const duo=(a,b,draw)=>many(2,j=>at(36+162*j,46,draw(j))+tx(99+162*j,165,j?b:a,14,K,600))
 const wave=(gain,tint=G,freq=7)=>line(0,50,126,50,M)+path('M'+Array.from({length:251},(_,i)=>{
  const t=i/250
  return (t*126).toFixed(1)+' '+(50-40*gain(t)*Math.sin(t*freq*2*Math.PI)).toFixed(1)
 }).join('L'),'none',tint,1.9)
 const flat=v=>()=>v
 const tile=(tone=W)=>rect(0,5,126,88,tone,5)
 const slab=(x,y,w=18,h=50,c=G)=>rect(x,y,w,h,c,1)
 const loop=(x,y,r=13)=>circ(x,y,r,'none',R,2)
 const frame=(x,y,w,h)=>rect(x,y,w,h,'none',1,R,2,'stroke-dasharray="4 3"')
 const pins=(pts)=>pts.map(p=>circ(...p,3.5,R,W,1)).join('')
 const band=(pts,closed=true)=>path('M'+pts.join(' L')+(closed?'Z':''),closed?M:'none',K,2)
 const curve=(f,c=K)=>path('M'+Array.from({length:127},(_,x)=>x+' '+f(x/126).toFixed(1)).join('L'),'none',c,2.8)
 const axes=path('M0 4V94H126','none',G,1.4)
 const pulse=(t)=>Math.max(.03,1-12*Math.abs(t-.12))
 const intensity=t=>t<.32?.26:t<.64?1:.5
 switch(index){
 case 0:return duo('一个单元','等距重复',j=>many(j?6:1,i=>slab(6+21*i,18,9,65,i?G:K)))
 case 1:return duo('绘制左半','沿中线镜像',j=>line(63,4,63,95,R,1.4,'3 4')+many(j+1,i=>group(path('M58 48Q-4 -19 7 28Q7 43 27 54Q-4 86 30 86Q49 82 58 55Z',G),i?'transform="translate(126 0) scale(-1 1)"':'')))
 case 2:return duo('圆柱穿过圆片','从圆片中扣除',j=>circ(63,50,44,K)+many(2,i=>circ(46+i*34,50,11,j?W:O)))
 case 3:return duo('缝隙两侧','顶点合并',j=>many(3,i=>line(10,21+i*29,116,21+i*29,M,2)+many(j?1:2,k=>circ(j?63:53+k*20,21+i*29,5,j?G:R))))
 case 5:return duo('尖锐边角','小圆角',j=>rect(20,14,86,70,K,j?17:0)+path(j?'M21 39V31Q21 15 37 15H47':'M20 39V14H47','none',O,4))
 case 6:return duo('粗网格','细分后',j=>j?circ(63,50,41,G):band([[29,16],[97,16],[111,50],[97,84],[29,84],[15,50]]))
 case 7:return duo('单层杯面','杯口连接内外壁',j=>path('M22 8V89H104V8'+(j?'H96V81H30V8Z':''),j?M:'none',K,2.4))
 case 9:return duo('保留面','只留边带',j=>many(6,i=>rect(9+i%3*36,14+36*Math.floor(i/3),36,36,j?'none':M,0,K,4)))
 case 10:return duo('沿长度分段','贴着曲线弯',j=>many(10,i=>slab(i*12+5,j?53-33*Math.sin(i*Math.PI/9):38,10,23)))
 case 11:return duo('亮度沿线变化','按灰度抬高',j=>many(12,i=>{let f=(1+Math.sin(i*.87))/2;return alpha(slab(4+i*10,j?80-f*64:20,9,j?f*64+3:60,K),j?1:.12+f*.88)}))
 case 15:return duo('局部折角','顶点靠近均值',j=>{let pts=[[4,70],[34,56],[63,j?44:8],[92,56],[122,70]];return band(pts,false)+pins(pts)})
 case 17:return duo('指定控制点','牵起中间顶点',j=>{let pts=[[4,70],[34,62],[63,j?20:58],[92,62],[122,70]];return band(pts,false)+loop(63,j?20:58,7)})
 case 19:return duo('环形波','平行波',j=>many(4,i=>j?line(27+24*i,12,27+24*i,86,G,3):circ(63,50,10+i*11,'none',G,2)))
 case 24:return duo('四边形面','两个三角面',j=>rect(14,13,98,74,M,0,K,2)+(j?path('M14 13L112 87H14Z',O,K,2):''))
 case 25:return duo('原振幅','同倍放大',j=>wave(t=>intensity(t)*(j?1:.55)))
 case 26:return duo('原最高峰','峰值对齐目标',j=>wave(t=>intensity(t)*(j?.84:.48))+line(0,16,126,16,R,1.6,'3 4'))
 case 27:return duo('两段响度不同','统一目标响度',j=>many(2,i=>slab(17,19+37*i,j?81:i?56:100,21,i?G:K))+line(98,8,98,92,R,1.4,'3 4'))
 case 28:return duo('强弱差距大','压低过强部分',j=>wave(t=>j&&intensity(t)>.5?.5+(intensity(t)-.5)/3:intensity(t)))
 case 29:return duo('瞬时峰值','控制峰值',j=>wave(t=>.42+pulse(t)*(j?.16:.58))+line(0,26,126,26,R,1.6,'4 3'))
 case 30:return duo('持续底噪','减弱底噪',j=>wave(t=>.7*Math.sin(t*Math.PI)**2)+alpha(wave(flat(j?.04:.19),R,33),.8))
 case 31:return duo('局部尖脉冲','抹平毛刺',j=>wave(t=>.35+(j?0:Math.max(0,.7-44*Math.abs(t-.47)))))
 case 32:return duo('峰顶被截平','估算峰顶',j=>curve(t=>50-40*Math.min(j?1:.64,Math.sin(6*Math.PI*t)),G))
 case 33:return duo('短缺口','两端插补',j=>wave(flat(.83),G,2)+(j?'':rect(42,0,15,98,'var(--bg)')+line(42,50,57,50,R,2)))
 case 34:return duo('句间噪声','门限以下衰减',j=>wave(t=>t>.32&&t<.65?(j?.03:.17):.78,G,15))
 case 35:case 36:case 37:{
  const hp=index===35,lp=index===36
  const y=t=>hp?15+68/(1+Math.exp((t-.32)*18)):lp?15+68/(1+Math.exp((.68-t)*18)):15+66*Math.exp(-((t-.5)**2)*350)
  return at(72,28,group(axes+curve(y),'transform="scale(1.72 1)"'))+
    tx(72,139,'低频',12,G)+tx(288,139,'高频',12,G)+tx(180,169,hp?'削弱低频，保留高频':lp?'保留低频，削弱高频':'只削弱窄频带',14,K,600)
 }
 case 38:return duo('平直响应','局部削减',j=>axes+curve(t=>30+(j?42*Math.exp(-((t-.45)**2)*44):0)))
 case 39:return duo('推子归零','压低两端',j=>many(7,i=>line(9+i*18,17,9+i*18,84,G,1.5)+slab(3+i*18,j?40+3.4*(i-3)**2:40,12,10,K)))
 case 40:return duo('短促原声','反射尾音',j=>wave(t=>j?Math.exp(-3*t):Math.exp(-16*t),G,28))
 case 41:case 42:return duo('一次发声',index===41?'逐次衰减':'固定间隔重复',j=>many(j?4:1,i=>{
  const h=38*(index===41?.65**i:1)
  return at(i*31,50,line(0,0,30,0,M)+many(5,k=>line(2+4*k,-h*(1-.17*k),2+4*k,h*(1-.17*k),G,2.2)))
 }))
 case 43:return duo('持续音','音量周期起伏',j=>wave(t=>j?.55+.42*Math.sin(t*Math.PI*6):.7,G,22))
 case 45:return duo('原始节拍','节奏加快',j=>many(4,i=>slab(4+i*(j?24:35),18,6,64,i?G:R)))
 case 46:return duo('原音高','升高一个八度',j=>wave(flat(.73),G,j?8:4))
 case 47:return duo('先强后弱','倒放渐强',j=>wave(t=>Math.exp(-3*(j?1-t:t)),G,13))
 case 48:return duo('音乐持续','人声出现时下降',j=>at(0,-12,group(wave(t=>t>.3&&t<.7?.55:0,R,14),'transform="translate(0 16) scale(1 .55)"'))+at(0,76,curve(t=>j&&t>.29&&t<.71?12:-9)))
 case 49:return duo('长停顿','缩短静音',j=>wave(t=>t<.35||t>(j?.49:.83)&&t<(j?.66:1)?.7:.01,G,18))
 }
 return imageToolDiagram(index,duo,tile,frame,band,pins)
}
function imageToolDiagram(n,duo,tile,frame,band,pins){
 if(n<50||n>74)return ''
 if(n<55||n===59){
  const caption={50:'扩展明暗范围',51:'提亮中间调',52:'曝光提高一档',53:'两端往中间收',54:'增加对比',59:'保留四档'}
  return duo('原有明暗',caption[n],j=>many(12,i=>{
   let v=i/11,level=n===50&&!j?.22+v*.56:v
   if(j){
    if(n===51)level=v+.25*Math.sin(Math.PI*v)
    if(n===52)level=Math.min(1,2*v)
    if(n===53)level=.16+.68*v
    if(n===54)level=Math.max(0,Math.min(1,1.55*(v-.5)+.5))
    if(n===59)level=Math.round(v*3)/3
   }
   const b=Math.round(18+228*level)
   return rect(3+i*10,12,10,72,`rgb(${b},${b},${b})`)
  }))
 }
 if(n<59){
  const colors=[G,O,R]
  const after=[[K,G,M],['#639191','#e2c59d','#c38877'],['#173759','#527c9c','#c9dbef'],['#767676','#bdbdbd','#838383']][n-55]
  return duo(n===55?'偏蓝':'彩色原图',['恢复平衡','降低饱和度','统一蓝调','按亮度去色'][n-55],j=>tile()+many(3,i=>rect(8+i*38,17,34,64,j?after[i]:n===55?['#1a4962','#388fa8','#72bfeb'][i]:colors[i],17)))
 }
 if(n<63){
  const sel=[frame(18,17,90,64),circ(63,49,36,'none',R,2),path('M17 71L55 17L78 58L91 37L111 71Z','none',R,2)]
  return duo('原图',['矩形范围','正圆范围','沿轮廓选择'][n-60],j=>tile()+path('M17 71L55 17L78 58L91 37L111 71Z',G)+(j?sel[n-60]:''))
 }
 if(n<65){
  return duo('单击左上绿点',n===63?'仅相连区域':'全部同色区域',j=>tile()+many(6,k=>{
   let x=27+k%3*36,y=k<3?30:68,selected=j&&(k===0||n===64)
   return circ(x,y,12,G)+(selected?circ(x,y,16,'none',R,2.3):'')
  })+(j?'':arr(49,10,30,26)))
 }
 if(n===65||n===66){
  return duo('左侧取样',n===65?'原样复制':'融合右侧色调',j=>rect(0,7,63,84,'#f8e5be',3)+rect(63,7,63,84,'#b7835c',3)+
   many(2,i=>at(31+i*64,49,i&&!j?circ(0,0,5,K):circ(0,0,19,i&&n===66?'#b7835c':'#f8e5be')+many(4,k=>line(-11,-9+6*k,11,-10+6*k,i&&n===66?'#89583c':'#c89365',2)))))
 }
 if(n===67)return duo('近处取样','沿透视缩小',j=>band([[45,10],[81,10],[123,90],[3,90]])+circ(63,71,15,K)+(j?circ(63,28,7,K):''))
 if(n===68)return duo('原色块','向上拖动',j=>tile()+many(5,i=>at(25+i*18,69,circ(0,0,9,G)+(j?path(`M-9 0Q-3 -14 5 ${i%2?-54:-34}L9 0Z`,G):''))))
 if(n===69)return duo('原有明暗','左亮右暗',j=>`<defs><radialGradient id="${ref}apple${j}" cx="31%" cy="31%" r="72%"><stop stop-color="${j?'#fbdaba':'#ef9366'}"/><stop offset="100%" stop-color="${j?'#963e2e':'#c45639'}"/></radialGradient></defs>`+circ(63,50,39,`url(#${ref}apple${j})`))
 if(n===70||n===71||n===72){
  const shapes=[[[36,12],[90,12],[109,89],[17,89]],[[45,12],[120,12],[81,89],[6,89]],[[24,12],[99,12],[118,50],[99,89],[24,89],[8,50]]]
  return duo(['近宽远窄','矩形','原始笼框'][n-70],['校正透视','平行错切','局部拖动'][n-70],j=>{
   const pts=(n===70?!j:j)?shapes[n-70]:[[24,12],[99,12],[99,89],[24,89]]
   return band(pts)+pins(pts)
  })
 }
 if(n===73)return duo('朝右','水平翻转',j=>tile()+group(path('M19 49L41 30V42Q74 15 106 49Q74 83 41 56V69Z',G)+circ(86,45,3,W),j?'transform="translate(126 0) scale(-1 1)"':''))
 return duo('间隙不均','等距排列',j=>tile()+many(3,i=>rect([7,j?45:30,93][i],29,[18,28,26][i],40,[G,O,K][i],3)))
}
