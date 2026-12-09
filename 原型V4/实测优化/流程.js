const measureSteps=[
 ['量净宽','尺子从左侧能用的边量到右侧能用的边。挡板、墙面和占位不算进去。','width'],
 ['量净深','从靠墙的后边直量到前边。桌沿是斜的，分别量两处，记下较短的一处。','depth'],
 ['量净高','从摆放面垂直量到物件正上方最低的障碍底面。避开改造区的灯具无需计入。','height']
];
let guideStep=0, confirmedMeasure='', savedBaseline='';
const measureKey=()=>JSON.stringify(['zone','width','depth','height','front','openingType','openingDepth'].map(key=>form[key]));

function measureWarnings() {
 const width=Number(form.width), depth=Number(form.depth), height=Number(form.height);
 const warnings=[];
 if(form.zone==='desk' && depth>=100)warnings.push('桌面净深 '+depth+' cm 偏大。请确认输入的是厘米，并检查宽和深是否填反。');
 else if(form.zone==='desk' && width>0 && depth>width*1.45 && depth>=60)warnings.push('净深明显大于净宽。请检查宽和深的方向，窄长空间也可以按实测继续。');
 if(height>=220)warnings.push('请量到摆放区正上方最低的障碍底面。空间内没有遮挡时，可以保留实测值。');
 return warnings;
}
function updateMeasurePanel() {
 const node=document.querySelector('[data-measure-warnings]');
 if(node)node.textContent=measureWarnings().join(' ');
}
function measurementGuide() {
 if(isStatic||boardRendering)return '';
 const [title,body,direction]=measureSteps[guideStep];
 const locked=form.caseId&&confirmedMeasure===measureKey();
 return '<details class="helper-box" open><summary>三步量法</summary><div class="guide-demo" data-direction="'+direction+'" aria-hidden="true"><i></i><b>↔</b></div>'+
 '<p><strong>'+title+'</strong>　'+body+'</p><div class="helper-actions">'+measureSteps.map(([label],i)=>
 '<button class="btn" data-guide-step="'+i+'" aria-pressed="'+(guideStep===i)+'">'+label+'</button>').join('')+'</div>'+
 '<p>遇到 L 形、斜顶或凸角，先选一块能完整摆放的矩形，按其中最窄、最低处量。可以把空间拆成多个方案。</p></details>'+
 (locked?'':'<p class="measure-warning" data-measure-warnings role="status">'+esc(measureWarnings().join(' '))+'</p>'+
 '<button class="btn" data-swap-size>交换宽和深</button>'+
 '<label class="measure-confirm"><input type="checkbox" data-confirm-size '+(confirmedMeasure===measureKey()?'checked':'')+'>我已用卷尺复核净宽、净深和净高</label>');
}
function measureGate(target) {
 if(current<2||current>5||target<4||target>8||validate(form,false)||confirmedMeasure===measureKey())return false;
 if(current!==3)openPage(3);
 error='请再核对一次净宽、净深和净高，勾选「我已用卷尺复核」后继续。';
 render();
 document.querySelector('[data-confirm-size]')?.focus();
 return true;
}


function customPanel() {
 if(isStatic||boardRendering)return '';
 const items=optionsFor(form,style).filter(item=>item.sku.startsWith('custom-'));
 return '<details class="helper-box" '+(customOpen?'open':'')+'><summary>自定义新增物品'+(items.length?' · '+items.length+' 件':'')+'</summary>'+
 '<form data-custom-item><label>物品名称<input name="itemName" maxlength="40" required></label>'+
 '<div class="sizegrid tri">'+[['width','宽 cm'],['depth','深 cm'],['height','高 cm']].map(([key,label])=>
 '<label>'+label+'<input type="number" min=".1" max="500" step=".1" name="'+key+'" required></label>').join('')+'</div>'+
 '<label>预计到手价（元，含运费和安装费）<input name="price" type="number" min="0" max="1000000" step=".01" required></label>'+
 '<label>商品链接（可选）<input name="url" type="url" maxlength="1000"></label><button class="btn" type="submit">添加并优先试摆</button></form>'+
 '<p>自录物品会进入当前方案的试摆候选，仍需通过预算和实际尺寸检查。</p>'+
 items.map(item=>'<p><strong>'+esc(item.name)+'</strong> · '+distance(item)+' · ¥'+item.price+
 ' <button class="btn" data-custom-remove="'+esc(item.sku)+'">移除</button></p>').join('')+'</details>';
}
let customOpen=false;
function httpsLink(value) {
 try {const url=new URL(value);return url.protocol==='https:'&&!url.username&&!url.password?url.href:'';}catch{return '';}
}
function copyReadableList(record) {
 const planResult=plan(record.form,record.style,record.selection);
 const lines=[listName(record),planResult.title+' · '+distance(planResult.space),
  '物件参考合计 ¥'+planResult.price,'',
  ...planResult.steps.map((step,index)=>(record.marked?.includes(index)?'✓ ':'□ ')+step)];
 const summary=lines.join('\n');
 const fallback=()=>downloadList(new File([summary],listName(record).replace(/[\\/:*?"<>|]/g,'_')+'.txt',{type:'text/plain;charset=utf-8'}));
 if(navigator.clipboard?.writeText)navigator.clipboard.writeText(summary).then(()=>showUiToast('已复制清单，可以发到聊天。'),fallback);
 else fallback();
}
document.addEventListener('click',event=>{
 const data=event.target.closest('button')?.dataset;
 if(!data||isStatic)return;
 if(data.guideStep!==undefined){
  guideStep=Number(data.guideStep);render();document.querySelector('[data-guide-step="'+guideStep+'"]')?.focus({preventScroll:true});
 }
 if(data.swapSize!==undefined){
  [form.width,form.depth]=[form.depth,form.width];
  confirmedMeasure='';clearAI();resetSelectionProgress();render();
  document.querySelector('[data-form="width"]')?.focus({preventScroll:true});
 }
 if(data.customRemove){
  form.customItems=form.customItems.filter(item=>item?.sku!==data.customRemove);
  customOpen=true;selection=0;clearAI();resetSelectionProgress();render();
 }
});
document.addEventListener('change',event=>{
 if(event.target.matches('[data-confirm-size]'))confirmedMeasure=event.target.checked?measureKey():'';
});
document.addEventListener('submit',event=>{
 if(!event.target.matches('[data-custom-item]')||isStatic)return;
 event.preventDefault();
 const values=new FormData(event.target), name=values.get('itemName').trim();
 const items=Array.isArray(form.customItems)?form.customItems:[];
 const url=values.get('url').trim();
 const link=httpsLink(url);
 if(items.length>=8||!name||url&&!link){
  const field=event.target.elements[items.length>=8||!name?'itemName':'url'];
  field.setCustomValidity(items.length>=8?'最多可保留 8 件自定义候选，请先移除一件。':!name?'请输入物品名称。':'请填写以 https:// 开头的商品页地址。');
  field.reportValidity();
  field.addEventListener('input',()=>field.setCustomValidity(''),{once:true});
  return;
 }
 const item={sku:'custom-'+newListId(),name,price:Number(values.get('price')),
  ...Object.fromEntries(['width','depth','height'].map(key=>[key,Number(values.get(key))])),sourceUrl:link};
 form.customItems=[...items,item];
 selection=optionsFor(form,style).findIndex(option=>option.sku===item.sku);
 customOpen=true;clearAI();resetSelectionProgress();render();
 showUiToast('已加入候选 · '+name);
});
