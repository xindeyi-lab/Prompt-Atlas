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
 if(n>=40&&n<50){
 let seq=[[0,0,0,0],[0,1,0,1],[1,0,0,0,1,0,0,0],[0,2,4],[0,1,2,4],[0,2,4],[0,1.5,4],[0,-1,0,-1,3,-1,3,-1],[0,1,2,4,4,2,1,0],[2,4,7]][n-40],w=266/seq.length
 return many(8,k=>line(34,132-k*14,323,132-k*14,M,1))+seq.map((v,i)=>v<0?'':rect(46+i*w,126-14*v,w-7,12,v>0?R:K,4)+tx(43+(i+.5)*w,151,i+1,11,G)).join('')+tx(180,179,['等间隔四拍','二、四拍加强','两组四拍','C4   E4   G4','C   D   E   G','C   E   G  ·  分解','C   E♭   G  ·  分解','空格为休止','上行与回落','E   G   C  ·  第一转位'][n-40],14)
 }
 return trip(d.cn,labels)
}
