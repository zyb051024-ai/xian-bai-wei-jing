/* Space photographs are annotated in their original image coordinates (0–100%). */
const asset = name => window.embeddedAssets?.[name] || name;
const photoUI = (() => {
  const elementNames = ['洞洞板', '灯光', '原木色'];
  let gesture = null;
  const tags = () => elementNames.filter(tag => form.referenceTags?.includes(tag));
  const boxStyle = box => 'left:'+box.x+'%;top:'+box.y+'%;width:'+box.width+'%;height:'+box.height+'%';
  function validBox(box) {
    return box && ['x','y','width','height'].every(key => Number.isFinite(box[key])) &&
      box.x >= 0 && box.y >= 0 && box.width > 0 && box.height > 0 &&
      box.x + box.width <= 100 && box.y + box.height <= 100;
  }
  function regionBox(box, contents = '') {
    return '<span class="image-region" '+(validBox(box)?'style="'+boxStyle(box)+'"':'hidden')+'>'+contents+'</span>';
  }
  function regionCaption() {
    const box = form.photoRegion;
    return validBox(box) ? '已框选宽 '+box.width+'%、高 '+box.height+'% 的区域。' : '拖动照片框出改造范围，也可以输入边界。';
  }
  function annotationFields() {
    const box = form.photoRegion || {x:0,y:0,width:100,height:100};
    return '<details class="region-fields"><summary>按百分比输入边界</summary><div class="sizegrid">'+
      Object.entries({x:'左边距', y:'顶边距', width:'范围宽度', height:'范围高度'}).map(([key,name]) =>
        '<label class="field"><span>'+name+'</span><div><input type="number" min="'+(['x','y'].includes(key)?0:1)+'" max="100" data-region-key="'+key+'" value="'+Number(box[key])+'"><small>%</small></div></label>').join('')+
      '</div><button class="btn" data-photo-cmd="apply-region">应用边界</button></details>';
  }
  function photoPanel() {
    const source = photo
      ? '<div class="annotate-frame" data-region-editor><img draggable="false" src="'+esc(photo)+'" alt="在原图上标记可改造区域">'+regionBox(form.photoRegion)+'</div>'+
        '<p class="caption" data-region-status aria-live="polite">'+regionCaption()+'</p>'+annotationFields()
      : '<div class="photo-empty">可拍下桌面角落或床边的实际位置</div>';
    const referencePreview = reference
      ? '<div class="ref-row"><img src="'+esc(reference)+'" alt="所选风格参考图"><span>参考图已添加</span></div>'
      : '';
    return head('空间照片','框出要改造的位置，再用厘米记录实际尺寸。')+source+
      '<div class="photo-tools">'+action('photo',photo?'更换空间照片':'添加空间照片','text')+action('reference',reference?'更换风格参考图':'添加风格参考图（可选）','text')+'</div>'+
      referencePreview+'<fieldset class="reference-tags"><legend>想借鉴的元素</legend>'+
      elementNames.map(tag => '<label><input type="checkbox" data-ref-tag="'+tag+'" '+(tags().includes(tag)?'checked':'')+'>'+tag+'</label>').join('')+'</fieldset>'+
      (error?'<p class="issue" role="alert">'+esc(error)+'</p>':'')+'<div class="actions">'+go(3,'填写尺寸')+'</div>';
  }
  function home() {
    return '<figure class="photo-scene home-scene"><img src="'+esc(deskPhoto)+'" alt="靠窗桌面的场景示意">'+
      '<figcaption class="scene-copy"><h2 class="title">小空间改造</h2><p>测量桌面角落或床边，再试摆收纳物件</p></figcaption></figure>'+
      '<section class="home-controls">'+(resumePage?'<div class="actions">'+action('resume','继续当前改造','primary')+'</div>':'')+
      '<div class="actions"><button class="btn primary" data-start="desk">开始桌面改造</button><button class="btn" data-start="bed">改造床边</button></div>'+
      '<h3 class="section">工作稿验收案例</h3><div class="case-entries">'+
      [['corner','桌面角落','32 × 24 × 35 cm'],['low','净高不足','同一增高架 · 净高 30 cm'],['door','床边开门','检查门扇与通行宽度']].map(([id,label,detail]) =>
        '<button class="entry" data-case="'+id+'"><span><strong>'+label+'</strong><small>'+detail+'</small></span><span class="arrow">'+icon('arrow')+'</span></button>').join('')+'</div></section>';
  }
  function styleChoice(value,label,detail) {
    return '<button class="style-option scene-option" data-style="'+value+'" aria-pressed="'+(style===value)+'">'+
      '<img src="'+esc(asset('style-'+value+'.jpg'))+'" alt=""><span><strong>'+esc(label)+'</strong><small>'+esc(detail)+'</small></span><i class="radio"></i></button>';
  }
  function preferences() {
    return head('改造偏好','选择喜欢的风格，再设定添置预算。')+
      '<div class="style-grid">'+styleOptions.map(option=>styleChoice(...option)).join('')+'</div>'+
      '<p class="caption">风格图片为项目生成的场景示意。</p>'+field('添置预算','budget',form.budget,'元')+
      '<label class="field quantity-select"><span>最多添置几件</span><select data-setting="maxAdditions">'+[1,2,3].map(n=>'<option value="'+n+'" '+(Number(form.maxAdditions||1)===n?'selected':'')+'>'+n+' 件</option>').join('')+'</select></label>'+
      '<p class="caption">按课程演示估价筛选，规格与价格来源见布局或清单。</p>'+
      (error?'<p class="issue" role="alert">'+esc(error)+'</p>':'')+'<div class="actions">'+go(5,'生成尺寸方案')+'</div>';
  }
  function offlineProjection(layout) {
    const parts = layout.places.filter(item => item.kind==='new').map((item,index) => {
      const bounds={x:item.x/layout.space.width*100,y:item.y/layout.space.depth*100,
        width:item.width/layout.space.width*100,height:item.depth/layout.space.depth*100};
      return '<span class="projected-part" style="'+boxStyle(bounds)+'" title="'+esc(item.name)+'">'+(index+1)+'</span>';
    }).join('');
    return '<figure class="projected-scene"><div class="annotate-frame"><img src="'+esc(photo)+'" alt="改造空间的原图">'+
      (validBox(form.photoRegion)?regionBox(form.photoRegion,parts):'')+'</div><figcaption>'+
      (validBox(form.photoRegion)?'选区内按俯视比例叠加编号占位，尺寸以实测图为准。':'空间原图，框选范围后可叠加方案占位。')+'</figcaption></figure>';
  }
  function preview(layout) {
    const demo = aiView==='demo'||boardRendering||(!photo&&!aiResult&&aiView!=='current');
    const scene = demo ? photoComparison(deskPhoto,asset('AI 电竞改造样例.png'),true)
      : aiResult ? photoComparison(photo,aiResult,false) : photo ? offlineProjection(layout) : '';
    const additions = layout.additions || (layout.addition?[layout.addition]:[]);
    const items = additions.map((item,index) =>
      '<li><strong>'+String(index+1)+' · '+esc(item.name)+'</strong><span>'+distance(item)+'</span></li>').join('');
    const gen = !demo && serverReady && photo && !layout.issues.length
      ? '<div class="actions"><button class="btn" data-action="generate" '+(aiBusy?'disabled':'')+'>'+(aiBusy?'正在生成…':aiResult?'重新生成效果图':'在线生成效果图')+'</button></div><p class="caption">点击后，照片、选区、参考元素和实测方案将发送到图像服务。</p>' : '';
    return scene+'<section class="result-panel">'+head(demo?'离线前后演示':'效果预览')+
      (demo?'<p class="lead">此组预生成图片展示 100 × 55 cm 书桌的改造前后。当前验收方案的实测数据见尺寸布局。</p>'+
        '<div class="actions"><button class="btn primary" data-photo-cmd="current">返回当前方案</button>'+go(5,'查看尺寸',false)+'</div>':
        (!photo?'<p class="lead">添加空间照片可预览占位，也可以直接体验离线前后演示。</p>':'')+
        (aiResult?'<p class="caption">AI 生成效果，尺寸以俯视图为准。</p>':'')+
        (items?'<ol class="preview-parts">'+items+'</ol>':'')+
        (tags().length?'<p class="caption">参考元素 · '+tags().join('、')+'</p>':'')+
        '<div class="actions"><button class="btn primary" data-photo-cmd="demo">离线前后演示</button>'+go(5,'查看尺寸',false)+'</div>'+
        '<div class="preview-controls"><button class="btn text" data-go="2">'+(photo?'编辑照片与选区':'添加空间照片')+'</button>'+go(7,'比较方案',false)+'</div>'+
        gen+(photo&&!serverReady?'<p class="caption">当前可查看照片占位和离线前后演示。</p>':'')+
        (aiMessage?'<p class="note" role="status">'+esc(aiMessage)+'</p>':''))+'</section>';
  }
  function point(event,frame) {
    const bounds=frame.getBoundingClientRect();
    const percent = value => Math.max(0,Math.min(100,Math.round(value*100)));
    return {x:percent((event.clientX-bounds.left)/bounds.width),y:percent((event.clientY-bounds.top)/bounds.height)};
  }
  function rect(a,b) {
    return {x:Math.min(a.x,b.x),y:Math.min(a.y,b.y),width:Math.abs(a.x-b.x),height:Math.abs(a.y-b.y)};
  }
  function paintBox(frame,box) {
    const outline=frame.querySelector('.image-region');
    outline.hidden=!validBox(box);
    if(!outline.hidden)outline.style.cssText=boxStyle(box);
  }
  function acceptBox(frame,box) {
    form.photoRegion=box;
    clearAI();
    resetSelectionProgress();
    paintBox(frame,box);
    const panel=frame.closest('.content');
    panel.querySelector('[data-region-status]').textContent=regionCaption();
    for(const input of panel.querySelectorAll('[data-region-key]'))input.value=box[input.dataset.regionKey];
  }
  document.addEventListener('pointerdown',event => {
    const frame=event.target.closest('[data-region-editor]');
    if(!frame||isStatic||event.button!==0||!event.isPrimary)return;
    gesture={frame,start:point(event,frame),id:event.pointerId};
    frame.setPointerCapture(event.pointerId);
  });
  document.addEventListener('pointermove',event=>{
    if(gesture?.id===event.pointerId)paintBox(gesture.frame,rect(gesture.start,point(event,gesture.frame)));
  });
  document.addEventListener('pointerup',event=>{
    if(gesture?.id!==event.pointerId)return;
    const {frame,start}=gesture; gesture=null;
    const box=rect(start,point(event,frame));
    if(validBox(box))acceptBox(frame,box);
    else paintBox(frame,form.photoRegion);
  });
  document.addEventListener('lostpointercapture',event=>{
    if(gesture?.id!==event.pointerId)return;
    paintBox(gesture.frame,form.photoRegion); gesture=null;
  });
  document.addEventListener('click',event=>{
    const command=event.target.closest('[data-photo-cmd]')?.dataset.photoCmd;
    if(isStatic||!command)return;
    if(command==='apply-region'){
      const panel=event.target.closest('.content');
      const box=Object.fromEntries([...panel.querySelectorAll('[data-region-key]')].map(el=>[el.dataset.regionKey,el.value===''?NaN:Number(el.value)]));
      if(!validBox(box)){panel.querySelector('[data-region-status]').textContent='请输入图内的有效范围：宽、高大于 0，右侧和底部边界不超过 100%。';return;}
      acceptBox(panel.querySelector('[data-region-editor]'),box);
    }else{aiView=command==='demo'?'demo':'current';render();document.querySelector('.result-panel .title')?.scrollIntoView({block:'nearest'});}
  });
  document.addEventListener('change',event=>{
    const tag=event.target.dataset.refTag;
    if(isStatic||!elementNames.includes(tag))return;
    const selected=new Set(tags());event.target.checked?selected.add(tag):selected.delete(tag);
    form.referenceTags=[...selected];clearAI();resetSelectionProgress();
  });
  return {home,photoPanel,preferences,preview,tags};
})();
