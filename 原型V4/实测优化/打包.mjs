import { readFile, writeFile } from 'node:fs/promises';
const file=name=>new URL(name,import.meta.url);
const edition='小空间改造 V4 实测优化版.html';
const [baseline,service,flow,css,assets,logo]=await Promise.all([
 '../小空间改造 V4 目录扩充版.html','../目录扩充版 AI服务.mjs','流程.js','流程.css','压缩图像.json',
 '../先摆为敬 Logo.svg'
].map(name=>readFile(file(name),'utf8')));
let html=baseline;
function change(before,after){
 const at=html.indexOf(before);
 if(at<0||html.indexOf(before,at+before.length)!==-1)throw new Error('打包定位失败：'+before);
 html=html.slice(0,at)+after+html.slice(at+before.length);
}
for(const [name,data] of Object.entries(JSON.parse(assets))){
 const current=html.match(new RegExp('"'+name.replaceAll('.','\\.')+'":"data:image/[^"]+"'))?.[0];
 if(!current)throw new Error('找不到图片 '+name);
 change(current,JSON.stringify(name)+':'+JSON.stringify(data));
}
change('小空间改造 V4 · 目录扩充版</title>','先摆为敬｜小空间试摆助手</title>');
change('<h2 class="title">小空间改造</h2><p>测量桌面角落或床边，再试摆收纳物件</p>',
 '<h2 class="title">先摆为敬</h2><p>先看看摆不摆得下，再决定买不买。</p>');
const logoUrl='data:image/svg+xml;base64,'+Buffer.from(logo).toString('base64');
change("const measureMark=() => '<span class=\"app-mark\">'+icon('measure')+'</span>';",
 "const brandMark=() => '<img class=\"brand-symbol\" src=\""+logoUrl+"\" width=\"22\" height=\"22\" alt=\"\">';");
change("measureMark()+'小空间改造</span>", "brandMark()+'先摆为敬</span>");
change('<span class="wordmark-badge">'+"'+icon('measure')+'"+'</span><h1>', "'+brandMark()+'<h1>");
change('<h1>小空间改造</h1></div><p>原型 V4 · 实景试摆</p>', '<h1>先摆为敬</h1></div><p>小空间试摆助手</p>');
change('<span class="board-tag">小空间改造 · 原型 V4</span>', '<span class="board-tag">先摆为敬 · 小空间试摆助手</span>');
change('</head>','<link rel="icon" type="image/svg+xml" href="'+logoUrl+'"><style>\n'+css+'</style></head>');
change('const options = (catalog[form.zone]?.[style] || []).filter(item => Number.isFinite(item.depth));',
  'const custom = (Array.isArray(form.customItems)?form.customItems.slice(0,8):[]).filter(item =>\n'+
  '  item&&/^custom-[a-z0-9-]+$/.test(item.sku)&&typeof item.name==="string"&&item.name.trim()&&item.name.length<=40&&'+
  ' dimensions.every(key=>Number.isFinite(item[key])&&item[key]>=.1&&item[key]<=500)&&Number.isFinite(item.price)&&item.price>=0&&item.price<=1000000\n'+
  ' ).map(item => { let sourceUrl; try { const url=new URL(item.sourceUrl); if(url.protocol==="https:"&&!url.username&&!url.password)sourceUrl=url.href; } catch {}'+
  ' return {sku:item.sku,name:item.name,width:item.width,depth:item.depth,height:item.height,price:item.price,sourceUrl,styleTag:style,source:"用户录入规格和预计到手价，请按商品页与实物核对。"}; });\n'+
  '  const options = (catalog[form.zone]?.[style] || []).filter(item => Number.isFinite(item.depth)).concat(custom);');
change("'<p class=\"caption\">预算按目录参考价或演示估价筛选。截图中的色值为材质示意。</p>'+catalogPanel()+",
  "'<p class=\"caption\">目录价按链接商品页为准。目录预算未含运费和安装费，库存请以商品页为准。预算为 0 时可以只整理已有物品。</p>'+catalogPanel()+customPanel()+");
