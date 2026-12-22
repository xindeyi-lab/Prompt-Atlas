// build.py prepends the same drawing functions as the offline page.
const drawings = {}
for (const d of cards) {
  if (d.writing) continue
  uid = d.id
  const src = picture(d).replace(/^.*?<svg /,'<svg ').replace(/<\/div>$/,'')
  const tag = '<svg xmlns="http://www.w3.org/2000/svg" width="360" height="194" font-family="system-ui, sans-serif" '
  const background = rect(0,0,360,194,backgrounds[d.ch])
  const svg = src.replace('<svg ',tag).replace('</defs>', '</defs>'+background)
  drawings[d.id] = svg+'\n'
}
process.stdout.write(JSON.stringify(drawings))
