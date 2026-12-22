function trafficVisual(i){
 const flower=(c)=>path('M0 0V61M0 39Q-20 33 -18 21Q-4 22 0 39M0 50Q18 42 17 30Q3 32 0 50',G,G,2)+many(6,j=>group(circ(0,-10,7,c),'transform="rotate('+j*60+')"'))+circ(0,0,7,O)
 const phone=rect(-31,-49,62,98,K,7)+rect(-27,-44,54,79,W,5)+circ(0,42,3,M)
 const chat=path('M-27 0a27 20 0 1 1 16 18l-13 6 3 -11Q-27 8 -27 0',G)+many(3,j=>circ(-12+j*12,0,3,W))
 switch(i){
 case 121:return pair('公众号','校园论坛',j=>(j?rect(-58,-40,116,80,K,6)+rect(-53,-34,106,68,W,2)+line(-52,46,52,46,K,6)+many(3,k=>person(-33,-21+22*k,[G,R,B][k],.43)+strips(-17,-26+22*k,55,2)):phone+at(-6,-10,chat)+at(15,8,chat,.6))+arr(0,52,0,65))
 case 122:return pair('普通帖子','付费广告',j=>phone+landscape(-24,-36,48,33)+strips(-22,7,42,2)+(j?circ(34,-27,20,O,K)+tx(34,-21,'¥',20,K,700):at(35,-24,chat,.73)))
 case 123:return rect(34,25,56,35,W,4,K,2)+path('M34 26L62 48L90 26','none',G,2)+at(62,94,chat)+many(5,j=>many(5,k=>(j+k)%3?rect(44+7*j,128+k*7,6,6,K):''))+many(3,k=>arr(102,43+51*k,198,94,G))+targetIcon(248,94,1.14)+tx(248,167,'合唱团春招',14)
 case 124:return pair('单枝花','花束',j=>rect(-51,-58,102,120,W,6)+many(j?5:1,k=>at(0,47,group(at(0,-61,flower([R,B,R,G,R][k])),'transform="rotate('+((j?k-2:0)*16)+')"')))+path('M-10 21L11 24L11 16L-10 25Z',K))
 case 125:case 126:case 127:return many(3,j=>{const y=43+53*j;return person(55,y,[B,G,R][j])+tx(80,y+5,'甲乙丙'[j])+arr(103,y,132,y,G)+
 (i===125?many(j===0?2:1,k=>doc(162+k*52,y,.48)+[check,check,cross][j](181+k*52,y+3))+tx(280,y+5,['2 次','1 次','0 次'][j]):i===126?calendarIcon(172,y,['六','?','六'][j])+(j===0?check(224,y):dial(224,y,11))+tx(278,y+5,['可预约','问日期','再确认'][j]):(j===0?doc(172,y,.45)+cross(203,y):j===1?dial(172,y,20):doc(162,y,.43)+doc(176,y,.43)+arr(198,y,223,y,G)+doc(245,y,.43))+tx(290,y+5,['不匹配','待回拨','合并'][j]))})
 case 128:return many(4,j=>{const m=[0,8,26,35][j],x=38+8*m;return dial(x,67,23,m)+line(x,98,x,116,K,1.5)+tx(x,151,['咨询','拨出','接通','预约'][j],13)+(j===3?'':line(x,107,38+[8,26,35][j]*8,107,[G,R,B][j],6)+tx(x+[32,72,36][j],129,[8,18,9][j]+'分',12))})
 case 129:return many(3,j=>{const x=87+93*j;return many(j?1:2,k=>at(x+(j?0:32*k-16),36,chat,.5))+arr(x,56,x,78,G)+doc(x,112,.77,W,'ABC'[j])+(j===1?dial(x+24,129,14):check(x+24,129))})+foot('按合同去重，共成交 2 单')
 case 130:return many(3,j=>{const y=47+48*j;return tx(69,y+5,['预算','档期','商议中'][j])+many([6,4,5][j],k=>person(123+k*31,y,[R,G,M][j],.77))+tx(308,y+5,['60%','40%','—'][j])})+line(37,119,322,119,G,1.2,'4 5')
 case 131:return many(2,j=>{const x=117+131*j;return many(2,k=>{const h=[[320,180],[260,210]][j][k]*.21,y=143-(k?(j?260:320)*.21:0)-h;return rect(x-35,y,70,h,k?B:G,1)+tx(x,y+h/2+5,[['320','180'],['260','210']][j][k],15,W)})+tx(x,167,['周六 500','周日 470'][j])})+tx(42,65,'小舞台',13,B)+tx(42,119,'主舞台',13,G)
 case 132:return dotsOf(30,6,46,42,10,26,j=>j<9?R:M)+circ(261,93,47,'none',M,11)+path('M261 46A47 47 0 0 1 305.7 107.5','none',R,11)+tx(261,100,'30%',22,K,650)+foot('30 人中有 9 人在 7 天内试听')
 case 133:return rect(104,30,219,108,'#d0e3d8',7)+line(104,23,104,145,R,2,'4 3')+many(4,j=>{const x=[56,135,217,291][j];return dial(x,70,27,[59,0,10,15][j],j?6:5)+(j%2?check:cross)(x+19,88)+tx(x,125,['17:59','18:00','18:10','18:15'][j])})+foot('18 点起，且签到成功')
 case 137:return path('M72 46H162C220 46 218 71 285 71','none',G,32)+path('M72 78C187 78 204 99 285 99','none',O,12)+path('M72 141C190 141 194 121 285 121','none',B,20)+rect(52,28,16,58,K,2)+rect(52,129,16,24,K,2)+rect(163,28,16,36,K,2)+rect(282,53,16,82,K,2)+tx(32,61,'首页',13)+tx(32,145,'搜索',13)+tx(171,19,'介绍',13)+tx(320,99,'预约',13)+tx(107,51,40,15,W)+tx(116,105,15)+tx(111,145,25,14,W)+foot('跳过介绍页的有 40 人，占一半')
 case 139:return many(2,k=>tx(145+k*115,32,['搜索','推荐'][k],14)+tx(47,75+67*k,['摄影课','音乐课'][k],14))+many(4,j=>{const x=145+(j%2)*115,y=70+67*Math.floor(j/2),v=[40,70,30,45][j];return rect(x-54,y-26,108,54,W,4)+rect(x-45,y+5,90,11,D,2)+rect(x-45,y+5,.9*v,11,j%2?R:G,2)+tx(x,y-4,v+'%',15,K,600)})
 }
}
