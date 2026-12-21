import re,json,sys,datetime,subprocess,os
if not __debug__: raise RuntimeError("Run Python without -O")
from pathlib import Path
os.chdir(Path(__file__).resolve().parent)
from itertools import groupby
def get(p):return Path(p).read_text()
rows,templates=json.loads(get('base.json'))
rows.sort(key=lambda x:x['ch']!=8)
for n,f in enumerate(sorted(Path('daily').glob('*.json'))):
 day=datetime.date.fromisoformat(f.stem)
 batch=json.loads(f.read_text())
 assert len(batch)==50 and len({d['path'][0] for d in batch})>=5
 logs=json.loads(get(Path("reviews")/f.name))
 assert len(logs)==len(set(t['cn'] for t in logs))==5
 assert {t['cn'] for t in logs} <= {d['cn'] for d in batch}
 assert len({d['path'][0] for d in batch if d['cn'] in [t['cn'] for t in logs]})==5
 for i,d in enumerate(batch):
  assert d['reviewed']==day.isoformat()
  for t in logs:
   if t['cn']!=d['cn']:continue
   assert t['field'] in ['p','ex'] and t['input']==d[t['field']]
   assert t['verdict'] in ['通过','待复测','已失效'] and t['date']==f.stem
   assert all(t.get(k) for k in ['model','result','output','issue','previous'])
   d['test']=t
  assert len(d['flow'])==3 and all(0<len(t)<=6 for t in d['flow'])
  d.update(id=201+n*50+i,ch=[9,2,0,6,5][i//10],date=f.stem)
  rows.append(d)
assert len(set(t for d in rows for t in [d['p'],d['ex']]))==len(rows)*2
for k in ['cn','en','p','ex']:
 seen=set()
 for d in rows:
  v=re.sub(r'[\W_]','',d[k].lower())
  if not v and k=="en" and d["id"]<201:continue
  assert v and v not in seen,(k,v)
  seen.add(v)
for d in rows:
 assert len(d['path'])==3 and all(d['path']) and d['url'].startswith('https://')
 assert all(d.get(k) for k in ['guide','note','check','desc','label'])
 assert all(d.get(k) for k in ['en','alias','scene','bad','fix','form','tool','reviewed'])
 assert len(set([d['p'],d['ex'],d['fix'],d['bad']]))==4
 d['status']=d.get('state') or ({'通过':'已实测','待复测':'待复测','已失效':'已失效'}[d['test']['verdict']] if 'test' in d else '已核出处')
 assert len(d['path'])==3 and all(isinstance(name,str) and name for name in d['path'])
 assert d['status'] in ['已实测','已核出处','待复测','已失效']
 assert d['status']!='已实测' or d.get('test',{}).get('verdict')=='通过'
 d['pro']=f"围绕【{d['scene']}】，运用「{d['cn']}」完成任务。{d['fix']}。面向【初学者】，交付【{d['form']}】。{d['guide']}缺少必要材料时列出待补项，区分示意和实际结果。"
 assert '/' not in ''.join(d['path'])
for d in rows+templates:
 for k,v in d.items():
  if k=='test':continue
  if isinstance(v,list):v=''.join(v)
  if isinstance(v,str):
   assert k in ['p','ex'] or not re.search(r'[<>]',v),(k,v)
   if k in ['url','path','cn']:assert '"' not in v
assert len(set(d['id'] for d in rows+templates))==len(rows+templates)
assert len({d['fix'] for d in rows})==len(rows)
data=json.dumps(dict(rows=rows,templates=templates),ensure_ascii=False)
html=get('shell.html').replace('__CASE__','').replace('data-nav="case">实战案例','data-nav="daily">每日上新').replace('主题目录','专业目录').replace('筛选主题','专业目录').replace('<div id="mcat"></div>','<div id="mcat"></div><button class="btn primary done" data-close>查看选中分类</button>')
html=html.replace('15 个主题',str(len({d['path'][0] for d in rows}))+' 个专业').replace('150 条',str(len(rows))+' 条').replace('15 套',str(len(templates))+' 套').replace('__HOW__','<h2>使用指南</h2><p>按专业、方向、专题逐层展开，第四级打开具体词条。搜索可跨专业查找中文、英文和示例。</p><p>先读图，再切换示例。替换材料、数字和限制条件，复制到合适的工具，并附上对应文件。检查要点可用于复核结果。进阶版可自填场景、读者与交付形式。关闭窗口会清除临时编辑。已实测仅代表指定版本的单次样本通过，已核出处表示有对应资料，尚未运行样本。演示为矢量示意图。</p><p>每日上新可按日期回看。更新后刷新网页，收藏仅保存在当前浏览器中。</p>').replace('__STYLE__',get('style.css')+get('plus.css')).replace('__DATA__',data.replace('</','<\\/')).replace('__SCRIPT__','\n'.join(get(x+'.js') for x in ['scene','art','draw','more','studio','main']))
assert not re.search('房地产|地产|房号|户型|购房|公摊|套内|楼盘|房源|售楼|置业|开发商|房产|看房|建筑面积|量房|到访|楼栋',html)
md=['# 专业提示词手册',f'共 {len(rows)} 个词条 · {len(templates)} 套组合模板 · 更新于 {day}','按专业、方向、专题、词条四级查阅。选择一个示例，替换其中的材料和条件，再对照检查要点核验结果。图示请打开同目录的网页。']
def section(items,depth):
 for i,(name,group) in enumerate(groupby(items,key=lambda d:d['path'][depth]),1):
  md.append('#'*(depth+2)+f' {i:02} {name}')
  if depth<2:section(list(group),depth+1)
  else:
   for j,d in enumerate(group,1):md.extend([f"##### {j:02} {d['cn']} · {d['en']}",d['desc'],f"**别名**　{d['alias']}　·　**适用场景**　{d['scene']}",f"**工具**　{d['tool']}",'**用法**　'+d['guide'],'**读图**　'+d['note'],'**示例一**\n\n> '+d['p'],'**示例二**\n\n> '+d['ex'],'**进阶版**\n\n> '+d['pro'],'**常见误用**　'+d['bad'],'**修正**　'+d['fix'],'**检查要点**　'+d['check'],f"**{d['status']}**　{d['reviewed']}"+(' · '+d['test']['model']+' · '+d['test']['result'] if 'test' in d else ''),f"[{d['label']}]({d['url']})"+(' · '+d['date'] if 'date'in d else '')])
order=[list(dict.fromkeys(tuple(d['path'][:i]) for d in rows)) for i in range(1,4)]
section(sorted(rows,key=lambda d:[o.index(tuple(d['path'][:i])) for i,o in enumerate(order,1)]),0)
md.append('## 练习题')
for d in rows:
 if 'cases' in d:
  md.append('### '+d['cn'])
  md.extend('**'+k+'**　'+x for k,x in zip(['常规','缺材料','易混淆'],d['cases'],strict=True))
md.append('## 组合模板')
for d in templates:md.extend(['### '+d['cn'],'> '+d['p']])
for d in rows:
 if 'test' not in d:continue
 t=d['test']
 md.extend([('## 抽测记录' if '## 抽测记录' not in md else ''),f"### {d['cn']} · {t['date']} · {t['verdict']}",t['model'],t['issue'],t['input'],'```text\n'+t['output']+'\n```',t['result']])
Path('stage.html').write_text(html)
Path('stage.md').write_text('\n\n'.join(md)+'\n')
print(day,len(rows),'entries',sum('test' in d for d in rows),'tested')
if '--check' in sys.argv:
 subprocess.run([sys.executable,'check.py'],check=True)
for src,dst in [('stage.html','index.html'),('stage.md','HANDBOOK.md')]:
 Path(src).replace(dst)
