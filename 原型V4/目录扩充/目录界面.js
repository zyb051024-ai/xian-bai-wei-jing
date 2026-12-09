function itemHex(item) {
 return /^#[0-9a-f]{6}$/i.test(item.color?.hex||'') ? item.color.hex : '';
}

function footprintColor(item) {
 const hex=itemHex(item);
 if(!hex||item.kind!=='new')return '';
 const [r,g,b]=hex.slice(1).match(/../g).map(value=>{
  const channel=parseInt(value,16)/255;
  return channel<=.04045?channel/12.92:((channel+.055)/1.055)**2.4;
 });
 const darkText=.2126*r+.7152*g+.0722*b>.179;
 return '--item-color:'+hex+';--item-text:'+(darkText?'#000':'#fff')+';';
}

function finishLine(item) {
 const hex=itemHex(item);
 if(!hex||!item.material)return '';
 return '<span class="catalog-finish"><i style="--swatch:'+hex+'" aria-hidden="true"></i>'+
  esc(item.material)+' · '+esc(item.color.name)+'</span>';
}

function sourceLinks(item) {
 if(!item.sourceUrl)return '';
 const link=(url,text)=>'<a href="'+esc(url)+'" target="_blank" rel="noreferrer">'+text+'</a>';
 return '<div class="material-links">'+(item.sourceUrl===item.priceUrl?
  link(item.sourceUrl,'宜家规格与参考价'):
  link(item.sourceUrl,'产品规格')+(item.priceUrl?' · '+link(item.priceUrl,'参考售价'):''))+'</div>';
}

let showCatalog=false;
function catalogPanel() {
 if(boardRendering||data.has('board'))return '';
 const items=catalog[form.zone]?.[style]||[];
 if(!items.length)return '';
 const rows=items.map(item=>{
  const needsDepth=item.depth===null;
  const size=needsDepth?'宽 '+item.width+' × 高 '+item.height+' cm · 占地深度待复量':distance(item);
  return '<li data-catalog-sku="'+esc(item.sku)+'"><div class="catalog-row-head"><strong>'+esc(item.name)+'</strong>'+
   '<span>'+(item.price==null?'待核价':'¥'+item.price)+'</span></div>'+
   '<span class="catalog-size">'+esc(size)+'</span>'+finishLine(item)+
   (needsDepth?'<span class="catalog-size">复量后可作为已有物品录入布局。</span>':'')+
   '<small>'+esc(item.source)+'</small>'+sourceLinks(item)+'</li>';
 }).join('');
 return '<details class="catalog-panel" '+(showCatalog?'open':'')+'><summary><span>查看'+
  esc(styles[style])+'物件目录 <small>'+items.length+' 件</small></span></summary>'+
  '<ul>'+rows+'</ul></details>';
}

document.addEventListener('toggle',event=>{
 if(event.target instanceof HTMLDetailsElement&&event.target.isConnected&&event.target.matches('.catalog-panel'))
  showCatalog=event.target.open;
},true);
