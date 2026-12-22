// The first example on each card is rendered here. A line connects a match
// to its output; dashed outlines denote missing or optional positions.
function codeVisual(d){
 const label=(x,y,s,size=16,c=K)=>tx(x,y+size*.35,esc(s),size,c,600)
 const note=t=>label(180,171,t,13)
 const strip=(x,y,w,bg=W)=>rect(x,y,w,38,bg,7)
 const lens=(x,y,r=25,c=R)=>circ(x,y,r,'none',c,3)+line(x+r*.71,y+r*.71,x+r*.71+12,y+r*.71+12,c,5)
 const ghost=(x,y,w,h,c=G)=>rect(x,y,w,h,'none',5,c,1.5,'stroke-dasharray="4 4"')
 const bracket=(x,x2,y,h,c=R)=>path(`M${x} ${y}v${h}H${x2}v${-h}`,'none',c,2)
 const rail=(x,y,x2,y2,c=G,w=4)=>path(`M${x} ${y} C${x} ${(y+y2)/2+9} ${x2} ${(y+y2)/2-9} ${x2} ${y2}`,'none',c,w)
 const disc=(x,y,r,t,c=G,sz=16)=>circ(x,y,r,c,c===W?M:'none',1.4)+label(x,y,t,sz,c===W||c===O||c===M||c===D?K:W)
 const chars=(x,y,t,dx=30,hi=[],c=G)=>[...t].map((v,i)=>{
  const p=x+i*dx,active=hi.includes(i)
  return rect(p-dx/2+1,y-17,dx-2,34,active?c:W,4)+label(p,y,v,17,active?W:K)
 }).join('')
 const compare=(entries,dx,hot)=>entries.map(([s,ok],i)=>{
   let y=42+48*i
   return chars(91,y,s,dx,hot[i],ok?G:R)+(ok?check(285,y):cross(285,y))
 }).join('')
 const swatch=(x,y,c,r=16)=>circ(x,y,r,c,K,1)
 const photo=(x,y,w,land=0)=>{
   const h=w*.68
   return at(x-w/2,y-h/2,rect(0,0,w,h,W,4)+circ(.72*w,.24*h,.083*w,O)+
     (land===1?path(`M4 ${h-4}V${h*.64}H${w-4}V${h-4}Z`,B)+line(w*.58,h*.8,w*.85,h*.8,W,1.2):
      path(`M4 ${h-4}L${w*.32} ${h*.28}L${w*.55} ${h*.68}L${w*.71} ${h*.48}L${w-4} ${h-4}Z`,G)))
 }
 switch(d.en){
 case 'Character Class':
  return chars(50,60,'摄影、书法，手作',36,[2,5],R)+chars(50,130,'摄影,书法,手作',36,[2,5])+
    many(2,i=>arr(122+i*108,82,122+i*108,108,G,2))+note('只替换两处标点')
 case 'Negated Character Class':
  return chars(54,62,'《春水》《秋山》',36,[1,2,5,6])+
    many(2,i=>{
     const x=108+144*i
     return line(x+36,33,x+36,87,R,3)+bracket(x-31,x+31,84,8)+arr(x,94,x,111)+
       at(x,130,path('M-40 -15Q-15 -19 0 -11Q15 -19 40 -15V12Q15 9 0 16Q-15 9 -40 12Z',W,K,1.5)+line(0,-11,0,15,G)+label(-18,0,i?'秋':'春',15)+label(18,0,i?'山':'水',15))
    })+note('遇到右书名号就停')
 case 'Exact Quantifier':
  return compare([['07',0],['007',1],['1001',0]],40,[[],[0,1,2],[3]])+
   ghost(153,25,36,34)+line(71,20,71,163,K,1,'3 4')+line(191,20,191,163,K,1,'3 4')+note('恰好占满三位')
 case 'Optional Quantifier':
  return compare([['A-01',1],['A 02',1],['A--03',0]],35,[[1],[],[1,2]])+
    ghost(111,74,30,32)+note('短横线出现零次或一次')
 case 'Lazy Quantifier':
  return chars(45,78,'[风声]出发[脚步]',30,[1,2,7,8])+
    many(2,i=>at(45+180*i,57,path('M0 0 C0 -37 90 -37 90 -4','none',G,2)+path('M84 -8L90 1L96 -8Z',G)+
        bracket(12,78,43,9)+label(45,77,i?'脚步':'风声',16)))+
    note('每段在最近的右括号收尾')
 case 'Alternation':
  return path('M59 88H83Q101 88 110 68T146 46H185 M83 88Q101 88 110 108T146 130H185','none',M,6)+
    circ(58,88,12,K)+disc(146,46,15,'1',G,14)+disc(146,130,15,'2',B,14)+
    chars(196,46,'摄影师',35,[0,1,2])+chars(196,130,'摄影',35,[0,1],B)+note('先试长词，再试短词')
 case 'Capturing Group':
  return chars(59,58,'第3集和第12集',34,[1,5,6])+
    bracket(77,109,80,8)+bracket(213,279,80,8)+rail(93,89,125,126)+rail(246,89,235,126)+
    disc(125,128,19,'3',K)+disc(235,128,19,'12',K)+note('只取两次命中的数字')
 case 'Non-capturing Group':
  return many(2,i=>{
    let y=55+72*i, x=68
    return photo(x,y,56,i)+strip(108,y-20,186)+rect(207,y-14,67,28,M,4)+
      label(158,y,i?'moon.':'sun.',16)+label(240,y,i?'png':'jpg',16)+bracket(108,294,y+21,5,G)
  })+note('后缀参与匹配，保留完整文件名')
 case 'Named Capture':
  return chars(70,53,'S08T',44,[1,2])+chars(246,53,'03',44,[0,1],B)+
    rail(136,72,98,112)+rail(268,72,262,112,B)+
    many(2,i=>at(98+164*i,124,path('M-52 -18H30L51 0L30 18H-52Z',i?B:G)+circ(34,0,4,W)+label(-8,0,i?'条号 03':'镜号 08',15,W)))+note('两组数字分别命名')
 case 'Backreference':
  return strip(27,53,306)+[55,105,169,237,296].map((x,i)=>{
   const t=['go','go','home','now','now'][i]
   return (i===2?'':rect(x-(i<2?21:26),57,i<2?42:52,30,i<2?G:B,5))+label(x,72,t,16,i===2?gray:W)
  }).join('')+
   many(2,i=>at(i?266:80,72,path('M-26 -24C-26 -57 26 -57 26 -24','none',i?B:G,2)+path('M21 -29L26 -20L31 -29Z',i?B:G)+
    path('M-26 23L0 43L26 23','none',i?B:G,2)+disc(0,61,21,i?'now':'go',i?B:G,15)))+note('每对连续重复词只留一个')
 case 'Word Boundary':
  return many(2,i=>{
   let x=i?170:48
   return (i?label(253,89,'alog',25,gray):'')+label(x+(i?37:30),89,'cat',25)+
     line(x+(i?10:0),59,x+(i?10:0),118,G,2.4,'4 4')+line(x+60,59,x+60,118,i?R:G,2.4,'4 4')+(i?cross(x+60,47):check(x+60,47))+
     (i?'':path('M44 64H36V113H44M112 64H120V113H112','none',G,3))+
     label(x+(i?59:30),148,i?'单词的一部分':'完整单词',14)
  })
 case 'Positive Lookahead':
  return chars(84,83,'2分30秒',48,[2,3])+lens(276,83,25)+cross(132,44)+check(276,44)+
    bracket(159,249,106,9)+label(204,138,'30',22)+note('向右检查单位，只取秒数')
 case 'Negative Lookahead':
  return [['草稿A',0],['旧草稿',1],['定版',1]].map(([s,pass],i)=>{
    let y=42+48*i
    return line(86,y-17,86,y+17,K,3)+chars(109,y,s,39)+
     rect(93,y-20,74,40,'none',6,pass?G:R,2)+(pass?check(251,y):cross(251,y))
  }).join('')+note('只检查开头两个字')
 case 'Positive Lookbehind':
  return chars(54,88,'2026剪辑_v12',28,[8,9])+lens(250,88,19)+
    path('M291 65Q284 31 252 58','none',R,2)+path('M251 48L248 61L261 58Z',R)+
    bracket(265,319,113,7)+label(292,137,'12',18)+note('向左确认 v，只取版本号')
 case 'Full Match':
  return chars(99,89,'P07补',54,[0,1,2])+rect(72,61,162,56,'none',7,G,2)+
    cross(261,50)+line(248,112,274,112,R,3)+label(153,44,'规定长度',13)+
    bracket(72,288,121,9,K)+note('多出一字，整串不匹配')
 case 'Multiline Mode':
  return rect(68,30,224,111,W,8)+line(93,32,93,139,M,1.5,'4 3')+
    many(2,i=>at(108,62+45*i,arr(-57,0,-23,0,R,2.4)+disc(0,0,15,i+1,K,16)+
      label(26,0,'.',17)+label(79,0,i?'片尾':'第3节',19)))+note('逐行从行首匹配')
 case 'Dot All Mode':
  return rect(63,27,234,116,W,9)+
    path('M154 61H227V74Q227 83 218 83H171','none',G,3)+path('M181 75L166 83L181 91Z',G)+
    label(97,62,'【',23)+disc(142,62,18,'甲',K)+disc(142,105,18,'乙',K)+label(187,105,'】',23)+label(251,105,'末',18,gray)+
    note('跨过换行，保留括号内两行')
 case 'Regex Escaping':
  return label(77,87,'C',37,gray)+line(121,109,137,63,M,2)+cross(76,44)+
    label(194,87,'C',37)+many(2,i=>at(235+i*43,87,circ(0,0,19,G)+path('M-10 0H10 M0 -10V10','none',W,3)))+
    bracket(168,299,115,11)+check(235,44)+note('两个加号都按字符匹配')
 case 'Find All Matches':
  return many(2,i=>at(107+146*i,83,circ(0,0,43,W)+circ(0,0,35,i?'#112233':'#FF0088')+
   disc(-31,-27,13,i+1,K,13)+label(0,67,i?'#112233':'#FF0088',16)))+arr(158,83,202,83,K,1.7)
 case 'Match Iterator':
  return many(4,i=>rect(68+56*i,67,54,41,i===0||i===3?G:W,4)+label(95+56*i,87,'错在此错'[i],20,i===0||i===3?W:K))+
    line(67,53,291,53,K,1.6)+many(5,i=>line(67+56*i,46,67+56*i,59,K,1.4)+label(67+56*i,32,i,14))+
    many(2,i=>at(67+168*i,124,line(0,0,56,0,R,2)+circ(0,0,4,R)+circ(56,0,4,W,R,2)+label(28,30,i?'[3, 4)':'[0, 1)',15)))
 case 'Regex Split':
  return chars(80,55,'青， 蓝,绿',40,[1,2,4],R)+
    many(3,i=>{const x=[80,200,280][i];return rail(x,75,90+90*i,122,M,3)+disc(90+90*i,128,20,'青蓝绿'[i],[G,B,'#668758'][i])})+
    note('连续分隔符一起切掉')
 case 'Group Substitution':
  return rail(114,62,246,116,G,9)+rail(246,62,114,116,W,14)+rail(246,62,114,116,R,8)+
    many(2,i=>at(0,47+i*85,disc(i?246:114,0,23,'远行',G,15)+disc(i?114:246,0,23,'03',R)+
      (i?bracket(162,198,6,5):label(180,-5,'_',22))))+note('交换两组，集号保留前导零')
 case 'Replacement Function':
  return many(2,i=>at(104+i*152,0,line(0,60,0,122,M,3)+
    label(-40,45,'第')+label(40,45,'句')+disc(0,45,17,i?9:2,G)+
    path('M-23 91L0 74L23 91L0 108Z',O)+label(0,91,'+1',14)+
    label(-40,138,'第')+label(40,138,'句')+disc(0,138,17,i?10:3,K)))+note('逐个加一，其他字保留')
 case 'Substitution Count':
  return chars(60,57,'甲   乙  丙',34)+chars(108,136,'甲 乙 丙',36)+
   many(2,i=>{
    let x=i?213:77,w=i?68:102,y=126+i*72
    return path(`M${x} 77h${w}L${y+36} 114h-36Z`,M)+disc(x+w/2,57,12,i+1,G,13)+
     rect(y+2,120,32,32,'none',4,G,2)
   })+note('两段空白，替换两次')
 case 'Capturing Split':
  return chars(108,51,'好？走！',48,[1,3],R)+many(4,i=>rail(108+i*48,70,76+i*52,113,i%2?O:M))+
    many(4,i=>disc(76+i*52,127,19,'好？走！'[i],i%2?R:G))+ghost(265,108,38,38)+label(284,165,'空串',13)

 case 'List Comprehension':{
  const wav=(x,y,s)=>at(x,y,rect(-36,-21,72,42,K,5)+many(13,j=>{
   const h=2+(13-j)*.9*Math.abs(Math.sin(4.3*j))
   return line(j*5-30,-h,j*5-30,h,W,2)
  })+label(0,36,s,14))
  return wav(77,62,'a.wav')+photo(180,62,66)+label(180,98,'图.jpg',14)+wav(283,62,'b.wav')+
   check(77,126)+cross(180,126)+check(283,126)+note('只保留录音，原顺序不变')
 }
 case 'enumerate':
  return many(3,i=>at(78+i*100,88,circ(0,0,39,K)+many(4,j=>circ(0,0,21+j*4,'none',G,.65))+
    circ(0,0,15,i===1?B:O)+circ(0,0,3,W)+disc(-27,-32,14,i+1,R,14)+label(0,62,'春冬春'[i],17)))
 case 'zip':
  return many(2,i=>at(0,54+72*i,
    rect(43,-27,262,54,'none',28,i?B:G,2)+circ(69,-5,8,i?B:G)+path('M54 15Q69 -8 84 15Z',i?B:G)+
    label(114,0,i?'阿岚':'小柳')+line(150,0,203,0,i?B:G,4)+
    (i?path('M214 -14V14M223 -14V14M214 -7H223M214 7H223','none',B,3):
       rect(214,-15,10,21,G,4)+path('M210 1A9 9 0 0 0 228 1M219 10V16','none',G,2))+
    label(265,0,i?'剪辑':'录音')
  ))+note('第一位配第一项，第二位配第二项')
 case 'sorted':
  return many(3,i=>{const n=[10,2,1][i],x=88+92*i
   return at(x,0,rect(-32,26,64,43,W,5)+label(0,48,'P'+n,17)+
     many(i===0?10:n,j=>circ((j%5-2)*11+(i?(5-n)*5.5:0),83+12*Math.floor(j/5),4,i?G:R))
   )
  })+many(3,i=>disc(88+i*92,138,19,'P'+[1,2,10][i],i===2?R:G,14))+
    line(47,110,313,110,M,1,'3 4')+note('按数字从小到大')
 case 'reversed':
  return rail(180,63,180,135,M,5)+rail(83,63,277,135,G,6)+rail(277,63,83,135,W,11)+rail(277,63,83,135,B,6)+
    many(3,i=>disc(83+97*i,49,21,'海雨河'[i],[G,M,B][i])+disc(277-97*i,139,21,'海雨河'[i],[G,M,B][i]))
 case 'dict.fromkeys':
  return [B,W,B,R].map((c,i)=>swatch(72+i*72,53,c,19)).join('')+
   path('M72 31C73 7 215 7 216 31','none',B,2,'stroke-dasharray="3 4"')+
   many(3,i=>{const x=92+88*i;return rail([72,144,288][i],76,x,120,M,3)+swatch(x,129,[B,W,R][i],20)})+
   cross(216,91)+note('同色再出现时跳过')
 case 'dict.get':
  return rect(51,38,177,116,W,7)+photo(98,96,73,1)+
    label(181,74,'雨',19)+ghost(146,95,70,26)+label(181,108,'作者',14,G)+
    path('M181 122V141Q181 166 225 166H267Q286 166 286 137','none',G,2)+
    arr(286,141,286,121,G)+disc(286,93,27,'佚名',R)
 case 'dict.items':
  return many(2,i=>at(0,55+80*i,
    many(i?5:2,j=>i?rect(44+j*20,-23,33,46,W,2,G,1.4):
       at(81+j*39,0,path('M-5 -18H5V11L0 22L-5 11Z',O,K,1.5)+line(-5,11,5,11,K,1.2)+rect(-5,-23,10,6,R,1,K,1)))+
    arr(191,0,222,0,G)+label(264,0,i?'纸 × 5':'笔 × 2',19)))
 case 'Set Intersection':
  return circ(174,87,69,W,G,1.5)+circ(197,87,43,G)+label(132,87,'2',21)+
   label(182,87,'1',18,W)+label(212,87,'3',18,W)+
   line(84,55,112,61,K,1.4)+label(68,45,'第二次',13)+line(232,87,278,87,K,1.4)+label(290,76,'第一次',13)+note('两次点名都出现的编号')
 case 'Set Difference':
  return circ(174,87,69,G)+circ(197,87,43,W,W,2)+label(132,87,'2',21,W)+
   label(182,87,'1',18)+label(212,87,'3',18)+
   line(64,55,116,74,K,1.4)+label(61,42,'缺交',13)+line(231,87,278,87,K,1.4)+label(290,76,'已交',13)+note('从应交名单中扣掉已交')
 case 'collections.Counter':
  return many(5,i=>disc(78+51*i,40,16,'风云风雨云'[i],[G,B,G,M,B][i],14))+
   line(57,65,303,65,M,1,'4 4')+many(3,i=>at(93+87*i,142,
    many(i===2?1:2,j=>rect(-26,-25*(j+1),52,22,[G,B,M][i],4))+
    label(0,i===2?-38:-63,i===2?1:2,15,i===2?gray:K)+label(0,18,'风云雨'[i],15)))+
   bracket(63,209,173,6)
 case 'collections.ChainMap':
  return at(34,38,rect(128,27,119,93,M,7)+label(208,80,'Aa',18)+label(206,109,'默认 18',13)+
   rect(34,2,124,102,K,7)+label(96,45,'Aa',24,W)+label(96,82,'本片 24',13,W)+
   check(41,5,G))+note('靠前的配置优先')
 case 'collections.deque':
  return path('M105 57H255M105 128H255','none',K,4)+
   disc(144,92,24,'乙',G)+disc(216,92,24,'丙',G)+alpha(disc(53,92,21,'甲',M),.7)+
   arr(106,92,82,92,R,2.4)+arr(306,92,260,92,G,2.4)+line(105,61,105,123,R,1.6,'4 4')+
   label(180,34,'容量 2',15)+label(53,139,'移出',13,R)+label(284,139,'新项进入',13,G)
 case 'map':
  return many(3,i=>at(83+97*i,0,
    strip(-31,22,62)+label(0,41,["'03'","'15'","'8'"][i],18)+line(0,63,0,113,G,2)+
    disc(0,137,21,[3,15,8][i],G,17)))+rect(46,78,268,23,K,11)+label(180,89,'int',15,W)+note('每一项都转换为整数')
 case 'Dictionary Comprehension':
  return many(2,i=>at(112+136*i,90,photo(0,0,110,i)+disc(-46,-33,17,i+1,K)+label(0,61,i?'海边':'日出',16)))
 case 'itertools.batched':
  return rect(37,42,184,108,W,9,G,1.8)+rect(233,42,90,108,W,9,G,1.8)+
    photo(82,82,70)+photo(171,82,70,1)+
    at(276,82,path('M-25 -9H7a9 9 0 1 0 -10 -9M-33 2H22a7 7 0 1 0 -8 -7M-20 13H8a8 8 0 1 1 -7 8','none',G,3))+
    many(3,i=>label([82,171,278][i],127,'山海风'[i],14))+note('每两项一组，末组保留单项')
 case 'itertools.chain.from_iterable':
  return rect(43,28,112,60,'none',9,G,1.6)+ghost(170,28,54,60)+rect(240,28,65,60,'none',9,G,1.6)+
   many(3,i=>{const x=[73,125,272][i],p=108+i*72,c=[G,B,K][i],t='云雨月'[i]
    return rail(x,75,p,124,M,3)+disc(x,58,19,t,c)+disc(p,133,19,t,c)
   })+bracket(80,280,159,8)
 case 'itertools.pairwise':
  return [0,3,8,10].map((t,i)=>{const x=55+t*25
   return line(x,62,x,114,G,1.5)+label(x,43,t,16)+
     (i===3?'':rect(x+2,72,[71,121,46][i],32,[G,B,K][i],3)+label(x+[37.5,62.5,25][i],88,[3,5,2][i],16,W))
  }).join('')+note('相邻时间点相减，单位为秒')
 case 'itertools.zip_longest':
  return many(2,i=>at(113+i*134,0,line(0,60,0,106,M,4)+
    (i?circ(0,56,26,K)+circ(10,47,20,M):
      circ(0,56,17,O)+many(10,j=>group(line(0,-25,0,-31,R,2.5),'transform="translate(0 56) rotate('+36*j+')"')))+
    disc(-33,36,15,i?'月':'日',G,14)+(i?ghost(-42,106,84,38,R):strip(-42,106,84))+label(0,125,i?'待译':'sun',16)))+
    note('缺少译文时补齐原位')
 case 'itertools.product':{
  const shirt=(x,y,c,s)=>at(x,y,path('M-11 -21Q0 -8 11 -21L29 -13L23 0L17 -3V22H-17V-3L-23 0L-29 -13Z',c,K,1.5)+label(0,3,s,13,c===B?W:K),s==='M'?1.1:.88)
  return many(2,i=>swatch(76,70+65*i,[B,W][i],12)+line(96,70+i*65,285,70+i*65,M,1,'3 5')+
   label(156+96*i,25,'SM'[i],14)+line(156+i*96,39,156+i*96,153,M,1,'3 5'))+
   many(4,i=>shirt(156+i%2*96,70+65*Math.floor(i/2),i<2?B:W,'SM'[i%2]))+note('两种颜色 × 两个尺码')
 }
 case 'itertools.groupby':
  return many(4,i=>disc(80+66*i,48,20,'AABA'[i],i===2?R:G))+
   bracket(52,174,74,9)+bracket(184,240,74,9)+bracket(250,306,74,9)+
   many(3,i=>{const x=[113,212,278][i];return line(x,85,x,112,M,3)+disc(x,129,19,'ABA'[i],i===1?R:G)})+note('只合并相邻的同一机位')
 case 'itertools.compress':
  return many(3,i=>at(81+99*i,0,photo(0,50,64,i)+label(0,83,'abc'[i],15)+
   rect(-23,102,46,22,i===1?M:G,11)+circ(i===1?-12:12,113,8,W)+
   label(0,144,i===1?0:1,15)+(i===1?cross(27,30):check(27,30))))+note('开关为 1 的两张留下')
 case 'itertools.islice':
  return many(5,i=>at(64+58*i,92,alpha(photo(0,0,51),i%2?.28:1)+
    (i%2?'':rect(-27,-19,54,38,'none',4,G,2))+label(0,40,'abcde'[i],17,i%2?gray:K)))+
    many(2,i=>at(64+116*i,68,path('M0 0Q58 -67 116 -6','none',R,2)+path('M104 -10L117 -4L113 -18Z',R)))+
    note('步长为 2，从首张开始')
 case 'itertools.accumulate':
  return [4,7,12].map((end,i)=>{
   const a=[0,4,7][i],x=48+22*a,y=44+45*i,w=22*(end-a)
   return rect(48,y-11,x-48,22,M,2)+rect(x,y-11,w,22,[G,B,K][i],3)+label(x+w/2,y,end-a,14,W)+
    line(x+w,y+12,x+w,154,[G,B,K][i],1.4,'3 4')+label(x+w,169,end+'秒',14)
  }).join('')+line(48,26,48,153,K,1.4)
 case 'itertools.takewhile':
  return line(62,88,298,88,M,4)+
   ['序一','序二','正文','甲'].map((v,i)=>disc(69+74*i,88,25,v,i<2?G:i===2?R:M,15)).join('')+
    bracket(38,174,124,10,G)+label(106,154,'保留',14,G)+line(181,45,181,136,R,3)+
    path('M181 43V20L217 32Z',R)+label(248,148,'在正文前停止',13)
 default:return ''
 }
}
