function picture(d,large=false){
 ref='x'+(++uid)+'z'
 const i=d.id
 const defs=`<defs><filter id="${ref}blur1" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter><filter id="${ref}blur2"><feGaussianBlur stdDeviation="4"/></filter><pattern id="${ref}hatch" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 5L5 0" stroke="#304c42" opacity=".35" stroke-width=".8"/></pattern></defs>`
 const inner=d.template?trip('从输入到交付',d.flow):d.id>=201?extraFig(d):figure(i,large)
 return `<div class="figure"><svg viewBox="0 0 360 194" role="img" aria-label="${d.cn}图解" stroke-linejoin="round" stroke-linecap="round"><title>${d.cn}示意图</title>${defs}${inner}</svg></div>`
}
function figure(i,move){
 const j=(i-1)%10+1,hat='url(#'+ref+'hatch)'
 const label=(s,c=K)=>tx(180,177,s,14,c,600)
 const divided=(a,b,t1,t2)=>a+b+line(180,43,180,151,'#809589',1,'2 5')+tx(91,173,t1,14,K,600)+tx(268,173,t2,14,K,600)
 const change=(s,vals,d=3)=>move?anim(s,'translate',vals,d):s
 const pulse=(s,values,d=3)=>move?fade(s,values,d):s
 const grid=(x,y,w,h)=>many(2,k=>line(x+(k+1)*w/3,y,x+(k+1)*w/3,y+h,W,1.3)+line(x,y+(k+1)*h/3,x+w,y+(k+1)*h/3,W,1.3))
 const frames=(a,b)=>landscape(32,48,123,86,a)+landscape(204,48,123,86,b)
 const scene=landscape(40,25,280,140)
 const script=desk(46,24,.955,0,i!==94)
 if(i===73)return landscape(40,26,264,142)+grid(40,26,264,142)+rect(40,26,264,142,'none',1,K,1.2)+circ(216,72,9,'none',W,1.8)+circ(216,72,3,R)+path('M33 38V19H52M292 19H311V38M33 156V175H52M292 175H311V156','none',K,1.35)
 if(i>=91&&i<=100){
 let cup=at(0,0,path('M-14 -18H15L10 7H-10Z',O,K)+path('M13 -15Q28 -14 13 -5','none',K,3)+line(-15,9,15,9,K,2))
 if(i===91)return script+rect(46,24,267,136,'none',0,K,1.3)+path('M52 52V30H74M286 30H307V52M52 132V154H74M286 154H307V132','none',W,2.6)+label('全景交代空间关系')
 if(i===92)return rect(97,14,165,154,G,0,K)+rect(116,29,127,138,M,0,K)+rect(129,45,101,71,G,0,K)+circ(216,109,13,O,K)+path('M300 194L238 125 237 110Q234 100 225 103L208 109Q203 116 222 116L216 122 205 119Q191 118 210 138L245 194Z','#e6b693',K,1.7)+path('M255 152L234 174 245 194H310Z',K)
 if(i===93)return rect(66,24,224,130,M,6,K)+rect(123,24,61,141,W,0,K)+rect(157,61,87,54,'#78918d',4,K)+rect(144,68,92,40,'#c4c9b5',4,K)+change(rect(102,76,82,24,K,6)+rect(107,78,73,7,'#78918d',3),'15 0;0 0;0 0;15 0')+arr(129,125,92,125)+label('局部放大 · 门锁')
 if(i===94)return script+change(chair(175,117,R,.86),'0 0;27 0;27 0;0 0')+arr(149,48,202,48,R)+label('机位固定 · 主体移动')
 if(i===95||i===96){
  let z=i===95,machine=cam(81,98,.94)
  let mountain=path('M200 146L241 89 251 100 284 58 336 146Z','#afc6c3')+path('M198 146L239 113 246 118 280 87 322 146Z','#87a5a1')+pine(281,146,91,K)+pine(313,146,62,G)+pine(249,146,47,G)
  let beam=path('M115 101L280 57V146Z','#fffdf785',R,1.25,'stroke-dasharray="4 4"')
  if(z&&move)beam=path('M115 101L280 57V146Z','#fffdf785',R,1.25,'stroke-dasharray="4 4"').replace('/>','><animate attributeName="d" values="M115 101L280 57V146Z;M190 101L280 57V146Z;M115 101L280 57V146Z" dur="4s" repeatCount="indefinite"/></path>')
  if(!z){let shape=path('M115 101L280 84V120Z','#c7623630',R,1.3)
 if(move)shape=shape.replace('/>','><animate attributeName="d" values="M115 101L280 57V146Z;M115 101L280 84V120Z;M115 101L280 57V146Z" dur="4s" repeatCount="indefinite"/></path>')
 beam+=shape}
  return circ(252,61,25,'#de7948')+mountain+beam+line(23,147,337,147,K,1.2)+(z?alpha(cam(156,98,.94),.15)+change(machine,'0 0;75 0;0 0',4):machine)+arr(60,49,158,49,R,2.4)+tx(107,36,z?'移动机位':'改变焦距',13,K,600)+(!z?change(rect(116,85,11,31,K,2),'0 0;18 0;0 0',4):'')+many(21,k=>line(27+k*15,154,27+k*15,k%5?157:161,G,.8))
 }
 if(i===97||i===98){
  let pan=i===97
  let view=pan?landscape(-15,8,390,177):desk(10,0,1.23)
  let frame=rect(104,41,151,100,'none',2,W,3)+rect(101,38,157,106,'none',3,K,1.3)+circ(180,91,5,R,W,1)
  return alpha(view,.86)+change(frame,pan?'-70 0;70 0;-70 0':'0 35;0 -30;0 35',5)+(pan?arr(95,159,264,159,R,3):arr(76,155,76,30,R,3))
 }
 if(i===99)return chair(180,84,O,1.1)+path('M60 98A120 50 0 1 1 180 148','none',G,1.4,'stroke-dasharray="4 5"')+path('M60 98A120 50 0 0 0 180 148','none',R,2.3)+arr(166,148,181,148)+alpha(cam(60,98,.62),.25)+(move?anim(at(0,0,cam(0,0,.62)),'translate','60 98;69 117;95 133;134 144;180 148;180 148;134 144;95 133;69 117;60 98',5):cam(180,148,.62))
 if(i===100){
 let bg=landscape(42,20,276,126),fg=at(121,127,cup,2.9)
 return focusBlur(bg,1)+(move?pulse(bg,'0;1;1;0',4):'')+rect(41,146,278,6,K)+focusBlur(fg,1)+pulse(fg,'1;0;0;1',4)+arr(171,100,226,64,R,2)+label('近处杯子 → 远处山景')
 }
 }
 if(i<=20)return aiFig(i,hat)
 if(i<=50)return realFig(i,hat)
 if(i<=70)return filmFig(i,move)
 if(i<=90)return imageFig(i,hat)
 if(i<=110)return videoFig(i,move)
 if(i<=120)return metrics(i)
 if(i<=140)return dataFig(i)
 return seoFig(i)
}
function caption(d){return d.note}
function aiFig(i){
 if(i===1)return doc(61,91,1.2,W,'原始资料')+arr(112,91,145,91)+many(3,k=>rect(159,34+k*44,145,36,W,4,K,.8)+circ(178,52+k*44,10,K)+tx(178,56+k*44,k+1,12,W)+tx(215,57+k*44,'结论',14)+tx(269,57+k*44,['p. 05','p. 12','p. 19'][k],13,R,600))
 const fork=(q,a,b,c)=>chip(83,96,117,q,K,W)+[a,b,c].map((t,k)=>arr(142,96,206,47+k*49,G)+chip(262,47+k*49,105,t)).join('')
 switch(i){
 case 2:return rect(34,25,190,126,'none',8,G,1.5,'stroke-dasharray="4 4"')+doc(87,84,1,W,'展览手册')+doc(170,84,1,W,'更新公告')+doc(280,84,1,'#dfdbd0','旧宣传图',gray)+check(128,150)+cross(280,150)+tx(128,180,'可用范围')+tx(280,180,'排除')
 case 3:return fork('亲子看展','推车通行','休息位置','亲子设施')
 case 4:return paperList('先示范，再判断',['拟加字幕　　　　→　计划','实机操作演示　　→　已实现','拟加配音　　　　→　计划'],2)
 case 5:return rect(43,27,273,136,W,7)+tx(60,54,'任务　提取下面资料中的日期',14,K,600,'start')+rect(57,67,244,78,'#dfebe1',3)+tx(72,88,'〈资料〉',13,G,600,'start')+tx(180,111,'12 月 8 日开始展览',15,K,650)+tx(72,136,'〈/资料〉',13,G,600,'start')
 case 6:return path('M68 52V93H103M103 106V147H138','none',G,1.8)+chip(118,40,142,'#    项目',K,W)+chip(179,93,154,'##    争议点',G,W)+chip(221,147,163,'###    证据与反例',W,K)
 case 7:return rect(38,35,280,124,W,6)+rect(38,35,280,36,K,5)+['主张','来源','状态'].map((t,k)=>tx(84+93*k,58,t,14,W)).join('')+line(47,116,308,116,M)+['重量','参数表','已核验','价格','空值','待核验'].map((t,k)=>tx(84+93*(k%3),99+43*Math.floor(k/3),t,14,k===5?R:K)).join('')
 case 8:return paperList('商品字段规则',['重量　　数值　　　89.0','单位　　字符串　　g','状态　　枚举　　　已核验'],2)
 case 9:return rect(35,26,286,138,W,8)+tx(177,53,'可替换的三个输入',14,K,650)+['项目','日期','竞品'].map((t,k)=>chip(92+86*k,85,75,t,'#f7d9bf')).join('')+arr(178,103,178,122)+chip(178,140,232,'固定核查步骤',K,W)
 case 10:return tx(178,43,'同一批样本 · 两版指令',15,K,650)+['缺页','旧价','重量','冲突','正常'].map((s,k)=>tx(91+51*k,76,s,13)+(k===2||k===3?cross:check)(91+51*k,104)+check(91+51*k,142)).join('')+tx(43,109,'V1')+tx(43,147,'V2')
 case 11:return fork('推车方便吗','无障碍通道','入口高差','坡道设计')
 case 12:return paperList('条件　A 系  +  现行',['A 系　　2026 版　　保留','B 系　　2026 版　　排除','A 系　　旧版　　　  排除'])
 case 13:return chip(92,57,131,'精确词 · A3',W)+chip(92,135,131,'语义 · 续航时间',W)+arr(159,57,223,92)+arr(159,135,223,99)+doc(269,95,1.1,W,'说明书')
 case 14:return fork('能拍多久','电池续航','单段上限','卡容量')
 case 15:case 16:return doc(69,94,1.34,W,'合同')+arr(123,93,157,93)+rect(171,29,122,60,W,5,K)+rect(191,i===15?103:75,122,60,W,5,K)+tx(233,59,'第 1 条',14)+tx(252,i===15?138:108,'第 2 条',14)+(i===16?rect(191,75,102,14,O)+tx(245,159,'重叠 14 个词元',13,R):'')
 case 17:return many(3,j=>doc(63,45+j*49,.56,W,'V'+(j+1))+arr(94,48+j*47,180,96,G,1.2))+many(3,j=>path(`M191 ${55+j*33}v29a58 15 0 0 0 116 0v-29Z`,j===1?G:M,K)+`<ellipse cx="249" cy="${55+j*33}" rx="58" ry="15" fill="${W}" stroke="${K}"/>`)+tx(248,184,'向量索引')
 case 18:return bars('门槛设为 0.70',['结果 A','结果 B','结果 C'],[.92,.74,.43],[G,G,'#bac3bb'])+line(219,47,219,158,R,1.8,'4 3')
 case 19:return chip(91,88,135,'续航时间 89分钟',W)+arr(162,88,219,68)+doc(261,83,1.25,W,'测试表 p.3')+tx(180,164,'从主张回到证据',14)
 case 20:return trip('只读查询流程',['传入编号','查询工具','返回记录'])
 }
}
function realFig(i){
 if(i===48)return landscape(46,25,264,139)+rect(55,129,116,25,K,4)+tx(113,146,'AI 生成示意',13,W,650)
 if(i===49)return landscape(23,52,126,84)+arr(150,95,184,95)+rect(189,34,126,125,K,6)+tx(252,63,'文件元数据',14,W,650)+tx(252,97,'生成属性',14,O)+tx(252,122,'内容编号',14,M)
 if(i===50)return paperList('发布设置',['素材声明　　　　已确认','AI 内容标识　　　已开启','发布前预览　　　待复核'],1)+check(287,113)
}

