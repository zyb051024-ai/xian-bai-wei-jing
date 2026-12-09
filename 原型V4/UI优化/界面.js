const emptyIcons = {
 image:'<rect x="2" y="3" width="12" height="10" rx="2"/><circle cx="6" cy="6.5" r="1"/><path d="m3.5 11 3-2.5 1.5 1 2.5-2 2 3.5"/>',
 box:'<path d="m2 5 6-3 6 3v6l-6 3-6-3V5Zm0 0 6 3 6-3M8 8v6M5 3.5l6 3"/>',
 clipboard:'<rect x="3" y="3.5" width="10" height="11" rx="2"/><rect x="6" y="2" width="4" height="3" rx="1"/><path d="M6 8h4m-4 3h4"/>'
};
const filledTabs = {
 home:'<path fill-rule="evenodd" d="M1.7 7 8 1.5 14.3 7v6.1a1 1 0 0 1-1 1H10v-4H6v4H2.7a1 1 0 0 1-1-1V7Z"/>',
 mine:'<circle cx="8" cy="5" r="2.7"/><path d="M2.8 13.7v-1a5.2 5.2 0 0 1 10.4 0v1H2.8Z"/>'
};
function tabIcon(symbol, active) {
 return active ? '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">'+
  filledTabs[symbol]+'</svg>' : icon(symbol);
}
function emptyMark(symbol) {
 return '<span class="empty-mark"><svg width="22" height="22" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+
  emptyIcons[symbol]+'</svg></span>';
}
const statusBar = '<div class="status-bar" aria-hidden="true"><span>9:41</span>'+
 '<svg width="61" height="14" viewBox="0 0 61 14" fill="none">'+
 '<path fill="currentColor" d="M1 9h2.5v4H1zM5 7h2.5v6H5zM9 4.5h2.5V13H9zM13 2h2.5v11H13z"/>'+
 '<path d="M21 5a10 10 0 0 1 14 0m-11.5 2.5a6.5 6.5 0 0 1 9 0m-6.5 2.5a3 3 0 0 1 4 0" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>'+
 '<circle cx="28" cy="12.1" r="1" fill="currentColor"/><rect x="40" y="2.7" width="18" height="9" rx="2" stroke="currentColor"/>'+
 '<rect x="42" y="4.7" width="12.5" height="5" rx="1" fill="currentColor"/><path d="M60 5.5v3.5" stroke="currentColor" stroke-linecap="round"/></svg></div>';
const miniCapsule = '<span class="mini-capsule" aria-hidden="true">'+
 '<svg width="18" height="18" viewBox="0 0 16 16" fill="currentColor"><circle cx="4" cy="8" r="1.1"/><circle cx="8" cy="8" r="1.1"/><circle cx="12" cy="8" r="1.1"/></svg><i></i>'+
 '<svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8" cy="8" r="4.5"/><circle cx="8" cy="8" r="1.4" fill="currentColor" stroke="none"/></svg></span>';

let isoView=false;
function planViewSwitch(showIso) {
 return '<div class="layout-view-switch"><strong>'+(showIso?'等距视图':'俯视图')+'</strong>'+
  '<button class="btn view-button" data-view-toggle aria-pressed="'+showIso+'">'+icon('layers')+
  (showIso?'返回俯视图':'等距视图')+'</button></div>';
}
function insideDimensions({width,depth}) {
 return '<span class="measure-inside width" aria-hidden="true"><i></i><b>'+width+
  ' cm</b><i></i></span><span class="measure-inside depth" aria-hidden="true"><i></i><b>'+depth+' cm</b><i></i></span>';
}
function recommendBadge() {
 return '<span class="recommend-tag" title="当前条件下无布局冲突">'+icon('check')+'推荐</span>';
}

const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)');
function digits(value, key) {
 let index=0;
 return esc(value).replace(/-?\d+(?:\.\d+)?/g, value =>
  '<span class="metric-digit" data-digit="'+key+'-'+index+++'" data-target="'+value+'">'+value+'</span>');
}
function readUIFrame(app) {
 const screen=app.querySelector('.review .device');
 return {
  page:screen?.dataset.page,
  digits:new Map(Array.from(screen?.querySelectorAll('[data-digit]')||[],
   item=>[item.dataset.digit,Number(item.textContent)]))
 };
}
function animateDigit(node, previous) {
 const target=Number(node.dataset.target);
 if(target===previous || target===0&&previous===undefined)return;
 const from=previous??0;
 const decimals=node.dataset.target.split('.')[1]?.length||0;
 const start=performance.now();
 node.classList.add('rolling');
 node.textContent=from.toFixed(decimals);
 function frame(now) {
  if(!node.isConnected)return;
  const progress=Math.min(1,(now-start)/300);
  node.textContent=progress===1?node.dataset.target:
   (from+(target-from)*(1-(1-progress)**3)).toFixed(decimals);
  if(progress<1)requestAnimationFrame(frame);
 }
 requestAnimationFrame(frame);
}
function finishUIRender(app, previous) {
 if(reduceMotion.matches)return;
 const screen=app.querySelector('.review .device');
 if(!screen)return;
 const pageChanged=previous.page!==screen.dataset.page;
 if(pageChanged)screen.querySelector('.content').classList.add('page-enter');
 for(const digit of screen.querySelectorAll('[data-digit]'))
  animateDigit(digit,pageChanged?undefined:previous.digits.get(digit.dataset.digit));
}
function animateLanding(id) {
 if(reduceMotion.matches)return;
 document.querySelector('[data-drag-item="'+CSS.escape(id)+'"]')?.classList.add('landed');
}

let toastTimer;
function showUiToast(text) {
 const screen=document.querySelector('.review .device');
 if(!screen)return;
 document.querySelector('.ui-toast')?.remove();
 clearTimeout(toastTimer);
 const toast=document.createElement('div');
 toast.className='ui-toast';
 toast.dataset.theme=screen.dataset.theme;
 toast.setAttribute('role','status');
 const rect=screen.getBoundingClientRect();
 toast.style.setProperty('--toast-top',Math.max(12,rect.top+32)+'px');
 toast.style.setProperty('--toast-left',rect.left+rect.width/2+'px');
 const label=document.createElement('span');
 toast.insertAdjacentHTML('beforeend',icon('check'));
 toast.append(label);
 document.body.append(toast);
 requestAnimationFrame(()=>{label.textContent=text;});
 toastTimer=setTimeout(()=>toast.remove(),2000);
}

function loadingIndicator() {
 return '<div class="ai-loading"><span class="ai-loading-track" role="progressbar" aria-label="生成改造效果图"></span>'+
  '<p role="status">'+esc(aiMessage||'正在生成改造效果图')+'</p></div>';
}
