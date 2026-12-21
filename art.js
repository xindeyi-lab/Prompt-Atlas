const K='#213e3b',G='#578781',M='#a7c4b8',W='#fffbef',R='#d55d36',O='#edb071',B='#678da0',D='#b6cbd0',gray='#6a766f'
const backgrounds=['#efe9dc','#e0eae5','#deebe4','#e8ece1','#f4e9da','#f7e7d6','#e1e9eb','#f1e9d8','#e9e7dc','#e3eced','#efe3d5','#e3ece7','#f4e7d9','#e1ebea','#e9e8db']
const dots=[R,G,G,G,G,R,B,O,O,B,R,G,R,G,K]
let uid=0,ref=''
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('')
function group(s,a=''){return `<g ${a}>${s}</g>`}
function at(x,y,s,z=1){return group(s,`transform="translate(${x} ${y}) scale(${z})"`)}
function alpha(s,a){return group(s,'opacity="'+a+'"')}
function path(p,fill='none',line='none',w=1,more=''){return `<path d="${p}" fill="${fill}" stroke="${line}" stroke-width="${w}" ${more}/>`}
function rect(x,y,w,h,c='none',rx=0,l='none',sw=1,a=''){return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${rx}" stroke="${l}" stroke-width="${sw}" ${a}/>`}
function line(x,y,X,Y,col=K,w=1,dash=''){return path(`M${x} ${y} L${X} ${Y}`,'none',col,w,dash?'stroke-dasharray="'+dash+'"':'')}
function circ(x,y,r,c,l='none',sw=1){return `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${l}" stroke-width="${sw}"/>`}
function tx(x,y,v,sz=14,c=K,b=500,a='middle'){return `<text x="${x}" y="${y}" font-size="${sz}" fill="${c}" font-weight="${b}" text-anchor="${a}">${v}</text>`}
function arr(x,y,X,Y,c=R,w=1.7,d=''){return line(x,y,X,Y,c,w,d)+at(X,Y,group(path('M-7 -4L1 0 -7 4Z',c),'transform="rotate('+Math.atan2(Y-y,X-x)*180/Math.PI+')"'))}
function anim(s,type,to,dur=3){return group(s+`<animateTransform attributeName="transform" type="${type}" values="${to}" dur="${dur}s" repeatCount="indefinite"/>`)}
function fade(s,vals='1;.1;1',dur=3){return group(s+`<animate attributeName="opacity" values="${vals}" dur="${dur}s" repeatCount="indefinite"/>`)}
function check(x,y,c=G){return circ(x,y,10,c)+path(`M${x-5} ${y}l3 3 7 -7`,'none',W,2)}
function cross(x,y){return circ(x,y,10,R)+path(`M${x-4} ${y-4}l8 8m0 -8l-8 8`,'none',W,2)}
function chip(x,y,w,t,bg=W,c=K){return rect(x-w/2,y-15,w,30,bg,6)+tx(x,y+5,t,14,c,600)}
function measure(x,X,y,t){return line(x,y,X,y,R,1.4)+[x,X].map(u=>line(u,y-5,u,y+5,R,1.5)).join('')+tx((x+X)/2,y-7,t,14,R,650)}
function pine(x,y,h=40,c=K){
 return at(x,y,line(0,-1,0,-48,c,1.8)+many(10,i=>{let u=4+i*1.25,v=-52+i*4
 return path(`M0 ${v}l${-u*.53} ${u*.73}l${u*.16} -1l${-u*.39} ${u*.27}l${u*.8} -2l${u*.74} 2l${-u*.44} -4l${u*.26} 1Z`,c)}),h/52)
}
function landscape(x,y,w=278,h=141,sun=R){
 const hills=`M0 84L12 81 33 61 45 65 64 47 76 50 87 41 119 69 146 56 176 80 198 64 220 68 261 43 280 55V140H0Z`
 let scene=rect(0,0,280,140,'#f8f0dc')+circ(188,45,23,sun)+path(hills,'#bdd0c3')+path('M0 86L23 74 44 77 65 60 100 83 124 74 152 84 177 79 197 82 227 68 241 73 271 49 280 52V110H0Z','#86a69c')+path('M0 94L16 75 37 84 65 75 80 85 119 97 196 91 218 81 239 82 280 60V111H0Z',G)
 scene+=rect(0,97,280,43,'#c6d5c8')+many(56,i=>line(i*47%280,98+i*13%42,i*47%280+Math.min(280-(i*47%280),5+i%23),98+i*13%42,i%3?W:M,.65))
 scene+=path('M0 95Q34 108 75 109T156 127L108 132 155 140H0Z','#365d54')+path('M280 88L229 105 255 107 210 117 280 115Z','#345950')
 scene+=many(44,i=>pine(i*19%100,112+i%7,(i*29%60+12)*(1-(i*19%100)/145),'#274740'))+many(12,i=>pine(246+i*3,104-i%5,11+i*19%23,'#284c46'))
 scene+=path('M159 117h18l-4 3h-11z',K)+line(167,116,167,96,K,1)+path('M166 97v18h-8z',W)
 scene+=many(3,i=>at(115+i*13,25+i%2*10,path('M-4 -2Q-1 -2 0 0Q2 -3 5 -3','none',K,1)))
 return at(x,y,group(scene,`transform="scale(${w/280} ${h/140})"`))
}
function doc(x,y,s=1,c=W,t='',accent=R){
 return at(x,y,rect(-33,-39,66,82,c,4,K,1.4)+rect(-23,-28,20,6,accent,1)+many(4,i=>line(-22,-11+i*10,21-(i%3)*5,-11+i*10,i===2?accent:G,i===2?3:1.6))+tx(0,34,t,11),s)
}
function cam(x,y,z=1){
 let s=path('M-47 -13h13l5 -10h18l5 10h20v35h-61Z',K,K,1.5)+rect(-43,-7,53,24,'#46635d',2)+rect(-42,-18,8,5,K,1)+rect(-26,-20,11,6,'#849991',1)+rect(-43,-9,10,25,K,2)+circleCam()+path('M-13 25l-19 25m19 -25l18 25m-18 -25v25','none',K,2.5)+rect(-24,21,22,7,K,1)
 function circleCam(){return circ(-20,4,10,K,W,1)+circ(-20,4,6,G)+circ(-22,1,2,W)+rect(8,-12,24,33,K,2)+many(6,i=>line(11+3*i,-10,11+3*i,19,'#a4b9ad',1))+rect(29,-14,6,37,K,2)+rect(30,-11,2,31,R)+circ(-37,-3,2,R)}
 return at(x,y,s,z)
}
function desk(x,y,z=1,mood=0,seat=true){
 let sun=mood===1,wood=sun?'#c68153':'#bf8058'
 let a=rect(0,0,280,142,sun?'#f6d5a1':'#ece6d5')+rect(0,119,280,23,'#d6b993')
 a+=landscape(152,0,116,82,sun?'#dc5831':O)+rect(152,0,116,82,'none',1,W,5)+line(207,0,207,82,W,4)+line(152,38,268,38,W,3)
 a+=path('M153 81L60 139H183L268 81Z',sun?'#fff2bb':'#fff9de')+line(208,81,117,140,'#caad8a',3)
 a+=rect(59,87,167,7,wood,1,K)+rect(66,94,5,40,K)+rect(211,94,5,40,K)+path('M146 87l-23 -3 5 -4 18 2 20 -3 7 6Z',W,K)
 a+=path('M79 85h23m-12 0l-14 -25 21 -15','none',K,2.8)+path('M97 39q10 -3 13 7l-20 9Z',K)+rect(176,71,12,15,'#638a7b',2)+path('M182 72q-21 -19 -6 -14l6 9q6 -16 12 -13q2 8 -12 18',G)
 if(seat)a+=rect(110,77,44,31,seat===2?G:'#c99062',8,K,1.5)+rect(107,111,50,6,wood,2,K)+many(2,i=>line(114+36*i,105,110+44*i,140,K,3))
 if(mood===2)a+=rect(9,22,40,98,'#b39270',0,K)+many(4,i=>many(5,j=>rect(12+7*j,25+i*24,6,17+j%3*2,[K,G,W,O,R][(j+i)%5]))+line(10,46+i*24,49,46+i*24,K,2))
 return at(x,y,a,z)
}
const focusBlur=(s,n)=>group(s,'filter="url(#'+ref+'blur'+n+')"')
function chair(x,y,c=O,z=1){return at(x,y,path('M-20 10L-25 42M20 10L25 42M-16 10V38M16 10V38','none',K,3)+rect(-24,-37,48,42,c,12,K,1.5)+rect(-30,0,60,15,c,6,K,1.5)+line(-18,-12,18,-12,K,.7),z)}
function paperList(title,rows,ix=0){
 return rect(51,28,278,148,'#183b3414',10)+rect(46,23,278,148,W,10,K,1.1)+tx(66,50,title,15,K,650,'start')+line(65,61,303,61,M)+rows.map((s,j)=>rect(59,67+j*31,252,30,j===ix?'#f4ddc8':'none',4)+tx(70,87+j*31,s,13,j===ix?'#a13a20':K,j===ix?650:450,'start')).join('')
}
function trip(t,labels,hot=1){
 return tx(180,40,t,16,K,650)+labels.map((s,i)=>{const x=72+108*i;return rect(x-46,67,92,74,i===hot?K:W,7)+tx(x,92,'0'+(i+1),11,i===hot?O:G,600)+tx(x,120,s,14,i===hot?W:K,600)+(i<2?arr(x+47,104,x+59,104,R,1.4):'')}).join('')+line(30,158,330,158,G,.7,'2 4')
}
function bars(t,l,values,colors,unit='',scale=1){
 let h=values.length>3?28:34;return tx(180,35,t,15,K,650)+values.map((v,i)=>tx(82,67+h*i,l[i],13,K,500,'end')+rect(94,54+h*i,178,16,'#ffffff9c',3)+rect(94,54+h*i,178*v/scale,16,colors[i]||G,3)+tx(281,67+h*i,v+unit,13,K,650,'start')).join('')
}
function timeline(j){
 const a=[0,164,181,208,146,156,176,184,165,184,174][j],b=[0,326,181,146,208,326,176,184,165,184,225][j]
 let s=tx(40,79,'画面',13)+tx(40,132,'声音',13)
 function film(x,y,w,c){return rect(x,y,w,41,c,3)+many(Math.floor(w/10),i=>rect(x+3+i*10,y+3,5,3,W,1)+rect(x+3+i*10,y+35,5,3,W,1))}
 s+=film(65,53,a-66,G)+film(a+1,53,326-a,R)+tx((65+a)/2,79,'A',16,W,700)+tx((a+327)/2,79,'B',16,W,700)
 s+=rect(65,109,b-65,35,G,3)+rect(b+1,109,326-b,35,R,3)+many(85,i=>{let q=3+Math.abs(Math.sin(i*7)*Math.cos(i*.37))*11;return line(69+i*3,126-q,69+i*3,126+q,W,1.4)})
 if(j===1||j===5)return s+line(a,42,a,99,K,1.8)+tx(194,30,j===1?'主声轨不间断':'听到谈话，看到反应',14,K,650)+tx(192,169,j===1?'连续讲解':'发言者声音',13,G,600); s+=line(a,42,a,101,K,2)+line(a,101,b,101,K,2)+line(b,101,b,155,K,2)+tx(195,30,['','主声轨不间断','同一时刻切换','声音提前进入','上一段声音延续','听到谈话，看到反应','','','','',''][j],14,K,650)
 if(a!==b)s+=arr(a,162,b,162,K)
 return s
}