function filmFig(i,m){
 let sub=s=>tx(180,173,s,14,K,600),a=rect(100,11,160,174,K,9)+desk(105,30,.535)
 if(i===51)return rect(42,23,275,145,K,9)+tx(67,48,'00:00',13,O,650,'start')+chair(101,104,O,.95)+tx(218,88,'折叠椅',18,W,650)+tx(218,117,'装得下吗？',18,W,650)+rect(63,150,231,3,G)+rect(63,150,35,3,O)
 if(i===52)return bars('同条件 · 耳机续航示例',['甲款','乙款'],[78,69],[R,G],' h',85)+sub('甲款多出 9 h')
 if(i===53)return tx(180,41,'30 秒脚本',15,K,600)+[0,27,216].map((x,j)=>rect(45+x,61,[27,189,54][j],53,[R,K,G][j])+tx([58,165,288][j],93,['问','现场演示','收尾'][j],14,W,550)).join('')+['0','3','24','30s'].map((s,k)=>tx([45,72,261,315][k],136,s,13)).join('')+sub('开头 3 秒 · 主体 21 秒 · 收尾 6 秒')
 if(i===54)return chair(97,99,O,1.4)+rect(271,44,10,105,K)+measure(140,270,102,'? cm')+sub('先提问，再给出现场读数')
 if(i===55)return tx(180,52,'结尾只引导一个动作',15)+rect(67,77,226,53,K,8)+tx(180,109,'保存装包清单',18,W,600)+path('M238 111l7 28 6 -9 14 -3Z',W,R,1.6)
 if(i===56)return desk(38,21,1)+rect(50,112,260,38,K,4)+many(13,k=>{let h=3+7*Math.abs(Math.sin(k));return line(63+k*3.6,131-h,63+k*3.6,131+h,O,1.6)})+tx(201,136,'侧光凸显纸面纹理。',14,W)
 if(i===57)return landscape(42,25,275,141)+rect(88,111,188,46,'#1d3632e8',4)+tx(182,130,'沿着湖岸出发',14,W)+tx(182,149,'前方还有 78 米',14,W)
 if(i===58)return chair(89,96,O,1.28)+rect(273,34,13,120,K)+line(130,117,272,117,R,1.4)+circ(130,117,4,R)+circ(272,117,4,R)+chip(201,85,93,'78 cm',K,W)+arr(201,100,201,114)+sub('叠字指向实际测量位置')
 if(i===59||i===60){
 let phone=rect(131,9,96,176,K,9)+rect(135,14,88,166,'#f6debe',6)+landscape(135,57,88,73)
 if(i===60)phone+=rect(135,141,88,35,'#d55d3670',3)+rect(203,63,20,79,'#d55d3670')+many(3,k=>circ(213,78+k*23,6,W))+rect(142,28,56,109,'none',0,K,1.4,'stroke-dasharray="3 3"')+arr(70,70,141,70)+tx(67,54,'安全区',13)+arr(280,130,222,130)+tx(280,152,'按钮区',13)
 else phone+=measure(131,227,50,'9')+line(244,14,244,180,K)+tx(266,101,'16',16,K,600)+tx(82,106,'9 : 16',18,R,650)
 return phone
 }
 if(i>=61&&i<=65){
 let s=timeline(i-60)
 if(i===61)s=s.replace('>B</text>','>补充镜头</text>').replace('>A</text>','>主讲</text>')
 if(i===65)s=s.replace('>B</text>','>反应</text>').replace('>A</text>','>发言</text>')
 if(m)s+=anim(line(69,43,69,153,K,1.6)+circ(69,44,4,K),'translate','0 0;254 0;254 0',4)
 return s
 }
 if(i<=68){
 let s=many(3,k=>{let x=27+k*105;return (i===67?rect(x,48,95,77,K):landscape(x,48,95,77))+ (i===68?rect(x,48,[2,47,95][k],77,G):alpha(rect(x,48,95,77,'#dfa56b')+circ(x+49,86,20,R),[0,.5,1][k]))+tx(x+47,147,['起始','中间','结束'][k],13)})
 return s+tx(180,30,['两幅画面叠加','从黑场显现','边界从左向右移动'][i-66],14,K,650)
 }
 if(i===69)return rect(40,60,278,61,M,6)+rect(94,60,170,61,K)+tx(179,96,'有效动作',15,W)+tx(67,96,'2s',14)+tx(291,96,'2s',14)+line(94,41,94,139,R,2)+line(264,41,264,139,R,2)+sub('两端各留 2 秒')
 return ['车站','林间','海边'].map((s,k)=>tx(48,52+k*47,s,13)+rect(76,32+k*47,233,32,W,4)+many(70,j=>{let h=2+(2+k*4)*Math.abs(Math.sin(j*(4+k))*Math.cos(j*.5));return line(88+j*3.03,48+k*47-h,88+j*3.03,48+k*47+h,k===2?R:G,1.4)})).join('')
}
function imageFig(i,hat){
 const label=s=>tx(180,177,s,14,K,600)
 const focus=path('M88 69V52H106M254 52H272V69M88 107V124H106M254 124H272V107','none',R,2.4)
 const room=desk(47,15,.95)
 switch(i){
 case 71:return room+focus+label('首先看到书桌')
 case 72:return desk(47,15,.95,2)+arr(104,148,80,110)+label('书架交代空间用途')
 case 74:return room+line(32,87,324,87,R,1.8,'5 3')+cam(57,86,.51)+label('坐姿平视 · 视线高度')
 case 75:return path('M48 39L180 147 312 39Z',M,G)+path('M130 39L180 147 230 39Z',W,K)+cam(184,142,.63)+tx(181,28,'取景范围',14)+tx(107,61,'广角',13)+tx(181,61,'窄视角',13)
 case 76:return desk(27,55,.54)+circ(112,104,12,'none',R,2)+line(122,99,207,57,R)+line(123,110,207,148,R)+circ(246,98,62,'#d5a572',K,2)+many(15,j=>{let y=-53+j*7.4,x=Math.sqrt(56**2-y*y);return path(`M${246-x} ${98+y}q${x*.4} -8 ${x} 0t${x} 0`,'none','#8d5f40',1.3)})+label('放大木纹和收口')
 case 77:return focusBlur(landscape(32,39,133,94),2)+landscape(195,39,133,94)+chair(92,113,O,.7)+chair(258,113,O,.7)+tx(99,165,'浅景深')+tx(258,165,'深景深')
 case 78:return room+many(3,k=>arr(224+22*k,45,151+22*k,116,'#e57e37',1.9))+label('光从窗户落向桌面')
 case 79:return desk(47,15,.95,1)+path('M269 71L163 146H82L256 71Z','#ffa74650')+label('低角度暖光 · 长投影')
 case 80:return [0,1,2].map((k)=>{let x=78+102*k;return circ(x,86,42,['#d8a373','#bec9c8','#e2dfd1'][k],K)+many(16,j=>{let y=-34+j*4.5,w=Math.sqrt(37**2-y*y);return k===0?path(`M${x-w} ${86+y}q${w*.55} -5 ${w} 0t${w} 0`,'none','#9b704e',1):k===1?line(x-w,86+y,x+w,86+y,j%2?W:gray,j%2?2:.75):circ(x+Math.sin(13*j)*w,86+y,1+j%3*.6,j%2?'#aea998':W)})+tx(x,156,['木纹','拉丝金属','石材'][k],14)}).join('')
 case 81:return desk(24,48,.48)+desk(201,48,.48)+rect(98,49,13,37,B)+rect(275,49,13,37,O)+arr(166,84,193,84)+label('只换窗帘颜色 · 其余保持')
 case 82:return chair(70,96,O,1.08)+arr(114,96,135,96)+rect(143,45,75,101,K,7)+chair(180,95,W,.94)+arr(224,96,243,96)+chair(288,96,G,1.08)+label('原图　　　　蒙版　　　　结果')
 case 83:return room+circ(142,60,20,'none',R,2.5)+line(120,36,180,36,B,3)+arr(77,66,119,61,R)+label('红圈指定灯位 · 蓝线指定长度')
 case 84:return chair(96,91,O,1.17)+chair(256,91,O,1.17)+many(3,k=>line(53,48+k*41,299,48+k*41,R,1,'5 5'))+tx(96,161,'输入')+tx(256,161,'对照轮廓')
 case 85:return many(3,k=>desk(17+110*k,52,.375,k===0?0:1,k===2?2:1)+tx(69+110*k,132,['原图','改光线','改软装'][k],13))+label('每一轮回看原图')
 case 86:return many(3,k=>{let w=[81,76,65][k],h=[81,95,115.55][k],x=75+104*k;return rect(x-w/2,88-h/2,w,h,W,2,K)+chair(x,91,O,.76)+tx(x,169,['1 : 1','4 : 5','9 : 16'][k])})
 case 87:return rect(58,32,123,127,'#173B36',6)+rect(181,32,123,127,'#EBCB88',6)+tx(120,103,'#173B36',16,W,600)+tx(243,103,'#EBCB88',16,K,600)
 case 88:return rect(47,28,261,132,W,6)+tx(177,78,'山海来信',30,K,300)+line(79,92,277,92,M)+tx(177,133,'山海来信',30,K,850)+label('同样的字 · 不同字重')
 case 89:return many(15,k=>many(8,j=>rect(73+k*14,34+j*14,14,14,(j+k)%2?W:'#bec7c3')))+chair(179,89,R,1.2)+label('棋盘格代表透明区域')
 case 90:return many(3,k=>at(175,70+k*43,path('M-94 -19L-41 -45 94 -7 41 19Z',k===2?G:k===1?'#fdf7e4':W,K,1.2)+(k===0?tx(0,-8,'标题',20,K,700):k===1?chair(2,-13,R,.45):'')))+tx(68,42,'文字',13)+tx(65,98,'产品',13)+tx(65,149,'背景',13)
 }
}
function videoFig(i,m){
 const label=s=>tx(180,175,s,14,K,600)
 const frames=fn=>many(3,j=>at(76+j*104,94,rect(-46,-49,92,98,W,4)+fn(j)))
 if(i===101)return desk(25,52,.48)+arr(164,85,194,85)+desk(201,52,.48)+ (m?anim(path('M273 52h19l-1 34 -18 5Z',G),'skewX','0;4;0;-4;0',3):path('M273 52h19l-1 34 -18 5Z',G))+label('静态首图 → 窗帘轻摆')
 if(i===102)return frames(j=>[circ(0,-17,14,O)+rect(-21,0,42,24,K,8),chair(0,-3,G,.69),desk(-43,-27,.31)][j]+tx(0,40,['人物','物件','场景'][j],12))+label('三份参考 · 各管一项')
 if(i===103)return frames(j=>rect(-26,-37,52,74,K)+path(`M-25 -36L${25-j*15} ${-36+j*5}V${36-j*5}L-25 36Z`,'#d19b6d',K)+circ(15-j*13,1,3,W))+label('首帧关门 → 沿铰链打开 → 尾帧')
 if(i===104)return tx(180,43,'动作时间线',15,K,650)+['伸手','转动把手','停住'].map((v,k)=>rect([40,120,240][k],68,[80,120,80][k],50,[G,K,R][k])+tx([80,180,280][k],98,v,14,W)).join('')+[0,2,5,7].map(n=>tx(40+40*n,140,n+'s',13)).join('')+(m?anim(line(40,56,40,122,O,3),'translate','0 0;280 0',7):'')
 if(i===105)return frames(j=>rect(-21,1,42,32,G,6)+circ(23,16,10,'none',G,4)+alpha(many(3,k=>path(`M${-13+k*13} -5q8 -9 0 -17t0 -17`,'none',K,2)),[1,.47,.12][j]))+label('热气渐淡，杯子保持不变')
 if(i===106)return frames(j=>line(-40,20,40,20,B,2)+[circ(0,-23,8,B),path('M-24 19L-31 0 -12 13 0 3 12 13 29 -2 22 20Z',B),many(7,k=>circ((k-3)*11,7-Math.sin(k/6*3.14)*31,2+k%3,B))][j])+label('慢动作 · 落下、撞击、飞散')
 if(i===107)return frames(j=>rect(-35,-35,70,72,M)+path(`M-33 -33H-14L${-19+j*25} 35H${-37+j*25}Z`,W)+circ(-18+17*j,-21,8,[O,R,K][j]))+label('固定机位 · 压缩光影变化')
 if(i===108)return desk(30,53,.47)+desk(201,53,.47)+chair(62,95,R,.42)+cross(97,140)+check(265,140)+label('排除重复道具 · 保留原始数量')
 if(i===109)return circ(91,100,25,O,K)+circ(83,96,2,K)+circ(100,96,2,K)+path('M83 109q8 9 16 0','none',K,1.6)+rect(59,127,64,31,G,12)+chip(214,60,166,'先听这段鼓点。',K,W)+path('M140 69L119 88 164 69Z',K)+circ(273,121,18,M,K)+line(267,126,278,126,K,1.2)+rect(247,141,52,17,G,7)
 return tx(175,43,'门扣合上',15)+rect(44,60,261,26,G,3)+rect(44,95,261,48,K,4)+line(169,52,169,152,R,2)+many(80,j=>{let h=j<38?1:1+20*Math.exp(-(j-38)/8)*Math.abs(Math.cos(j*3.3));return line(55+j*3,119-h,55+j*3,119+h,O,1.8)})+label('音效峰值对准动作帧')
}

