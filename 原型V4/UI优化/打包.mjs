import { readFile, writeFile } from 'node:fs/promises';

const file = name => new URL(name, import.meta.url);
const [baseline, css, display] = await Promise.all(
 ['../小空间改造 V4 单文件.html','界面.css','界面.js'].map(name => readFile(file(name),'utf8'))
);
let html = baseline;
function change(before, after) {
 const offset = html.indexOf(before);
 if (offset === -1 || html.indexOf(before, offset + before.length) !== -1)
  throw new Error('V4 表现层标记缺失或重复：' + before);
 html = html.slice(0, offset) + after + html.slice(offset + before.length);
}

change('</head>', '<style>\n'+css+'</style></head>');
change('<title>小空间改造 · 原型 V4</title>', '<title>小空间改造 V4 · UI 优化版</title>');
change('<div class="photo-empty">可拍下桌面角落或床边的实际位置</div>',
 '<div class="photo-empty">\' + emptyMark(\'image\') + \'<span>拍下桌面角落或床边的实际位置。</span></div>');
change('(aiMessage?\'<p class="note" role="status">\'+esc(aiMessage)+\'</p>\':\'\'))',
 '(aiBusy?loadingIndicator():aiMessage?\'<p class="note" role="status">\'+esc(aiMessage)+\'</p>\':\'\'))');

change('const icons={', 'const icons={\n layers:\'<path d="m8 2 6 3.5L8 9 2 5.5 8 2Zm-6 6.5 6 3.5 6-3.5M2 11.5 8 15l6-3.5"/>\',');
change('width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.25"',
 'width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"');
change(">'+icon(symbol)+'<span>'+title+", ">'+tabIcon(symbol,active)+'<span>'+title+");
change("'\" data-page=\"'+n+'\" aria-label=\"'", "'\" data-theme=\"'+esc(style)+'\" data-page=\"'+n+'\" aria-label=\"'");
change("+'\"><header class=\"appbar\">'+(flow?", "+'\">'+statusBar+'<header class=\"appbar\">'+(flow?");
change("+'<span class=\"brandline\">'+measureMark()+'小空间改造</span><span class=\"stage\">'",
 "+'<div class=\"appbar-brand\"><span class=\"brandline\">'+measureMark()+'小空间改造</span><span class=\"stage\">'");
change("+'</span></header><div class=\"progress\"",
 "+'</span></div>'+miniCapsule+'</header><div class=\"progress\"");

change("(editable?' editable-floor':'')+'\" style=\"--ratio:'", "(editable?' editable-floor':'')+(showRulers?' dimensioned-floor':'')+'\" style=\"--ratio:'");
change("+footprints+openings+'</div>'", "+footprints+openings+(showRulers?insideDimensions(result.space):'')+'</div>'");
change('const canEdit=!isStatic&&!boardRendering;', 'const canEdit=!isStatic&&!boardRendering;\n const showIso=canEdit&&isoView;');
change("label+' '+clearance[key]+' cm'", "label+' '+digits(clearance[key],'fit-'+key)+' cm'");
change(
 "'<div class=\"drawing-card\" data-plan-drawing>'+floor(result,true,canEdit)+'</div>'+",
 "(canEdit?planViewSwitch(showIso):'')+\n  '<div class=\"drawing-card'+(showIso?' isometric-board':'')+'\" data-plan-drawing>'+floor(result,true,canEdit&&!showIso)+\n   (showIso?'<p class=\"iso-caption\">宽 '+result.space.width+' cm · 深 '+result.space.depth+' cm · 净高 '+result.space.height+' cm</p>':'')+'</div>'+"
);
change("function objects() {", "function objects() {\n if(!form.items.length)return '<div class=\"empty-state\">'+emptyMark('box')+'<span>还没有添加要保留的物品。</span></div>';");
change('<p class="caption">当前条件下没有推荐的新增物件。</p>',
 '<div class="empty-state">'+ "'+emptyMark('box')+'" + '<span>当前条件下没有推荐的新增物件。</span></div>');
change('<div class="mine-empty"><h3>', '<div class="mine-empty">'+"'+emptyMark('clipboard')+'"+'<h3>');

change('const cards=alternatives.map', 'const recommendedIndex=alternatives.findIndex(option=>!option.issues.length);\n const cards=alternatives.map');
change("'<h3>'+esc(candidate.title)+'</h3>'+floor(candidate)", "'<div class=\"compare-card-head\"><h3>'+esc(candidate.title)+'</h3>'+\n   (index===recommendedIndex?recommendBadge():'')+'</div>'+floor(candidate)");
for (const item of ['result','candidate']) {
 const group = item === 'result' ? "'layout'" : "'compare-'+index";
 change('esc(priceLabel('+item+'))', 'digits(priceLabel('+item+'),'+group+'+\'-price\')');
 change('esc(capacitySummary('+item+'))', 'digits(capacitySummary('+item+'),'+group+'+\'-capacity\')');
}
change("(result.usableFree==null?'—':result.usableFree+' cm²')", "(result.usableFree==null?'—':digits(result.usableFree,'layout-free')+' cm²')");
change("'+remaining+'</dd></dl>'", "'+digits(remaining,'compare-'+index+'-free')+'</dd></dl>'");
change("'+marked.size+' / '+result.steps.length+' 项完成", "'+digits(marked.size,'checked')+' / '+result.steps.length+' 项完成");

change(" const app=document.querySelector('#app');", " const app=document.querySelector('#app');\n const before=readUIFrame(app);");
change("app.querySelector('.device .content').scrollTop=scrollTop;", "app.querySelector('.device .content').scrollTop=scrollTop;\n   finishUIRender(app,before);");
change('function start(zone, exampleId) {', 'function start(zone, exampleId) {\n isoView=false;');
change(" if(isStatic)return;\n if(d.case)", " if(isStatic)return;\n if(d.viewToggle!==undefined){\n  isoView=!isoView;render();\n  document.querySelector('[data-view-toggle]')?.focus({preventScroll:true});return;\n }\n if(d.case)");
change("updatePose(item,x,y,item.rotation??(item.rotated?90:0));", "updatePose(item,x,y,item.rotation??(item.rotated?90:0));\n animateLanding(item.id);");
change('<p class="saved-confirmation" role="status">清单已保存在「我的」。</p>', '');
change("  document.querySelector(saved?'.device [data-go=\"9\"]'",
 "  if(saved)showUiToast('清单已保存');\n  document.querySelector(saved?'.device [data-go=\"9\"]'");
change("listNotice='已删除「'+listName(record)+'」。';", "listNotice='';showUiToast('已删除「'+listName(record)+'」');");
change("listNotice='清单已改名为「'+name+'」。';", "listNotice='';showUiToast('清单已改名为「'+name+'」');");

change('render();\n</script></body>', display+'\nrender();\n</script></body>');
await writeFile(file('../小空间改造 V4 UI优化版.html'), html);
console.log('已生成小空间改造 V4 UI优化版.html');
