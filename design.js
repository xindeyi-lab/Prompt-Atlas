function designDiagram(d){
 const e=d.en,box=(x,y,w,h,c=G)=>rect(x,y,w,h,c,3),frame=rect(0,0,126,88,W,6,M,1.5)
 const duo=(a,b,f)=>many(2,i=>at(36+162*i,52,f(i))+tx(99+i*162,166,i?b:a,14,K,600))+line(180,54,180,141,M,1,'2 5')
 const panes=(a,b,f)=>duo(a,b,i=>frame+f(i))
 const blocks=(xs,ys,w=28,h=24)=>many(xs.length,j=>box(xs[j],ys[j],w,h,[G,R,B,M][j])+tx(xs[j]+w/2,ys[j]+h/2+4,j+1,11,W))
 const rows=(x,y,w,n=3)=>many(n,j=>box(x,y+j*11,w-(j===n-1?w*.24:0),5,j?M:G))
 const ghost=(x,y,w,h)=>rect(x,y,w,h,'none',2,G,1.4,'stroke-dasharray="3 3"')
 const block=(x,y,w,h,t,c=G)=>box(x,y,w,h,c)+tx(x+w/2,y+h/2+5,t,14,W,650)
 const bar=(a,b,f)=>many(2,i=>tx(92,78+i*55,i?b:a,13,K,600,'end')+at(104,56+i*55,f(i)))
 const all=(s,t)=>s+tx(180,168,t,14,K,600)
 switch(e){
 case 'box-sizing':return bar('仅内容','含内边距',i=>box(0,0,i?184:220,32,O)+block(18,4,i?148:184,24,'内容')+line(184,-8,184,36,R,1.6,'3 3'))+measure(104,288,37,'相同标注宽度')
 case 'max-width':return duo('窄屏随栏缩','宽屏有上限',i=>rect(i?0:30,0,i?126:66,88,W,5,M)+rows(i?17:36,25,i?92:54,4)+measure(i?17:36,i?109:90,12,''))
 case 'min-height':return duo('短文留底','长文撑开',i=>box(8,0,110,i?88:56,W)+rows(18,10,88,i?7:2)+line(0,56,126,56,R,1.8,'4 3'))
 case 'padding':return duo('上下留白','左右留白',i=>box(4,9,118,70,O)+block(i?28:8,i?13:28,i?70:110,i?62:32,'内容'))
 case 'margin-inline':return panes('起端在左','起端在右',i=>box(i?86:0,26,40,38,O)+block(i?8:40,26,78,38,'正文')+arr(i?112:14,15,i?14:112,15))
 case 'flex-direction':return panes('横向排','纵向排',i=>i?blocks([49,49,49],[4,32,60]):blocks([9,49,89],[32,32,32]))
 case 'flex-wrap':return panes('单行收紧','换行保宽',i=>i?blocks([8,48,88,8],[14,14,14,50],30):blocks([5,35,65,95],[32,32,32,32],26))
 case 'flex-grow':return bar('起始等宽','增量 1∶2',i=>block(0,0,i?91:70,33,i?'＋30':'100')+block(i?95:74,0,i?112:70,33,i?'＋60':'100',B)+(i?line(70,0,70,33,W,1,'3 3')+line(165,0,165,33,W,1,'3 3'):ghost(146,0,61,33)))
 case 'flex-shrink':return bar('基准宽度','同权收缩',i=>block(0,0,i?120:150,32,i?'160':'200')+block(i?124:154,0,i?60:75,32,i?'80':'100',B)+line(184,-7,184,39,R,1.6,'4 3'))
 case 'flex-basis':return bar('分配之前','分享余宽',i=>block(0,0,i?88:48,32,'A')+block(i?92:52,0,i?128:88,32,'B',B)+(i?'':ghost(144,0,76,32)))
 case 'justify-content':return panes('两端贴边','四缝等宽',i=>blocks(i?[15,54,93]:[0,54,108],[30,30,30],18,28))
 case 'align-items':return panes('顶部齐','中心齐',i=>many(3,j=>box(11+37*j,i?32-j*8:18,29,24+j*16,j===1?R:G))+line(-3,i?44:18,129,i?44:18,K,1.4,'3 3'))
 case 'align-self':return panes('全行居中','单项贴顶',i=>blocks([11,48,85],[32,i?0:32,32])+(i?arr(62,51,62,28):''))
 case 'gap':return panes('列缝宽','行缝宽',i=>many(6,j=>box(j%3*(i?44:48),Math.floor(j/3)*(i?54:47),i?38:30,i?34:41,j%2?G:B)))
 case 'align-content':return panes('整组居中','行间分散',i=>many(2,j=>blocks([9,49,89],Array(3).fill((i?0:16)+j*(i?64:32)))))
 case 'grid-template-columns':return panes('三列均分','首列较宽',i=>many(2,j=>[0,i?64:43,i?97:86].map((x,k)=>box(x,j*46,i?(k?29:60):39,42,k?G:R)).join('')))
 case 'grid-template-rows':return panes('上下均分','首行固定',i=>block(0,0,126,i?26:42,'控制栏',R)+block(0,i?30:46,126,i?58:42,'歌词'))
 case 'grid-column':case 'grid-row':case 'grid-auto-flow':{
  const col=e==='grid-column',row=e==='grid-row',auto=!col&&!row
  return panes(auto?'逐行':'单格',auto?'逐列':col?'横跨两列':'纵跨两行',i=>many(9,j=>{
   let a=j%3,b=Math.floor(j/3)
   let hot=!auto&&!a&&!b
   if(i&&((col&&a===1&&!b)||(row&&b===1&&!a)))return ''
   return block(43*a,31*b,i&&hot&&col?83:40,i&&hot&&row?57:26,auto?1+(i?a*3+b:j):'',hot||auto&&(i?!a:!b)?R:G)
  }))
 }
 case 'position':return panes('角标随卡定位','标题贴住顶部',i=>i?rows(15,36,94,4)+block(0,0,126,25,'标题',R)+arr(114,75,114,39):rows(13,25,100,5)+circ(113,13,12,R)+tx(113,18,'3',14,W))
 case 'z-index':return duo('红色在后','红色在前',i=>{const a=box(0,2,82,64,R),b=box(42,26,82,64,G);return i?b+a:a+b})
 case 'overflow':return panes('裁切越界','内部可滚动',i=>rows(10,8,94,7)+(i?box(113,9,5,70,D)+box(113,11,5,31,R):line(0,87,125,87,R,2)))
 case 'resize':return duo('仅调高度','仅调宽度',i=>box(0,0,i?126:86,i?57:88,W)+ghost(0,0,86,57)+rows(8,13,66)+arr(82,52,i?119:82,i?52:82))
 case 'cursor':return duo('抓取','调整列宽',i=>i?line(63,0,63,88,G,2)+arr(62,44,22,44,R,3)+arr(64,44,104,44,R,3):path('M46 70L24 41Q23 29 38 40L45 46L40 19Q42 9 50 15L56 34V9Q61 1 67 9L68 34L72 13Q81 8 82 19L80 37L88 23Q98 21 97 33L87 65L79 80H50Z',W,K,2))
 case 'scroll-snap-type':return panes('靠近才吸附','强制对齐',i=>many(2,j=>box(10+j*57,14,49,59,G))+line(10,3,10,83,R,2)+arr(i?56:31,42,11,42,W,2))
 case 'scroll-snap-align':return panes('起点对齐','中心对齐',i=>box(i?34:0,15,58,58,G)+line(i?63:0,1,i?63:0,87,R,2,'4 3'))
 case 'scroll-padding-top':case 'scroll-margin-top':{
  const p=e==='scroll-padding-top'
  return panes('标题被遮住',p?'容器统一让位':'此标题单独让位',i=>block(9,i?37:9,105,24,'章标题',G)+rows(10,i?69:44,94,i?2:3)+block(0,0,126,25,'工具栏',K)+(i?box(p?0:9,26,p?126:105,9,O):''))
 }
 case 'overscroll-behavior':return panes('传给外层','停在内层',i=>box(24,12,77,60,D)+rows(32,21,56,4)+arr(92,24,92,68)+line(24,73,101,73,R,2)+(i?line(82,78,101,78,R,2):arr(114,24,114,83)))
 case 'border-radius':return duo('正圆','胶囊',i=>i?rect(0,21,126,46,G,23):circ(63,44,43,G))
 case 'box-shadow':return duo('硬边投影','柔和投影',i=> (i?focusBlur(alpha(box(11,18,104,61,K),.38),2):box(18,18,104,61,R))+box(11,9,104,61,W)+rows(24,24,76))
 case 'outline-offset':return duo('向外','向内',i=>box(15,14,96,60,W)+rect(i?22:8,i?21:7,i?82:110,i?46:74,'none',3,R,2,'stroke-dasharray="5 3"'))
 case 'background-size':case 'object-fit':case 'object-position':case 'preserveAspectRatio':{
  const pos=e==='object-position',bg=e==='background-size'
  return duo(pos?'保留左侧':bg?'铺满裁边':'完整放入',pos?'保留右侧':bg?'完整放入':'铺满裁边',i=>{
   const full=!pos&&(bg?i:!i)
   return '<svg x="17" y="0" width="88" height="88" overflow="hidden">'+box(0,0,88,88,W)+(full?landscape(0,22,88,44):landscape(pos?-88*i:-44,0,176,88))+'</svg>'+rect(17,0,88,88,'none',0,K)
  })
 }
 case 'background-position':return panes('正中','右下偏移',i=>circ(i?100:63,i?65:44,15,R)+tx(i?100:63,i?70:49,'印',14,W))
 case 'transform-origin':return duo('中心旋转','底端旋转',i=>{const y=i?78:44;return box(58,10,10,68,M)+group(box(58,10,10,68,G),'transform="rotate(34 63 '+y+')"')+circ(63,y,5,R)})
 case 'translate':case 'rotate':return duo('原位置',e==='rotate'?'顺时针转动':'向右平移',i=>ghost(20,22,76,44)+group(block(20,22,76,44,'Atlas'),!i?'':e==='rotate'?'transform="rotate(28 58 44)"':'transform="translate(30 0)"'))
 case 'transition-duration':case 'transition-delay':{
  const wait=e==='transition-delay'
  return bar(wait?'立即开始':'短过渡',wait?'稍后开始':'长过渡',i=>line(0,15,220,15,M,3)+block(i&&wait?72:0,0,i&&!wait?220:135,30,'变化过程')+(i&&wait?tx(31,8,'等待',12,R):''))
 }
 case 'transition-timing-function':return panes('匀速','先快后慢',i=>path(i?'M12 76Q26 12 114 12':'M12 76L114 12','none',G,3)+line(63,10,63,78,M,1,'4 3')+circ(63,i?19:44,5,R))
 case 'animation-direction':case 'animation-iteration-count':return panes('正向两轮',e==='animation-direction'?'交替往返':'正向三轮',i=>many(i&&e==='animation-iteration-count'?3:2,j=>{let y=18+26*j,b=i&&j&&e==='animation-direction';return arr(b?110:16,y,b?16:110,y,j?R:G,3)}))
 }

 const word=(v='Atlas',x=63,y=54,s=32,opt='')=>'<text text-anchor="middle" x="'+x+'" y="'+y+'" font-size="'+s+'" fill="'+K+'" '+opt+'>'+v+'</text>'
 // Show the measured feature on a drawn glyph, including when fonts vary offline.
 const glyph=(x,y,w,h,weight=5,lean=0,c=K)=>at(x,y,group(
  path('M0 0L'+w/2+' '+(-h)+'L'+w+' 0M'+w*.23+' '+(-h*.45)+'H'+w*.77,'none',c,weight),
  'transform="skewX('+lean+')"'))
 const guides=(top=16)=>line(8,top,118,top,M,1,'3 3')+line(8,70,118,70,M,1.6)
 const spacing=(a,b,words=false)=>duo(a,b,i=>{
  const gap=i?25:6
  return word(words?'In':'春',63-gap/2,48,23).replace('middle','end')+
   word(words?'May':'风',63+gap/2,48,23).replace('middle','start')+
   rect(63-gap/2,20,gap,34,'#edb07166')+measure(63-gap/2,63+gap/2,63,'')+
   rect(words?36-gap/2:40-gap/2,75,words?27:23,6,G,1)+rect(63+gap/2,75,words?45:23,6,G,1)
 })
 switch(e){
 case 'font-weight':return duo('常规','粗体',i=>guides()+glyph(40,70,46,54,i?12:4)+line(109,26,109,60,R,i?12:4))
 case 'font-style':return duo('正体','斜体',i=>guides()+glyph(36,70,46,54,6,i?-16:0)+line(96,70,96,16,M,2,'3 4')+line(96,70,i?111:96,16,R,2))
 case 'font-stretch':return duo('紧缩体示意','扩展体示意',i=>{const w=i?85:35;return guides()+glyph(63-w/2,70,w,54)+measure(63-w/2,63+w/2,82,'')})
 case 'font-variant-numeric':return duo('宽度随字形','数字等宽',i=>many(2,j=>{const w=i||j?24:16;return many(4,k=>rect(15+k*w,8+39*j,w-1,35,W,1,G)+word(j?'8':'1',15+(k+.5)*w,34+j*39,23))})+line(111,3,111,86,R,1.5,'3 3'))
 case 'font-variant-caps':return duo('普通大小写','小型大写',i=>guides()+glyph(19,70,46,54)+(i?glyph(79,70,31,35,4):path('M105 68V45Q105 29 83 39M105 46Q76 45 82 61Q86 72 105 63','none',K,5))+line(70,35,118,35,R,1.6,'3 2'))
 case 'line-height':return panes('行距紧','行距松',i=>many(3,j=>{const y=22+j*(i?27:19);return word(['春风过江','夜雨敲窗','灯火可亲'][j],60,y,15)+line(20,y+3,105,y+3,M,1.2)+(j?line(111,y+3,111,y+3-(i?27:19),R,1.5)+circ(111,y+3,2,R):circ(111,y+3,2,R))}))
 case 'letter-spacing':return spacing('自然字距','拉开字距')
 case 'word-spacing':return spacing('自然词距','只加词距',true)
 case 'text-indent':case 'text-align':return panes('靠左排',e==='text-indent'?'首行缩进':'逐行居中',i=>many(4,j=>{const h=e==='text-indent',x=h?i&&!j?25:0:0,w=100-x-(j%2?30:0);return box(h?13+x:i?63-w/2:13,18+j*16,w,7,j?G:R)}))
 case 'text-decoration-style':case 'text-underline-offset':case 'text-decoration-thickness':{
 const type=e==='text-decoration-style',off=e==='text-underline-offset'
 return duo(type?'实线':off?'靠近文字':'细线',type?'点线':off?'下移':'粗线',i=>line(20,54,106,54,M,1,'2 3')+word('春日')+line(28,62+i*off*12,98,62+i*off*12,R,i&&!type&&!off?6:2,i&&type?'1 6':''))
 }
 case 'text-shadow':return duo('硬边阴影','柔和阴影',i=>(i?focusBlur(glyph(48,76,46,54,9,0,G),2):glyph(48,76,46,54,9,0,O))+glyph(37,65,46,54,9))
 case 'text-transform':return duo('首字母大写','全部大写',i=>guides()+word(i?'ATLAS':'Atlas',63,38,28)+many(5,k=>{const h=i||!k?20:k<3?17:12;return rect(15+k*20,70-h,16,h,i||!k?G:R,2)}))
 case 'white-space':return panes('合并空格','保留空格',i=>word(i?'A　　 B':'A B',63,53,24)+many(i?3:1,k=>rect((i?39:56)+k*17,60,14,8,'none',1,R,1.5,'stroke-dasharray="2 2"')))
 case 'overflow-wrap':case 'text-overflow':return duo('宽栏',e==='text-overflow'?'窄栏 · 省略':'窄栏 · 断行',i=>rect(i?25:0,0,i?76:126,88,W,6,M)+(!i?word('ABCD123456',63,49,15)+line(16,59,110,59,G,3):e==='text-overflow'?word('ABCD…',63,49,15)+many(3,k=>circ(76+k*5,59,2,R)):word('ABCD12',63,37,15)+word('3456',63,62,15)+path('M94 41H99V48H34L39 44M34 48L39 52','none',R,1.5)))
 case 'writing-mode':return panes('向左换列','向右换列',i=>many(2,j=>many(3,k=>word(['春风起','细雨来'][j][k],42+42*(i?j:1-j),28+22*k,18)))+arr(i?30:95,7,i?95:30,7))
 case 'text-orientation':return panes('字母直立','整体侧转',i=>arr(18,16,18,72,G,2)+(i?group(glyph(35,59,27,31,4)+line(79,28,79,59,K,5),'transform="rotate(90 63 44)"'):glyph(49,39,27,31,4)+line(63,50,63,78,K,5)))
 }
 const neutral='none'
 const shape=(s,t)=>all(at(180,89,s),t)
 const node=(x,y)=>circ(x,y,4,R,W,1)
 const ring=(c=G,w=4,x=63,y=44,r=33)=>circ(x,y,r,neutral,c,w)
 const hue='url(#'+ref+'design)'
 const paint=(tag,attr,colors)=>'<defs><'+tag+' id="'+ref+'design" '+attr+'>'+colors.map(([pos,v])=>'<stop offset="'+pos+'" stop-color="'+v+'"/>').join('')+'</'+tag+'></defs>'
 const stripe=(arr,off=0)=>path('M9 44H117',neutral,G,7,'stroke-linecap="butt" stroke-dasharray="'+arr+'" stroke-dashoffset="'+off+'"')
 const dotPath='M14 66L57 17L111 66'
 const chain=path(dotPath,neutral,G,4)
 const trail=chain+node(14,66)+node(57,17)+node(111,66)
 switch(e){
 case 'transform':return panes('先缩放再右移','先右移再缩放',i=>{const x=i?103:68;return line(12,64,117,64,G,1.2)+line(12,8,12,64,G,1.2)+arr(22.5,48,x-3,32)+node(22.5,48)+node(x,32)+tx(x,21,i?'(26,4)':'(16,4)',12)+tx(39,79,'(3,2)',12)})
 case 'rect':return shape(rect(-78,-36,156,72,M,0,K,1.5)+node(-78,-36)+measure(-78,78,-47,'宽')+line(90,-36,90,36,R,1.6)+tx(107,5,'高')+tx(-106,-32,'起点',13,K),'左上角 ＋ 宽和高')
 case 'circle':return shape(circ(0,0,53,M,G,2)+node(0,0)+arr(0,0,53,0)+tx(27,-9,'半径',13,K),'圆心向外量一段半径')
 case 'ellipse':return shape('<ellipse rx="101" ry="50" fill="'+M+'" stroke="'+G+'" stroke-width="2"/>'+node(0,0)+arr(0,0,101,0)+arr(0,0,0,-50)+tx(53,-8,'横半径',13)+tx(-29,-22,'纵半径',13),'横纵两个方向分别定半径')
 case 'line':return shape(line(-99,34,99,-34,G,4)+node(-99,34)+node(99,-34)+tx(-99,16,'起点')+tx(99,-49,'终点'),'两点确定一条线段')
 case 'polyline':case 'polygon':return duo('折线保持开口','多边形自动闭合',i=>trail+(i?line(14,66,111,66,R,4):''))
 case 'path':return shape(line(-107,43,0,-55,M,2,'4 4')+line(0,-55,107,43,M,2,'4 4')+path('M-107 43 Q0 -55 107 43',neutral,G,4)+node(0,-55)+node(-107,43)+node(107,43)+tx(34,-51,'控制点',13),'控制点决定弯曲程度')
 case 'g':return duo('各自独立','整组平移',i=>at(i?28:0,0,(i?ghost(0,14,92,61):'')+circ(24,44,15,G)+box(49,29,30,30,R))+(i?arr(9,6,37,6):''))
 case 'use':case 'symbol':case 'defs':{
  const icon=path('M0 -18L5 -6 18 -5 8 4 11 17 0 10 -11 17 -8 4 -18 -5 -5 -6Z',G)
  return duo(e==='defs'?'定义区暂不显示':'保存原形',e==='symbol'?'不同尺寸实例':'多次引用',i=>i?many(3,j=>at(18+j*43,44,icon,e==='symbol'?.5+j*.3:1)):ghost(30,11,66,66)+at(63,44,alpha(icon,e==='defs'?.3:1)))
 }
 case 'linearGradient':return shape(paint(e,'',[[0,B],[1,O]])+box(-110,-40,220,80,hue)+arr(-86,0,86,0,W,2),'沿一根轴过渡颜色')
 case 'radialGradient':return shape(paint(e,'fx="32%" fy="28%"',[[0,W],[.5,O],[1,R]])+circ(0,0,54,hue)+node(-19,-24)+tx(-85,-37,'焦点',13)+line(-69,-34,-24,-25,K),'从焦点向外过渡')
 case 'stop':return shape(paint('linearGradient','',[[0,R],[.3,R],[.3,B],[1,B]])+box(-110,-25,220,50,hue)+node(-44,-25)+tx(-44,-40,'30%',15,R,600),'两个色标重合形成硬边')
 case 'pattern':return shape('<defs><pattern id="'+ref+'design" x="-100" y="-50" width="25" height="25" patternUnits="userSpaceOnUse">'+circ(12.5,12.5,5,G)+'</pattern></defs>'+rect(-100,-50,200,100,hue)+rect(-100,-50,25,25,neutral,0,R,2),'重复铺满一个小单元')
 case 'clipPath':return duo('原图','裁剪后',i=>i?'<defs><clipPath id="'+ref+'design">'+circ(63,44,42,K)+'</clipPath></defs>'+group(landscape(0,0,176,88),'clip-path="'+hue+'"'):'<svg width="126" height="88" overflow="hidden">'+landscape(0,0,176,88)+'</svg>')
 case 'SVG text':return shape(line(-115,16,115,16,R,1.5,'4 3')+glyph(-72,16,38,43,5)+word('tlas',14,16,56)+circ(-72,16,3,R)+tx(100,4,'基线',13,R),'纵坐标定位文字基线')
 case 'tspan':return duo('同一基线','局部上移',i=>line(16,62,114,62,G,1.2,'3 3')+(i?arr(105,60,105,30,R,1.7):'')+word('m',51,60,44)+word('2',83,i?37:60,i?23:34).replace(K,R))
 case 'textPath':return shape(node(-110,37)+node(110,37)+node(0,-32)+'<path id="'+ref+'design" d="M-110 37Q0 -101 110 37" fill="none" stroke="'+M+'" stroke-width="2"/><text font-size="22" fill="'+K+'" text-anchor="middle"><textPath href="#'+ref+'design" startOffset="50%">春 风 过 江</textPath></text>','文字中点对齐弧线半程')
 case 'marker':return duo('中间顶点标记','终点箭头',i=>chain+(i?arr(93,50,111,66,R,4):circ(57,17,7,R)))
 case 'viewBox':return duo('内部坐标范围','映入更大视口',i=>at(i?18:41,i?0:22,box(0,0,44,44,W)+circ(22,22,15,G)+node(0,0),i?2:1))
 case 'pathLength':return duo('完整路径','显示四分之三',i=>ring(M,8)+path('M63 11A33 33 0 1 1 30 44',neutral,i?R:M,8,'stroke-linecap="butt"')+tx(63,49,i?'75':'100',17,K))
 case 'vector-effect':return duo('随图变粗','保持原粗细',i=>ring(G,3,17,44,10)+arr(32,44,49,44)+ring(G,i?3:9,87,44,30))
 case 'stroke-width':return duo('细描边','粗描边',i=>ring(G,i?14:3)+ring(W,1))
 case 'stroke-linecap':return duo('平头齐端点','圆头向外延伸',i=>path('M23 44H103',neutral,G,28,'stroke-linecap="'+(i?'round':'butt')+'"')+many(2,j=>line(23+80*j,13,23+80*j,75,R,1.6,'3 3')))
 case 'stroke-linejoin':return duo('圆角连接','削平连接',i=>path('M22 75L63 23 104 75',neutral,G,29,'stroke-linejoin="'+(i?'bevel':'round')+'" stroke-linecap="butt"'))
 case 'stroke-dasharray':return duo('等长虚线','长短交替',i=>stripe(i?'16 6 4 6':'10 6'))
 case 'stroke-dashoffset':return duo('实线起笔','空白起笔',i=>stripe('18 12',i?18:0)+line(9,18,9,70,R,1.5,'3 3'))
 case 'fill-rule':return duo('同向 · 非零','同向 · 奇偶',i=>path('M63 4a40 40 0 1 1 0 80a40 40 0 1 1 0 -80ZM63 25a19 19 0 1 1 0 38a19 19 0 1 1 0 -38Z',G,neutral,1,'fill-rule="'+(i?'evenodd':'nonzero')+'"'))
 case 'fill-opacity':return duo('填充不透明','填充三成',i=>many(4,j=>line(8,19+j*16,118,19+j*16,O,6))+alpha(circ(63,44,40,G),i?.3:1)+ring(K,3,63,44,40))
 case 'paint-order':return duo('先填后描','先描后填',i=>rect(12,1,102,85,G,7)+word('A',63,71,78,'style="font-weight:800;stroke:'+W+';stroke-width:7;paint-order:'+(i?'stroke fill':'normal')+'"'))
 case 'text-anchor':return duo('起点对齐','中点对齐',i=>rect(i?29:57,62,56,5,G,2)+circ(57,66,4,R)+line(57,6,57,82,R,1.5,'3 3')+word('Atlas',57,53,24).replace('middle',i?'middle':'start'))
 case 'textLength':return duo('自然宽度','指定宽度',i=>line(4,54,122,54,M,1.4)+word('Atlas',63,53,24,i?'textLength="116"':'')+(i?measure(5,121,72,''):''))
 }
 return ''
}