function metrics(i){
 let h=s=>tx(180,37,s,16,K,650)
 if(i===111||i===112)return h(i===111?'留看比例  60%':'有效观看  6 次')+many(10,k=>at(64+k%5*58,72+Math.floor(k/5)*46,circ(0,0,17,k<6?G:'#cdd7ce')+path('M-4 -7L7 0 -4 7Z',W)))+tx(180,167,i===111?'10 次机会里有 6 次留下':'满足留看条件才计入，循环另算',14)
 if(i===113)return bars('有效观看时长示例',['第一次','第二次','第三次'],[8,12,16],[M,G,R],'s',18)+tx(180,173,'平均时长   36 ÷ 3 = 12 秒',14)
 if(i===114)return h('片长 20 秒 · 平均看 12 秒')+rect(44,77,272,28,W,6)+rect(44,77,163,28,G,6)+tx(127,96,'60%',16,W,600)+tx(180,143,'平均进度 ≠ 完播人数占比',14)
 if(i>=115&&i<=117){
 let a=i===115?[100,94,78,74,69,71,64,62,59,52,50,37,32]:i===116?[100,91,88,84,75,62,35,55,62,61,56,51,43]:[100,86,72,68,60,62,94,65,58,52,44,42,38]
 let p=a.map((v,k)=>[56+k*21,151-v*1.1]),d='M'+p.map(v=>v.join(' ')).join('L'),idx=i===115?8:6,[x,y]=p[idx]
 return [0,50,100].map(v=>line(56,151-v*1.1,310,151-v*1.1,'#a1bbb2',.9,'2 4')+tx(48,155-v*1.1,v+'%',11,G,500,'end')).join('')+path(d+'V151H56Z','#679d852e')+path(d,'none',G,2.7)+line(x,y,x,151,R,1.3,'4 3')+circ(x,y,5.5,R,W,2)+tx(55,171,'0s',12)+tx(309,171,'30s',12)+tx(x,171,idx*2.5+'s',13,R,650)+tx(x,y-16,i===115?'59%':i===116?'低谷':'峰值',14,K,650)
 }
 if(i===118)return tx(180,37,'同一观众可以多次观看',15)+many(5,k=>circ(66+k*56,76,20,[K,G,K,R,G][k])+tx(66+k*56,81,'ABACB'[k],14,W))+arr(178,104,178,130)+tx(180,156,'5 次观看 · 3 位观众',17,K,650)
 if(i===119)return trip('展示点击率',['展示 100','观看 8','8%'],2)
 return bars('观看来源 · 示例',['推荐','搜索','外部'],[55,30,15],[G,K,R],'%',60)
}
function dataFig(i){
 const title=t=>tx(178,31,t,15,K,650)
 if(i<=124){
  const k=i-121
  return title(['从哪来','通过什么方式','属于哪次活动','看到哪个版本'][k])+['utm_source','utm_medium','utm_campaign','utm_content'].map((s,j)=>rect(54,42+j*32,250,29,j===k?K:W,5)+tx(66,61+j*32,s,13,j===k?W:K,550,'start')+tx(288,61+j*32,['video_app','paid','open_day','hook_b'][j],13,j===k?O:G,600,'end')).join('')
 }
 if(i===125)return paperList('只统计成功提交',['填写表单　　　　开始','点击按钮　　　　尝试','提交成功　　　　+1 条'],2)
 if(i===126||i===127)return paperList(i===126?'符合预设条件':'记录无效原因',i===126?['需求明确　　　　是','地区匹配　　　　是','判定　　　　　　有效']:['内部测试　　　　排除','需求不符　　　　排除','未联系上　　　　待核实'],i===126?2:0)
 if(i===128)return trip('分开记录时间',['发起联系','接通','预约'])
 if(i===129||i===130)return trip(i===129?'示例合同口径':'结果按证据标记',i===129?['试用','正式签约','成交结案']:['跟进中','明确放弃','未成交'],2)
 if(i===131)return rect(85,48,181,104,M,4)+rect(102,35,181,104,B,4)+rect(120,22,181,104,W,4,K)+many(3,j=>tx(139,50+j*29,['项目','渠道','自然周'][j],13,K,600,'start')+tx(270,50+j*29,['甲课程','搜索','第 12 周'][j],13,G,600,'end'))+tx(182,178,'三个维度定位一行',14)
 if(i===132)return title('试听率')+tx(132,79,'试听人数  9',18)+line(54,96,212,96,K,1.7)+tx(133,126,'有效线索  30',18)+tx(265,104,'= 30%',23,R,700)
 if(i===133)return trip('排除内部测试',['120 行','剔除 8','112 行'])
 if(i===134)return bars('按行为划分人群',['首次访问','再次访问','已预约'],[80,40,18],[G,R,K],'人',85)
 if(i===135)return ['留资 100','接通 70','预约 40','试听 20'].map((s,j)=>{let w=[140,98,56,28][j];return rect(180-w,18+41*j,w*2,35,[G,'#45685f',K,R][j],4)+tx(180,40+41*j,s,13,W,650)}).join('')
 if(i===136)return title('按首次留资周对齐')+['第 1 周','第 2 周','第 3 周'].map((v,j)=>tx(70,65+38*j,v,13)+many(3,k=>rect(109+k*66,44+38*j,60,33,j+k<=2?[M,G,K][k]:W,4)+tx(139+k*66,65+38*j,j+k<=2?['首日','7 天','14 天'][k]:'—',13,k&&j+k<=2?W:K))).join('')+tx(180,175,'仅首组已满 14 天',13)
 if(i===137)return chip(66,99,83,'首页',K,W)+arr(109,96,144,52)+arr(109,101,144,144)+chip(186,49,81,'介绍页')+chip(186,147,81,'咨询页')+arr(228,52,267,95)+arr(228,144,267,103)+chip(298,99,58,'预约',R,W)
 if(i===138)return alpha(circ(136,90,67,G),.72)+alpha(circ(224,90,67,O),.73)+tx(110,95,'仅 A',14)+tx(250,95,'仅 B',14)+tx(180,95,'交集',13,K,700)+tx(180,179,'总人数 = A + B − 交集',14)
 if(i===139)return title('试听数 / 有效数')+['','搜索','广告','甲课程','3 / 10','6 / 20','乙课程','7 / 20','1 / 5'].map((t,k)=>{let x=k%3*82+58,y=Math.floor(k/3)*39+46;return rect(x,y,79,36,k<3||k%3===0?K:k===7?O:W,2)+tx(x+39,y+23,t,13,k<3||k%3===0?W:K)}).join('')
 return line(66,28,66,148,K)+line(66,148,320,148,K)+tx(184,176,'片长（秒）',13)+tx(76,27,'留看比例',13,K,550,'start')+many(24,k=>circ(78+(k*67)%225,55+(k*27)%78+Math.sin(k)*9,4,k%3?G:R))+circ(258,25,4,G)+tx(268,30,'自然',11,K,550,'start')+circ(258,44,4,R)+tx(268,49,'付费',11,K,550,'start')
}
function seoFig(i){
 if(i===141)return paperList('同一主题的不同问法',['新手　　粉要多细？','手冲　　手冲磨几格？','专业　　如何比较粒径？'],0)
 if(i>=142&&i<=144)return rect(37,29,282,136,W,8)+tx(57,57,'咖啡实验   /   手冲',12,G,500,'start')+rect(50,i===142?69:103,255,i===142?29:47,'#f5dac1',4)+tx(57,89,'手冲咖啡，粉要多细？',17,'#245674',650,'start')+tx(57,121,i===144?'页面描述提供候选文案':'固定水温，只改变研磨粗细。',13,K,500,'start')+tx(57,140,i===144?'搜索系统也可能选用正文。':'附研磨对照表与冲煮记录。',13,K,500,'start')
 if(i===145)return rect(34,57,167,72,W,5)+tx(117,87,'查看研磨对照表',16,'#2e6887',600)+line(56,94,179,94,B)+path('M139 90L145 116 151 106 164 104Z',K)+arr(210,92,247,92)+doc(285,90,.88,W,'研磨对照表')
 if(i===146)return desk(68,21,.78)+chip(178,156,256,'图中书桌右后方是一扇窗。',W)
 if(i===147)return titleSeo('读得懂的网址')+chip(177,76,246,'/article?id=736',W,gray)+arr(178,97,178,117)+chip(177,140,246,'/coffee/grind',K,W)
 if(i===148)return many(3,k=>doc(79+k*100,81,1,W,'相同正文')+tx(79+k*100,150,['/coffee','/coffee?a','/coffee?b'][k],13))
 if(i===149)return chip(78,57,111,'/coffee?a')+chip(78,139,111,'/coffee?b')+arr(139,56,215,93,G)+arr(139,138,215,104,G)+chip(271,98,101,'/coffee',K,W)
 return chip(180,41,104,'首页',K,W)+path('M180 56V87M70 87H290M70 87V116M180 87V116M290 87V116','none',G,1.9)+['研磨','注水','测量'].map((s,k)=>chip(70+k*110,131,82,s)).join('')+tx(180,173,'重要页面清单',13)
}
function titleSeo(s){return tx(180,38,s,15,K,650)}
