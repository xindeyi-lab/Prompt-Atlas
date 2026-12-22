// Each miniature depicts the first worked example. Shared scales compare quantities.
function sheetVisual(d){
 const e=d.en
 const t=(x,y,v,c=K,s=13)=>tx(x,y,esc(v),s,c,600)
 const cap=v=>t(180,177,v,K,14)
 const tick=(x,y,h=5,c=G)=>line(x,y-h,x,y+h,c,1.4)
 const bracket=(a,b,y,v)=>line(a,y,b,y,R,1.5)+tick(a,y,5,R)+tick(b,y,5,R)+t((a+b)/2,y-9,v,R,14)
 const axes=path('M54 28V139H305','none',G,1.4)
 const dot=(x,y,c=G,r=6)=>circ(x,y,r,c,W,1.6)
 const dots=(n,x,y,dx,dy,cols,c,r=5)=>many(n,i=>circ(x+i%cols*dx,y+Math.floor(i/cols)*dy,r,c))
 const band=(vs,mark,note,mean=0)=>{
  const w=232/vs.length,k=88/Math.max(...vs)
  const bars=vs.map((v,i)=>{
   const x=64+(i+.5)*w,h=k*v,hot=i===mark
   const fill=hot?R:mean&&v>=mean?K:G
   return rect(x-w*.31,132-h,w*.62,h,fill,3)+t(x,mean?116:122-h,v,mean?W:hot?R:K,15)
    +(hot?path('M'+x+' 135l-6 8h12Z',R):'')
  }).join('')
  const y=132-mean*k
  return line(56,132,304,132,G)+bars+(mean?line(48,y,310,y,R,2,'5 4')+dot(48,y,R,4):'')+cap(note)
 }
 const picks=(words,keep,note)=>{
  const w=260/words.length
  return words.map((word,i)=>{
   const x=50+w*(i+.5),ok=keep.includes(i)
   return rect(x-w*.43,47,w*.86,53,ok?K:W,5,ok?'none':M,1.3,word?'':'stroke-dasharray="4 4"')
    +(word?t(x,80,word,ok?W:G,15):line(x-12,74,x+12,74,M,1.8,'2 4'))
    +line(x,101,x,119,ok?G:M,1.5)+(ok?check(x,129):circ(x,129,8,'none',M,1.4))
  }).join('')+cap(note)
 }
 // One vs. two inclusion criteria. The bar remains proportional even when excluded.
 const selectRows=(keys,values,matches,note,avg=0)=>{
  const y=i=>87+(i-1)*40,k=138/Math.max(...values)
  return many(3,i=>{
   const ok=matches.includes(i),x=126+k*values[i]
   return t(60,y(i)+5,keys[i],ok?K:gray,14)
    +rect(126,y(i)-11,x-126,22,ok?G:M,3)+t(avg?288:x+17,y(i)+5,values[i],ok?K:gray)
    +(ok?check(111,y(i)):line(104,y(i),118,y(i),gray,2))
  })+(avg?line(126+k*avg,25,126+k*avg,146,R,2.2,'5 4'):'')+cap(note)
 }
 // Identical boxes visualize quantities kept or excluded per complete group.
 const packs=(n,qty,total,columns,pickRest,note)=>{
  const w=Math.min(80,287/n),rows=qty/columns
  const step=Math.min(25,(w-10)/columns,79/rows),rad=step*.33
  return many(n,i=>{
   const filled=Math.min(qty,total-i*qty),hot=(filled===qty)!==pickRest
   const x=180+(i-(n-1)/2)*w
   return rect(x-w*.45,34,w*.9,101,hot?W:'none',6,hot?G:M,1.7,hot?'':'stroke-dasharray="3 4"')+
    many(qty,j=>circ(x+(j%columns-(columns-1)/2)*step,84+(Math.floor(j/columns)-(rows-1)/2)*step,rad,j<filled?(hot?K:M):'none',j<filled?'none':M,1))+
    (hot?rect(x-w*.33,141,w*.66,4,R,2):'')
  })+cap(note)
 }
 const roundTo=(lo,hi,fraction,value,up,note)=>{
  const x=62+236*fraction,end=up?298:62
  return line(62,109,298,109,K,1.7)+many(11,i=>tick(62+23.6*i,109,i%5===0?10:4))
   +rect(62,105,236*fraction,8,G,3)+dot(x,109,K,6)+dot(end,109,R,7)
   +path('M'+x+' 99Q'+x+' 52 '+end+' 56V93','none',R,2)+arr(end,82,end,97)
   +t(x,44,value,K,16)+t(62,137,lo,up?K:R,15)+t(298,137,hi,up?R:K,15)+cap(note)
 }
 switch(e){
 case 'SUM':{
  const sizes=[2300,4200,3100]
  return many(3,i=>{
   const x=60+sizes.slice(0,i).reduce((a,v)=>a+v,0)/40,w=sizes[i]/40
   return rect(x,72,w,35,[G,K,B][i],2)+t(x+w/2,94,sizes[i],W)
    +line(x+w/2,111,x+w/2,126,[G,K,B][i],1.6)+t(x+w/2,145,'第'+'一二三'[i]+'天')
  })+bracket(60,300,56,'9,600 步')
 }
 case 'PRODUCT':
  return many(4,i=>at(48+i*68,28,rect(0,0,60,113,W,5,G,1.5)+many(6,j=>at(5+j%2*26,7+Math.floor(j/2)*34,
   rect(0,0,24,31,(i||j)?M:O,3)+dots(8,8,6.5,8,6,2,K,1.9)))))+cap('4 箱 × 6 袋 × 8 片 = 192 片')
 case 'AVERAGE':return band([10,15,20],-1,'平均 15 分钟',15)
 case 'MEDIAN':return band([2,4,60],1,'排好序，取中间的 4 分钟')
 case 'MIN':return band([15,12,16],1,'最短用时 12 秒')
 case 'MAX':return band([52,85,71],1,'最多 85 人')
 case 'COUNT':return picks(['0','缺考','72','86'],[0,2,3],'0 也算成绩 · 共 3 人')
 case 'COUNTA':return picks(['小白','小白','','小林'],[0,1,3],'同名也计入 · 共 3 格')
 case 'COUNTBLANK':return picks(['5','','3','0',''],[1,4],'只数空白 · 共 2 项')
 case 'SUMPRODUCT':
  return many(2,i=>many(i?5:2,j=>rect(50+44*j,98-(i?0:40),40,i?40:24,i?G:B,3)+t(70+44*j,i?123:74,i?5:3,W,14))
   +t(293,i?123:74,i?'25 克':'6 克'))+cap('两组总重 31 克')
 case 'SUMIF':return selectRows(['茶','咖啡','茶'],[5,8,4],[0,2],'茶共 9 杯')
 case 'SUMIFS':return selectRows(['东 · 上午','东 · 下午','西 · 上午'],[6,7,5],[0],'东区上午共 6 件')
 case 'COUNTIF':
  return band([80,79,95,71],-1,'达到 80 分的有 2 人',80)
    +many(2,i=>dot(93+116*i,132-[80,95][i]*88/95,R,5))
 case 'COUNTIFS':
  return many(4,i=>at(76+i*69,0,t(0,42,i===1?'成人':'儿童')+(i===1?cross(0,61):check(0,61))
   +t(0,93,i===2?'周六':'周日')+(i===2?cross(0,112):check(0,112))+
   (i===0||i===3?rect(-26,133,52,5,R,2):'')))+cap('周日的儿童 · 共 2 人')
 case 'AVERAGEIF':return selectRows(['跑','走','跑'],[20,70,30],[0,2],'跑步日平均 25 分钟',25)
 case 'AVERAGEIFS':return selectRows(['晴 · 骑车','雨 · 公交','晴 · 骑车'],[16,35,20],[0,2],'晴天骑车平均 18 分钟',18)
 case 'LARGE':return band([95,95,82,80],1,'降序第 2 个 · 95 分')
 case 'SMALL':return band([11,13,14,16],1,'升序第 2 个 · 13 秒')
 case 'RANK':return band([12,15,20],1,'用时 15 秒 · 第 2 名')
 case 'MODE':
  return many(3,i=>t(108+72*i,144,37+i)+dots(i===1?3:1,108+i*72,112,0,-30,1,i===1?R:G,12))+cap('38 码出现 3 次')
 case 'ROUND':return roundTo('3.14','3.15',.6,'3.146',true,'四舍五入到两位小数 · 3.15 米')
 case 'ROUNDUP':
  return many(3,i=>rect(47+i*92,39,81,91,W,5,i===2?R:G,2)+many(12,j=>circ(61+i*92+j%4*17,64+Math.floor(j/4)*20,6.5,i<2||!j?(i<2?G:R):'none',i===2&&j?M:'none',1.3)))+cap('25 只杯子 · 需 3 箱')
 case 'ROUNDDOWN':
  return many(8,i=>at(54+36*i,0,rect(-14,49,28,81,'none',3,M,1.3)+rect(-14,i===7?55.75:49,28,i===7?74.25:81,i===7?O:G,3)+
   (i<7?check(0,142):t(0,147,'110g',R,11))))+cap('每份 120 克 · 满 7 份')
 case 'INT':return roundTo('−2','−1',.8,'−1.2',false,'取左端整数 −2')
 case 'TRUNC':return roundTo('5.67','5.68',.9,'5.679',false,'截到两位小数 · 5.67')
 case 'ABS':return line(54,108,306,108,K,1.6)+many(5,i=>tick(54+i*63,108)+t(54+i*63,134,97+i))
   +bracket(117,243,57,'相距 2 克')+many(2,i=>line(117+i*126,59,117+i*126,107,R,1.5,'3 4')+dot(117+i*126,108,R,7))
 case 'MOD':return packs(5,6,29,2,true,'29 人分组 · 每组 6 人，余 5 人')
 case 'QUOTIENT':return packs(7,5,32,1,false,'32 支笔 · 每 5 支装满 1 盒，共 6 盒')
 case 'CEILING':return roundTo(20,30,.3,23,true,'每包 10 支 · 需买 30 支')
 case 'FLOOR':return packs(5,6,28,2,false,'每盘 6 个 · 4 盘共 24 个')
 }
 switch(e){
 case 'POWER':{
  const color=[R,G,O]
  return many(9,i=>rect(76+i%3*77,25+Math.floor(i/3)*42,54,30,W,4)+many(2,j=>rect(80+i%3*77+24*j,29+Math.floor(i/3)*42,22,22,color[j?i%3:Math.floor(i/3)],3)))+cap('3 色任选，两格共 9 种')
 }
 case 'SQRT':
  return many(81,i=>rect(101+i%9*13,40+Math.floor(i/9)*13,12,12,G,1))
    +line(233,40,233,156,R,2)+line(228,40,238,40,R,2)+line(228,156,238,156,R,2)+t(266,102,'9 cm',R,15)+cap('面积 81 平方厘米')
 case 'PI':
  return circ(180,75,39,W,K,3)+line(141,75,219,75,R,2.4)+t(180,67,'10 cm',R)+
   line(180,114,180,134,G,1.4,'2 3')+line(180-39*Math.PI,136,180+39*Math.PI,136,K,3)
   +many(3,i=>line(180-39*Math.PI+i*78,145,255-39*Math.PI+i*78,145,R,3))+cap('一圈约 31.42 厘米')
 case 'SIGN':return rect(65,42,49,96,K,3)+rect(156,66,49,72,G,3)+line(40,138,228,138,K)
  +t(89,33,12)+t(180,57,9)+arr(235,50,285,108,R,4)+t(258,134,'−1',R,20)+cap('今天比昨天少读 3 页')
 case 'GCD':
  return many(6,i=>at(47+i*46,30,rect(0,0,36,111,W,5)+dots(2,18,14,0,20,1,R,7)+dots(3,18,58,0,20,1,G,7)))+cap('12 张和 18 张 · 最多 6 份')
 case 'LCM':
  return rect(281,34,26,97,W,10)+many(2,j=>at(0,55+j*54,line(54,0,294,0,M,2)+many(13,i=>circ(54+i*20,0,i%(4+2*j)?2:7,i%(4+2*j)?M:(j?G:R)))+t(29,5,j?'6 天':'4 天')))+
   many(7,i=>t(54+i*40,143,i*2,i===6?R:K))+cap('第 12 天再次重合')
 case 'FACT':{
  // All 24 permutations shown as four-color sequences.
  const permutations=xs=>xs.length?xs.flatMap(x=>permutations(xs.filter(y=>y!==x)).map(rest=>[x,...rest])):[[]]
  return permutations([G,O,R,K]).map((seq,i)=>at(48+i%4*70,24+Math.floor(i/4)*21,
   seq.map((c,j)=>rect(j*13,0,11,13,c,1)).join(''))).join('')+cap('四个节目不重复 · 24 种顺序')
 }
 case 'COMBIN':case 'PERMUT':{
  const ordered=e==='PERMUT',colors=[G,R,B,O,K]
  return many(5,i=>circ(140+i*26,23,7,colors[i])+circ(114,49+i*22,7,colors[i])+
   many(5,j=>i===j?line(136+26*j,45+22*i,144+26*j,53+22*i,M,1.5):rect(130+26*j,41+22*i,20,16,j>i?G:ordered?R:W,3)))+
   cap(ordered?'顺序不同另算 · 20 种':'交换顺序仍算同组 · 10 组')
 }
 case 'DEGREES':return circ(180,88,58,'none',M,1.5)+path('M180 88V30A58 58 0 0 1 238 88Z',O,K,2)+
  path('M180 30A58 58 0 0 1 238 88','none',R,4)+path('M180 74h14v14','none',K,1.5)+t(209,68,'90°')+cap('四分之一圈 · π/2 弧度')
 }
 // Character boundaries, origin indices and moving baselines for text edits.
 const glyph=(ch,x,y,style='base')=>{
   const tall=/[A-Z0-9]/.test(ch),hot=style==='pick',dim=style==='drop',gap=ch===' '||ch==='\t'
   const bg=gap?'none':hot?K:dim?'#efd4be':W
   return rect(x-14,y-20,28,40,bg,4,gap?M:'none',1.4,'stroke-dasharray="3 3"')
    +t(x,y+6,gap?(ch===' '?'␣':'⇥'):ch,hot?W:dim?R:K,tall?18:17)
    +(dim?line(x-11,y-13,x+11,y+13,R,2):'')
 }
 const cells=(str,y,sel=[],rem=[],offset=180,unit=33)=>Array.from(str,(c,i)=>glyph(c,offset+(i-(str.length-1)/2)*unit,y,sel.includes(i)?'pick':rem.includes(i)?'drop':'base')).join('')
 const extract=(str,start,num,note)=>{
   const x=i=>180+(i-(str.length-1)/2)*33
   const idx=Array.from({length:num},(_,i)=>i+start)
   return many(str.length,i=>t(x(i),32,i+1,idx.includes(i)?R:G))
    +cells(str,61,idx)+many(num,i=>line(x(start+i),83,180+(i-(num-1)/2)*33,111,G,1.8))
    +cells(str.slice(start,start+num),132,idx.map(i=>i-start))+cap(note)
 }
 const edit=(a,b,note,drop=[],hot=[],keep=[])=>{
   const x=(s,i)=>180+(i-(s.length-1)/2)*33
   return many(b.length,i=>{
    const j=keep.length?keep[i]:i
    return j<0?'':arr(x(a,j),72,x(b,i),103,hot.includes(i)?R:G,1.5)
   })+cells(a,50,[],drop)+cells(b,126,hot)+cap(note)
 }
 const caseChange=(a,b,note)=>{
   const draw=(s,y)=>many(s.length,i=>{
    const big=/[A-Z]/.test(s[i]),changed=a[i]!==b[i],xx=180+(i-(s.length-1)/2)*36
    if(s[i]===' ')return ''
    const ht=big?43:/[a-z]/.test(s[i])?32:35
    return rect(xx-15,y-ht,30,ht,changed?(s===a?M:K):W,3)
     +t(xx,y-8,s[i],changed&&s===b?W:K,big?22:19)
   })+line(180-s.length*18,y,180+s.length*18,y,G,1)
   return draw(a,66)+draw(b,144)+many(a.length,i=>a[i]!==b[i]?arr(180+(i-(a.length-1)/2)*36,72,180+(i-(a.length-1)/2)*36,96,R,1.7):'')+cap(note)
 }
 const find=(s,from,len,note)=>{
  const x=i=>180+(i-(s.length-1)/2)*35
  return cells(s,89,Array.from({length:len},(_,j)=>from+j),[],180,35)+many(s.length,i=>t(x(i),134,i+1,i===from?R:K,15))
   +arr(x(from),33,x(from),61,R,2.7)+line(x(from)-13,146,x(from)+13,146,R,3)+cap(note)
 }
 switch(e){
 case 'LEN':return cells('春日来信！',87,[4])+many(5,i=>circ(114+i*33,127,10,i===4?R:G)+t(114+i*33,131,i+1,W,11))+bracket(100,260,50,'含标点共 5 个字符')
 case 'LEFT':return extract('SH-102',0,2,'从左取 2 位')
 case 'RIGHT':return extract('TK-007',3,3,'从右取 3 位')
 case 'MID':return extract('AB-528-X',3,3,'从第 4 位起，取 3 位')
 case 'TRIM':return edit(' Li  Na ','Li Na','去除多余空格',[0,4,7],[],[1,2,3,5,6])
 case 'CLEAN':return edit('A\t9','A9','去除制表符',[1],[],[0,2])
 case 'UPPER':return caseChange('ab-7','AB-7','字母转大写')
 case 'LOWER':return caseChange('TRavel','travel','字母转小写')
 case 'PROPER':return caseChange('MAY LIN','May Lin','单词首字母大写')
 case 'EXACT':return cells('Ax',55,[1],[],180,48)+cells('AX',125,[1],[],180,48)+check(156,90)+cross(204,90)+cap('大小写不同 · FALSE')
 case 'SUBSTITUTE':return edit('A-B-C','A-B_C','替换第二个短横线',[3],[3])
 case 'REPLACE':return edit('CN07B','CN08B','从第 3 位替换两位',[2,3],[2,3])
 case 'SEARCH':return find('MyBlog',2,4,'找 blog · 忽略大小写')
 case 'FIND':return find('a1A2',2,1,'只找大写 A')
 case 'REPT':return rect(62,72,36,36,K,2)+arr(110,90,156,90,R,2)+many(3,i=>rect(172+i*46,72,36,36,G,2))+cap('一票一格 · 共 3 票')
 case 'CONCATENATE':return cells('茶',48,[],[],87)+cells('03',48,[],[],253)+many(2,i=>arr(i?253:87,71,i?213:130,107,G,2))
  +cells('茶-03',129,[1])+cap('在两段之间加短横线')
 case 'TEXT':return cells('   7',49)+cells('0007',129,[0,1,2])+many(4,i=>arr(130.5+i*33,75,130.5+i*33,102,i===3?G:R,1.7))+cap('四位编号 · 左侧补零')
 case 'VALUE':return cells('042',47,[],[0])+arr(180,74,180,100,G,1.6)+dots(42,115,110,10,10,14,G,3.8)+cap('数值 42')
 case 'ROMAN':return dots(9,68,64,23,23,3,G,9)+arr(143,87,192,87,R,2)+cells('IX',87,[0,1],[],243)+cap('卷号 9')
 case 'ARABIC':return cells('XII',87,[0],[],92)+arr(155,87,189,87,R,2)+dots(10,213,76,20,23,5,G,7)+dots(2,213,122,20,23,2,R,7)+cap('十加二 · 12')
 }
 // Logical tests shown as gates, ranges, selections and classification.
 const branch=(text,top,bottom,ok,note)=>{
  return rect(42,67,80,42,W,7)+t(82,94,text,K,17)+line(122,88,158,88,K,2.5)+circ(158,88,4,K)
   +many(2,i=>{
    const active=!!i!==ok,c=active?K:M,yy=54+i*68
    return path('M158 88Q178 88 183 '+yy+'H230','none',c,active?3:1.6,active?'':'stroke-dasharray="4 4"')
     +dot(230,yy,c,4)+t(262,yy+6,i?bottom:top,c,16)+(active?check(298,yy):'')
   })+cap(note)
 }
 const typeCheck=(word,isTrue,note,kind)=>{
  const badge=kind==='text'?path('M217 62h62v43h-28l-10 11v-11h-24Z',W,G,2)+t(248,90,'Aa',G,19):
    kind==='number'?many(3,i=>rect(225+i*17,101-13*(i+1),11,13*(i+1),G,2)):
    kind==='blank'?rect(217,66,63,44,'none',4,G,1.8,'stroke-dasharray="4 4"'):
    path('M248 55L281 111H215Z',O,K,2)+t(248,99,'!',K,24)
  return (kind==='error'?t(99,93,word,K,21):cells(word,87,[],[],96))
   +arr(157,87,202,87,G,1.7)+badge+(isTrue?check(292,117):cross(292,117))+cap(note)
 }
 switch(e){
 case 'IF':return branch('60 分','达标','补考',true,'60 分及以上通过')
 case 'OR':return t(66,56,'有票')+t(66,130,'未登记')+check(114,52)+cross(114,126)
   +path('M125 52H166Q190 52 196 89H254','none',G,4)+path('M125 126H166Q190 126 196 89','none',M,2,'stroke-dasharray="4 5"')
   +circ(196,89,5,G)+check(264,89)+cap('任一路成立 · TRUE')
 case 'AND':return many(2,i=>line(52,54+48*i,308,54+48*i,M,2)+rect(i?52:116,46+i*48,192,16,i?B:G,4))+
  alpha(rect(116,32,128,100,O,4),.28)+many(3,i=>t(116+i*64,146,10+i*5,i===1?R:K))+line(180,33,180,123,R,2)+dot(180,78,R)+cap('15 同时满足上下限 · TRUE')
 case 'NOT':return cross(73,89)+line(83,89,153,89,G,2)+path('M153 55L204 89L153 123Z',K)+circ(212,89,7,W,K,2.3)
  +line(220,89,277,89,G,2)+check(287,89)+t(73,124,'已发？')+t(287,124,'未发')+cap('取反 · FALSE → TRUE')
 case 'IFERROR':return branch('0 ÷ 0','得分率','待测',false,'分母为零时改用备用结果')
 case 'ISNUMBER':return typeCheck('12',false,'文本“12” · 数值检测为假','number')
 case 'ISTEXT':return typeCheck('003',true,'文本“003” · 文本检测为真','text')
 case 'ISBLANK':return typeCheck(' ',false,'空格也占一个字符 · 非空','blank')
 case 'ISERROR':return typeCheck('7 ÷ 0',true,'检测到除零错误 · TRUE','error')
 case 'ISEVEN':return many(9,i=>at(60+i*30,0,rect(-12,49,24,66,W,10)+dots(2,0,68,0,27,1,G,8)))+cap('18 人刚好配成 9 对')
 }
 // Calendar calculations use UTC so dates and weekday alignment stay local-zone independent.
 const calendar=(y,m,dd,note,part)=>{
  const length=new Date(Date.UTC(y,m,0)).getUTCDate()
  const off=(new Date(Date.UTC(y,m-1,1)).getUTCDay()+6)%7,weekday=(off+dd-1)%7
  const step=(off+length>35)?16:19
  const cx=i=>75+35*i,cy=i=>65+i*step
  return rect(56,12,248,step*5+53,W,6)+rect(56,12,248,26,K,5)
   +t(141,30,y+' 年',W,14)+t(218,30,m+' 月',W,14)
   +many(7,i=>t(cx(i),52,'一二三四五六日'[i],i===weekday&&part==='weekday'?R:G,11))
   +(part==='weekday'?alpha(rect(cx(weekday)-12,39,24,114,O,3),.25):'')
   +many(length,i=>{
    const day=i+1,x=cx((i+off)%7),yy=cy(Math.floor((i+off)/7)),target=day===dd
    return (target?rect(x-13,yy-9,26,16,R,5):part==='eom'&&day===10?rect(x-13,yy-9,26,16,M,5):'')
     +t(x,yy+3,day,target?W:(i+off)%7>4?G:K,11)
   })+cap(note)
 }
 const strip=(start,week,n,kind,note)=>{
  const w=260/n,x=i=>180+(i-(n-1)/2)*w
  return many(n,i=>{
   const dow=(i+week)%7,skip=kind==='network'?i===2:dow>=5&&kind==='work'
   const special=kind==='work'&&i===0,active=!(skip||special)
   return t(x(i),66,'周'+'一二三四五六日'[dow],active?K:gray,13)
    +rect(x(i)-w*.44,78,w*.88,45,active?G:W,4)+t(x(i),107,start+i,active?W:K,18)
    +(skip?line(x(i)-17,113,x(i)+17,88,R,2.4):'')
  })+(kind==='days'?many(n-1,i=>path('M'+x(i)+' 48q'+w/2+' -40 '+w+' 0','none',R,2)):
   kind==='work'?path('M'+x(0)+' 49Q180 -5 '+x(n-1)+' 49','none',R,2)+dot(x(n-1),49,R,4):
   many(n,i=>i===2?cross(x(i),138):check(x(i),138)))+cap(note)
 }
 const timeface=(hh,mm,ss,focus,note)=>{
  const angle=[(hh+mm/60+ss/3600)/12,(mm+ss/60)/60,ss/60]
  const pt=(a,r)=>[119+r*Math.sin(a*2*Math.PI),86-r*Math.cos(a*2*Math.PI)]
  return circ(119,86,60,W,G,2)+many(12,i=>line(...pt(i/12,51),...pt(i/12,56),G,1.7))
   +many(focus===2?3:2,i=>line(119,86,...pt(angle[i],[30,44,48][i]),i===focus?R:i===1?G:K,i===2?2:4-i))
   +circ(119,86,4,K)+[hh,mm,ss].map((v,i)=>{
     const x=213+36*i,hot=i===focus
     return rect(x-16,64,32,41,hot?R:W,4)+t(x,91,String(v).padStart(2,'0'),hot?W:K,17)+t(x,124,'时分秒'[i])
   }).join('')+cap(note)
 }
 switch(e){
 case 'DATE':return calendar(2024,2,29,'闰年 · 2024 年 2 月 29 日')
 case 'YEAR':return line(54,92,306,92,G,2)+many(5,i=>t(68+56*i,125,2019+i,i===2?R:G,i===2?17:14)+dot(68+56*i,92,i===2?R:G,i===2?9:5))
   +rect(107,25,146,35,W,5)+rect(107,25,59,35,K,5)+t(136,48,'2021',W,17)+t(209,48,'10 月 23 日',K,14)
   +path('M136 63V73H180V79','none',R,2)+cap('按入藏日期归入 2021 年')
 case 'MONTH':return many(12,i=>{
   const x=75+i%6*42,y=56+Math.floor(i/6)*54,hot=i===10
   return rect(x-18,y-20,36,40,hot?R:W,4)+rect(x-18,y-20,36,10,hot?K:M,3)+t(x,y+10,i+1,hot?W:K,16)
  })+cap('2025 年 11 月 2 日 · 第 11 个月')
 case 'DAY':return many(28,i=>dot(105+i%7*25,42+30*Math.floor(i/7),i===27?R:G,i===27?11:8))
   +t(255,136,28,W,11)+cap('2026 年 2 月 · 第 28 天')
 case 'WEEKDAY':return calendar(2026,12,20,'周一为 1，周日为 7','weekday')
 case 'EOMONTH':return calendar(2024,2,29,'2 月 10 日 → 月底 29 日','eom')
   +path('M250 92L270 94H299V141H199','none',R,1.7,'stroke-dasharray="3 4"')+arr(204,141,196,141,R,1.6)
 case 'EDATE':
  return many(2,i=>at(i?247:113,89,rect(-47,-41,94,85,W,6)+rect(-47,-41,94,24,K,4)+t(0,-24,i?'2 月':'1 月',W)+t(0,24,i?28:31,i?R:K,31)))+
   arr(167,89,193,89,R,2)+cap('2025 年 · 顺延一个月')
 case 'DAYS':return strip(5,4,4,'days','6 月 5 日至 8 日 · 住 3 晚')
 case 'NETWORKDAYS':return strip(21,0,5,'network','跳过 23 日 · 排练 4 天')
 case 'WORKDAY':return strip(18,4,4,'work','跳过周末 · 12 月 21 日')
 case 'TIME':return timeface(9,5,0,-1,'9 时 5 分 · 秒数归零')
 case 'HOUR':return timeface(15,30,0,0,'下午三点半 · 小时为 15')
 case 'MINUTE':return timeface(2,10,0,1,'分钟分量 · 10')
 case 'SECOND':return timeface(0,3,7,2,'秒钟分量 · 7')
 }
 // Cell coordinates and lookup direction.
 const lookup=(vertical,labels,values,note)=>{
  const center=i=>vertical?[128,48+i*41]:[100+i*80,58]
  return labels.map((s,i)=>{
   const [x,y]=center(i),xx=vertical?231:x,yy=vertical?y:124
   return rect(x-30,y-17,60,34,i===1?K:W,4)+t(x,y+5,s,i===1?W:K,15)
    +rect(xx-30,yy-17,60,34,i===1?O:W,4)+t(xx,yy+5,values[i],K,15)
    +(i===1?(vertical?arr(x+34,y,xx-34,yy,R,2):arr(x,y+21,xx,yy-21,R,2)):'')
  }).join('')+(vertical?path('M81 37V89H95','none',R,2):path('M88 23H180V36','none',R,2))+cap(note)
 }
 const variance=(mid,sample,area,unit)=>{
  const low=mid-2,high=mid+2
  const axis=line(54,107,306,107,K,1.6)+many(5,i=>tick(96+42*i,107,4,G)+t(96+42*i,135,low+i))
  return axis+(area?many(2,i=>rect(96+i*84,23,84,84,i?M:G,0,W,1.4)+t(138+i*84,70,'2²',i?K:W,17)):
   bracket(96,180,67,'2')+bracket(180,264,67,'2'))+
   many(2,i=>dot(96+i*168,107,K,6))+dot(180,107,sample?R:W,5)+
   (sample?'':circ(180,107,5,'none',R,2))+
   cap((sample?'样本':'总体')+(area?'方差 4 ':'标准差 2 ')+unit)
 }
 const scatter=(xs,ys,maxX,maxY,overlay,note)=>{
   const X=v=>54+228*v/maxX,Y=v=>139-104*v/maxY
   return axes+line(X(xs[0]),Y(ys[0]),X(xs.at(-1)),Y(ys.at(-1)),G,2.5)+overlay(X,Y)
    +xs.map((x,i)=>dot(X(x),Y(ys[i]),K)+t(X(x),153,x)).join('')+t(40,143,0,G,11)
    +ys.map(y=>t(35,Y(y)+4,y)).join('')+cap(note)
 }
 switch(e){
 case 'INDEX':
  return many(4,i=>rect(118+66*(i%2),47+49*Math.floor(i/2),58,41,[R,O,G,B][i],4))
    +rect(180,92,66,49,'none',4,K,2)+arr(213,20,213,40,K,2)+arr(90,116,111,116,K,2)
    +line(213,89,213,109,K,1.5,'3 3')+line(177,116,206,116,K,1.5,'3 3')+dot(213,116,W,5)+cap('第 2 行与第 2 列交点 · 蓝')
 case 'MATCH':
  return many(3,i=>at(180,45+i*41,rect(-44,-17,88,34,i===1?K:W,4)+t(0,5,'甲乙丙'[i],i===1?W:K,15)+t(63,5,i+1,i===1?R:G,15)))+
   path('M103 32V86H126','none',R,2.5)+arr(117,86,130,86,R,2.5)+cap('乙在第 2 位')
 case 'VLOOKUP':return lookup(true,['A','B','C'],[4,5,8],'沿首列找 B · 同行库存 5 件')
 case 'HLOOKUP':return lookup(false,['一月','二月','三月'],[5,8,6],'沿首行找二月 · 对应 8 场')
 case 'ROWS':
  return many(4,i=>rect(94,26+i*31,139,28,i?W:M,3)+t(254,45+i*31,i||'标题',i?G:gray))
    +path('M84 57H73V147H84','none',R,2.5)+t(162,45,'名字')+cap('4 行减去标题行 · 3 行')
 case 'COLUMNS':
  return many(3,i=>rect(63+79*i,64,76,53,W,4,i!==1?'none':G,1.6,'stroke-dasharray="4 4"')+t(101+79*i,96,['名字','','组别'][i])+t(101+i*79,138,i+1))
    +bracket(63,297,52,'3 列')+cap('中间的空列也计入')
 case 'STDEV':return variance(10,true,false,'克')
 case 'STDEVP':return variance(10,false,false,'人')
 case 'VAR':return variance(10,true,true,'克²')
 case 'VARP':return variance(8,false,true,'千克²')
 case 'CORREL':return scatter([10,20,30],[4,8,12],30,12,(X,Y)=>line(X(0),Y(0),X(10),Y(4),G,1.6,'3 3'),'分钟与页数 · 相关系数 1')
 case 'SLOPE':return scatter([1,2,3],[4,7,10],3,10,(X,Y)=>arr(X(1)+7,Y(4),X(2),Y(4))+arr(X(2),Y(4),X(2),Y(7)+7)+t(X(1.5),Y(4)+17,'+1',R)+t(X(2)+22,Y(5.5)+3,'+3',R),'每分钟增加 3 米')
 case 'INTERCEPT':return scatter([1,2,3],[7,9,11],3,11,(X,Y)=>line(X(0),Y(5),X(1),Y(7),R,2,'4 4')+dot(54,Y(5),R)+t(34,Y(5)+4,5,R),'0 件时的重量 · 5 克')
 case 'FORECAST':return scatter([2,4],[5,9],4,9,(X,Y)=>line(X(3),Y(7),X(3),139,R,1.5,'4 3')+line(54,Y(7),X(3),Y(7),R,1.5,'4 3')+dot(X(3),Y(7),R)+t(X(3),153,3,R)+t(35,Y(7)+4,7,R),'第 3 分钟 · 7 个百米')
 case 'PERCENTILE':case 'QUARTILE':{
  const pct=e==='PERCENTILE',target=pct?276:240
  return line(60,105,300,105,G,2)+line(60,105,target,105,R,4)
   +many(5,i=>dot(60+i*60,105,i<4?K:G,5)+t(60+i*60,133,(i+1)*10))
   +arr(target,58,target,92,R,2)+t(target,49,pct?'90%':'75%',R,15)+dot(target,105,R,7)
   +cap(pct?'40 到 50 之间插值 · 46 秒':'上四分位 · 40 行')
 }
 }
 return ''
}
