// Small pictograms share coordinates and colors across the atlas.
const foot=(t,y=175)=>tx(180,y,t,14,K,600)
const pair=(a,b,render)=>many(2,j=>at(95+170*j,88,render(j))+tx(95+170*j,172,j?b:a,14,K,600))
const dial=(x,y,r=20,minute=0,hour=10)=>at(x,y,circ(0,0,20,W,K,2)+many(12,j=>group(line(0,-15,0,-17,G,1.5),'transform="rotate('+j*30+')"'))+group(line(0,0,0,-10,K,2),'transform="rotate('+(hour*30+minute/2)+')"')+group(line(0,0,0,-14,R,2),'transform="rotate('+minute*6+')"')+circ(0,0,2,R),r/20)
const person=(x,y,c=G,z=1)=>at(x,y,circ(0,-9,7,c)+path('M-13 13V8Q-12 -1 0 0Q12 -1 13 8V13Z',c),z)
const findIcon=(x,y,z=1)=>at(x,y,circ(0,0,18,'none',K,3)+line(13,13,28,28,K,6),z)
const calendarIcon=(x,y,n,c=G)=>at(x,y,rect(-23,-21,46,44,W,5,c,2)+rect(-23,-21,46,11,c,2)+line(-12,-26,-12,-16,K,4)+line(12,-26,12,-16,K,4)+tx(0,13,n,18,c,700))
const pointerIcon=(x,y)=>at(x,y,path('M0 0L9 30L15 21L23 33L29 29L21 17L33 15Z',K,W,1.5))
const waves=(x,y,n=23,c=G)=>many(n,j=>{const h=3+Math.abs(15*Math.cos(.45*j)*Math.sin(j*.8));return line(x+4*j,y-h,x+4*j,y+h,c,2.6)})
const targetIcon=(x,y,z=1)=>at(x,y,many(5,i=>circ(0,0,38-i*8,i%2?W:G))+arr(47,-47,0,0,R,4)+path('M34 -34v-11l13 -13v11h11l-13 13Z',R),z)
const parcel=(x,y,z=1)=>at(x,y,path('M-25 -15L0 -26L25 -15V15L0 26L-25 15Z',O,K,1.5)+path('M-25 -15L0 -3L25 -15M0 -3V26','none',K,1.5)+path('M-16 -19L9 -8V3L16 0V-11L-9 -22Z',W),z)
const keyboardIcon=(x,y)=>at(x,y,rect(-50,-24,100,48,K,6)+many(20,j=>rect(-43+j%10*8.7,-17+Math.floor(j/10)*10,6,7,W,1))+rect(-25,5,50,11,O,2))
const quantity=(x,y,n=1,limit=false)=>at(x,y,rect(-57,-18,114,36,W,6,G,1.5)+line(-45,0,-31,0,G,2.5)+tx(0,6,n,18)+rect(22,-18,35,36,limit?D:K,5)+path('M32 0H46M39 -7V7','none',W,2.5))
const dotsOf=(n,w,x,y,r,g,f)=>many(n,j=>circ(x+j%w*g,y+Math.floor(j/w)*g,r,f(j)))
const strips=(x,y,w,n,c=G)=>many(n,j=>rect(x,y+10*j,j===n-1?w*.68:w,4,c,2))
const emblem=(i,x,y,c=G)=>at(x,y,[circ(0,0,12,c),path('M0 -14L14 11H-14Z',c),rect(-11,-11,22,22,c,3)][i])
function conceptVisual(i){
 switch(i){
 case 1:return many(2,k=>doc(82,48+k*74,.8,W,'p.'+[5,12][k],[G,R][k])+arr(125,48+74*k,183,48+74*k,[G,R][k])+circ(203,48+74*k,13,[G,R][k])+tx(203,53+74*k,k+1,14,W)+strips(225,40+74*k,84,2,[G,R][k]))+foot('每条结论都能找到原页',182)
 case 3: case 11:return pair(i===3?'推车遇到台阶':'只匹配「推车」',i===3?'东门缓坡可通行':'匹配通行需求',j=>
  (i===11&&!j?rect(-65,-48,127,98,W,7)+tx(0,-21,'推车租借',15)+line(-37,-15,-6,-15,R,3):path(j?'M-70 42H-43L43 5H70V60H-70Z':'M-70 42H-13V23H12V5H70V60H-70Z',M,K,2))+
  at(j?-18:-38,j?-2:7,group(path('M-28 -5H24Q22 19 0 19Q-20 19 -28 -5M-16 -5Q-15 -28 8 -28V-5Z',O,K,2)+path('M-24 0L-32 -12H-39','none',K,3)+circ(-13,25,7,W,K,3)+circ(14,25,7,W,K,3),j?'transform="rotate(-22)"':''),.92)+
  (j?arr(6,-26,42,-42,G,3)+check(54,-48):cross(47,0)))
 case 4:return many(3,j=>{const y=44+52*j;return rect(34,y-21,292,42,W,6)+rect(39,y-17,50,34,j===1?K:D,5)+
 (j===2?waves(45,y,10,K):j===1?at(62,y,path('M-6 -10L9 0L-6 10Z',W)):strips(47,y-6,35,2,K))+
 tx(148,y+5,['拟加字幕','实机演示','拟加配音'][j],14)+arr(200,y,230,y,G)+(j===1?check(251,y):dial(251,y,11))+tx(291,y+5,j===1?'已实现':'计划',13)})
 case 5:return rect(35,24,186,144,W,9)+strips(58,38,110,2)+rect(47,69,161,46,'#f6dfbb',4)+path('M61 76H55V108H61M193 76H199V108H193','none',R,3)+tx(128,97,'展览  12 月 8 日')+strips(58,130,130,2,M)+arr(213,92,256,92)+calendarIcon(295,92,'8')+tx(295,140,'12 月')
 case 6:return rect(31,18,142,157,W,6)+many(4,k=>{const a=[0,1,2,2][k];return rect(42+18*a,34+34*k,112-22*a,14,[K,G,O][a],2)+strips(42+18*a,54+34*k,81-17*a,1,M)})+path('M211 43V80H252V146H295M252 113H295','none',G,2)+many(4,j=>{const x=[211,252,295,295][j];return circ(x,43+34*j,14,[K,G,O,O][j])+tx(x,48+34*j,['#','##','###','###'][j],10,j<2?W:K,650)})
 case 7:return many(2,j=>{const y=61+72*j;return rect(30,y-28,301,56,W,5)+tx(65,y+5,j?'价格':'重量')+tx(138,y+5,j?'—':'89 g',17)+line(97,y-20,97,y+20,M)+line(177,y-20,177,y+20,M)+(j?rect(204,y-18,30,36,'none',2,G,1.4,'stroke-dasharray="3 3"')+dial(289,y,13):doc(219,y,.47)+check(289,y))})+many(4,j=>tx([65,138,219,289][j],22,['字段','值','来源','状态'][j],12))
 case 8:return pair('数字和单位混放','分栏校验',j=>rect(-69,-45,138,94,W,8)+(j?line(5,-45,5,49,M,2)+tx(-32,-19,'数值',13,G)+tx(36,-19,'单位',13,G)+tx(-32,19,'89',26)+tx(36,19,'g',26)+check(51,44):tx(0,-19,'数值',13,G)+tx(-8,19,'89',26)+tx(13,19,'g',26,R)+cross(51,44)))
 case 9:return many(3,j=>emblem(j,90+90*j,34,[R,B,G][j])+tx(90+90*j,14,['日期','产品','对手'][j],12)+arr(90+90*j,52,90+90*j,74,G))+rect(47,82,266,77,K,7)+many(3,j=>emblem(j,90+90*j,105,W))+strips(73,130,217,2,M)+foot('换入新参数，保留核查步骤',181)
 case 10:return many(2,j=>{const y=65+66*j;return tx(50,y+5,'V'+(j+1),17)+check(115,y)+(j?check:cross)(195,y)+rect(237,y-9,87,18,W,3)+rect(237,y-9,j?87:43.5,18,j?G:O,3)})+tx(115,30,'800 克')+tx(195,30,'未公布')+tx(280,30,'得分')+foot('同样两题，对照两个版本')
 case 13:return many(2,j=>{const y=56+j*73;return rect(38,y-29,280,58,W,5)+tx(94,y+5,j?'A3 Pro':'A3',16,j?gray:K,650)+rect(146,y-13,99,26,'none',3,G,2)+rect(248,y-4,5,9,G)+rect(150,y-9,j?91:61,18,j?M:G,2)+tx(180,y+5,j?'12 h':'8 h',13,j?K:W,650)+(j?cross:check)(283,y)})+foot('先匹配型号，再看续航',182)
 case 12:return alpha(circ(136,89,69,G),.65)+alpha(circ(224,89,69,O),.72)+many(3,j=>doc(111+69*j,86,.66,W,['乙','甲','丙'][j],[G,R,B][j])+(j===1?check:cross)(111+69*j,130))+tx(117,49,'现行',13)+tx(243,49,'A 系',13)+foot('甲同时符合两个条件')
 case 14:return cam(56,93,.9)+many(3,k=>arr(100,93,156,42+52*k,G)+tx(263,47+52*k,['电池续航','单段时长','存储容量'][k]))+rect(169,33,36,18,'none',3,K,2)+rect(207,39,4,7,K)+rect(172,36,23,12,G)+dial(188,94,17)+path('M174 164V138L182 130H202V164Z',K)+many(4,k=>rect(183+k*4,134,2,9,O))
 case 15:case 16:return rect(44,23,103,147,W,4)+many(10,k=>rect(55,35+k*13,77-7*(k%3),6,i===16&&k===4?R:k<5?G:B,2))+many(2,j=>arr(151,63+j*69,189,49+j*87,G)+rect(196,16+j*87,118,75,W,5)+many(i===16&&j?6:5,k=>rect(209,25+j*87+10*k,89-7*(k%3),5,i===16&&(!j&&k===4||j&&!k)?R:j?B:G,1)))+(i===16?path('M304 68H324V114H304','none',R,2):'')
 case 19:return many(2,j=>{const y=56+j*71;return tx(46,y+5,j?'1080p':'4K')+rect(78,y-12,j?125:89,24,j?R:G,3)+tx(99+(j?125:89),y+5,j?125:89)+doc(279,y,.77,W,j?'p.5':'p.3')})+foot('连续拍摄时长相差 36 分钟',182)
 case 20:return parcel(59,90,1.15)+tx(59,148,'A17',16)+arr(100,90,133,90)+many(3,j=>at(181,56+25*j,path('M-36 0V24A36 10 0 0 0 36 24V0Z',M,K)+'<ellipse rx="36" ry="10" fill="'+W+'" stroke="'+K+'"/>'))+findIcon(186,90,1.04)+arr(226,90,247,90)+at(288,91,rect(-32,-19,40,33,G,3)+path('M8 14V-12H22L34 2V14Z',O)+circ(-19,15,7,K)+circ(21,15,7,K))+tx(288,148,'20:00 交运')
 }
}
