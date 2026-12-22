// Tide records, letter anatomy, knitting, chess and collection metadata.
// Small illustrations follow the first example in each 2026-12-22 card.
function dayVisual(d){
 const i=d.id-251
 const thin=(s,c=K,w=2)=>path(s,'none',c,w)
 const note=(s,x=180,y=174,c=K,size=14)=>tx(x,y,s,size,c,600)
 const dot=(x,y,c=R,r=5)=>circ(x,y,r,c,W,1.4)
 const vdim=(x,y,b,c=R)=>line(x,y,x,b,c,1.8)+line(x-5,y,x+5,y,c,1.8)+line(x-5,b,x+5,b,c,1.8)
 const tick=(x,y,X,Y,c=G)=>line(x,y,X,Y,c,1.2,'4 4')
 const oval=(x,y,rx,ry,c,l='none',w=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" stroke="${l}" stroke-width="${w}"/>`
 const duo=(a,b,u,v)=>at(96,90,a)+at(264,90,b)+note(u,96)+note(v,264)
 const aqua='#bad8d5'
 const globe=(x,y,r)=>at(x,y,circ(0,0,22,B,K,1)+path('M-20 -7Q-11 -21 2 -20L5 -12L-6 -8L-2 -1L-13 2Z M-11 4L-1 1L6 8L-2 18L-7 12Z M21 -2L14 -6L11 9L16 13Q22 6 21 -2Z',M),r/22)
 const sun=(x,y)=>at(x,y,circ(0,0,18,O)+many(12,n=>group(line(0,21,0,25,R,1.7),`transform="rotate(${30*n})"`)))
 // Horizontal space is elapsed time; crest and trough levels are drawn to scale.
 const tide=(p,b=147)=>path(p+` L316 ${b} H44Z`,aqua)+thin(p,K,2.9)+line(44,b,316,b,G)
 if(i===0)return tide('M44 90Q57 40 89 40C150 40 161 124 222 124Q268 124 316 65')+
  tick(89,40,276,40)+tick(222,124,276,124)+dot(89,40)+dot(222,124)+vdim(276,40,124)+note('2.8 m',89,28)+note('0.4 m',215,112)+note('2.4 m',304,87,R)+note('相邻峰谷的高度差')
 if(i===1)return tide('M44 100Q60 37 94 37C124 37 128 135 165 135S200 72 237 72Q272 72 316 117')+
  tick(94,37,237,37)+dot(94,37)+dot(237,72)+vdim(237,37,72)+note('3 m',94,25)+note('2 m',266,70)+note('1 m',204,60,R)+note('同一太阴日的两次高潮')
 if(i===2){
  const moon=(x,y,c)=>circ(x,y,10,c,K,1)+path(`M${x} ${y-10}a10 10 0 0 0 0 20Z`,O)
  return alpha(circ(118,95,62,'none',G,1.3),.65)+globe(118,95,33)+tick(118,95,247,95)+line(118,95,244,65,R,1.6)+
   moon(248,95,M)+moon(244,65,W)+arr(272,93,268,66,R,2.2)+thin('M165 95Q165 88 163.7 84',R,3)+
   thin('M145 72A36 36 0 1 0 151 108',K,1.8)+arr(145,119,151,108,K,2)+note('约 50 分',285,43,R,13)+note('地球多转一小段  ·  约 24 时 50 分')
 }
 if(i>=3&&i<=5){
  const levels=[[3,1],[3,1,3,1],[3.1,.2,2,.9]][i-3]
  const pts=levels.map((v,k)=>[44+272*(k+.5)/levels.length,147-34*v])
  const w=272/levels.length
  let p=`M44 84 Q${44+w*.2} ${pts[0][1]} ${pts[0].join(' ')}`
  for(let k=1;k<pts.length;k++){
   const [x,y]=pts[k]
   p+=` C${x-.56*w} ${pts[k-1][1]} ${x-.44*w} ${y} ${x} ${y}`
  }
  p+=` Q${316-w*.2} ${pts[pts.length-1][1]} 316 84`
  return tide(p,i===5?157:145)+pts.map(([x,y],k)=>dot(x,y,k%2?G:R)+note(i===3?(k?'低潮':'高潮'):levels[k]+' m',x,y+(k%2&&i===4?21:-11),K,13)).join('')+
   note(['一个太阴日  ·  一高一低','两峰等高  ·  两谷等低','两峰相差 1.1 米'][i-3],180,179)
 }
 if(i===6||i===7){
  const big=i===6
  let x=big?194:151,y=big?88:105
  const moon=(X,Y,phase)=>circ(X,Y,12,W,K,1.3)+(phase===0?circ(X,Y,11.8,K):phase===2?path(`M${X} ${Y-12}a12 12 0 0 1 0 24Z`,K):'')
  const diagram=sun(54,y)+tick(78,y,big?293:x,y)+
   (big?moon(113,y,0)+moon(275,y,1):tick(x,32,x,y)+moon(x,32,2)+thin('M131 105 V85 H151',R))+
   oval(x,y,big?52:33,30,aqua,G,1.3)+globe(x,y,23)
  if(big)return diagram+note('朔',113,61)+note('望',275,61)+note('两种月位  ·  引潮作用加强')
  return diagram+tick(219,41,310,41)+tick(219,137,310,137)+rect(218,60,93,58,aqua,2)+
   line(218,60,311,60,K,2)+line(218,118,311,118,K,2)+arr(228,41,228,58)+arr(228,137,228,120)+
   note('2.6 m',270,79)+note('1.4 m',270,110)+note('日月方向成直角  ·  潮差缩至 1.2 米')
 }
 if(i===8)return duo(
  rect(-65,-11,130,56,aqua)+line(-65,-11,65,-11,G,3)+tick(-65,23,65,23)+arr(15,19,15,-44,R,3)+path('M-66 -36H-48L-26 33L-7 45H-66Z',K),
  rect(-62,-48,124,99,aqua,7)+path('M-62 -48H58L22 -28Q-40 -39 -32 0Q-37 33 11 28L54 51H-62Z',G)+arr(49,0,-19,0,R,3)+arr(-40,-3,-40,-31,W,1.5)+note('北',-40,14,W,11),
  '剖面  ·  水位上升','平面  ·  向西入湾')
 if(i===9)return line(40,92,314,92,G,1.5)+path('M65 37L180 90.9L295 136L295 92H65Z',aqua)+
  thin('M65 37L180 90.9L295 136',K,3)+dot(65,37,G)+dot(295,136,G)+circ(180,90.9,14,'none',R,1.6)+dot(180,90.9)+
  note('+0.5',65,25)+note('+0.01',180,64,R)+note('−0.4',295,157)+note('0',30,96,G,12)+note('接近零时转向  ·  米/秒')

 // The lettering is outlined so that font substitution cannot shift a guide.
 if(i>=10&&i<20){
  const H=()=>path('M0 0H15V41H54V0H69V100H54V55H15V100H0Z',K)
  const E=path('M0 0H62V13H15V41H56V54H15V87H62V100H0Z',K)
  const p=path('M0 -70H14V-61C34 -86 68 -68 68 -35C68 -2 38 13 14 -9V30H0Z M14 -35C14 -65 53 -68 53 -35C53 -3 14 -6 14 -35Z',K,'none',1,'fill-rule="evenodd"')
  const X=(x,y,h)=>at(x,y-h,path('M0 0H17L34 24L51 0H68L43 35L68 70H50L34 47L17 70H0L25 35Z',K),h/70)
  const base=(y,x=37,b=323)=>line(x,y,b,y,R,2)
  if(i===10)return at(61,20,H())+at(148,20,E)+at(228,120,p)+base(120)+
   many(31,k=>line(43+9*k,120,43+9*k,k%5?125:130,R,1))+note('平底对齐  ·  p 的竖笔下伸',180,178)
  if(i===11)return X(61,136,81)+X(200,136,99)+base(136)+tick(48,55,164,55)+tick(183,37,315,37)+
   vdim(153,55,136,G)+vdim(307,37,136,G)+note('甲  ·  9 px',100)+note('乙  ·  11 px',250)
  if(i===12)return at(67,35,H())+rect(193,35,100,100,G,14)+circ(243,85,28,W)+
   path('M236 71L256 85L236 99Z',G)+tick(48,35,310,35)+base(135,48,310)+vdim(165,35,135)+note('上沿与基线齐平  ·  28 px')
  if(i===13)return X(78,139,70)+at(192,139,path('M0 0V-70H15V-60C35 -83 65 -71 65 -40V0H50V-40C50 -64 15 -62 15 -35V0Z',K)+rect(0,-109,15,39,R))+
   tick(57,69,287,69)+line(57,139,287,139,G)+vdim(234,30,69)+note('升部',268,53,R)+note('小写 x 顶部以上')
  if(i===14)return at(105,108,p,1.2)+rect(105,108,16.8,36,R)+line(60,108,263,108,G,1.6)+tick(60,132,253,132)+
   base(144,84,231)+vdim(236,108,144)+note('6 mm',268,131)+note('裁线',72,125,G,12)+arr(199,130,199,144,R,2)+note('向下补足 2 毫米')
  if(i===15){
   const stamp=large=>at(-35,-53,path('M0 0H36C72 0 79 36 57 49C87 60 74 105 38 105H0Z',K)+
    many(2,k=>path(large?`M16 ${14+43*k}h20c23 0 23 ${27+6*k} 0 ${27+6*k}H16Z`:`M24 ${22+43*k}h11c9 0 9 ${11+4*k} 0 ${11+4*k}H24Z`,large?W:O)))
   return duo(stamp(false),stamp(true),'内白拥挤','放大两个字腔')+arr(154,90,205,90)
  }
  if(i===16){
   const c=a=>{let x=42*Math.cos(a),y=42*Math.sin(a)
    return group(thin(`M${x} ${y} A42 42 0 1 1 ${x} ${-y}`,K,15),'stroke-linecap="butt"')+vdim(60,-y+4,y-4)}
   return duo(c(.22),c(.68),'开口窄','缩回两端')+arr(154,90,198,90)
  }
  if(i===17)return duo(at(-35,-50,H()+many(2,k=>many(2,j=>rect(-10+j*54,k*92,35,8,R,1)))),at(-35,-50,H()),'甲  ·  有衬线','乙  ·  无衬线')
  if(i===18){
   const A=y=>path('M-49 52L-8 -52H8L49 52H32L0 -33L-32 52Z',K)+rect(-.377*(y+33)-4,y,.754*(y+33)+8,11,R)
   return duo(A(17),A(-5),'横画较低','上移后变短')+arr(177,117,177,78)
  }
  return at(64,37,H())+oval(222,87,46,51.43,K)+oval(222,87,30,38,'var(--bg)')+
   tick(41,37,295,37)+tick(41,137,295,137)+arr(260,14,232,34,R,2)+arr(260,159,232,140,R,2)+
   note('710',285,20,R,13)+note('−10',287,165,R,13)+note('平顶 700  ·  圆形 720',156)
 }

 // Knit columns use open V's. Reverse stitches carry a horizontal ridge.
 if(i>=20&&i<30){
  const yarn=(s,c=G,w=4)=>thin(s,c,w)+alpha(group(thin(s,W,w*.21),'transform="translate(-.35 -.6)"'),.52)
  const knit=(x,y,c=G,z=1)=>at(x,y,yarn('M-3.4 -4Q-4 1 0 4Q3 2 3.4 -4',c,3.6),z)
  const purl=(x,y,c=G,z=1)=>at(x,y,yarn('M-4 2Q0 -2 4 2',c,4.8),z)
  const span=(x,b,y,v)=>line(x,y,b,y,G,1.4)+[x,b].map(a=>line(a,y-4,a,y+4,G,1.4)).join('')+note(v,(x+b)/2,y-8,K,13)
  const loop=(x,y,c=G,z=1)=>at(x,y,yarn('M4 16C-20 -20 20 -20 -4 16',c,3.8),z)
  const needle=(x,y,len)=>at(x,y,rect(0,-4,len-5,8,'#c68d56',4)+path(`M${len-10} -4L${len+5} 0L${len-10} 4Z`,'#c68d56')+circ(0,0,7,'#925c38')+line(5,-2,len-7,-2,O))
  if(i===20)return span(45,225,45,'10 厘米 · 20 针')+span(225,315,45,'5 厘米')+
   many(30,k=>many(8,r=>knit(49.5+9*k,63+r*9,k<20?(k%5?G:K):R,.84)))+tick(225,49,225,137)+measure(45,315,162,'15 厘米 · 30 针')
  if(i===21)return needle(34,80,286)+
   many(24,k=>at(53+k*10.6,80,yarn('M-4 12C-7 -19 7 -19 4 12Q1 19 6 23',k?G:R,4.6)))+
   yarn('M49 92Q71 99 53 106Q41 109 57 116Q78 130 66 140',R,4.5)+
   line(63,103,303,103,G,3)+arr(47,46,52,66)+note('活结',47,37,R,13)+span(60,303,54,'再加 23 针')+note('棒针上共 24 针')
  if(i===22)return span(36,60,49,'2')+span(60,300,49,'4 针 × 5 组')+span(300,324,49,'2')+
   many(5,k=>rect(60+48*k,57,48,78,k%2?W:'#ccded3',5))+
   many(24,k=>many(6,r=>{
    const x=42+12*k,y=66+r*12
    if(k<2||k>21)return knit(x,y,B)
    return (k-2)%4===0?knit(x,y,R):purl(x,y,K)
   }))+many(5,k=>note(k+1,84+48*k,151,G,12))+note('中间每组  ·  1 下 3 上',180,178)
  if(i===23)return many(4,k=>{
    let y=132-26*k
    return note(k+1,47,y+5,G)+many(8,j=>knit(89+25*j,y,k%2?G:K,2.25))+
     arr(k%2?284:317,y,k%2?317:284,y,k%2?G:R,2)
   })+note('正面纹理  ·  逐行向上')
  if(i===24){
   const ridges=()=>at(-63,-46,many(5,r=>line(4,19*r+5,120,19*r+5,G,8)+many(9,k=>purl(6+13*k,19*r+5,K,1.19)+purl(12+13*k,19*r+12,G,1.16))))
   return duo(ridges(),ridges(),'正面横棱','反面横棱')+thin('M156 94Q180 47 201 87',R,1.8)+arr(196,79,201,88)
  }
  if(i===25)return many(11,j=>rect(48+j*24,45,24,94,j%2?M:W,4)+
   many(2,k=>many(8,r=>(j%2?purl:knit)(54+j*24+12*k,54+r*11,j%2?G:K,1.01))))+
   span(48,288,38,'4 针 × 5 组')+span(288,312,38,'2')+note('22 针  ·  两端各 2 下')
  if(i===26){
   const holes=[3,9,15,21]
   const base=many(24,k=>many(8,r=>{
    const near=holes.find(j=>Math.abs(k-j)<=1),x=53.5+k*11,y=134-r*12
    if(near!==undefined&&(r===3||r===4)){
     if(k===near)return ''
     return knit(x+(k-near)*2,y,G,.86)
    }
    return knit(x,y,G,.94)
   }))
   return base+holes.map(j=>oval(53.5+j*11,92,7.8,10,W,R,2.3)).join('')+note('4 组绕线与并针   ·   仍为 24 针')
  }
  const drawLoop=(x,y,c,z=1)=>loop(x,y,c,z)+circ(x,y+z*17,z*2.1,c)
  if(i===27)return duo(needle(-60,0,111)+drawLoop(0,0,K,2.7),needle(-60,-27,111)+drawLoop(0,14,K,2.1)+
   drawLoop(-17,-26,G,2.35)+drawLoop(17,-26,R,2.35)+yarn('M-19 10Q-2 3 17 10',G,5),'同一旧圈','前后各织 1 针')+arr(161,85,196,85,R,2.3)
  if(i===28)return duo(
   needle(-60,-6,111)+drawLoop(-19,-6,G,2.5)+drawLoop(19,-6,G,2.5),
   at(0,19,knit(25,12,G,2.6)+knit(-16,12,G,2.6)+yarn('M-16 10L17 -22M24 10L17 -22',R,10)+
    drawLoop(17,-50,K,2.3))+arr(-43,20,-5,-18,R,2),
   '两针并织','右倾  ·  减 1 针')+arr(158,90,196,90,R,2.4)
  return duo(needle(-60,-5,111)+many(3,k=>drawLoop(-32+32*k,-5,k===1?R:G,2.3)),
   many(3,k=>knit(-36+36*k,33,k===1?R:G,2.7))+yarn('M-36 28L-4 -2M36 28L4 -2',G,9)+
    yarn('M-7 -8Q-10 20 0 30Q10 20 7 -8',R,10)+drawLoop(0,-34,K,2.35),
   '中间针居中','三针收为一针')+arr(158,90,196,90,R,2.4)
 }

 // Chessboards are viewed from White's side. Every piece is a vector outline.
 if(i>=30&&i<40){
  const piece=(type,x,y,size,black=false)=>{
   const fill=black?K:W,stroke=black?'#102825':K
   const body=s=>path(s,fill,stroke,1.25)
   const foot=body('M-6 5Q-8 6 -8 8H8Q8 6 6 5Z')
   const crown=type==='K'?body('M-6 5Q-3 2 -5 -1C-10 -8 -3 -7 0 -4C4 -8 10 -7 5 -1Q3 2 6 5Z')+thin('M0 -9V-4M-2 -7H2',stroke,1.7)
    :type==='Q'?body('M-6 5L-8 -5L-4 -1L0 -8L4 -1L8 -5L6 5Z')+many(3,k=>circ(k*8-8,k===1?-7.5:-5,1.45,fill,stroke))
    :type==='N'?body('M-5 5Q-1 1 0 -2L-6 1L-8 -1L-4 -7L-4 -9L-1 -8Q8 -9 6 5Z')+circ(-3.1,-5.1,1,black?W:K)
    :type==='R'?body('M-6 5V-3H-8V-8H-4V-5H-2V-8H2V-5H4V-8H8V-3H6V5Z')
    :type==='B'?body('M-6 5L-3 1Q-8 -3 0 -9Q8 -3 3 1L6 5Z')+thin('M-1 -2L3 -6',black?W:K,1.4)
    :body('M-6 5Q-2 2 -2 -1A4 4 0 1 1 2 -1Q2 2 6 5Z')
   return at(x,y,crown+foot,size/21)
  }
  const board=(cx,cy,u,v,step,file,rank)=>{
   let rows='',cols='',s=''
   const f=file.charCodeAt(0)-97,x=cx-step*u/2,y=cy+step*v/2
   const center=coord=>[x+step*(coord.charCodeAt(0)-97-f+.5),y-step*(Number(coord[1])-rank+.5)]
   for(let a=0;a<u;a++){
    cols+=note(String.fromCharCode(97+f+a),x+step*(a+.5),y+16,K,12)
    for(let b=0;b<v;b++){
     if(!a)rows+=note(rank+b,x-13,y-step*(b+.5)+4,K,12)
     s+=rect(x+a*step,y-step*(b+1),step,step,(a+b+rank+f)%2?M:W)
    }
   }
   const atSquare=(c,marker)=>at(...center(c),marker)
   const put=(type,c,black=false)=>atSquare(c,piece(type,0,0,step*.95,black))
   const mark=(c,col=O)=>atSquare(c,rect(-step/2,-step/2,step,step,col))
   const spot=(c,col=R)=>atSquare(c,dot(0,0,col,step*.115))
   const route=(a,b,col=R,dash='')=>{
    let [x1,y1]=center(a),[x2,y2]=center(b)
    let t=Math.atan2(y2-y1,x2-x1),l=step*.37
    return arr(x1+l*Math.cos(t),y1+l*Math.sin(t),x2-.6*l*Math.cos(t),y2-.6*l*Math.sin(t),col,2.6,dash)
   }
   return {grid:s+rect(x,y-v*step,u*step,v*step,'none',0,G,1.25)+rows+cols,put,mark,spot,route}
  }
  const keyPiece=(kind,t,cap,x=264,black=false)=>piece(kind,x,71,54,black)+note(t,x,124,K,21)+note(cap,x,150,G,13)
  if(i===30){
   const a=board(113,90,4,4,37,'a',1)
   return a.grid+a.mark('c3')+many(4,k=>a.put('RNBQ'[k],'abcd'[k]+'1')+a.put('P','abcd'[k]+'2'))+
    a.route('b1','c3')+keyPiece('N','Nc3','白马落在 c3')
  }
  if(i===31){
   const a=board(116,95,5,3,31,'b',1)
   return a.grid+a.mark('d2')+a.put('N','b1')+a.put('N','f1')+a.route('f1','d2',G,'4 4')+a.route('b1','d2')+
    keyPiece('N','Nbd2','从 b 线出发',270)
  }
  if(i===32){
   const a=board(114,90,6,6,24,'c',1)
   return a.grid+['c1','d2','e3','f4','g5','h6'].map(c=>a.mark(c,O)).join('')+a.put('B','c1')+a.route('c1','h6',K)+
    ['d2','e3','f4','g5'].map(c=>a.spot(c)).join('')+keyPiece('B','c1 → h6','同色相连',270)
  }
  if(i===33){
   const a=board(93,87,4,1,30,'e',1),b=board(272,87,4,1,30,'e',1)
   return a.grid+a.put('K','e1')+a.put('R','h1')+b.grid+b.mark('g1')+b.put('K','g1')+b.put('R','f1')+
    thin('M48 66Q78 16 108 66',R,2)+arr(99,53,108,66)+arr(161,87,188,87,K,2)+note('王向右移两格',93,155)+note('车停在 f1',272,155)
  }
  if(i===34){
   const a=board(93,87,3,3,34,'a',5),b=board(269,87,3,3,34,'a',5)
   return a.grid+a.put('P','b5',true)+a.put('P','c5')+a.route('b7','b5',K,'4 4')+a.route('c5','b6',R)+arr(160,87,198,87,K,2)+
    b.grid+b.mark('b6')+b.put('P','b6')+cross(269,121)+note('黑兵刚到 b5',93,177)+note('白兵落在 b6',269,177)
  }
  if(i===35){
   const a=board(77,85,1,2,52,'a',7)
   return a.grid+a.mark('a8')+a.put('P','a7')+a.route('a7','a8')+
    many(4,j=>{let x=200+(j%2)*68,y=64+52*Math.floor(j/2)
     return rect(x-22,y-22,44,44,j===0?O:M,6)+piece('QRBN'[j],x,y,38)
    })+arr(123,86,157,86,K,2)+note('到达底线后任选一种')
  }
  if(i===36){
   const a=board(114,89,8,8,19,'a',1)
   return a.grid+a.mark('e3')+a.put('K','a8',true)+a.put('R','e8',true)+a.put('B','c1')+a.put('K','e1')+
    a.route('e8','e1',R,'3 3')+a.route('c1','e3',K)+a.spot('e3',K)+keyPiece('B','Be3','挡住黑车的攻击',270)
  }
  if(i===37||i===38){
   const a=board(116,88,3,3,47,'f',6),mate=i===37
   return a.grid+a.mark('h8',mate?'#e79b78':W)+a.mark('g7',O)+a.put('K','h8',true)+a.put('K','f6')+a.put('Q',mate?'g7':'g6')+
    a.spot('g8')+a.spot('h7')+(mate?a.route('g7','h8'):a.spot('g7'))+
    keyPiece('K',mate?'受攻':'未受攻',mate?'无路可走 · 将死':'无路可走 · 逼和',267,true)
  }
  const a=board(114,89,8,8,19,'a',1)
  return a.grid+a.put('K','e1')+a.put('K','e8',true)+['d1','d2','e2','f2','f1'].map(c=>a.spot(c,G)).join('')+
   piece('K',240,81,41)+piece('K',289,81,41,true)+note('½ – ½',266,130,K,21)+note('只剩双王',266,155,G)
 }

 // Catalogue entries are grounded in the objects they describe.
 if(i>=40&&i<50){
  const treePrint=(x,y,z=1)=>at(x,y,rect(-48,-37,96,74,W,1,K,1)+rect(-41,-30,82,60,M,1)+
   circ(-17,-12,10,O)+path('M-41 14L-12 -3L41 18V30H-41Z',G)+pine(11,24,50,K)+pine(27,27,34,K)+pine(-3,21,26,K),z)
  const person=(x,y,c=G,z=1)=>at(x,y,circ(0,-8,11,c)+path('M-19 17C-19 -2 19 -2 19 17Z',c),z)
  const tape=(x,y,id)=>at(x,y,rect(-60,-38,120,76,K,6)+rect(-53,-32,106,49,W,4)+
   rect(-43,-12,86,22,G,11)+many(2,n=>circ(n?30:-30,-1,8,W)+circ(n?30:-30,-1,4,K))+
   rect(-13,-8,26,14,K,2)+path('M-44 37L-39 23H39L44 37Z',M)+note('雨夜',0,-17,K,12)+
   many(2,n=>circ(n?34:-34,31,3,K))+note(id,0,66))
  const mic=(x,y,z=1)=>at(x,y,rect(-12,-23,24,36,K,12)+thin('M-18 -4V2A18 18 0 0 0 18 2V-4M0 22V28M-10 28H10',K,3)+
   many(3,j=>line(-6,-14+j*6,6,-14+j*6,W,1)),z)
  const file=(x,y,z=1)=>at(x,y,rect(-29,-32,58,69,W,2,G,1.6)+
   rect(-20,-22,40,15,O)+many(4,r=>line(-20,r*7+2,r===3?8:20,r*7+2,G,2)),z)
  const book=(x,y,t,c=G)=>at(x,y,rect(-46,-58,91,116,K,4)+rect(-43,-57,86,112,W,2)+
   rect(-48,-61,89,111,c,3,K)+line(-39,-59,-39,49,K,2)+note(t,1,-37,W)+treePrint(1,5,.68))
  const dunes=(x,y,z)=>at(x,y,rect(-67,-44,134,88,'#b9d7d5',4)+circ(35,-20,12,W)+
   path('M-67 13Q-53 8 -35 -12Q-10 5 67 8V44H-67Z','#e3ac6e')+
   path('M-67 12Q-54 8 -35 -12Q-39 12 -13 19L-67 39Z','#c3794d')+
   path('M-67 34Q-8 20 25 -3Q45 16 67 19V44H-67Z','#f2ca8e')+
   path('M25 -3Q19 17 54 44H67V19Q45 16 25 -3Z','#ce884b'),z)
  if(i===40)return book(104,97,'树影')+file(250,88,1.56)+treePrint(250,69,.53)+rect(211,90,78,45,W)+note('城南树影',249,104,K,13)+
   rect(214,109,72,28,W)+note('树影',250,127,R,13)+arr(156,88,196,88)+note('封面',104)+note('一条记录',250)
  if(i===41)return tape(98,90,'T-0037')+tape(262,90,'T-0038')+many(2,j=>line(117+j*164,161,123+j*164,161,R,2))
  if(i===42)return duo(treePrint(0,1,1.15)+at(-50,35,group(rect(-4,-38,8,52,O,1,K)+path('M-4 14H4L0 25Z',K),'transform="rotate(28)"')),
   rect(-61,-43,122,89,W,4,K,1)+treePrint(-2,-4,.84)+cam(34,21,.5),'林青 · 版画','叶澄 · 照片')
  if(i===43)return person(59,90,K,1.18)+person(301,90,R,1.18)+
   rect(109,39,142,108,K,5)+landscape(115,47,130,75)+path('M173 69L194 81L173 93Z',W)+
   line(143,135,217,135,O,5)+arr(85,84,105,84,K)+thin('M276 89V135H236',R,2)+arr(242,135,228,135,R)+
   note('安然 · 导演',68,153)+note('文舟 · 校订',289,161)
  if(i===44)return dunes(127,97,1.2)+arr(64,43,131,43,G,1.9)+arr(110,60,183,60,G,1.9)+
   at(262,88,path('M-39 -2L-23 -28H44V26H-23Z',K)+circ(-23,-1,4,W)+note('沙丘',10,4,W,16))+
   thin('M175 114Q193 147 233 88',K,1.4)+note('讲座内容  ·  风与沙丘')
  if(i===45)return book(86,95,'游记')+dunes(245,94,1.08)+
   at(230,76,path('M0 15Q-17 -6 -17 -15A17 17 0 0 1 17 -15Q17 -6 0 15Z',R,W,1.5)+circ(0,-15,7,W))+
   arr(142,91,168,91,G,2)+note('北京 · 印刷',86)+note('敦煌 · 内容',245)
  if(i===46)return treePrint(93,68,.95)+mic(290,71,.96)+
   line(47,125,313,125,G,1.6)+line(55,125,132,125,R,7)+many(5,j=>dot(55+j*19.25,125,R,3.9))+
   thin('M187 132L196 118M194 132L203 118',K,2)+dot(290,125,K)+
   note('1982',55,150)+note('1986',132,150)+note('2025',290,150)+note('所述时期',94,175,R,13)+note('录制年份',290,175,G,13)
  if(i===47){
   const calendar=rect(39,39,157,122,W,6,K,1)+rect(39,39,157,31,K,5)+note('2025 年 3 月',117,60,W,14)+
    many(14,k=>{const v=k+2,x=57+k%7*20,y=96+Math.floor(k/7)*43
     return (v===9?circ(x,y-5,10,R):'')+note(v,x,y,v===9?W:[4,12].includes(v)?K:G,13)})
   return calendar+at(261,88,circ(0,0,20,R)+path('M-5 -9L10 0L-5 9Z',W)+
     thin('M-21 -23Q-43 0 -21 23M21 -23Q43 0 21 23M-29 -29Q-56 0 -29 29M29 -29Q56 0 29 29',G,2.6))+
    note('9 日上线',261,150)
  }
  if(i===48)return file(77,90,1.29)+arr(129,91,192,91,R,2.4)+book(250,95,'第 6 期',K)+
   note('单篇 A17',77)+note('整期 J06',250)
  return rect(37,56,122,73,W,7)+many(28,j=>{
   let h=5+20*Math.abs(Math.sin(j*.43)*Math.cos(j*1.3))
   return line(44+j*4,92-h,44+j*4,92+h,G,2.6)
  })+line(37,138,159,138,R,2.4)+dot(159,138,R,3.5)+
   many(3,j=>many(6,k=>rect(204+k*16,53+j*27,14,24,j===2?G:K,2)))+
   note('2 分 30 秒',98)+note('18 MB',250)
 }
 return ''
}