change("+ruler()+","+ruler()+measurementGuide()+");
change("field(name,key,form[key])","(key==='height'?field(name,key,form[key]).replace('data-form=\"height\"','data-form=\"height\" aria-describedby=\"height-tip\"').replace('</label>','<small id=\"height-tip\" class=\"height-tip\">量到最高遮挡物，不是吊灯</small></label>'):field(name,key,form[key]))");
change("'<ul>'+rows+'</ul></details>'","'<ul>'+rows+'</ul><p class=\"catalog-price-note\">价格以商品页为准</p></details>'");
change(" const target=+d.go;"," const target=+d.go;\n   if(measureGate(target))return;");
change("if(d.jump){openPage(+d.jump);return}", "if(d.jump){if(!measureGate(+d.jump))openPage(+d.jump);return}");
change("form[el.dataset.form]=el.value;clearAI();resetSelectionProgress();error='';",
 "form[el.dataset.form]=el.value;clearAI();resetSelectionProgress();error='';\n  if(current===3){const check=document.querySelector('[data-confirm-size]');if(check)check.checked=confirmedMeasure===measureKey();updateMeasurePanel();}");
change("form=exampleId?caseForm(exampleId):newForm(zone);",
 "form=exampleId?caseForm(exampleId):newForm(zone);\n confirmedMeasure=exampleId?measureKey():'';customOpen=false;savedBaseline='';");
change("form.openingType||='open';","form.openingType||='open';\n confirmedMeasure=measureKey();savedBaseline=JSON.stringify(savedList);");
change("head('空间照片','框出要改造的位置，再用厘米记录实际尺寸。')+source+",
 "head('空间照片','照片只作参考，尺寸以手填为准')+source+");
change("点击后，照片、选区、参考元素和实测方案将发送到图像服务。",
 "在线生成会经本机服务把照片、选区和布局发给 OpenAI 图像服务。原型清单不保存照片，服务端保留期限未在本原型中验证。");
change("gen+(photo&&!serverReady?", "gen+(!isStatic&&!boardRendering?'<p class=\"caption\">本页展示效果图和照片上的位置参考。真机平面跟踪待开发。</p>':'')+(photo&&!serverReady?");
change("if(d.action==='generate'){generateAI();return}","if(d.action==='generate'){if(confirm('允许经本机服务将照片和布局发送给 OpenAI 图像服务？'))generateAI();return}");
change("'<div class=\"drawing-card'+(showIso?", "(!isStatic&&!boardRendering&&Number(form.budget)===0?'<p class=\"note\">预算为 ¥0，方案可只整理已有物品。</p>':'')+\n  '<div class=\"drawing-card'+(showIso?");
change("重新打开已保存的方案，或导入其他设备导出的清单。","清单保存在当前浏览器。可复制文字分享，或导出文件备份并在另一台设备导入。");
change("['share','分享']","['share','分享文件'],['copy','复制清单文字']");
change("if(d.listCommand==='share'){shareList(record);return;}","if(d.listCommand==='share'){shareList(record);return;}\n  if(d.listCommand==='copy'){copyReadableList(record);return;}");
change("if(d.action==='save'){\n  const value=currentPlan();","if(d.action==='save'||d.action==='save-copy'){\n  const value=currentPlan();");
change("const id=activeListId||newListId();\n  const existing=readSavedLists();",
 "const existing=readSavedLists();\n  const latest=existing.find(entry=>entry.id===activeListId);\n  if(d.action==='save'&&activeListId&&JSON.stringify(latest)!==savedBaseline){\n   error='清单已在另一个页面更新或删除。请另存副本，保留你当前的改动。';render();return;\n  }\n  const id=d.action==='save-copy'?newListId():activeListId||newListId();");
change("activeListId=id;saved=true;openedSavedList=true;resumePage=null;error='';",
 "activeListId=id;savedBaseline=JSON.stringify(record);saved=true;openedSavedList=true;resumePage=null;error='';");
change("action('save','保存清单','primary')+'</div>'","action('save','保存清单','primary')+(error.includes('另存副本')?action('save-copy','另存副本'):'')+'</div>'");
change("render();\n</script></body>",flow+'\nrender();\n</script></body>');
await Promise.all([writeFile(file('../'+edition),html),
 writeFile(file('../实测优化版 AI服务.mjs'),service.replaceAll('小空间改造 V4 目录扩充版.html',edition)
  .replace('小空间改造 http://','先摆为敬 http://'))]);
