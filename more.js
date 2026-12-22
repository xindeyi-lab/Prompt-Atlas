function extraFig(d){
 if(d.edition)return editionDiagram(d)
 let n=d.id-201, labels=d.flow
 if(n<10){
 let phase=[0,1,2,3,4,5,6,7,1,4][n],r=57,v=Math.cos(phase*Math.PI/4),a=phase<=4?1:0
 let sky=rect(0,0,360,194,'#183947')+many(55,i=>circ((i*131)%360,(i*i*7)%154,i%3*.47+.3,'#cedcca'))
 let side=path(`M0 -57 A57 57 0 0 ${a} 0 57 A${Math.abs(v*r)} 57 0 0 ${v>0?1-a:a} 0 -57`,'#ffe9b9')
 let moon=circ(0,0,r,n===8?'#708d99':'#102c3c',G)+(!phase?'':phase===4?circ(0,0,r,'#ffe9b9'):side)
 if(n===9)moon+=circ(-42,6,7,B)+arr(-42,-6,-22,-6,R)+circ(-22,6,7,'none',R)
 return sky+at(180,83,moon)+tx(180,171,n===9?'追踪同一处月缘地貌':labels.join('    ·    '),14,W)
 }
 if(n>=30&&n<40){
 let j=n-30,sky=rect(0,0,360,194,[3,5,6,7,9].includes(j)?'#9bb5c3':'#6f9fbd')
 let mist=(x,y,w,h,c=W)=>`<ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" fill="${c}"/>`
 let cloud=[
 many(8,i=>path(`M${34+i*12} ${93+i*3} Q180 ${25+i*7} ${294+i*4} ${36+i*5}`,'none',W,1.8)),
 circ(200,72,22,W)+circ(200,72,54,'none','#fff7d1',4)+alpha(mist(180,70,300,59),.38),
 many(72,i=>mist(20+i%12*29,26+Math.floor(i/12)*16+8*Math.sin(i),11,5)),
 circ(199,74,23,W)+alpha(rect(0,0,360,132,'#9faeb5'),.78),
 many(21,i=>mist(18+i%7*54,34+Math.floor(i/7)*33+9*Math.sin(i),25,14)+mist(18+i%7*54,42+Math.floor(i/7)*33+9*Math.sin(i),23,9,D)),
 mist(183,2,290,86,'#627789')+many(45,i=>line(i*8,77,i*8-11,146,W,.7)),
 rect(0,15,360,92,'#cdd8da')+mist(180,103,300,9,'#cdd8da'),
 many(12,i=>mist(i%6*68,65+Math.floor(i/6)*35,41,21,i%2?D:W)),
 many(5,i=>circ(115+i*34,97-15*Math.sin(i*.78),22+18*Math.sin(i*.78),W))+rect(96,98,167,21,W),
 mist(193,38,114,16)+circ(175,75,45,W)+mist(166,104,68,19,D)+many(13,i=>line(130+i*6,118,118+i*6,150,G))
 ][j]
 return sky+cloud+path('M0 151L62 124L150 150L262 130L360 150V194H0Z',G)+path('M0 145L140 161L300 140L360 156V194H0Z',K)+tx(180,180,labels.join('    ·    '),13,W)
 }
 if(n>=40&&n<50)return musicDiagram(d.id)
 if(n>=10&&n<30)return teamVisual(d.id)
 if(n>=50&&n<100)return dayVisual(d)
}


function musicDiagram(i){
 if(i===241)return many(2,j=>{
  const y=59+72*j,w=j?37:55.5
  return tx(51,y+4,j?'120 BPM':'80 BPM',13)+line(96,y,96+w*4,y,G,2)+
   many(4,k=>circ(96+k*w,y,8,k?G:R)+tx(96+k*w,y-16,k+1,12))+
   line(96+w*4,y-9,96+w*4,y+9,K,2)+tx(96+w*4,y+26,j?'2 秒':'3 秒',13)
 })
 if(i===242)return many(4,j=>{const x=73+71*j,h=j%2?86:46;return rect(x-23,138-h,46,h,j%2?R:G,4)+tx(x,138-h-12,j%2?'军鼓':'底鼓')+tx(x,161,j+1)})
 if(i===243)return many(2,j=>{
  const m=j?4:3,y=60+72*j
  return tx(42,y+5,j?'4/4':'3/4',16)+many(12,k=>{const x=75+22*k
   return circ(x,y,7,k%m?G:R)+(k%m?'':line(x-11,y-14,x-11,y+14,K,1.6)+tx(x,y-21,k+1,12))})+line(328,y-14,328,y+14,K,1.6)
 })
 const dy=i===250?5.9:i===246?7.1:9
 const grid=many(8,k=>line(30,144-k*dy*2,330,144-k*dy*2,M,1))
 const names=['C','D♭','D','E♭','E','F','F♯','G','A♭','A','B♭','B']
 const note=(x,n,c,w=52)=>rect(x-w/2,134-n*dy,w,19,c,4)+tx(x,148-n*dy,names[n%12]+((i===248?2:4)+Math.floor(n/12)),12,W,650)
 const chord=(x,a)=>a.map((n,k)=>note(x,n,k===1?R:K,66)).join('')
 if(i===246||i===250){
  const groups=i===246?[[0,4,7],[5,9,12],[7,11,14]]:[[0,4,7],[4,7,12],[7,12,16]]
  return grid+many(3,j=>chord(77+j*103,groups[j])+tx(77+j*103,178,(i===246?['C 大三和弦','F 大三和弦','G 大三和弦']:['原位','第一转位','第二转位'])[j],13))
 }
 if(i===247)return chord(87,[0,4,7])+chord(273,[0,3,7])+arr(130,108,230,117,R,2)+tx(180,86,'降半音',13)+tx(87,176,'大三和弦')+tx(273,176,'小三和弦')
 const seq={244:[7,0,4],245:[0,2,4,0],248:[0,-1,7,-1,5,-1,12,-1],249:[0,2,4,7,7,4,2,0]}[i],w=308/seq.length
 return grid+seq.map((n,k)=>{const x=26+w*(k+.5)
  return n<0?circleRest(x):note(x,n,k===0||k===4?R:G,w-5)
 }).join('')+(seq.length>4?line(180,22,180,155,K,1.6,'4 4'):'')+foot({244:'先高，再低，最后居中',245:'1   ·   2   ·   3   ·   1',248:'虚线框为休止',249:'上行提问，下行回答'}[i])
 function circleRest(x){return rect(x-14,135,28,18,'none',3,G,1.6,'stroke-dasharray="4 3"')}
}
