
function searchVisual(i){
 const searchBar=(x,y,t)=>at(x,y,rect(-67,-18,134,36,W,18,G,1.5)+findIcon(-45,-2,.45)+tx(10,5,t,13))
 const page=(x,y,z,t='',c=R)=>at(x,y,rect(-39,-47,78,94,W,5,K,1.5)+rect(-39,-47,78,14,K,4)+many(3,k=>circ(-30+7*k,-40,2,M))+landscape(-33,-26,66,35,c)+strips(-32,18,58,2)+tx(0,66,t,14),z)
 switch(i){
 case 141:return many(3,k=>searchBar(106,43+53*k,['出水慢','滴得太慢','怎么洗'][k])+arr(181,43+53*k,230,k<2?65:145,k<2?G:R))+path('M241 34H309L284 67H266Z',O,K,2)+path('M247 48H302M275 73q-14 18 0 18q14 0 0 -18',B,B,2)+path('M263 132L291 160M250 133L265 117L278 130L263 146Z',M,K,3)+many(4,k=>circ(290+8*k,133-k%2*12,4+k,'none',B,1.5))
 case 142:case 143:case 144:{
  const source=i===144,title=i===142
  const panel=rect(0,0,221,119,W,8)+rect(13,12,126,14,M,7)+findIcon(23,18,.24)+rect(14,title?36:65,190,title?22:42,'#f7dec1',3)+
   (title?tx(108,52,'研磨粗细影响流速吗？',15,B,650)+line(25,56,190,56,B,1.4)+strips(18,71,172,3):strips(17,37,149,2,B)+strips(19,72,173,3,R))
  return source?doc(62,83,1.13,W,'页面描述')+arr(105,81,133,81)+at(143,32,panel,.87)+foot('摘要可从页面描述中选取'):at(35,30,panel)+(title?pointerIcon(196,79):calendarIcon(294,91,'7 月'))+foot(title?'点标题打开对应页面':'先看预约和开放时间')
 }
 case 145:return many(2,k=>{const y=59+k*79;return at(97,y,rect(-68,-23,136,46,W,5)+tx(0,4,k?'下载手册 PDF':'查看安装步骤',15,B,600)+line(-49,9,49,9,B,1.3))+arr(180,y,221,y,G)+(k?doc(266,y,.76,W,'PDF')+arr(308,y-15,308,y+14,R,3)+path('M295 156V163H321V156','none',G,2):rect(233,y-27,87,54,W,3,K)+many(3,j=>circ(246,y-14+j*14,3,G)+rect(255,y-16+j*14,49,4,M)))})+pointerIcon(131,64)
 case 146:return many(2,j=>{const x=121+117*j;return rect(x-18,18,36,135,O,10,K,1.4)+many(6,k=>circ(x+(j&&k===5?10:0),40+k*19,4.5,K))+line(x,30,x,144,W,1,'4 4')+tx(x,177,j?'末孔偏右':'六孔对齐')})+circ(248,135,13,'none',R,2.5)+arr(292,124,263,134,R,2)
 case 147:return rect(36,24,288,142,W,8)+rect(46,34,267,27,M,6)+tx(176,53,'/guitar/basics/tuning',16,K,600)+path('M122 63V95H159M192 63V95H226M264 63V77','none',G,2)+at(94,111,group(path('M0 -8L5 -42H13L12 6Q27 17 15 31Q6 39 -11 33Q-31 20 -12 6Q-23 -14 -8 -15Z',O,K,2)+circ(2,11,6,K),'transform="rotate(37)"'))+doc(176,113,.7)+path('M238 119Q266 76 294 119L266 135Z',M,K,2)+line(266,133,266,96,R,2.5)+circ(266,133,3,K)+tx(266,150,'调音',12)
 case 148:return rect(19,28,236,139,'none',6,G,1.8,'stroke-dasharray="5 4"')+many(4,k=>page(61+78*k,90,.82,'甲乙丙丁'[k],k===3?B:R)) + calendarIcon(312,118,'+1',B)
 case 149:return many(2,k=>page(76,51+k*89,.7)+arr(118,53+89*k,209,90+12*k,G))+page(261,86,1.08,'/coffee/grind')+check(300,39)
 case 150:return path('M180 77V91M69 91H291M69 91V110M180 91V110M291 91V110','none',G,2)+page(180,45,.69)+many(3,j=>page(69+111*j,141,.67,'',[G,R,B][j])+tx(69+111*j,189,['展览','藏品','教育'][j],12)) +check(320,119)
 }
}

