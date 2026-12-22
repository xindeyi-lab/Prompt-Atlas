// Mesh examples use the first scenario of each card. Local geometry shares
// the atlas scales, with the two object origins at (95,88) and (265,88).
function meshVisual(index){
 const loop=(points,fill='none',stroke=K,w=1.5)=>path('M'+points.join('L')+'Z',fill,stroke,w)
 const wire=(points,stroke=K,w=1.5)=>path('M'+points.join('L'),'none',stroke,w)
 const series=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n))
 const nodes=(points,c=R)=>points.map(p=>circ(...p,3.5,c,W,1)).join('')
 const oval=(x,y,w,h,c,s='none',a=1)=>group(circ(0,0,w,c,s,a),'transform="translate('+x+' '+y+') scale(1 '+h/w+')"')
 switch(index){
 case 4:return pair('杯身剖线','绕轴一周，杯口等高',j=>{
   const section=[[42,-35],[42,-17],[40,10],[36,28],[28,42],[21,44],[0,44]]
   const meridian=t=>section.slice(0,-1).map(([x,y])=>[x*Math.sin(t),y+x*.26*Math.cos(t)])
   if(!j)return line(0,-57,0,58,G,1.5,'4 4')+tx(-10,-46,'Z',13)+
     oval(0,-35,42,11,'none',M,4)+wire(section,K,3)+nodes(section)+
     path('M-43 -28Q-2 -8 35 -25M23 -26L35 -25L30 -16','none',R,2.2)
   return loop([...meridian(-Math.PI/2),[-17,47],[0,50],[17,47],...meridian(Math.PI/2).reverse()],M,K,2)+
     many(5,k=>wire(meridian((k-2)*.47),G,1))+
     section.slice(1,-1).map(([r,y])=>wire(series(16,t=>[r*Math.cos(t*Math.PI),y+r*.26*Math.sin(t*Math.PI)]),G,1)).join('')+
     oval(0,-35,42,11,W,K,4)+oval(0,-35,36,7,G)+wire(section.slice(0,-1),R,2.4)
 })
 case 8:return pair('20 000 个三角面','约 5 000 个三角面',j=>{
   const p=[[-69,16],[-51,-21],[-21,-45],[18,-40],[54,-29],[68,12],[46,39],[9,49],[-41,39],[-23,-1],[27,9],[1,31]]
   const faces=[[0,1,9],[1,2,9],[2,3,9],[3,4,10],[9,3,10],[4,5,10],[5,6,10],[6,7,11],[6,11,10],[7,8,11],[0,9,8],[8,9,11],[9,10,11]]
   return faces.map((face,i)=>{
    const vs=face.map(k=>p[k]),mid=vs.map(([x,y],k)=>[(x+vs[(k+1)%3][0])/2,(y+vs[(k+1)%3][1])/2])
    return loop(vs,[G,M,W,D,M,B,G,G,B,K,G,B,G][i],K,1.3)+(j?'':loop(mid,'none',K,.95))
   }).join('')
 })
 case 12:return pair('贴花悬空','贴合盔面，微留间隙',j=>{
   const badge=j?[[0,-32],[17,-24],[32,-12],[43,2],[49,16]]:[[22,-48],[32,-37],[42,-26],[52,-15],[62,-4]]
   return path('M-56 25C-56 -51 30 -55 48 18L56 20L58 29H-61L-63 25Z',M,K,2)+
     path('M-50 18Q-49 -10 -25 -21M-57 21H40','none',G,3)+
     path('M-43 30Q-37 51 4 51L16 30','none',K,4)+rect(-11,46,16,10,G,2,K,1.5)+
     (j?'':many(3,k=>arr(20+19*k,-42+k*20,8+k*17,-33+16*k,G)))+
     wire(badge,W,11)+wire(badge,R,7)+nodes(badge,R)
 })
 case 13:return pair('晶格罩住玩偶','只拉宽胸前一层',j=>{
   const a=j?1.42:1,w=j?56:40
   return many(2,i=>{let s=2*i-1
    return wire([[s*40,-54],[s*w,6],[s*40,56]],G,1.6)+
     circ(16*s,-40,8,O,K,1.5)+rect(11*s-7,25,14,23,O,7,K,1.6)+
     line(-40,110*i-54,40,110*i-54,G,1.6)
   })+group(path('M-14 -16Q-29 -10 -29 11Q-27 23 -18 15L-19 31Q0 38 19 31L18 15Q27 23 29 11Q29 -10 14 -16Z',G,K,1.7)+
     path('M-14 -1Q0 6 14 -1M-14 11Q0 18 14 11','none',W,3.5),'transform="scale('+a+' 1)"')+
    circ(0,-27,21,O,K,1.6)+circ(-8,-30,2,K)+circ(8,-30,2,K)+oval(0,-20,9,7,W)+circ(0,-22,3,K)+
    line(-w,6,w,6,R,1.3,'4 4')+nodes([[-40,-54],[40,-54],[-40,56],[40,56]],K)+nodes([[-w,6],[w,6]])+
    (j?arr(-38,6,-51,6)+arr(38,6,51,6):'')
 })
 case 14:return pair('沿 Z 轴的直条纹','顶端相对底端扭转 180°',j=>{
   const rim=(a,t)=>{let v=Math.min(Math.PI,Math.max(0,a+t*j*Math.PI));return [-32*Math.cos(v),49-t*83+7*Math.sin(v)]}
   return path('M-32 -34V49C-32 58 32 58 32 49V-34Z',W,K,2)+
    many(6,k=>{
      const a=(k-3)*Math.PI/3
      return loop([...series(28,t=>rim(a,t)),...series(28,t=>rim(a+Math.PI/6,t)).reverse()],k===3?R:G,'none')
    })+oval(0,-34,32,7,W,K,3)+line(0,-34,0,-46,K,2)+
    path('M0 -41C-16 -44 0 -55 1 -64C13 -52 9 -43 0 -41Z',O,R,1.2)+
    (j?path('M-47 -28C-48 -6 48 -6 47 -28M38 -23L47 -29L54 -21','none',K,1.8):arr(-49,44,-49,-35,K))
 })
 case 16:return pair('弯肘时挤出折痕','骨架之后平滑肘窝',j=>{
   const inner=j?'Q-12 2 0 -4':'L-8 -1L-13 11L-2 3L8 7L0 -4'
   return path('M-53 -48L-19 -48L-16 -3'+inner+'L37 -38L58 -18L8 35Q-22 59 -47 33Z',M,K,2)+
    path('M-35 -40L-29 23L47 -26','none',W,7)+
    nodes([[-35,-40],[-29,23],[47,-26]],G)+
    many(3,k=>line(-45+9*k,27+k*6,-15+(j?5:4)*k,-2+(j?Math.sin(k)*1.5:10*(k%2)),G,1.25))+
    circ(-5,0,20,'none',j?G:R,2.5)+(j?check:cross)(-4,-33)
 })
 case 18:return pair('背包和前袋共用笼子','前侧鼓起，口袋跟随',j=>{
   const x=j?59:30,mid=j?26:11
   return path('M-36 -25C-62 -26 -60 27 -36 33M-20 -41C-24 -63 3 -63 4 -41','none',K,5)+
    path('M-40 41V-14Q-40 -47 -12 -47Q'+mid+' -46 '+mid+' 3Q'+mid+' 36 7 42Z',G,K,2)+
    path('M-23 -40V40M-34 -15H-26','none',M,2)+
    at(mid-6,0,rect(0,-5,19,38,O,5,K,1.8)+line(0,4,18,4,K,1.4)+circ(12,10,2,K))+
    loop([[-60,-62],[27,-62],[x,8],[27,54],[-60,54]],'none',R,1.4)+
    line(-60,8,x,8,R,1.2,'4 4')+nodes([[-60,-62],[27,-62],[x,8],[27,54],[-60,54]])+
    (j?arr(36,-18,59,-18):'')
 })
 case 20:return pair('体素过宽，手指粘连','体素变小，指缝保留',j=>{
   const unit=j?7:14,rows=j?[
    '        ##','     ## ## ##','     ## ## ## ##','     ## ## ## ##','     ## ## ## ##',
    '     ## ## ## ##','     ## ## ## ##',' ##  ###########','  ## ###########','   #############',
    '    ############','     ###########','      #########','       #######','       #######','       #######'
   ]:['    #','  ######','  ######','  ######',' #######','  ######','   ####','   ####']
   return at(-64,-55,rows.map((row,k)=>[...row].map((v,i)=>v==='#'?rect(i*unit,k*unit,unit-.8,unit-.8,k<(j?7:4)?j?G:R:K,.6):'').join('')).join(''))+
    (j?many(3,k=>arr(-12+k*21,-55,-12+k*21,-31,R,1.6)):'')
 })
 case 21:return many(3,k=>at(65+k*112,86,
   path('M-38 -12C-39 -65 39 -65 38 -12L34 21L16 46Q0 58 -16 46L-34 21Z',M,K,1.8)+
   many(k?7:4,i=>{let y=(i+1)/(k?8:5)*94-48,w=y<0?38-.01*y*y:38-.009*y*y
    return path('M-'+w+' '+y+' Q0 '+(y+7)+' '+w+' '+y,'none',G,1)})+
   many(k?7:3,i=>{const x=(i-(k?3:1))*(k?9:16);return path('M'+x*.52+' -43Q'+x*1.8+' -4 '+x*.55+' 43','none',G,1)})+
   (k?oval(-15,-4,12,7,K)+oval(15,-4,12,7,K)+path('M0 -4L-5 14H4M-10 28Q0 31 10 28','none',K,2):'')+
   (k===2?line(15,14,33,32,R,2)+circ(33,32,18,W,R,2)+many(15,i=>circ(33+Math.cos(i*2.4)*3.2*Math.sqrt(i),32+Math.sin(i*2.4)*3.2*Math.sqrt(i),1.2,G)):'')+
   tx(0,85,['低层调头宽','中层刻眼窝','高层刻毛孔'][k],14,K,600)))
 case 22:return pair('反射带弯曲','大面加权，高光变直',j=>
   loop([[-61,-24],[-49,-37],[49,-37],[61,-24],[61,37],[51,48],[-51,48],[-61,37]],B,K,2)+
   rect(-53,-29,106,67,G,4,K,1.5)+
   path(j?'M-51 2L51 -11V1L-51 14Z':'M-51 2Q2 36 51 -11V1Q0 48 -51 14Z',W)+
   many(3,k=>arr(44*(k-1),-28,(j?44:59)*(k-1),-52,R,2))+
   many(2,k=>line(53*(2*k-1),36,55*(2*k-1),44,K,1.3)))
 case 23:return pair('旧袖的顶点权重','新袖按邻近面插值',j=>{
   const n=j?12:6,m=j?6:3
   const uv=(u,v)=>[-14+65*u-29*v+8*Math.sin(Math.PI*v),-46+23*u+85*v+Math.sin(u*Math.PI)*8]
   return many(n,r=>many(m,c=>loop([uv(c/m,r/n),uv((c+1)/m,r/n),uv((c+1)/m,(r+1)/n),uv(c/m,(r+1)/n)],
     [B,'#74abb2',G,M,O,R][Math.floor(r*6/n)],K,.8)))+
     wire(series(10,t=>uv(t,0)),K,3)+wire(series(10,t=>uv(t,1)),K,3)
 })+arr(150,90,204,90,R,3)
 case 44:{
   const notch=t=>102+25*Math.cos(2*Math.PI*t)
   return rect(45,37,268,102,K,4)+many(31,i=>line(52+8.45*i,43,52+8.45*i,133,G,4))+
    many(2,i=>wire(series(80,t=>[51+256*t,notch(t)-27*i]),K,10))+
    wire(series(80,t=>[51+256*t,notch(t)]),O,2.5)+
    many(3,i=>circ(51+128*i,notch(i/2),4.5,R,W,1.5)+tx(51+128*i,156,(i*2)+' 秒',13))+
    tx(179,25,'频谱凹口随时间往返',14,K,600)+
    tx(179,180,'4 秒一轮 · 0.25 Hz',14,K,600)
 }
 default:return ''
 }
}
