function paint(){
 const c=document.getElementById('scape'),ctx=c.getContext('2d'),W=1140,H=265,S=2
 c.width=W*S;c.height=H*S;ctx.scale(S,S)
 let seed=92178
 function r(){seed=(seed*16807)%2147483647;return seed/2147483647}
 const rnd=Array.from({length:4096},r)
 function noise(x){const f=Math.floor(x),q=x-f;return rnd[f&4095]*(1-q)+rnd[(f+1)&4095]*q}
 function path(list,color,stroke,width=1){
  ctx.beginPath();list.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y))
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(stroke){ctx.lineWidth=width;ctx.strokeStyle=stroke;ctx.stroke()}
 }
 const ln=(x,y,a,b,col,w=.8)=>path([[x,y],[a,b]],null,col,w)
 function circle(x,y,r,col){ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()}
 function wash(start,end,a,b){const g=ctx.createLinearGradient(0,start,0,end);g.addColorStop(0,a);g.addColorStop(1,b);return g}
 const ink='#243d3c',paper='#f8f6ef',fade='#e1e6df',lake=198
 circle(700,90,55,'#dc603a')
 for(let i=0;i<90;i++){let x=r()*W,y=r()*110+20;ln(x,y,x+r()*80,y,paper+'66',r()*1.6)}
 function ridge(points,top,bottom,shade,jit,tex){
  let off=r()*500,ys=[],j=0
  for(let x=0;x<=W;x++){
   if(x>points[j+1][0])j++
   let [a,b]=points[j],[d,e]=points[j+1]
   let y=b+(x-a)/(d-a)*(e-b)+jit*((noise(x/27+off)-.5)*18+(noise(x/8+off)-.5)*7+(noise(x/2+off)-.5)*4+(r()-.5)*3)
   ys.push(y)
  }
  let contour=ys.map((y,x)=>[x,y])
  ctx.save();path([...contour,[W,lake],[0,lake]],wash(Math.min(...ys),lake,top,bottom));ctx.clip()
  for(let x=0;x<W;x++){
   let h=ys[x],diff=ys[Math.min(W,x+6)]-ys[Math.max(0,x-6)],dark=diff>0
   if(r()<(dark?.7:.18)*tex){
    let length=r()**1.7*(lake-h)*1.2,dx=length*(.26+noise(x/36+off)*.89)
    let line=[[x,h]]
    for(let t=1;t<12;t++)line.push([x+dx*t/11+(r()-.5)*3+Math.sin(t+off)*1.6,h+length*t/11])
    path(line,null,shade+(dark?'60':'34'),r()*1.5+.25)
   }
   for(let i=0;i<5;i++){let y=h+r()*(lake-h);ln(x,y,x+r()*7,y,shade+'24',r()*.8)}
  }
  ctx.restore()
 }
 ridge([[0,198],[180,172],[215,158],[257,161],[300,138],[342,146],[402,101],[420,108],[458,82],[478,88],[520,64],[548,81],[606,131],[650,111],[684,118],[750,94],[887,155],[1140,126]],'#c2cfca','#f0efe8','#809993',.95,.8)
 ridge([[0,198],[250,188],[289,173],[350,160],[406,128],[445,134],[482,116],[503,129],[585,152],[663,123],[700,135],[822,56],[849,70],[901,29],[930,48],[970,58],[1013,42],[1140,120]],'#97afa9','#dfe6df','#466964',1.25,1)
 ridge([[0,204],[120,184],[250,172],[317,152],[339,155],[432,187],[545,157],[589,159],[647,174],[741,151],[835,111],[874,121],[928,96],[990,91],[1080,58],[1140,80]],'#698c87','#c3d2c8','#224b48',.85,.74)
 function pine(x,y,h,col){
  const tilt=(r()-.5)*h*.13
  ln(x,y,x+tilt,y-h,col,h*.018+.24)
  for(let i=0;i<Math.min(48,h*1.7);i++){
   let f=r()*.86,w=h*(.02+.19*f)*(r()*.7+.3),cy=y-h+h*f,cx=x+tilt*(1-f)
   for(let s of [-1,1])path([[cx,cy],[cx+w*s*.75,cy+w*.66],[cx+w*s,cy+w*.78],[cx+w*s*.57,cy+w*.82],[cx+w*s*.71,cy+w*.9],[cx,cy+w*.77]],col)
  }
 }
 for(let x=0;x<W;x+=.65+r()*1.55){
  let h=6+32*(1-Math.min(1,Math.abs(x-365)/125))+50*Math.min(1,Math.max(0,(x-740)/260))+noise(x/50)*16
  let y=lake-h*.56+10
  ln(x,y,x,lake,'#668882',5)
  pine(x,y+5,h*(.32+r()*.38),'#668882')
 }
 ctx.fillStyle=wash(lake,H,'#e5eae3','#f7f5ee');ctx.fillRect(0,lake,W,H-lake)
 for(let i=0;i<980;i++){
  let x=r()*W,y=lake+Math.pow(r(),1.6)*72
  ln(x,y,x+1+r()*55,y,Math.abs(x-688)<18+r()*31?'#d8764e70':'#426d692e',.28+r()*.6)
 }
 for(let i=0;i<5;i++){let x=310+r()*110,y=192+i*3;path([[x-210,y],[x-30,y-4],[x+94,y]],'#54746f77')}
 function boat(x,y,s){
  path([[x-12*s,y],[x+12*s,y],[x+8*s,y+3*s],[x-8*s,y+3*s]],ink)
  ln(x,y,x,y-35*s,ink,.65)
  path([[x-1,y-34*s],[x-1,y-2*s],[x-11*s,y-2*s]],'#fbf9ec',ink,.4)
  path([[x+2,y-27*s],[x+9*s,y-3*s],[x+2,y-3*s]],'#e6c7a7')
  for(let i=0;i<6;i++)ln(x-8*s+r()*6,y+4*s+i*2,x+r()*11,y+4*s+i*2,ink+'77',.4)
 }
 boat(588,220,.84);boat(519,206,.45)
 function island(x1,x2,y,h,col){
  for(let x=x1;x<x2;x+=.68){
   let f=(x-x1)/(x2-x1),top=y-(Math.sin(f*Math.PI)**.85)*h*(.55+noise(x/26)*.5)
   ln(x,top,x,y,col,1.6)
   if(r()<.42)pine(x,top+5,(y-top)*r()*.7+4,col)
   for(let j=0;j<3;j++){let yy=y+r()*(y-top)*.9;ln(x,yy,x+r()*14,yy,col+'55',.65)}
  }
 }
 island(736,1266,209,44,'#355a55');island(816,1209,225,26,ink)
 for(let i=0;i<60;i++){let x=905+r()*245;pine(x,209,25+r()*71,ink)}
 function lodge(x,y){
  ctx.fillStyle='#f6ecce';ctx.fillRect(x,y,129,32)
  ctx.fillStyle='#8a6651';ctx.fillRect(x+83,y,46,32)
  for(let i=84;i<129;i+=3)ln(x+i,y,x+i,y+32,ink,.68)
  for(let i=0;i<7;i++){
   ctx.fillStyle=['#ddb380','#aabbb0','#e6c394','#516b65'][i%4];ctx.fillRect(x+i*11+2,y+3,10,27)
   ln(x+i*11,y,x+i*11,y+33,ink,1.8)
  }
  ln(x,y+12,x+77,y+12,ink,.9)
  path([[x-10,y+3],[x+46,y-19],[x+139,y-8],[x+139,y+3]],'#1b3433')
  ln(x-10,y+3,x+139,y+3,paper,1)
  ln(x+43,y-17,x+43,y-27,ink,6)
  ln(x-13,y+32,x+140,y+32,'#e2d4bd',3)
  for(let i=-8;i<140;i+=22)ln(x+i,y+34,x+i,216,ink,3)
  for(let i=0;i<62;i++)ln(x-17+r()*115,y+34+r()*13,x+r()*130,218,'#8fa39b38',.6)
 }
 lodge(851,166)
 for(let i=0;i<18;i++){let x=1020+r()*120;pine(x,217,70+r()*106,'#1d3736')}
 pine(996,223,128,'#192f30');pine(824,209,71,ink);pine(807,209,49,ink)
 island(898,1280,262,27,'#254643')
 for(let i=0;i<7;i++){
  let x=553+r()*82,y=40+r()*34,s=3+r()*5
  ctx.beginPath();ctx.moveTo(x-s,y-s*.45);ctx.quadraticCurveTo(x-s*.3,y-s*.4,x,y);ctx.quadraticCurveTo(x+s*.14,y-s*.5,x+s*.9,y-s*.68);ctx.strokeStyle=ink;ctx.lineWidth=.9;ctx.stroke()
 }
 let pix=ctx.getImageData(0,0,c.width,c.height),a=pix.data
 for(let i=0;i<a.length;i+=4){const v=(r()-.5)*23;for(let j=0;j<3;j++)a[i+j]+=v}
 ctx.putImageData(pix,0,0)
}
paint()
