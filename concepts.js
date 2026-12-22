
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
