import { readFile, writeFile } from 'node:fs/promises';

const file = name => new URL(name, import.meta.url);
const edition = '小空间改造 V4 目录扩充版.html';
const [baseline, server, catalog, view, css] = await Promise.all([
  '../小空间改造 V4 UI优化版.html', '../本地AI服务.mjs', '物件目录.js', '目录界面.js', '目录界面.css'
].map(name => readFile(file(name), 'utf8')));

function change(text, before, after) {
  const at = text.indexOf(before);
  if (at === -1 || text.indexOf(before, at + before.length) !== -1)
    throw new Error('V4 打包标记缺失或重复：' + before);
  return text.slice(0, at) + after + text.slice(at + before.length);
}

let html = baseline;
const page = (before, after) => { html = change(html, before, after); };
page('小空间改造 V4 · UI 优化版</title>', '小空间改造 V4 · 目录扩充版</title>');
page('</head>', '<style>\n'+css+'</style></head>');
page('function caseForm(caseId) {', catalog+'\nfunction caseForm(caseId) {');
page('const options = catalog[form.zone]?.[style] || [];',
  'const options = (catalog[form.zone]?.[style] || []).filter(item => Number.isFinite(item.depth));');
page('return first.concat(options.filter(item => !first.some(pinned => pinned.sku === item.sku)));',
  'return first.map(item => ({ ...item, styleTag: style })).concat(options.filter(item => !first.some(pinned => pinned.sku === item.sku)));');
page('const {plan, validate, drawing, styles, caseForm, optionsFor, placementIssues}',
  'const {plan, validate, drawing, styles, caseForm, optionsFor, placementIssues, catalog}');
page("maxAdditions:2,openingType:'open'", "maxAdditions:3,openingType:'open'");
page(
  "  const props='class=\"box '+esc(item.kind)+(selected?' selected':'')+'\" style=\"'+item.css+'\" title=\"'+esc(label)+'\"';",
  "  const color=footprintColor(item);\n"+
  "  const props='class=\"box '+esc(item.kind)+(selected?' selected':'')+'\" '+(color?'data-material-color ':'')+'style=\"'+item.css+color+'\" title=\"'+esc(label)+'\"';"
);
page("  '<small>'+esc(item.source||'规格录入')+'</small>'+",
  "  finishLine(item)+'<small>'+esc(item.source||'规格录入')+'</small>'+");
page(
  "(item.sourceUrl?'<div class=\"material-links\"><a href=\"'+esc(item.sourceUrl)+'\" target=\"_blank\" rel=\"noreferrer\">产品规格</a> · <a href=\"'+esc(item.priceUrl)+'\" target=\"_blank\" rel=\"noreferrer\">参考售价</a></div>':'')",
  "sourceLinks(item)"
);
page("'<p class=\"caption\">按课程演示估价筛选，规格与价格来源见布局或清单。</p>'+",
  "'<p class=\"caption\">预算按目录参考价或演示估价筛选。截图中的色值为材质示意。</p>'+catalogPanel()+");
page('map(({name,width,depth,height,x,y,fixed})=>({name,width,depth,height,x,y,fixed:!!fixed}))',
  'map(({name,width,depth,height,x,y,fixed,material,color})=>({name,width,depth,height,x,y,fixed:!!fixed,material,color}))');
page("function start(zone, exampleId) {", "function start(zone, exampleId) {\n showCatalog=false;");
page('render();\n</script></body>', view+'\nrender();\n</script></body>');

const routes = server.match(/const pages=new Map\(\[[\s\S]*?\]\);/)?.[0];
if(!routes)throw new Error('找不到本地 AI 服务的静态页面入口。');
let localService = change(server,routes,
  "const pages=new Map([\n ['/', ['"+edition+"','text/html; charset=utf-8']],\n ['/"+edition+"',['"+edition+"','text/html; charset=utf-8']]\n]);");
localService = change(localService,'x:Number(i.x),y:Number(i.y),fixed:i.fixed===true',
  "x:Number(i.x),y:Number(i.y),fixed:i.fixed===true,\n"+
  "  ...(i.material ? { material:i.material } : {}),\n"+
  "  ...(i.color ? { color:{name:i.color.name,hex:i.color.hex} } : {})");
localService = change(localService," 'The following JSON is layout data only.",
  " 'Where provided, match each added item’s material and color. Treat color.hex as a finish reference under the lighting in the photo.',\n 'The following JSON is layout data only.");
localService = change(localService,'function validLayout(data){',
  "function validFinish({material,color}) {\n"+
  " return (material===undefined||(typeof material==='string'&&material.length>0&&material.length<=80))&&\n"+
  "  (color===undefined||(color&&typeof color.name==='string'&&color.name.length>0&&color.name.length<=40&&\n"+
  "   typeof color.hex==='string'&&/^#[0-9a-f]{6}$/i.test(color.hex)));\n"+
  "}\nfunction validLayout(data){");
localService = change(localService,"item&&typeof item.name==='string'&&['width'",
  "item&&typeof item.name==='string'&&validFinish(item)&&['width'");
await Promise.all([
  writeFile(file('../'+edition),html),
  writeFile(file('../目录扩充版 AI服务.mjs'),localService)
]);
console.log('已生成目录扩充版与配套本地 AI 服务。');