function comboVisual(d){
 const bag=(c)=>path('M-35 -15H35L42 50H-42Z',c,K,2)+path('M-18 -15C-18 -69 18 -69 18 -15','none',c,7)+rect(-32,-8,64,5,D,2)+rect(19,-7,4,12,W,1)+tx(0,30,'ATLAS',14,W,650)
 const lamp=path('M32 37H63M47 37L36 5L48 -14','none',K,3)+path('M32 -13H58L63 2H27Z',O,K,1.6)
 switch(d.id){
 case 151:return many(2,j=>many(j?2:8,k=>person(62+k*33,54+j*70,j?B:R,.85))+tx(145+j*65,85+j*70,j?'2 人偏好另一种外观':'8 人找不到导出入口',14)) +path('M269 116V135H313V116M291 121V92M280 104L291 92L302 104','none',G,3)
 case 152:return pair('旧版','现行版 · 第 6 页',j=>doc(-14,0,1.34,W,'',j?G:M)+dial(23,10,35,j?5:3,12)+tx(23,28,(j?5:3)+' 秒',12)+(j?check:cross)(45,-38))
 case 155:return landscape(22,36,147,90)+rect(191,36,143,90,K,6)+waves(202,80,31,O)+tx(96,154,'路途实拍')+tx(262,154,'AI 合成旁白')+check(322,121)
 case 156:return at(70,76,bag(B),.9)+path('M50 73L67 89L86 72','none',W,3)+chair(176,73,O,1.12)+path('M261 36H304V103L282 88L261 103Z',G)+many(3,j=>rect([35,64,267][j],135,[29,203,58][j],10,[R,G,B][j],2)+tx([52,165,288][j],168,['3 秒','21 秒','6 秒'][j]))
 case 157:return rect(26,26,154,67,K,4)+person(104,66,O,1.65)+landscape(180,26,154,67)+rect(26,103,230,26,G,2)+at(36,116,waves(0,0,71,W),.74)+rect(142,135,192,25,B,2)+at(156,148,waves(0,0,55,W),.74)+many(3,j=>line([142,180,256][j],[135,26,100][j],[142,180,256][j],165,R,1.6,'4 3')+tx([142,180,256][j],182,['4.5 s','5 s','6 s'][j],13))
 case 158:return pair('正面光','左侧窗光',j=>path('M27 -24Q80 -26 32 16','none',K,6)+path('M-37 -33H37L29 37Q0 51 -29 37Z',O,K,2)+(j?path('M-18 -33H36L28 37Q15 43 -7 44Z','#ad6545')+path('M18 -33H36L28 37L16 41Z','#754b37'):'')+'<ellipse cy="-33" rx="37" ry="10" fill="'+W+'" stroke="'+K+'"/>'+many(3,k=>j?arr(-71,-44+18*k,-43,-32+18*k,R):arr(-21+21*k,64,-21+21*k,48,R)))
 case 159:return pair('原布面','只替换布面颜色',j=>path('M-52 53L33 61L72 55L25 47Z',M)+bag(j?G:R))
 case 160:return many(3,j=>{const x=70+110*j;return rect(x-51,31,102,106,W,4)+(j===2?path('M243 36L296 105L306 114L302 96L258 36Z',O,K,2)+path('M305 114Q315 105 324 115','none',K,2):at(x,84,path('M-38 53L0 -51L38 53M0 -51V53','none',K,4)+landscape(-38,-33,76,60)+rect(-40,-35,80,64,'none',1,G,3),j?.97:.48))+tx(x,164,['2 秒 · 进门','3 秒 · 推近','1 秒 · 落笔'][j],13)})
 case 161:return pair('静止','只有帘角右摆',j=>landscape(-62,-51,124,87)+rect(-62,-51,124,87,'none',0,K,3)+line(0,-51,0,36,K,2)+path(j?'M-62 -50H-34Q-38 -20 -7 29L-37 34Q-51 9 -62 -50':'M-62 -50H-34V33L-62 34Z',W,G)+lamp+rect(-72,37,144,8,K)+(j?arr(-52,58,-11,58):''))
 case 162:return path('M54 23V147H307','none',K,2)+path('M93 52L260 117V147H93Z',M)+line(93,52,260,117,R,3)+many(2,j=>circ(93+167*j,52+65*j,6,R)+tx(93+142*j,37+65*j,j?'62%':'82%',16)+tx(93+167*j,170,j?'第 11 秒':'第 8 秒'))+line(97,52,260,52,G,1.2,'4 3')+arr(260,52,260,105)+tx(308,81,'降 20',13)+tx(308,97,'个百分点',12)
 case 163:return many(4,j=>doc(50+j*35,47,.41)+tx(50+j*35,81,'AABC'[j],12))+many(3,j=>person(75+j*35,125,j===1?M:G)+tx(75+j*35,156,'ABC'[j],13)) +path('M50 88L75 102L85 88M120 88L110 102M155 88L145 102','none',G,1.7)+circ(253,90,47,'none',M,14)+path('M253 43A47 47 0 1 1 212.3 113.5','none',G,14)+tx(253,96,'2 / 3',20)+tx(253,167,'试听率 66.7%')
 case 164:return many(2,j=>tx(56,61+71*j,j?'乙':'甲')+dotsOf(j?20:10,10,95,56+60*j,7,18,k=>k<(j?6:4)?R:M)+tx(303,61+65*j,j?'30%':'40%',15,K,650))+foot('试听人数看红点，试听率看占比')
 case 165:return pair('同水温 · 细研磨','同水温 · 粗研磨',j=>path('M-55 -38H55L14 18H-14Z',W,K,2)+many(j?12:44,k=>{const w=j?5:11;return circ(-31+k%w*(j?15:6.2)+Math.floor(k/w)*2,-30+Math.floor(k/w)*(j?11:7),j?4.8:2.1,'#89523d')})+many(j?3:1,k=>at(0,34+13*k,path('M0 -6Q-9 5 0 6Q9 5 0 -6','#89523d'))))
 }
}
