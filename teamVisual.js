// Interface states and team decisions from the first example on each card.
function teamVisual(id){
 const label=(x,y,t,c=K,s=14)=>tx(x,y,t,s,c,600)
 const pen=(s,c=K,w=2)=>path(s,'none',c,w)
 const key=(x,y,t,w=54)=>at(x,y,rect(-w/2,-15,w,33,K,6)+rect(-w/2,-17,w,30,W,6,K,1.4)+label(0,3,t))
 const ring=(x,y,w,h,c=R)=>rect(x,y,w,h,'none',7,c,3)
 const press=(x,y,t,w=72)=>at(x,y,rect(-w/2,-15,w,30,K,5)+label(0,5,t,W))
 const alert=(x,y)=>at(x,y,path('M0 -13L14 11H-14Z',R)+line(0,-4,0,2,W,3)+circ(0,7,1.6,W))
 const chain=(x,y,z=1)=>at(x,y,group(pen('M-6 -6H-12A7 7 0 0 0 -12 8H-6M6 -6H12A7 7 0 0 1 12 8H6M-8 1H8',K,3),'transform="rotate(-37)"'),z)
 switch(id){
 case 211:return at(91,79,keyboardIcon(0,0)+rect(-43,-7,6,7,O,1),1.2)+key(63,147,'Tab')+key(131,147,'空格',64)+
  arr(160,80,192,80)+quantity(264,80,2)+ring(281,57,44,46)+label(264,40,'1 本 → 2 本')+
  label(265,144,'¥30 → ¥60',K,20)
 case 212:return rect(32,43,296,75,K,9)+
  pen('M51 92L54 82L74 62L81 69L61 89ZM70 66L77 73M52 98H86',W,2.4)+
  rect(107,56,87,49,G,6)+pen('M121 75H130Q144 75 144 91M128 68L121 75L128 82',W,2.5)+label(168,86,'撤销',W)+
  ring(208,52,102,57,O)+rect(223,69,22,22,'none',2,W,2)+rect(228,69,11,7,W)+rect(227,81,14,9,W)+
  label(279,86,'保存',W)+pointerIcon(156,98)+label(152,159,'悬停')+key(251,154,'Enter',78)
 case 213:return at(74,87,calendarIcon(0,0,'9'),1.47)+key(161,42,'Esc')+pen('M127 40Q102 4 78 29',R)+arr(85,23,75,35)+
  ring(32,43,84,86)+arr(135,89,216,89,K)+key(176,125,'Tab')+person(273,68,K,1.3)+
  rect(231,99,86,37,W,4,G,1.5)+line(244,107,244,128,R,2.5)+label(75,164,'原日期不变')+label(274,164,'人数')
 case 214:return many(2,j=>{
  const y=57+82*j
  return label(46,y+5,j?'线下':'线上')+person(99,y,K,1.17)+arr(123,y,145,y)+
   at(170,y,calendarIcon(0,0,'9'),.77)+(j?arr(195,y,211,y)+dial(234,y,18,0,3)+arr(256,y,273,y):arr(195,y,273,y))+
   at(296,y,check(0,0),1.68)+label(99,y+33,'姓名',G,12)+label(170,y+33,'场次',G,12)+
   (j?label(234,y+33,'到场时间',R,12):'')+label(296,y+33,'确认',G,12)
 })
 case 215:return rect(33,23,294,62,'#fff',6)+line(180,31,180,77,M)+
  many(2,j=>{const x=107+j*146,c=j?'#767676':'#777777'
   return tx(x,50,'正文 Aa',20,c)+tx(x,72,c,14,c)
  })+line(43,128,317,128,K,2)+many(11,j=>line(55+j*25,124,55+j*25,132,G,1.5))+
  line(180,97,180,149,K,2.5)+label(180,168,'4.5 : 1')+cross(125,128)+check(285,128)+
  label(125,111,'4.478',R)+label(285,111,'4.542',G)
 case 216:return many(3,j=>{
  const x=77+j*103
  return parcel(x,64,1.17)+at(x,117,j===2?circ(0,0,13,O)+pen('M0 -7V0L5 4',K,2.5):(j?cross:check)(0,0),1.45)+
   label(x,165,['有货','缺货','补货中'][j])
 })
 case 217:return rect(18,62,141,63,W,6)+label(88,81,'周六下午亲子双人体验票',K,10)+
  label(49,110,'¥80',K,10)+at(119,106,press(0,0,'购买'),.74)+arr(164,94,191,94)+
  rect(196,17,141,150,W,6)+label(266,49,'周六下午亲子',K,20)+label(266,75,'双人体验票',K,20)+
  label(266,102,'¥80',K,20)+rect(210,116,113,39,K,6)+label(266,143,'购买',W,20)+
  label(88,158,'100%')+label(266,186,'200%')
 case 218:return rect(25,36,169,113,W,5,K,1.7)+rect(35,46,88,7,K,2)+landscape(35,60,88,44)+strips(35,111,88,3)+
  many(3,j=>rect(135,46+j*32,48,23,O,3)+strips(142,51+j*32,34,2,K))+
  arr(202,93,224,93)+rect(231,12,83,145,W,7,K,2)+rect(240,22,65,6,K,1)+rect(240,31,36,6,K,1)+
  landscape(240,43,65,34)+strips(240,85,65,3)+many(2,j=>rect(240,116+j*17,65,14,O,2)+line(246,123+j*17,279,123+j*17,K,3))+
  arr(327,54,327,148,G,2.4)+label(109,172,'正文与推荐并排')+label(273,179,'320 px')
 case 219:return calendarIcon(67,91,'9')+arr(99,91,126,91)+label(211,51,'预约日期（必填）')+
  rect(135,65,189,53,W,7)+ring(131,61,197,61)+label(218,98,'2026/05/09',K,20)+line(279,79,279,104,R,2.4)+
  label(229,146,'按年/月/日填写')+label(229,166,'例如 2026/05/09',G,13)
 case 220:return many(2,j=>{
  const x=96+168*j
  return (j?pen('M248 55V44A15 15 0 0 1 278 44V55',K,4)+rect(241,53,44,28,K,4)+circ(263,66,4,W):
   rect(69,35,54,37,G,4)+pen('M71 37L96 58L121 37',W,2.3))+
   rect(x-70,94,140,37,W,5,R,1.8)+alert(x+62,94)+(j?
    many(7,k=>circ(222+14*k,112,4,k===5?R:K))+line(286,123,298,123,R,2):
    label(65,118,'lin')+label(84,118,'@',R,17)+label(117,118,'abc.cn'))+label(x,162,j?'两次密码应相同':'在中间补上 @')
 })
 case 221:return pair('电脑暂停','手机接续',j=>{
  const w=j?94:140
  return rect(-w/2,j?-63:-48,w,j?125:92,K,9)+rect(4-w/2,j?-58:-43,w-8,j?115:83,W,6)+
   (j?line(-10,-51,10,-51,K,3):path('M-15 43H15L21 54H-21Z',K)+line(-33,54,33,54,K,5))+
   waves(-34,-18,18)+line(-35,10,35,10,M,4)+line(-35,10,8,10,R,4)+circ(8,10,5,R,W,1.3)+
   (j?path('M-6 25L8 34L-6 43Z',K):line(-4,21,-4,32,K,4)+line(4,21,4,32,K,4))
 })+arr(170,99,211,99,R,2)
 case 222:return many(2,j=>{
  const y=59+j*78
  return circ(50,y,15,j?G:R)+label(50,y+5,j+1,W,15)+
   (j?rect(90,y-15,54,30,G,6)+circ(108,y,6,O)+circ(126,y,6,W)+pointerIcon(127,y+8):
    rect(100,y-25,36,50,W,3,K,1.4)+arr(78,y,109,y)+cross(135,y+17))+
    label(199,y+5,j?'改按钮色':'空白导出')+line(243,y-15,243,y+15,M,1.5)+
    (j?label(279,y+5,'B04',G):label(279,y-4,'A12',R)+label(279,y+15,'A18',R))
 })
 case 223:return rect(32,21,205,39,W,8)+findIcon(54,39,.58)+label(101,46,'耳机')+
  line(147,41,222,41,M,4)+line(147,41,196,41,G,4)+circ(196,41,7,G,W,2)+
  many(3,j=>{
   const x=70+67*j
   return at(x,103,pen('M-17 6V-2A17 17 0 0 1 17 -2V6',K,4)+rect(-22,-2,11,22,[K,G,R][j],4)+rect(11,-2,11,22,[K,G,R][j],4))+
    label(x,146,['¥69','¥99','¥199'][j])+(j===2?line(x-24,141,x+24,141,R,2):check(x,164))
  })+dial(290,87,25,45,8)+label(290,137,'搜索历史')+label(290,159,'可后补',G)
 case 224:return pair('作者勾选匿名','读者只见正文',j=>{
  return rect(-62,-57,124,119,W,5,K,1.2)+landscape(-51,-45,102,45)+strips(-51,13,102,2)+
   (j?strips(-51,33,76,2)+at(41,48,path('M-26 0Q0 -24 26 0Q0 24 -26 0Z',K)+circ(0,0,9,W)+circ(0,0,5,K)):
    person(-38,42,G,.8)+line(-50,53,-26,29,R,2.6)+check(-3,42)+label(27,47,'匿名'))
 })+arr(161,88,198,88)
 case 225:return pair('键盘操作通过','示例可运行',j=>j?
  rect(-61,-48,122,87,W,5,K,1.6)+rect(-61,-48,122,14,K,4)+many(3,k=>circ(-51+8*k,-41,2,O))+
  pen('M-23 -13L-34 -2L-23 9M-1 -13L10 -2L-1 9M-9 -16L-16 13',G,3)+circ(35,-1,14,K)+path('M31 -8L42 -1L31 6Z',W)+chain(-18,54,.72)+check(33,54):
  keyboardIcon(0,-19)+key(-27,35,'Tab',46)+arr(2,35,18,35)+check(37,35))
 case 226:return rect(30,28,178,121,K,7)+landscape(36,34,166,83)+
  rect(70,85,98,23,K,3)+label(119,101,'Hello · 你好',W,13)+path('M45 125L60 133L45 141Z',W)+
  line(69,133,132,133,M,4)+line(69,133,111,133,R,4)+rect(150,122,41,22,'none',3,W,1.3)+label(171,138,'CC',W)+
  check(205,143)+label(120,175,'字幕切换已上线')+
  rect(242,58,82,67,'none',5,G,1.8,'stroke-dasharray="5 4"')+
  pen('M260 73L276 82L260 91ZM278 73L294 82L278 91Z',G,2)+label(282,113,'1.5×',G)+label(282,157,'倍速草稿')
 case 227:return rect(36,41,162,103,K,10)+person(70,75,O,1.18)+label(134,80,'会员到期',W,15)+
  rect(52,104,129,26,W,4)+label(115,122,'立即续订')+pointerIcon(154,118)+
  arr(211,91,242,91)+calendarIcon(286,91,'✓')+pen('M253 76A37 37 0 1 1 252 106',G,2.7)+arr(257,116,251,104,G,2.7)+
  label(118,174,'用到期账号测试')+label(286,162,'确认续订')
 case 228:{
  const clock=(m,r)=>[102+r*Math.sin(m*2*Math.PI/15),91-r*Math.cos(m*2*Math.PI/15)]
  return many(3,j=>{
   const m=[0,3,8][j],n=[3,8,15][j],c=[O,G,K][j]
   return path(`M${clock(m,52).join(' ')}A52 52 0 0 1 ${clock(n,52).join(' ')}`,'none',c,24,'stroke-linecap="butt"')+
    circ(207,43+36*j,6,c)+label(265,48+36*j,['进度  3 分','样本  5 分','分工  7 分'][j])
  })+many(15,k=>line(...clock(k,66),...clock(k,71),K,1.6))+
    label(102,92,'15',K,27)+label(102,111,'分钟')+person(203,158,G,.77)+person(226,158,K,.77)+label(285,161,'会后谈编码',G,13)
 }
 case 229:return person(65,80,K,1.9)+rect(35,89,61,36,G,5)+circ(65,106,4,W)+line(27,126,104,126,K,3)+
  label(65,154,'客服')+arr(107,100,134,100)+rect(146,27,171,141,W,8,K,1.4)+
  calendarIcon(183,67,'日')+label(260,62,'改到周日')+label(260,88,'补差价',R,16)+
  line(160,104,303,104,G,1.3,'4 4')+press(232,134,'确认改签',122)+pointerIcon(268,136)
 case 230:return pair('旧稿引发 3 次返工','试用同一个交付链接',j=>j?
  many(3,k=>{const x=-49+49*k
   return person(x,39,[K,G,B][k])+line(x,17,0,-12,G,1.9)
  })+doc(0,-32,.72)+circ(0,-10,19,W,G,2)+chain(0,-10,.8):
  many(3,k=>doc(-37+k*37,-23+14*k,.76,W,'',G))+many(3,k=>cross(-43+k*37,-7+k*14))+
  pen('M57 34Q0 77 -50 24',R,2.5)+arr(-41,33,-50,24,R,2.5))
 default:return ''
 }
}
