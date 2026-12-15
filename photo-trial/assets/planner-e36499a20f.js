"use strict";
/* ================= 数据 ================= */
var IKEA_SRC="宜家中国官网 2026-12-04 核对，价格以官网为准";
var DEMO_SRC="参考规格 · 价格为估算";

/* 物品：w宽 d深 h高(cm) price(元) mat材质 color颜色 src来源 store收纳估算(约可放书本数,演示假设) */
function it(name,w,d,h,price,mat,color,src,store){return{name:name,w:w,d:d,h:h,price:price,mat:mat,color:color,src:src,store:store||0};}
var CATALOG={
 gaming:{desk:[
   it("SKÅDIS 斯考迪斯洞洞板·黑",56,4,56,99.99,"粉末喷涂钢","哑光黑",IKEA_SRC,6),
   it("金属显示器增高架",50,22,12,129,"粉末喷涂金属","哑光黑 #292D34",DEMO_SRC,4),
   it("TERTIAL 工作灯·深灰",17,17,35,89.99,"喷漆钢","深灰",IKEA_SRC,0),
   it("桌边理线盒",32,13,16,24.9,"ABS 塑料","炭黑",DEMO_SRC,2)],
  bed:[
   it("EKET 伊克特带门柜·深灰",35,35,35,250,"刨花板贴面","深灰",IKEA_SRC,10),
   it("感应夜灯",8,4,10,19.99,"ABS 塑料","哑光黑",DEMO_SRC,0),
   it("耳机挂架",12,10,24,39,"铝合金","枪灰",DEMO_SRC,0)]},
 minimal:{desk:[
   it("KVISSLE 桌面收纳",36,18,14,99.99,"喷漆钢","白色",IKEA_SRC,8),
   it("立式文件架",30,18,32,39.9,"PP 塑料","雾白",DEMO_SRC,9),
   it("浅口整理盘",24,16,4,26,"竹纤维","浅米",DEMO_SRC,2),
   it("矮款收纳盒",22,14,10,28,"无纺布","奶油白",DEMO_SRC,4)],
  bed:[
   it("EKET 伊克特带门柜·白",35,35,35,250,"刨花板贴面","白色",IKEA_SRC,10),
   it("床边挂篮",28,12,18,35,"喷漆钢丝","白色",DEMO_SRC,4),
   it("小夜灯",10,10,14,29,"硅胶","暖白",DEMO_SRC,0)]},
 focus:{desk:[
   it("TERTIAL 工作灯·白",17,17,35,79.99,"喷漆钢","白色",IKEA_SRC,0),
   it("木质桌面书架",42,20,30,89,"松木","浅原木",DEMO_SRC,14),
   it("VARIERA 瓦瑞拉收纳盒",32,13,16,14.99,"PP 塑料","白色",IKEA_SRC,5),
   it("软木留言板",40,3,30,25,"软木","原木色",DEMO_SRC,0)],
  bed:[
   it("LENNART 列纳特抽屉柜",30,34,56,79.99,"喷漆钢","白色",IKEA_SRC,12),
   it("床头书立",18,14,16,19,"钢","米白",DEMO_SRC,5),
   it("阅读小灯",10,10,22,45,"铝","银灰",DEMO_SRC,0)]},
 craft:{desk:[
   it("SKÅDIS 斯考迪斯洞洞板·白",56,4,56,99.99,"粉末喷涂钢","白色",IKEA_SRC,6),
   it("KVISSLE 信盘",32,25,32,179,"喷漆钢","白色",IKEA_SRC,10),
   it("分区材料盒",28,18,9,32,"PP 塑料","半透明",DEMO_SRC,4),
   it("工具筒三件套",12,12,14,22,"陶","焦糖棕",DEMO_SRC,2)],
  bed:[
   it("藤编收纳筐",32,24,24,49,"藤编","自然藤色",DEMO_SRC,8),
   it("布艺挂袋",30,6,40,27,"棉麻","燕麦色",DEMO_SRC,5),
   it("小夜灯",10,10,14,29,"硅胶","暖白",DEMO_SRC,0)]},
 retro:{desk:[
   it("EKET 伊克特两抽柜·胡桃木纹",35,35,35,450,"刨花板贴面","胡桃木纹",IKEA_SRC,10),
   it("TERTIAL 工作灯·米黄",17,17,35,79.99,"喷漆钢","米黄",IKEA_SRC,0),
   it("藤编桌面篮",30,20,14,42,"藤编","深藤色",DEMO_SRC,5),
   it("黄铜笔筒",9,9,11,36,"黄铜","做旧金",DEMO_SRC,1)],
  bed:[
   it("EKET 伊克特两抽柜·胡桃木纹",35,35,35,450,"刨花板贴面","胡桃木纹",IKEA_SRC,10),
   it("织物收纳箱",32,24,22,39,"棉麻","焦糖棕",DEMO_SRC,8),
   it("复古小台灯",14,14,26,69,"金属+织物罩","奶油黄",DEMO_SRC,0)]},
 green:{desk:[
   it("原木植物架",40,18,32,79,"松木","浅原木",DEMO_SRC,3),
   it("陶瓷花盆组",24,16,14,45,"陶","鼠尾草绿",DEMO_SRC,0),
   it("藤编收纳篮",30,20,16,42,"藤编","自然藤色",DEMO_SRC,5),
   it("KVISSLE 桌面收纳",36,18,14,99.99,"喷漆钢","白色",IKEA_SRC,8)],
  bed:[
   it("原木床边几",36,28,42,119,"松木","浅原木",DEMO_SRC,6),
   it("绿植小盆栽",14,14,22,29,"陶+绿植","陶土色",DEMO_SRC,0),
   it("棉麻收纳袋",28,16,24,33,"棉麻","米白",DEMO_SRC,6)]}
};
var CORNER_SHELF=it("桌角增高架",30,22,34,55,"演示规格","—",DEMO_SRC,6);
var DOOR_CABINET=it("EKET 伊克特带门柜",35,35,35,250,"刨花板贴面","白色",IKEA_SRC,10);

var DRAFT_FIELDS=["dims","confirmed","style","budget","maxItems","custom","minBooks","owned","kept","needs","spine","outside","photo","photoName","a4","borrowed","manual","manualRot","undoStack","tasks","planSel","comparePos","photoSize","measurement","photoCorners","cornerDraft","reference","layouts","recordId","mode","limits","paused","zero23"];
function cloneDraft(o){return JSON.parse(JSON.stringify(o));}
function snapshotDraft(){
  var d={};DRAFT_FIELDS.forEach(function(k){d[k]=cloneDraft(S[k]);});
  S.drafts[S.zone]=d;
}
function defaultDraft(zone){
  return{dims:zone==="desk"?{w:120,d:60,h:80,front:20}:{w:80,d:45,h:70,front:0},
    confirmed:false,style:"gaming",budget:300,maxItems:3,custom:[],minBooks:0,owned:[],kept:[],needs:{},spine:2.5,outside:0,photo:null,photoName:null,
    a4:false,borrowed:["增高架","洞洞板","灯光"],manual:{},manualRot:{},undoStack:[],tasks:{},
    planSel:"A",comparePos:50,photoSize:null, measurement:null, photoCorners:null, cornerDraft:null, reference:null, layouts:{}, recordId:null,mode:0,limits:[300,100,0],paused:null,zero23:null};
}
function applyDraft(zone){
  var d=S.drafts[zone]||defaultDraft(zone);
  DRAFT_FIELDS.forEach(function(k){S[k]=cloneDraft(d[k]);});
}

/* ================= 校验逻辑（真实计算） ================= */
/* 单件校验：area{w,d,h} item{w,d,h} -> 余量与问题 */
function checkSingle(area,item){
  var clearance={w:+(area.w-item.w).toFixed(1),d:+(area.d-item.d).toFixed(1),h:+(area.h-item.h).toFixed(1)};
  var issues=[];
  if(clearance.w<0)issues.push("宽度超出 "+Math.abs(clearance.w)+"cm");
  if(clearance.d<0)issues.push("深度超出 "+Math.abs(clearance.d)+"cm");
  if(clearance.h<0)issues.push("高度超出 "+Math.abs(clearance.h)+"cm（超高 "+Math.abs(clearance.h)+"cm）");
  return{fit:issues.length===0,clearance:clearance,issues:issues};
}
/* 三个验收案例 */
function runCase(id){
  if(id==="corner"){
    var r=checkSingle({w:32,d:24,h:35},CORNER_SHELF);
    return{id:id,title:"桌面角落 32×24×35cm",fit:r.fit,clearance:r.clearance,issues:r.issues,
      text:"增高架 30×22×34cm 可容纳，剩余宽 "+r.clearance.w+" / 深 "+r.clearance.d+" / 高 "+r.clearance.h+"cm。净高余量只有 1cm，建议复量净高并检查取物空间。"};
  }
  if(id==="low"){
    var r2=checkSingle({w:32,d:24,h:30},CORNER_SHELF);
    return{id:id,title:"净高不足 · 净高 30cm",fit:r2.fit,clearance:r2.clearance,issues:r2.issues,
      text:"同一增高架移到净高 30cm 的桌角：高度超出 4cm，放不下。换矮款或换位置。"};
  }
  /* 床边开门：柜体可放，但门扇开启半径 35cm 扫入过道 */
  var aisle=80, swing=DOOR_CABINET.w, remain=aisle-swing;
  return{id:id,title:"床边开门与过道",fit:false,clearance:{w:remain,d:0,h:0},
    issues:["柜门打开区域与过道重合","开门后剩余通行宽度约 "+remain+"cm，小于 60cm 讨论值"],
    text:"柜体本体 35×35×35cm 可放，但柜门打开（半径约 35cm）与过道重合，开门后剩余通行约 "+remain+"cm（60cm 为讨论值，需按实测保留宽度判断）。建议改朝向或换抽屉款。"};
}
/* 方案排布：先按宽/深/净高/预留空间硬筛选能放下的，再按价格(预算)排序挑选；
   逐件试排，整体放不下的跳过并记录排除原因，推荐里不出现超宽/超深/超高物品 */
function itemFitIssues(item,dims,usableD){
  var iss=[];
  if(item.w>dims.w)iss.push("超宽 "+(+((item.w-dims.w).toFixed(1)))+"cm");
  if(item.d>usableD)iss.push("超深 "+(+((item.d-usableD).toFixed(1)))+"cm");
  if(item.h>dims.h)iss.push("超高 "+(+((item.h-dims.h).toFixed(1)))+"cm");
  return iss;
}
function tryPack(items,dims,usableD){
  var placed=[],x=0,y=0,rowD=0;
  for(var i=0;i<items.length;i++){
    var item=items[i],nx=x,ny=y,nrowD=rowD;
    if(nx+item.w>dims.w){ny+=nrowD;nx=0;nrowD=0;}
    if(nx+item.w>dims.w||ny+item.d>usableD)return null;
    placed.push({item:item,x:nx,y:ny,fits:true});
    x=nx+item.w+2;y=ny;rowD=Math.max(nrowD,item.d);
  }
  return placed;
}
const kinds={book:['书籍资料','本',8],game:['游戏外设','件',2],wire:['线材充电','根',4],daily:['日常用品','件',5],show:['手办展示','件',3],work:['办公文具','件',6]};

function describe(t){
 if(t.spec)return t;
 const name=t.name;
 let kind='',count=0,access='',reach=0;
 if(/立式文件架|木质桌面书架|床头书立/.test(name)){kind='book';count=Math.floor((t.w-3)/2.5)}
 else if(/理线盒/.test(name)){kind='wire';count=4}
 else if(/洞洞板|耳机挂架/.test(name)){kind='game';count=/挂架/.test(name)?1:3}
 else if(/笔筒|工具筒|材料盒|信盘|桌面收纳|整理盘/.test(name)){kind='work';count=/筒/.test(name)?8:6}
 else if(/植物架|增高架/.test(name)){kind='show';count=Math.floor(t.w/12)}
 else if(/柜|收纳|篮|筐|挂袋|床边几/.test(name)){kind='daily';count=Math.max(1,Math.floor(t.w*t.d/95))}
 else if(t.mat==='自定义'&&t.store){kind='book';count=t.store}
 if(/带门/.test(name)){access='door';reach=t.w}
 if(/抽屉|两抽|信盘/.test(name)){access='drawer';reach=t.d}
 return {...t,spec:true,kind,count,access,reach,store:kind==='book'?count:0};
}
function capLabel(t){
 const a=describe(t);return a.kind&&a.count?kinds[a.kind][0]+'约 '+a.count+' '+kinds[a.kind][1]:'不计入收纳容量';
}
function catalogFor(style,zone,extra,needs={},spine=2.5,all=false){
 const pool=new Map();
 function add(raw,origin,other){
  let t=describe(raw);
  if(pool.has(t.name))return;
  if(origin&&origin!==style||other){
   if(!all&&!needs[t.kind])return;
   t={...t,extra:true,origin};
  }
  if(t.kind==='book'&&t.mat!=='自定义')t={...t,count:Math.max(0,Math.floor((t.w-3)/spine))};
  pool.set(t.name,t);
 }
 for(const t of extra||[])add(t);
 for(const z of [zone,zone==='desk'?'bed':'desk'])for(const k of [style,...Object.keys(CATALOG).filter(k=>k!==style)])for(const t of CATALOG[k][z])add(t,k,z!==zone);
 return [...pool.values()];
}
function modePicker(){
 return '<div class="modes23">'+['自由搭配','少花钱','零元重排'].map((v,i)=>'<button aria-pressed="'+(S.mode===i)+'" onclick="changeMode('+i+')">'+v+'</button>').join('')+'</div><p class="hint23">'+['先看收纳容量，再平衡留空和费用。','优先比较能满足需求的低价组合，可自行调整上限。','只摆已有物品，不新增采购。'][S.mode]+'</p>'+
 (S.mode===2?'<button class="btn ghost" data-go="KEEP" onclick="go(this.dataset.go)">管理已有物品 · '+S.kept.length+' 件</button>':'')+
 (S.layouts[S.planSel]?.studio?'<div class="notice22">已保留手动摆位，修改条件会重新核对。<button class="edit22" onclick="confirmAuto()">按新条件重新推荐 ›</button></div>':'');
}
function changeMode(i){
 if(i===S.mode)return;
 if(S.mode!==2)S.limits[S.mode]=S.budget;
 if(i===2){
   
   S.paused={layouts:S.layouts,manual:S.manual,rot:S.manualRot,key:S.planSel,tasks:S.tasks};
   S.layouts=S.zero23||{};S.manual={};S.manualRot={};S.tasks={};S.planSel='A';
 }else if(S.mode===2){
   resetLayouts();S.zero23=cloneDraft(S.layouts);
   const last=S.paused;
   if(last){S.layouts=last.layouts;S.manual=last.manual;S.manualRot=last.rot;S.planSel=last.key;S.tasks=last.tasks}
   S.paused=null;
 }
 S.mode=i;S.budget=S.limits[i];resetLayouts();
 if(i!==2&&!S.layouts[S.planSel]?.studio&&S.planSel!==(i?'C':'A'))selectPlan(i?'C':'A');else render();
}
function confirmAuto(){
 openSheet('<p class="sub">按当前尺寸、偏好和预算重新计算本方案。已有物品会保留，本方案手动设置的坐标和锁定将重置。</p><button class="btn sage" onclick="this.closest(&quot;dialog&quot;).close();auto23()">重新推荐</button>','恢复自动摆放？');
}
function auto23(){
 delete S.layouts[S.planSel];S.manual={};S.manualRot={};S.tasks={};S.undoStack=[];activeItem=0;render();
}
function freeze23(rows,kind='manual'){
 S.layouts[S.planSel]={studio:cloneDraft(rows),kind};
 S.manual={};S.manualRot={};S.undoStack=[];activeItem=0;
}
function resetLayouts(){
 activeItem=0;S.recordId=null;S.undoStack=[];S.tasks={};
 for(const key of Object.keys(S.layouts)){
  const l=S.layouts[key];
  if(!l.studio||l.kind==='ownership'){delete S.layouts[key];continue}
  const rows=cloneDraft(l.studio),m=key===S.planSel?S.manual:l.manual,r=key===S.planSel?S.manualRot:l.rot;
  rows.forEach((p,i)=>{
   if(r?.[i]){p.item=asTurn(p.item);p.rotated=!p.rotated}
   if(m?.[i])Object.assign(p,m[i]);
  });
  const next=[];
  for(const p of rows){
   const t=S.kept.find(t=>t.name===p.item.name);
   if(t){
    if(t.fixed)next.push({item:t,x:t.x,y:t.y});
    else next.push({...p,item:{...(p.rotated?asTurn(t):t),fixed:!!p.lock23}});
   }else if(!p.item.kept&&S.mode!==2&&(p.item.mat!=='自定义'||S.custom.some(c=>c.name===p.item.name))){
    if(p.item.kind==='book'&&p.item.mat!=='自定义')p.item.count=Math.max(0,Math.floor(((p.rotated?p.item.d:p.item.w)-3)/S.spine));
    next.push(p);
   }
  }
  for(const t of S.kept)if(!next.some(p=>p.item.name===t.name))next.push(t.fixed?{item:t,x:t.x,y:t.y}:nextSlots(next,t,S.dims,S.dims.d-(S.zone==='desk'?S.dims.front:0),S.outside)[0]?.placed.at(-1)||{item:t,x:0,y:0});
  S.layouts[key]={studio:next,kind:'manual'};
 }
 S.manual={};S.manualRot={};
}
function explain23(plan){
 const added=plan.placed.filter(p=>p.item.extra&&!p.item.kept);
 const fixed=S.layouts[S.planSel]?.studio;
 return (added.length?'<p class="hint23">'+added.map(({item:t})=>'按容量跨目录选入「'+esc(t.name)+'」 · '+capLabel(t)).join('<br>')+'</p>':'')+
 '<div class="open23"><button class="btn sage" onclick="openStudio()">'+sym('move',18)+' 全屏自由摆位</button>'+(fixed?'<button onclick="confirmAuto()">重新推荐</button>':'')+'</div>'+
 (fixed?'<p class="hint23">保留了当前摆位，已按最新条件复核。</p>':'');
}

function asTurn(t){return {...t,w:t.d,d:t.w}}
function hits(a,b){return a.x<b.x+b.item.w-1e-6&&a.x+a.item.w>b.x+1e-6&&a.y<b.y+b.item.d-1e-6&&a.y+a.item.d>b.y+1e-6}
function clearanceArea(p){
 const t=p.item,r=t.reach;if(!r||!t.access)return null;
 const rear=t.access==='wire',turn=p.rotated;
 const x=turn?p.x+(rear?t.w:-r):p.x,y=turn?p.y:p.y+(rear?-r:t.d);
 return {x:roundCm(x),y:roundCm(y),item:{w:turn?r:t.w,d:turn?t.d:r},kind:t.access};
}
function inspectSpace(rows,d,extra,detail=true){
 const notes=[],areas=[];
 for(const p of rows){
  const t=p.item,a=clearanceArea(p);
  if(a){
   const gap=roundCm(Math.max(0,-a.x,-a.y,a.x+a.item.w-d.w,a.y+a.item.d-d.d-extra));
   const obstacle=rows.find(q=>q!==p&&hits(a,q));
   if(detail)areas.push({...a,blocked:!!(gap||obstacle)});
   if(gap||obstacle){
    const label={door:'开门',drawer:'抽拉',wire:'走线'}[t.access];
    notes.push(detail?t.name+'的'+label+'区需 '+t.reach+' cm'+(gap?'，还差 '+gap+' cm':'')+(obstacle?'，被「'+obstacle.item.name+'」挡住':''):'');
   }
  }
  if(/洞洞板|留言板|挂袋|挂篮/.test(t.name)&&(!t.fixed||!t.kept||p.lock23)){
   notes.push(detail?t.name+'需确认固定方式与支撑面'+(p.y>0||p.rotated?'，当前位置不靠后沿':''):'');
  }
  if(Math.abs(t.h-d.h)<.01||Math.abs(t.w-d.w)<.01||Math.abs(t.d-d.d)<.01)
    notes.push(detail?t.name+'与边界齐平，请复量安装余量':'');
 }
 return {notes:[...new Set(notes)],areas,risk:notes.length};
}
function needStats(rows,needs){
 const caps={};let utility=0;
 for(const p of rows){
  const {kind,count}=p.item;
  if(kind&&count){caps[kind]=(caps[kind]||0)+count;utility+=Object.keys(needs).length?(needs[kind]?Math.min(1.25,count/needs[kind]):0):Math.min(1.25,count/kinds[kind][2])}
 }
 const keys=Object.keys(needs).filter(k=>needs[k]>0&&kinds[k]),missing=[];
 let coverage=0;
 keys.forEach(k=>{const qty=caps[k]||0;coverage+=Math.min(1,qty/needs[k]);if(qty<needs[k])missing.push(kinds[k][0]+'差 '+(needs[k]-qty)+' '+kinds[k][1])});
 return {caps,utility:keys.length?coverage:utility,missing,coverage:keys.length?coverage/keys.length:1,books:caps.book||0,target:needs.book||0};
}
function requirement(plan){
 if(plan.missing.length)return plan.missing.join(' · ');
 return Object.entries(plan.caps).map(([k,n])=>kinds[k][0]+' '+n+kinds[k][1]).join(' · ')||'已按外尺寸核对';
}
function spaceFits23(p){return p.placed.length>0&&p.placed.every(q=>q.fits&&!q.overlap)}
function verdict(p){return !spaceFits23(p)?(p.placed.length?'无法摆放':'暂无匹配') : !p.fit?'放得下，需调整采购':p.notes.length||p.missing.length?'需要复核':'推荐摆放'}
function analyze22(rows,d,zone,budget,extra,needs,excluded=[]){
 const usableD=roundCm(d.d-(zone==='desk'?d.front:0)),issues=[];
 let depth=0,width=0,h=0,total=0;
 rows.forEach((p,i)=>{
  const t=p.item;
  const reasons=itemFitIssues({...t,w:roundCm(t.w+p.x),d:roundCm(t.d+p.y)},d,usableD);
  if(p.x<0||p.y<0)reasons.push('越过左侧或后沿');
  p.fits=!reasons.length;p.overlap=false;
  if(reasons.length)issues.push(t.name+' '+reasons.join('、'));
  for(let j=0;j<i;j++)if(hits(p,rows[j])){p.overlap=rows[j].overlap=true;issues.push(rows[j].item.name+'与'+t.name+'重叠')}
  depth=Math.max(depth,p.y+t.d);width=Math.max(width,p.x+t.w);h=Math.max(h,t.h);total+=t.price;
 });
 if(total>budget+.001)issues.push('超预算 '+money(roundCm(total-budget))+'，可替换物品或提高预算');
 if(!rows.length)issues.push('没有匹配的物品，请复核实测尺寸、留空和预算');
 return {placed:rows,total:roundCm(total),usableD,issues,fit:!issues.length,zone,excluded,free:Math.max(0,roundCm(d.d-depth)),
  clearance:{w:roundCm(d.w-width),d:roundCm(usableD-depth),h:roundCm(d.h-h)},...needStats(rows,needs),...inspectSpace(rows,d,extra)};
}
function nextSlots(rows,t,d,limit,extra){
 const out=[],wall=/洞洞板|留言板|挂袋|挂篮/.test(t.name);
 for(const rotated of [false,true]){
  if(rotated&&((t.w===t.d&&!t.access)||t.access||wall))continue;
  const item=rotated?asTurn(t):t;
  if(itemFitIssues(item,d,limit).length)continue;
  const xs=new Set([0,roundCm(d.w-item.w)]),ys=new Set([0,roundCm(limit-item.d)]);
  if(item.access==='wire')ys.add(item.reach);
  for(const q of rows)for(const b of [q,clearanceArea(q)]){
   if(!b)continue;
   xs.add(roundCm(b.x+b.item.w)); xs.add(roundCm(b.x-item.w));
   ys.add(roundCm(b.y+b.item.d));ys.add(roundCm(b.y-item.d));
  }
  for(const y of ys)for(const x of xs){
   if(x<0||y<0||x+item.w>d.w+.001||y+item.d>limit+.001)continue;
   const p={x,y,item,rotated};if(rows.some(q=>hits(q,p)))continue;
   const placed=rows.concat(p),depth=Math.max(...placed.map(q=>q.y+q.item.d));
   const score=inspectSpace(placed,d,extra,false).risk*2000+depth+(wall?y*90:0)+y*.04+x*.002+(rotated ? .5 : 0);
   out.push({placed,score});
  }
 }
 return out.sort((a,b)=>a.score-b.score);
}
let planMemo22;
function planFor(style,zone,d,budget,maxItems,custom=[],key='A',requested=0,kept=[],needs={},extra=0,spine=2.5){
 if(requested&&!needs.book)needs={...needs,book:requested};
 const token=JSON.stringify([style,zone,d,budget,maxItems,custom,kept,needs,extra,spine]);
 if(planMemo22?.token===token)return cloneDraft(planMemo22[key]);
 const limit=roundCm(d.d-(zone==='desk'?d.front:0));
 const fixed=kept.filter(t=>t.fixed).map(item=>({x:item.x,y:item.y,item}));
 const mobile=kept.filter(t=>!t.fixed).sort((a,b)=>b.w*b.d-a.w*a.d);
 let beams=[{placed:fixed,score:0}];
 for(const t of mobile){
  const more=beams.flatMap(b=>nextSlots(b.placed,t,d,limit,extra).slice(0,6));
  if(!more.length){beams=[{placed:beams[0].placed.concat({item:t,x:0,y:0}),score:0}];continue}
  beams=more.sort((a,b)=>a.score-b.score).slice(0,10);
 }
 const opts=[],excluded=[];
 const candidates=catalogFor(style,zone,custom,needs,spine).filter(t=>{
  if(kept.some(k=>k.name===t.name))return false;
  const reasons=itemFitIssues(t,d,limit);
  if(reasons.length&&(t.access||/洞洞板|留言板|挂袋|挂篮/.test(t.name)||itemFitIssues(asTurn(t),d,limit).length)){
   excluded.push({item:t,reasons});return false;
  }
  return t.price<=budget;
 }).sort((a,b)=>Number(/板|挂袋/.test(b.name))-Number(/板|挂袋/.test(a.name))||b.w*b.d-a.w*a.d);
 const required=Object.values(needs).some(Boolean);
 function scoreRow(rows){
  const stats=needStats(rows,needs),depth=Math.max(0,...rows.map(p=>p.y+p.item.d));
  const cost=rows.reduce((s,p)=>s+p.item.price,0);
  const check=inspectSpace(rows,d,extra),risk=check.risk;
  const blocked=check.areas.filter(a=>a.blocked).length;
  return {rows,other:rows.filter(p=>p.item.extra&&!p.item.kept).length,...stats,depth,cost,risk,blocked,n:rows.length-kept.length,turns:rows.filter(p=>p.rotated).length};
 }
 const common=(a,b)=>b.coverage-a.coverage||a.blocked-b.blocked;
 const rank={A:(a,b)=>common(a,b)||b.utility-a.utility||a.risk-b.risk||a.n-b.n||a.other-b.other||a.depth-b.depth||a.cost-b.cost||a.turns-b.turns,
 B:(a,b)=>common(a,b)||a.depth-b.depth||b.utility-a.utility||a.cost-b.cost||a.other-b.other||a.turns-b.turns,
 C:(a,b)=>common(a,b)||a.cost-b.cost||b.utility-a.utility||a.depth-b.depth||a.other-b.other||a.turns-b.turns};
 let states=beams.slice(0,5).map(b=>scoreRow(b.placed));
 const impossible=kept.length&&!analyze22(cloneDraft(states[0].rows),d,zone,budget,extra,needs).fit;
 if(!impossible)for(const t of candidates){
  if(required&&!needs[t.kind]&&t.mat!=='自定义')continue;
  const more=[];
  for(const row of states){
   if(row.n>=maxItems||row.cost+t.price>budget+.001)continue;
   const slots=nextSlots(row.rows,t,d,limit,extra);
   for(const slot of slots.slice(0,3))more.push(scoreRow(slot.placed));
  }
  states=states.concat(more);
  if(states.length>55){
   const selected=new Set(states.filter(x=>!x.n));
   for(const cmp of Object.values(rank))states.sort(cmp).slice(0,15).forEach(o=>selected.add(o));
   states=[...selected];
  }
 }
 if(required&&kept.length&&states[0].coverage===1)states=states.filter(o=>!o.n);
 const bestUtility=Math.max(0,...states.map(s=>s.utility));
 const choices=states.filter(s=>s.rows.length&&(required||s.utility>=bestUtility*.53));
 const usable=choices.length?choices:states;
 const memo={token};
 for(const k in rank){
  const pick=usable.slice().sort(rank[k])[0];
  memo[k]=analyze22(cloneDraft(pick.rows),d,zone,budget,extra,needs,excluded);
 }
 planMemo22=memo;
 return cloneDraft(memo[key]);
}
function currentPlan(key='A'){return planFor(S.style,S.zone,S.dims,S.mode===2?0:S.budget,S.mode===2?0:S.maxItems,S.custom,key,0,S.kept,S.needs,S.outside,S.spine)}
function arrangement(key){
 const base=currentPlan(key),legacy=S.layouts[key]?.legacy;
 const rows=S.layouts[key]?.studio?cloneDraft(S.layouts[key].studio):legacy?(tryPack(legacy,S.dims,base.usableD)||legacy.map(item=>({item,x:0,y:0}))):base.placed;
 const state=key===S.planSel?{manual:S.manual,rot:S.manualRot}:S.layouts[key]||{};
 rows.forEach((p,i)=>{
  p.item=describe(p.item);if(p.item.fixed)return;
  if(state.rot?.[i]){p.item=asTurn(p.item);p.rotated=!p.rotated}
  const pos=state.manual?.[i];if(pos){p.x=pos.x;p.y=pos.y}
 });
 const result=analyze22(rows,S.dims,S.zone,S.budget,S.outside,S.needs,base.excluded);
 if(rows.filter(p=>!p.item.kept).length>(S.mode===2?0:S.maxItems)){result.fit=false;result.issues.push('超过新增件数上限')}
 return result;
}
const keepPresets=[
 ['显示器底座',40,22,36,'wire',3],['笔记本电脑',32,22,2,'',0],['键盘',36,14,4,'',0],['水杯',8,8,16,'',0],['台灯',15,15,36,'',0],['带门柜',35,35,35,'door',35],['抽屉柜',30,34,56,'drawer',34],['',20,15,12,'',0]];
const accessNames={door:'开门',drawer:'抽拉',wire:'背部走线'};
function select22(id,labels,value,change=''){
 return '<select id="'+id+'" onchange="'+change+'">'+Object.entries(labels).map(([k,v])=>'<option value="'+k+'" '+(k===value?'selected':'')+'>'+v+'</option>').join('')+'</select>';
}
function fields22(id,label,n,min=0,max=500,step=.1){
 return '<label>'+label+'<input required type="number" inputmode="decimal" min="'+min+'" max="'+max+'" step="'+step+'" id="'+id+'" value="'+n+'"></label>';
}
function capacityFields(prefix,item={}){
 return '<div class="kept-grid pair"><label>提供收纳空间'+select22(prefix+'-kind',{'':'不提供',...Object.fromEntries(Object.entries(kinds).map(([k,a])=>[k,a[0]+'（'+a[1]+'）']))},item.kind,'syncFields(this)')+'</label>'+fields22(prefix+'-qty','可容纳数量',item.count||0,0,999,1)+'</div>'+
 '<div class="kept-grid pair"><label>额外空间'+select22(prefix+'-mode',{'':'无需预留',...accessNames},item.access,'syncFields(this)')+'</label>'+fields22(prefix+'-reach','预留距离 cm',item.reach||0)+'</div>';
}
function syncFields(el){
 const id=el.id.split('-')[0],input=document.getElementById(id+(el.id.endsWith('mode')?'-reach':'-qty'));
 input.value=el.value?(el.id.endsWith('mode')?(el.value==='wire'?3:document.getElementById(id+(el.value==='door'?'-w':'-d')).value||20):1):0;
}
function readCaps(prefix){
 const get=s=>document.getElementById(prefix+'-'+s).value;
 const kind=get('kind'),count=kind?+get('qty'):0,access=get('mode'),reach=access?+get('reach'):0;
 if((kind&&(!Number.isInteger(count)||count<1||count>999))||(access&&!(reach>=.1&&reach<=500)))return null;
 return {kind,count,access,reach,spec:true,store:kind==='book'?count:0};
}
function pageKeep(){
 const rows=S.kept.map((t,i)=>'<button class="keep-row" onclick="editKeep('+i+')">'+sym(t.fixed?'lock':'move')+'<span><b>'+esc(t.name)+'</b><small>'+t.w+' × '+t.d+' × '+t.h+' cm · '+(t.fixed?'固定在左 '+t.x+' / 后 '+t.y:'允许移动')+'</small></span><span>编辑 ›</span></button>').join('');
 const all=S.zone==='bed'?[5,6,3,4,7]:[0,1,2,3,4,5,6,7];
 return stepHTML('KEEP')+'<div class="pad"><h1 class="big">哪些要留下？</h1><p class="sub">已有的物品不计入预算。固定位置后，其他物品会自动避开。</p>'+
 (inventory23.length?'<button class="btn ghost" onclick="import23()">从物品库添加 · '+inventory23.length+' 件</button>':'')+'<div class="keep-presets">'+all.map(i=>'<button onclick="editKeep(-1,'+i+')">'+(keepPresets[i][0]||'自定义')+' ＋</button>').join('')+'</div>'+
 '<div class="card keep-list"><div class="k-title"><b>保留物品 · '+S.kept.length+'</b><small>'+S.dims.w+' × '+S.dims.d+' cm</small></div>'+
 (rows||'<div class="keep-empty">'+sym('desk',29)+'<p>空的空间可以直接继续</p></div>')+'</div>'+
 '<div class="card outside"><label>区域外前方净空 <span><input type="number" min="0" max="500" step=".1" inputmode="decimal" value="'+S.outside+'" oninput="updateOutside(this)"> cm</span></label><p class="sub">从前沿量到最近障碍。仅用于开门、抽拉复核，不扩大摆放区。不确定时填 0。</p></div>'+
 '<button class="btn" style="margin-top:18px" onclick="continueKeep()">选择改造偏好</button></div>';
}
function updateOutside(el){
 if(el.value!==''&&el.validity.valid&&+el.value!==S.outside){S.outside=+el.value;resetLayouts();renderLive()}
}
function continueKeep(){
 const field=document.querySelector('.outside input');
 if(!field.value||!field.validity.valid){toast('请填写 0 至 500 cm 的前方净空');field.focus();return}
 go('P04');
}

function editKeep(i,pre=7){
 const [name,w,d,h,access,reach]=keepPresets[pre];
 const t=S.kept[i]||{name,w,d,h,access,reach,x:0,y:access==='wire'?reach:0,fixed:pre===0||pre===5||pre===6};
 let body='<form class="keepform" onsubmit="saveKeep(event,'+i+')"><label>物品名称<input id="k-name" required maxlength="36" value="'+esc(t.name)+'" placeholder="例如，桌面音箱"></label>'+
 '<div class="kept-grid">'+['宽','深','高'].map((l,n)=>fields22('k-'+'wdh'[n],l+' cm',t['wdh'[n]],.1)).join('')+'</div>'+
 '<label class="lockline"><input type="checkbox" id="k-lock" '+(t.fixed?'checked':'')+' onchange="document.getElementById(\'position22\').hidden=!this.checked">固定在原位</label>'+
 '<div id="position22" '+(t.fixed?'':'hidden')+'><div class="kept-grid pair">'+fields22('k-x','距左边 cm',t.x)+fields22('k-y','距后沿 cm',t.y)+'</div></div>'+
 capacityFields('k',t)+'<p class="sub">请按实物修改预填数值。开门按门宽、抽拉按实际拉出距离填写，预留区朝前。</p>'+
 '<p class="formerr" role="alert"></p><button class="btn sage" type="submit">保留这件物品</button>'+
 (i>=0?'<button class="remove22" type="button" onclick="S.kept.splice('+i+',1);if(!S.kept.length)S.maxItems=Math.max(1,S.maxItems);resetLayouts();this.closest(\'dialog\').close();render()">移除物品</button>':'')+'</form>';
 openSheet(body,i<0?'添加已有物品':'编辑保留物品');
}
function saveKeep(e,i){
 e.preventDefault();
 const read=k=>document.getElementById('k-'+k).value,err=m=>e.target.querySelector('.formerr').textContent=m;
 const name=read('name').trim(),attrs=readCaps('k'),fixed=document.getElementById('k-lock').checked;
 if(!attrs)return err('请填写收纳数量或所需预留距离。');
 if(!name||S.kept.some((t,n)=>n!==i&&t.name===name))return err('请填写不重复的名称，例如水杯 2。');
 const t={...it(name,+read('w'),+read('d'),+read('h'),0,'已有','原色',fixed?'已有 · 固定':'已有 · 可移动',0),...attrs,kept:true,fixed,x:+read('x'),y:+read('y')};
 if(i<0)S.kept.push(t);else S.kept[i]=t; catalogueOwned23(t);
 resetLayouts();e.target.closest('dialog').close();render();
}
function needControl(){
 return '<section class="card needs22"><div class="k-title"><b>你想收好什么？</b><small>多选 · 可跳过</small></div><div class="kind-grid">'+Object.entries(kinds).map(([k,a])=>'<button data-need="'+k+'" onclick="toggleNeed(this.dataset.need)" aria-pressed="'+!!S.needs[k]+'">'+sym(k,21)+a[0]+'</button>').join('')+'</div><div id="need-inputs"></div><div id="demand-note" role="status"></div><details><summary>容量怎么算？</summary><p>书架按净宽估计，每本书脊默认 2.5 cm，可按实测修改，文件架和书架各预留 3 cm。其他容量是按品类设置的估值，同一物品只计一种用途。洞洞板需自备挂钩。书本高度、配件与实际件数请按实物复核。</p></details></section>';
}
function needInputs(){
 const area=document.getElementById('need-inputs');if(!area)return;
 area.innerHTML=Object.entries(S.needs).map(([k,v])=>'<label>'+kinds[k][0]+'<span><input type="number" min="1" max="999" step="1" inputmode="numeric" data-cat="'+k+'" value="'+v+'" oninput="changeNeed(this)" onchange="this.value=S.needs[this.dataset.cat]"> '+kinds[k][1]+'</span></label>').join('');
 if(S.needs.book)area.innerHTML+='<label>平均书脊厚度<span><input type="number" min="0.1" max="20" step="0.1" id="spine22" inputmode="decimal" value="'+S.spine+'" oninput="if(this.validity.valid&&this.value){S.spine=+this.value;resetLayouts();renderLive()}" onchange="this.value=S.spine"> cm</span></label>';
 document.querySelectorAll('[data-need]').forEach(b=>b.setAttribute('aria-pressed',String(!!S.needs[b.dataset.need])));
}
function toggleNeed(k){
 if(S.needs[k])delete S.needs[k];else S.needs[k]=kinds[k][2];
 resetLayouts();needInputs();renderLive();
}
function submitNeeds(){
 if(S.mode===2&&!S.kept.length){go('KEEP');toast('先添加想重新摆放的物品');return}
 const invalid=[...document.querySelectorAll('#need-inputs input')].find(e=>!e.value||!e.validity.valid);
 if(invalid){invalid.focus();toast('请核对数量或书脊厚度');return}
 go('P05');
}
function changeNeed(el){
 const v=+el.value;if(!(v>0&&v<=999&&Number.isInteger(v)))return;
 S.needs[el.dataset.cat]=v;resetLayouts();renderLive();
}
function refreshDemand(){
 const node=document.getElementById("demand-note");if(!node)return;
 const p=chosenPlan();
 node.classList.toggle("low",!p.fit||!!p.missing.length);
 node.textContent=S.mode===2&&!S.kept.length?'添加已有物品后就可以零元重排。':!p.fit?p.issues[0]:(p.missing.length?'当前组合还缺容量 · ':goals[S.planSel]+' · ')+requirement(p);
}
function previewNotices(p){
 const notes=(p.issues||[]).concat(p.notes,p.missing);
 if(!notes.length)return '';
 return '<div class="notice22">'+notes.map(n=>'<div>'+esc(n)+'</div>').join('')+'</div>';
}
function keptThumb(item){
 const icon=/水杯/.test(item.name)?'M5 5h12v11a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z M17 7h2a3 3 0 0 1 0 6h-2':/显示器|笔记本/.test(item.name)?'M4 5h16v11H4zM12 16v4M7 20h10':/键盘/.test(item.name)?'M2 7h20v10H2zM5 10h14M7 14h10':'M4 6h16v14H4zM7 6V4h10v2M9 10h6';
 return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="5" fill="#f3e7d3"/><path fill="none" stroke="#574932" stroke-width="1.6" d="'+icon+'"/></svg>');
}
function markAreas(plan,d){
 return (plan.areas||[]).map(a=>{
  const x=Math.max(0,a.x),y=Math.max(0,a.y),w=Math.min(d.w,a.x+a.item.w)-x,h=Math.min(d.d,a.y+a.item.d)-y;
  if(w<=0||h<=0)return '';
  return '<span class="reach22 '+(a.blocked?'risk':'')+'" style="left:'+100*x/d.w+'%;top:'+100*y/d.d+'%;width:'+100*w/d.w+'%;height:'+100*h/d.d+'%">'+(h/d.d>.13&&w/d.w>.18?accessNames[a.kind]:'')+'</span>';
 }).join('');
}

function overlaps(a,b){return a.x<b.x+b.item.w&&a.x+a.item.w>b.x&&a.y<b.y+b.item.d&&a.y+a.item.d>b.y;}

/* ================= 场景图（内嵌 SVG 氛围示意） ================= */

function photoImg(key,pos,filter,alt){
 return '<img class="ph" src="'+PHOTOS[key]+'" alt="'+(alt||"空间照片")+'" style="object-position:'+(pos||"50% 50%")+(filter?";filter:"+filter:"")+'">';
}
function sceneSVG(styleKey,variant){
 variant=String(variant||"");
 if(variant.charAt(0)==="h") return photoImg("hero","50% 42%","","桌面氛围照片");
 if(variant==="zdesk") return photoImg("minimal","50% 50%","","桌面照片");
 if(variant==="zbed") return photoImg("bed","50% 45%","","床边照片");
 if(variant.indexOf("plan")===0){
   var alt=(styleKey==="gaming"||styleKey==="retro")?"wood":"hero";
   return variant.indexOf("B")>-1?photoImg(alt,"50% 45%","saturate(1.05)","方案照片")
     :photoImg(STYLE_PHOTO[styleKey].p,STYLE_PHOTO[styleKey].pos,STYLE_PHOTO[styleKey].f,"方案照片");
 }
 var sp=STYLE_PHOTO[styleKey]||STYLE_PHOTO.minimal;
 return photoImg(sp.p,sp.pos,sp.f,"风格照片");
}
/* 物品产品图（每件独立生成，单品特写） */
var ITEM_PHOTOS={"桌角增高架":"assets/item-3284edd893.webp","EKET 伊克特带门柜":"assets/item-ab0cd496ee.webp","SKÅDIS 斯考迪斯洞洞板·黑": "assets/item-daf0ae6b1e.webp", "金属显示器增高架": "assets/item-3284edd893.webp", "TERTIAL 工作灯·深灰": "assets/item-2678121db6.webp", "桌边理线盒": "assets/item-d21d8233a8.webp", "EKET 伊克特带门柜·深灰": "assets/item-fa37e5d6c1.webp", "感应夜灯": "assets/item-0c2287ac41.webp", "耳机挂架": "assets/item-8a747aa6bd.webp", "KVISSLE 桌面收纳": "assets/item-6cade7c59f.webp", "立式文件架": "assets/item-faea3f6f62.webp", "浅口整理盘": "assets/item-e2bf1fdba1.webp", "矮款收纳盒": "assets/item-968ee2d244.webp", "EKET 伊克特带门柜·白": "assets/item-ab0cd496ee.webp", "床边挂篮": "assets/item-9c1e526575.webp", "小夜灯": "assets/item-4ee3b72814.webp", "TERTIAL 工作灯·白": "assets/item-b14515e6b0.webp", "木质桌面书架": "assets/item-c960e0f156.webp", "VARIERA 瓦瑞拉收纳盒": "assets/item-72630a3d8c.webp", "软木留言板": "assets/item-b150ef2c2f.webp", "LENNART 列纳特抽屉柜": "assets/item-64767b28ac.webp", "床头书立": "assets/item-47da5956e9.webp", "阅读小灯": "assets/item-aabc16f80c.webp", "SKÅDIS 斯考迪斯洞洞板·白": "assets/item-df1d514985.webp", "KVISSLE 信盘": "assets/item-3fac71089d.webp", "分区材料盒": "assets/item-0a58ef3fe7.webp", "工具筒三件套": "assets/item-1e87a3cb48.webp", "藤编收纳筐": "assets/item-a2adcdf4e1.webp", "布艺挂袋": "assets/item-06056b3893.webp", "EKET 伊克特两抽柜·胡桃木纹": "assets/item-ba0b2b9f72.webp", "TERTIAL 工作灯·米黄": "assets/item-d5abc15dc6.webp", "藤编桌面篮": "assets/item-bfacc77820.webp", "黄铜笔筒": "assets/item-9fe60544ab.webp", "织物收纳箱": "assets/item-2a6a295d04.webp", "复古小台灯": "assets/item-b6ef256743.webp", "原木植物架": "assets/item-f596c24b20.webp", "陶瓷花盆组": "assets/item-21f324090e.webp", "藤编收纳篮": "assets/item-a31421c852.webp", "原木床边几": "assets/item-ced9efcfda.webp", "绿植小盆栽": "assets/item-fe61f5ad1e.webp", "棉麻收纳袋": "assets/item-e848aea6b6.webp"};
function itemPhoto(item){return item.kept&&!item.original23?keptThumb(item):ITEM_PHOTOS[item.name]||keptThumb(item)}
function itemThumb(item,cls){var src=itemPhoto(item);return src?'<div class="thumb '+(cls||"")+'"><img src="'+src+'" alt="'+esc(item.name)+'产品图" style="width:100%;height:100%;object-fit:cover;display:block"></div>':'<div class="thumb '+(cls||"")+'" style="'+thumbBG(S.style)+'"></div>';}
function thumbBG(styleKey){
 var sp=STYLE_PHOTO[styleKey]||STYLE_PHOTO.minimal;
 return "background-image:url("+PHOTOS[sp.p]+");background-size:cover;background-position:"+sp.pos;
}
function dotsHTML(styleKey){return '<span class="dots">'+STYLES[styleKey].dots.map(function(c){return '<i style="background:'+c+'"></i>';}).join("")+'</span>';}

function money(n){return "¥"+(+n).toLocaleString("zh-CN",{minimumFractionDigits:(n%1?2:0),maximumFractionDigits:2});}

/* ================= 平面图渲染 ================= */
function planHTML(plan,dims,interactive,compact){
  var H=compact?210:300;
  var scale=Math.min(1,340/dims.w);
  var html='<div class="dimbar"><span class="dimtag">宽 '+dims.w+'cm</span><span class="dimtag">深 '+dims.d+'cm</span><span class="dimtag">净高 '+dims.h+'cm</span>'
    +'</div>';
  html+='<div class="planwrap" style="aspect-ratio:'+dims.w+'/'+dims.d+';margin:auto;max-width:'+((compact?270:plan.placed.length===1?230:370)*dims.w/dims.d)+'px;max-height:'+(compact?270:plan.placed.length===1?230:370)+'px;background-image:linear-gradient(rgba(250,244,232,.90),rgba(250,244,232,.86)),url('+PHOTOS[STYLE_PHOTO[S.style].p]+');background-size:cover;background-position:center" '+(interactive?'id="planbox"':'')+'>';
  if(plan.door){
    html+='<div class="swingzone" style="left:8%;top:16%;width:44%;height:58%"></div>';
    html+='<span class="dimtag red" style="left:10%;bottom:30%">开门区域</span>';
    html+='<span class="dimtag red" style="right:10%;bottom:12%">过道剩余约 45cm</span>';
  }
  plan.placed.forEach(function(p,i){
    var left=(p.x/dims.w*100), top=p.y/dims.d*100;
    var wdt=(p.item.w/dims.w*100), hgt=p.item.d/dims.d*100;
    var conflict=!p.fits||p.item.h>dims.h||p.overlap;
    if(!p.fits){left=Math.min(97,Math.max(0,left));top=Math.min(97,Math.max(0,top));wdt=Math.min(100-left,wdt);hgt=Math.min(100-top,hgt)}
    html+='<div class="planitem'+(p.item.fixed?' pinned':'')+''+(conflict?' conflict':'')+'" data-idx="'+i+'" style="left:'+left+'%;top:'+top+'%;width:'+wdt+'%;height:'+hgt+'%">'
      +(interactive?((wdt>=20&&hgt>=21?'<img src="'+itemPhoto(p.item)+'" alt="" draggable="false">':'')+(p.item.fixed?'<span aria-label="位置已锁定" class="pinmark">'+sym('lock',13)+'</span>':'')+'<i>'+(i+1)+'</i>'):
        (hgt<19||wdt<24?'<b>'+(i+1)+'</b>':'<b>'+esc(p.item.name.split("·")[0])+'</b><span>'+p.item.w+'×'+p.item.d+'×'+p.item.h+'</span>'))+'</div>';

  });
  if(S.zone==="desk"&&(spaceFits23(plan)?plan.free:dims.front)>0){
    var fh=(spaceFits23(plan)&&plan.free!=null?plan.free:dims.front)/dims.d*100;
    html+='<div class="frontzone" style="height:'+fh+'%">前方留空 '+(spaceFits23(plan)&&plan.free!=null?plan.free:dims.front)+'cm</div>';
  }
  html+=markAreas(plan,dims)+'</div>';
  return html;
}
function ringHTML(pct,label){
  var r=36,c=2*Math.PI*r,off=c*(1-Math.min(100,pct)/100);
  return '<svg width="88" height="88" viewBox="0 0 88 88"><circle cx="44" cy="44" r="'+r+'" fill="none" stroke="#EDE3D3" stroke-width="8"/>'
   +'<circle cx="44" cy="44" r="'+r+'" fill="none" stroke="#4F664A" stroke-width="8" stroke-linecap="round" stroke-dasharray="'+c+'" stroke-dashoffset="'+off+'" transform="rotate(-90 44 44)"/>'
   +'<text x="44" y="50" text-anchor="middle" font-size="17" font-weight="600" fill="#2B2118">'+Math.round(pct)+'%</text></svg>'
   +'<div style="font-size:12px;color:var(--sub);text-align:center;margin-top:2px">'+label+'</div>';
}
function stepHTML(page){
  var n=STEP[page]; if(!n)return "";
  return '<div class="stepbar"><button class="backbtn" onclick="back()" aria-label="返回">‹</button>'
   +'<span>'+(S.zone==="desk"?"桌面":"床边")+'改造 '+n+'/7</span>'
   +'<div class="track"><div class="fill" style="width:'+(n/7*100)+'%"></div></div></div>';
}
function heroHTML(styleKey,height,title,slogan,extra){
  return '<div class="hero" style="height:'+height+'px"><div class="scene">'+sceneSVG(styleKey,"h"+height)+'</div><div class="veil"></div>'
   +'<div class="inner"><h1>'+title+'</h1>'+(slogan?'<div class="slogan">'+slogan+'</div>':'')+(extra||"")+'</div></div>';
}

/* ================= 逐页 ================= */

const media23=['photo','photoName','photoSize','photoCorners','cornerDraft','measurement','reference','a4'];
function remember22(){
 if(!STEP[S.page]&&S.page!=='P08')return;
 if(!projectId23){projectId23=newId23();projectName23=defaultName23(S.zone)}
 const state={},media={};
 for(const key of DRAFT_FIELDS){
   if(key==='undoStack')continue;
   (media23.includes(key)?media:state)[key]=S[key];
 }
 session23.set(projectId23,media);
 const entry={id:projectId23,name:projectName23,zone:S.zone,page:S.page,state:cloneDraft(state),time:Date.now()};
 for(const l of Object.values(entry.state.layouts))delete l.undo;
 const i=journal22.findIndex(j=>j.id===projectId23);
 if(i<0)journal22.push(entry);else journal22[i]=entry;
 persist23();
}
function activate23(row){
 ++photoRequest;++refRequest;
 projectId23=row.id;projectName23=row.name;
 Object.assign(S,defaultDraft(row.zone),cloneDraft(row.state),cloneDraft(session23.get(row.id)||{}),{zone:row.zone});
 history22=[];activeItem=0;view23=0;comparePair='AB';
 if(!('mode' in row.state))for(const t of S.kept)catalogueOwned23(t);
 if(S.owned.length){
  const all=catalogFor(S.style,S.zone,S.custom,S.needs,S.spine,true);
  for(const name of S.owned){
    const t=all.find(t=>t.name===name);if(!t||S.kept.some(k=>k.name===name))continue;
    const keep=convert23(t);S.kept.push(keep);catalogueOwned23(keep);
  }
  S.owned=[];S.manual={};S.manualRot={};S.tasks={};
 }
}
function resumeReady(id){
 const row=journal22.find(j=>j.id===id);if(!row)return;
 activate23(row);go(row.page);
}

function editProject23(i){
 const row=journal22[i];
 openSheet('<label>项目名称<input class="textin" maxlength="26" id="rename23" value="'+esc(row.name)+'"></label><button class="btn sage" onclick="saveName23('+i+',this)">保存名称</button><button class="btn ghost" onclick="copyProject23('+i+',this)">复制为新项目</button><button class="remove22" onclick="remove23(0,'+i+',this)">删除项目</button>','管理项目');
}
function saveName23(i,btn){
 const name=document.getElementById('rename23').value.trim();if(!name)return document.getElementById('rename23').focus();
 const row=journal22[i];row.name=name;if(row.id===projectId23)projectName23=name;
 persist23();btn.closest('dialog').close();render();
}
function copyProject23(i,btn){
 const j=journal22[i],row={...cloneDraft(j),id:newId23(),name:j.name.slice(0,21)+' · 副本',time:Date.now()};
 if(session23.has(j.id))session23.set(row.id,cloneDraft(session23.get(j.id)));
 journal22.push(row);persist23();btn.closest('dialog').close();render();
}
function remove23(tab,i,btn){
 btn.closest('dialog')?.close();
 openSheet('<p class="sub">'+['删除这个项目及其中的摆位，已存清单仍会保留。','从物品库移除，已使用它的项目不受影响。','','仅删除这份历史清单，项目不受影响。'][tab]+'</p><button class="btn" onclick="erase23('+tab+','+i+',this)">确认删除</button>','确认删除？');
}
function erase23(tab,i,btn){
 btn.closest('dialog').close();
 if(tab===3){deleteSaved(i);return}
 if(tab===0){
   const [row]=journal22.splice(i,1);session23.delete(row.id);visual23.delete(row.id);
   if(projectId23===row.id){++photoRequest;++refRequest;projectId23=null;projectName23='';Object.assign(S,defaultDraft('desk'),{zone:'desk'});if(last22())activate23(last22())}
 }else inventory23.splice(i,1);
 persist23();render();
}
function toggleHeart23(i,btn){
 hearts23=hearts23.includes(i)?hearts23.filter(x=>x!==i):[i,...hearts23];persist23();
 btn.textContent=hearts23.includes(i)?'已收藏 · 取消':'收藏灵感';
 if(S.page==='P09')render();
}
function catalogueOwned23(t){
 const saved={...t,fixed:false,x:0,y:t.access==='wire'?t.reach:0,src:'我的物品'};
 const i=inventory23.findIndex(x=>x.name===t.name);
 if(i<0)inventory23.push(saved);else inventory23[i]=saved;
}
function import23(){
 openSheet('<p class="sub">添加后可按当前空间调整位置和尺寸。</p>'+inventory23.map((t,i)=>{
  const has=S.kept.some(p=>p.name===t.name);
  return '<button class="keep-row" '+(has?'disabled':'')+' onclick="bring23('+i+',this)">'+itemThumb(t)+'<span>'+esc(t.name)+'<small>'+t.w+' × '+t.d+' × '+t.h+' cm</small></span>'+(has?'已添加':'＋')+'</button>';
 }).join(''),'从我的物品库添加');
}
function bring23(i,btn){S.kept.push(cloneDraft(inventory23[i]));resetLayouts();btn.closest('dialog').close();render()}
function convert23(item){return {...item,original23:{...item,fixed:false},price:0,kept:true,fixed:false,src:'我的物品',x:0,y:0}}
function toggleOwned(index){
 const plan=chosenPlan(),p=plan.placed[index],t=p.item;
 const manual=S.layouts[S.planSel]?.kind==='manual';
 if(!t.kept){
   const k=convert23(p.rotated?asTurn(t):t);S.kept.push(k);catalogueOwned23(k);
   p.item={...(p.rotated?asTurn(k):k),fixed:t.fixed};
 }else{
   if(!t.original23||S.mode===2)return;
   const original=t.original23;
   S.kept=S.kept.filter(v=>v.name!==t.name);
   p.item={...(p.rotated?asTurn(original):original),fixed:t.fixed};
   if(!journal22.some(j=>j.id!==projectId23&&j.state.kept?.some(k=>k.name===t.name)))inventory23=inventory23.filter(v=>v.name!==t.name);
 }
 const tasks=S.tasks;resetLayouts();freeze23(plan.placed,manual?'manual':'ownership');S.tasks=tasks;
 if(!chosenPlan().fit){go('P05');toast('已更新采购状态，请复核预算和件数');return}
 render();toast(t.kept?'已恢复采购':'已加入已有物品，预算已更新');
}
function pageP09(){
 const saved=loadSaved(),tabs=['项目','物品库','收藏','清单'];
 const counts=[journal22.length,inventory23.length,hearts23.length,saved.length];
 let h='<div class="pad mine23"><div class="top23"><h1 class="big">我的空间</h1><button class="chip" onclick="openStart()">＋ 新项目</button></div>'+
 '<p class="sub">项目自动保存在此浏览器。照片只在本次打开期间保留。</p>'+
 '<div class="modes23">'+tabs.map((name,i)=>'<button aria-pressed="'+(tab23===i)+'" onclick="tab23='+i+';render()">'+name+' '+counts[i]+'</button>').join('')+'</div>';
 if(!counts[tab23])return h+'<div class="emptybox">'+sym(['desk','plus','save','save'][tab23],40)+'<h2>'+['从一张桌子开始','物品库还是空的','还没有收藏灵感','还没有存过清单'][tab23]+'</h2><p>'+['量好宽、深和净高，就可以试摆。','在保留物品页添加实物，或在清单标记已有，下次可直接复用。','打开首页的灵感卡片，收藏喜欢的改造。','保存一份清单，之后可以随时打开副本。'][tab23]+'</p><button class="btn sage" data-go="P01" onclick="go(this.dataset.go)">去首页看看</button></div></div>';
 if(tab23===0)h+=journal22.slice().sort((a,b)=>b.time-a.time).map(j=>{
  const i=journal22.indexOf(j),s=j.state,d=s.dims,n=STEP[j.page]||7;
  return '<section class="project23"><button onclick="resume22(journal22['+i+'].id)"><img src="'+PHOTOS[j.zone==='bed'?'bed':STYLE_PHOTO[s.style].p]+'" alt=""><span><b>'+esc(j.name)+'</b><small>'+zoneName22(j.zone)+' · '+(s.confirmed?d.w+' × '+d.d+' cm':'待确认尺寸')+'</small><small>'+STYLES[s.style].name+' · '+PAGES.find(p=>p[0]===j.page)[1]+'</small></span></button><div><button onclick="editProject23('+i+')">管理项目</button><button onclick="resume22(journal22['+i+'].id)">继续改造 ›</button></div></section>';
 }).join('');
 if(tab23===1)h+='<p class="hint23">在「保留物品」里可将它们添加到新项目。</p>'+inventory23.map((t,i)=>'<div class="keep-row">'+itemThumb(t)+'<span><b>'+esc(t.name)+'</b><small>'+t.w+' × '+t.d+' × '+t.h+' cm</small></span><button onclick="remove23(1,'+i+',this)">移除</button></div>').join('');
 if(tab23===2)h+='<div id="ideas22">'+hearts23.map(i=>{const [k,z,title,w,d,b]=gallery22[i];return '<button class="idea22" onclick="inspectIdea('+i+')"><span><img alt="" src="'+ideaCover23(k,z)+'"></span><b>'+title+'</b><small>'+zoneName22(z)+' · '+w+' × '+d+' cm</small></button>'}).join('')+'</div>';
 if(tab23===3)h+=saved.map((s,i)=>'<section class="project23"><button onclick="restoreSaved('+i+')"><img alt="" src="'+PHOTOS[STYLE_PHOTO[s.style].p]+'"><span><b>'+esc(s.title)+'</b><small>'+esc(s.meta)+'</small><small>'+esc(s.doneText)+' · '+new Date(s.savedAt).toLocaleDateString()+'</small></span></button><div><button onclick="remove23(3,'+i+',this)">删除</button><button onclick="restoreSaved('+i+')">打开副本 ›</button></div></section>').join('');
 return h+'</div>';
}

function ideaReady(index){
 const [style,z,title,w,d,b]=gallery22[index],dims={...defaultDraft(z).dims,w,d};
 const plan=planFor(style,z,dims,b,3,[]);
 const sample=exampleScenes[z],frame=photoProjection(sample.corners.map(([x,y])=>({x:x/1536,y:y/1024})));
 const ratio=Math.max(1,w/sample.width,d/sample.depth),u=w/(sample.width*ratio),v=d/(sample.depth*ratio),x=(1-u)/2;
 const scene={src:sample.src,width:1536,height:1024,corners:[frame(x,0),frame(x+u,0),frame(x+u,v),frame(x,v)],personal:false,examplePlan:plan,dims};
 const sheet=openSheet('<div class="case22"><p>'+STYLES[style].name+' · '+w+' × '+d+' cm · 预算 ¥'+b+'</p>'+
 '<div class="try22"><img src="'+scene.src+'" alt="原始空间">'+placementImage(scene,'A')+'</div>'+
 '<div class="condition22"><button aria-pressed="false" onclick="swapIdea(this,true)">改造前</button><button aria-pressed="true" onclick="swapIdea(this,false)">试摆后</button></div>'+
 '<div class="k-title"><b>参考清单 · '+plan.placed.length+' 件</b><b>'+money(plan.total)+'</b></div>'+
 plan.placed.map(p=>'<div class="bundle22"><img src="'+itemPhoto(p.item)+'" alt=""><span>'+esc(p.item.name)+'</span>'+money(p.item.price)+'</div>').join('')+
 '<p class="sub">封面为风格参考。上图按示例尺寸试摆，实际清单会按你的空间和预算重新匹配。</p>'+
 '<button class="btn ghost" style="margin-bottom:10px" onclick="toggleHeart23('+index+',this)">'+(hearts23.includes(index)?'已收藏 · 取消':'收藏灵感')+'</button><button class="btn sage" onclick="this.closest(\'dialog\').close();openStart(false,\''+z+'\','+index+')">用我的空间试试</button></div>',title);
 paintScenes(sheet,scene);
}
function swapIdea(button,before){
 const sheet=button.closest('dialog');
 sheet.querySelector('canvas').style.visibility=before?'hidden':'visible';
 sheet.querySelectorAll('.condition22 button').forEach(b=>b.setAttribute('aria-pressed',b===button));
}

function startReady(input,name){

 remember22();activate23({name,id:newId23(),zone:entryZone,state:{}});
 if(entryIdea!==null){S.style=gallery22[entryIdea][0];S.budget=gallery22[entryIdea][5]}

 go(input?'P02':'P03');if(input)onPhoto(input);
}
function checkDestination23(page){
 if(!['KEEP','P04','P05','P06','P07','P08'].includes(page))return page;
 const d=S.dims;
 if(![d.w,d.d,d.h].every(v=>Number.isFinite(v)&&v>=.1&&v<=500)||S.zone==='desk'&&!(d.front>=0&&d.front<d.d)){
  toast('请先补全有效尺寸和前方留空');return 'P03';
 }
 return page;
}
function goReady(page){
 page=checkDestination23(page);
 if(page==="P08"&&!chosenPlan().fit){toast("请先解决摆位冲突");page="P05"}
 if(page==="P01"||page==="P09"){history22=[];if(page==="P01")collection22="all"}
 else if(S.page!==page){history22.push(S.page);if(history22.length>35)history22.shift()}
 S.page=page;render();document.getElementById("scroll").scrollTop=0;
}
function back(){
 const k=checkDestination23(history22.pop()||'P01');
 S.page=k==='P08'&&!chosenPlan().fit?'P05':k;render();document.getElementById("scroll").scrollTop=0;
}

function pageP02(){
  var st=STYLES[S.style];
  var h=stepHTML("P02");
  h+='<div class="hero" style="height:380px;margin:10px 14px 0;border-radius:28px">'
    +(S.photo?'<img class="uploadimg" src="'+S.photo+'" alt="空间照片">':'<div class="scene">'+sceneSVG(S.style,"p02")+'</div>')
    +'<div class="veil"></div><div class="framebox"><span class="tag" style="left:-4px;top:38%">宽</span><span class="tag" style="bottom:-13px;left:42%">区域框选</span></div>'

    +'<div class="inner"><h1 style="font-size:32px">拍下你的'+(S.zone==="desk"?"桌面":"床边")+'</h1>'
    +'<div class="slogan">拍全区域和两侧边界，照片可用于核对尺寸和实景试摆。</div></div></div>';
  h+='<div style="padding:0 20px;margin-top:-34px;position:relative;z-index:5"><div class="glass" style="padding:16px 17px">'
    +'<b style="font-size:16px">用 A4 纸核对照片比例</b>'
    +'<p class="sub" style="margin:6px 0 12px">把 A4 纸平放在要量的表面，从正上方拍。框出纸面和区域后，照片粗估尺寸会和下一步卷尺读数比对，偏差大时提示重拍。</p>'
    +'<div class="btnrow"><button class="btn ghost" onclick="toggleA4()">'+(S.a4?"收起 A4 框":"框选 A4 纸")+'</button>'
    +'<button class="btn sage" onclick="document.getElementById(\'photofile\').click()">'+(S.photo?"更换空间照片":"添加空间照片")+'</button></div>'
    +(S.photo?'<div class="photostatus"><span>✓ 已添加</span><span class="fname">'+esc(S.photoName||"空间照片")+'</span>'
      +'<button onclick="document.getElementById(\'photofile\').click()">更换</button>'
      +'<button onclick="removePhoto()">删除</button></div>':'')
    +'<input type="file" id="photofile" accept="image/*" hidden onchange="onPhoto(this)">'
    +(S.a4?measurementEditor():'')
    +'</div></div>';
  h+='<div class="pad"><p class="sub" style="margin:6px 0 16px">照片只在当前浏览器中处理，刷新后需要重新添加。没有照片也可以直接填写尺寸。</p>'
    +'<button class="btn" onclick="go(\'P03\')">填写尺寸</button></div>';
  return h;
}
function measurePanel(){
  return '<div class="card ruler-panel"><svg viewBox="0 0 340 174" id="ruler" role="img" aria-label="可用尺寸示意图">'+
    '<defs><linearGradient id="wood21" x2="1" y2="1"><stop stop-color="#f9e8ce"/><stop offset="1" stop-color="#e3bb91"/></linearGradient></defs>'+
    '<path id="wall21" fill="#fcf2e4" stroke="#be9d7b" stroke-dasharray="4 4"/><path id="edge21" fill="#bd8b59"/>'+
    '<path id="surface21" fill="url(#wood21)" stroke="#bc9064"/><path id="front21" fill="#809e77" fill-opacity=".63"/>'+
    ['w','d','h'].map(key=>'<g id="axis-'+key+'"><path fill="none"/><text text-anchor="middle"></text></g>').join('')+
    '</svg><div class="ruler-caption"><i></i><span id="ruler-hint"></span></div></div>';
}
function bindRuler(){
  if(!document.getElementById("ruler"))return;
  for(const k of ["w","d","h","front"]){
    const input=dimensionField(k);if(!input)continue;
    const help=document.createElement('small');help.id="warn-"+k;help.className="field-note";help.setAttribute("aria-live","polite");
    input.setAttribute('aria-describedby',help.id);input.closest('.dimcard,.frontrow').append(help);
    input.addEventListener("focus",()=>updateRuler(k));
  }
  updateRuler("w");
}
function dimensionField(key){return document.querySelector(key==="front"?".frontrow input":"#dim-"+key+" input")}
function updateRuler(active){
  const diagram=document.getElementById('ruler');if(!diagram)return;
  const d=S.dims,desk=S.zone==="desk",errors={};
  for(const k of ["w","d","h","front"]){
    const field=dimensionField(k);if(!field)continue;
    const label=document.getElementById('warn-'+k);
    let note="";
    if(k==="front"){
      if(d.front<0||d.front>=d.d||!field.value)note="填 0 到小于桌深的数值";
    }else if(d[k]<.1||d[k]>500)note="请填 0.1–500 cm";
    else if(k==="d"&&d.d>=100)note="请确认单位是厘米";
    else if(k==="d"&&d.d>d.w)note="请复核长深方向";
    else if(k==="h"&&d.h>=220)note="请复核最低遮挡";
    label.textContent=note;
    errors[k]=!!note;
    const row=field.closest('.dimcard,.frontrow');
    row.classList.toggle('check-size',!!note);
    row.classList.toggle('measuring',active===k);
  }
  const w=Math.min(208,92+Math.sqrt(d.w>0?d.w:0)*8);
  const depth=Math.min(70,23+Math.sqrt(Math.max(0,d.d))*4.7);
  const h=Math.min(68,15+Math.sqrt(Math.max(0,d.h))*4.6);
  const x=(340-w)/2-28,y=91-depth*.25;
  const dx=depth*.72,fy=y+depth;
  const front=desk?Math.min(1,Math.max(0,d.front/Math.max(.1,d.d))):0;
  const path=(id,points)=>document.getElementById(id).setAttribute('d',"M"+points.map(p=>p.join(' ')).join(" L")+"Z");
  path("wall21",[[x,y],[x,y-h],[x+w,y-h],[x+w,y]]);
  path("edge21",[[x+dx,fy],[x+w+dx,fy],[x+w+dx,fy+6],[x+dx,fy+6]]);
  path("surface21",[[x,y],[x+w,y],[x+w+dx,fy],[x+dx,fy]]);
  path("front21",[[x+dx*(1-front),fy-depth*front],[x+w+dx*(1-front),fy-depth*front],[x+w+dx,fy],[x+dx,fy]]);
  document.getElementById('front21').setAttribute('fill',errors.front?'#b6402f':active==='front'?'#376248':'#80a47f');
  function mark(k,name,a,b,tx,ty){
    const g=document.getElementById('axis-'+k);
    g.classList.toggle("lit",active===k);g.classList.toggle("bad",errors[k]);
    const len=Math.hypot(a[0]-b[0],a[1]-b[1]),u=(b[1]-a[1])/len*3,v=(a[0]-b[0])/len*3;
    const tick=p=>'M'+(p[0]-u)+' '+(p[1]-v)+'l'+(2*u)+' '+(2*v);
    g.children[0].setAttribute('d','M'+a.join(' ')+'L'+b.join(' ')+tick(a)+tick(b));
    const text=g.children[1];text.setAttribute('x',tx);text.setAttribute('y',ty);
    text.textContent=name+' '+(d[k]>=.1&&d[k]<=500?d[k]:'—');
  }
  mark('w','长',[x+dx,fy+15],[x+w+dx,fy+15],x+dx+w/2,fy+29);
  mark('d','深',[x+w+9,y],[x+w+dx+9,fy],Math.min(311,x+w+dx/2+37),y+depth*.46);
  mark('h','净高',[x-8,y-h],[x-8,y],Math.max(31,x+23),y-h/2+4);
  const caption={w:"沿后沿从左量到右",d:"从后沿量到前沿",h:"量到上方最低遮挡物",front:"绿色区域为前方留空"};
  document.getElementById('ruler-hint').textContent=caption[active]+(desk?' · 可摆深度 '+Math.max(0,roundCm(d.d-Math.max(0,d.front)))+' cm':' · 单位 cm');
}
function pageP03(){
  var d=S.dims, zoneName=S.zone==="desk"?"桌面":"床边";
  var h=stepHTML("P03");
  h+='<div class="pad"><h1 class="big">量一量</h1><div class="sub">只填'+zoneName+'可用区域，单位都是厘米。净高量到上方最近的遮挡物。</div>';
  h+=measurePanel();

  h+='<div class="dimrow" style="margin-top:14px">'
    +dimCard("w","可用长",d.w)+dimCard("d","可用深",d.d)+dimCard("h","净高",d.h)+'</div>';
  if(S.measurement&&S.measurement.confirmed) h+='<div id="measure-review" class="resultbox measure-review"></div>';
  if(S.zone==="desk"){
    h+='<div class="frontrow"><div style="flex:1"><b>前方留空</b><div class="sub" style="font-size:12px">键盘和手腕前方不堆东西的深度</div></div>'
      +'<input type="number" min="0" max="500" step="0.1" value="'+d.front+'" id="dim-front-input" oninput="setDim(\'front\',this.value)" aria-label="前方留空厘米"><span class="sub">cm</span></div>';
  }
  h+='<details class="helper" style="margin-top:14px"><summary>三步量法（展开看）</summary><div class="body">'
    +'1. 长：沿区域后边从左量到右，记可用净宽。<br>2. 深：从靠墙的后边直量到前边，桌沿是斜的就量两处记较短的一处。<br>'
    +'3. 净高：从台面量到正上方最低障碍的底面（层板、吊柜、灯具）；避开改造区的灯具无需计入。<br>'
    +'关键尺寸缺失或拿不准时，先标待复量，不要猜。</div></details>';
  h+='<div class="err" id="dimerr" style="margin-top:14px"></div>';
  h+='<label class="checkline" style="margin-top:14px"><input type="checkbox" id="confirmbox" '+(S.confirmed?"checked":"")+' onchange="S.confirmed=this.checked;clearErr()">我已用卷尺复核'+zoneName+'长、深和净高</label>';
  h+='<button class="btn" style="margin-top:16px" onclick="submitDims()">下一步 · 保留物品</button></div>';
  return h;
}
function dimCard(key,label,val){
  return '<div class="dimcard" id="dim-'+key+'"><label>'+label+'</label><div class="in">'
   +'<input type="number" min="0.1" max="500" step="0.1" value="'+val+'" oninput="setDim(\''+key+'\',this.value)" aria-label="'+label+'厘米">'
   +'<span class="unit">cm</span></div></div>';
}
function pageP04(){
  var st=STYLES[S.style];
  var h=stepHTML("P04");
  h+='<div class="hero" style="height:218px;margin:10px 14px 0;border-radius:28px"><div class="scene" id="stylehero">'+sceneSVG(S.style,"p04")+'</div><div class="veil"></div>'
    +'<div class="inner"><h1 style="font-size:32px">选你的风格</h1><div class="slogan">风格只影响配色和收纳建议，尺寸仍按实测值判断。</div></div></div>';
  h+='<div style="padding:0 16px;margin-top:-26px;position:relative;z-index:5"><div class="glass" style="padding:17px 15px 15px">';
  h+='<div class="mood">';
  Object.keys(STYLES).forEach(function(k,i){
    var s=STYLES[k];
    h+='<button class="stylecard'+(i%3===0?" tall":"")+(S.style===k?" sel":"")+'" onclick="setStyle(\''+k+'\')" aria-pressed="'+(S.style===k)+'">'
      +'<span class="tick">✓</span><div class="pic"><div class="scene" style="position:absolute;inset:0">'+sceneSVG(k,"c"+i)+'</div></div>'
      +'<div class="meta"><b>'+s.name+'</b><p>'+s.desc+'</p>'+dotsHTML(k)
      +' <span class="hand" style="font-size:13px">'+s.note+'</span></div></button>';
  });
  h+='</div>';
  h+='<div style="display:flex;justify-content:space-between;margin-top:30px;font-size:12.5px" ><span class="hand">↑ 拼贴里挑感觉，尺寸下一步再算</span><span class="sub">已选：<b style="color:var(--ink)">'+st.name+'</b></span></div>';
  h+='</div></div>';
  h+='<div class="pad">'+modePicker();if(S.mode!==2)h+='<div class="sliderow budgetcard"><div class="budgethead"><div><b>预算上限</b><div class="sub">按预计到手价计算，购买前请核价</div></div>'
    +'<div class="num budgetval" id="budgetval">'+money(S.budget)+'</div></div>'
    +'<div class="budgetwrap"><input type="range" min="50" max="1500" step="10" value="'+S.budget+'" aria-label="预算上限" style="--fill:'+((S.budget-50)/1450*100).toFixed(1)+'%" oninput="S.budget=+this.value;resetLayouts();this.style.setProperty(\'--fill\',((S.budget-50)/1450*100)+\'%\');document.getElementById(\'budgetval\').textContent=money(S.budget);renderLive()">'
    +'<div class="budgetticks"><span style="left:0">¥50</span><span style="left:17.2%">¥300</span><span style="left:51.7%">¥800</span><span style="left:100%">¥1500</span></div></div></div>';
  h+=needControl();
  if(S.mode!==2)h+='<div class="sliderow" style="margin-top:11px"><div style="flex:1"><b>最多新增件数</b><div class="sub" style="font-size:12px">不含已保留的物品</div></div>'
    +'<div class="stepper"><button onclick="setMax(-1)" aria-label="减少件数">−</button><span class="val num">'+S.maxItems+' 件</span><button onclick="setMax(1)" aria-label="增加件数">+</button></div></div>';
  if(S.mode!==2)h+='<details class="helper" style="margin-top:11px"><summary>物品目录与尺寸（'+st.name+' · '+(S.zone==="desk"?"桌面":"床边")+'）</summary><div class="body">'
    +catalogFor(S.style,S.zone,[],S.needs,S.spine).map(function(p){return '<div style="display:flex;gap:11px;align-items:center;padding:8px 0;border-bottom:1px solid #F0E7D6"><span style="flex:0 0 52px;height:52px;border-radius:12px;overflow:hidden;display:block"><img loading="lazy" decoding="async" src="'+itemPhoto(p)+'" alt="'+esc(p.name)+'产品图" style="width:100%;height:100%;object-fit:cover;display:block"></span><span style="flex:1"><b style="color:var(--ink)">'+esc(p.name)+'</b><br>'+p.w+'×'+p.d+'×'+p.h+'cm · '+esc(p.mat)+' · '+esc(p.color)+'<br><span style="font-size:11.5px;color:var(--sub)">'+capLabel(p)+(p.extra?' · 按需求补充':'')+' · '+esc(p.src)+'</span></span><b class="num">'+money(p.price)+'</b></div>';}).join("")
    +'</div></details>';
  if(S.mode!==2)h+='<details class="helper" style="margin-top:11px"><summary>自定义新增物品'+(S.custom.length?" · "+S.custom.length+" 件":"")+'</summary><div class="body">'
    +'<input class="textin" id="cu-name" placeholder="物品名称" maxlength="40" style="margin-bottom:9px">'
    +'<div class="mini-inputs"><input type="number" id="cu-w" placeholder="宽 cm" min="0.1" max="500"><input type="number" id="cu-d" placeholder="深 cm" min="0.1" max="500"><input type="number" id="cu-h" placeholder="高 cm" min="0.1" max="500"></div>'
    +capacityFields("cu")+'<input class="textin" type="number" id="cu-price" placeholder="预计到手价（元）" min="0" style="margin-top:9px">'
    +'<button class="btn ghost" style="margin-top:11px" onclick="addCustom()">添加自定义物品</button>'
    +(S.custom.length?S.custom.map((c,i)=>'<div class="buy-line" style="margin:8px 0"><b>'+esc(c.name)+' · '+capLabel(c)+'</b><button onclick="S.custom.splice('+i+',1);resetLayouts();render()">移除</button></div>').join(''):'')
    +'</div></details>';
  h+='<button class="btn" style="margin-top:16px" onclick="submitNeeds()">'+(S.mode===2&&!S.kept.length?'先去添加已有物品':'生成尺寸方案')+'</button></div>';
  return h;
}

function pageP05(){
  var plan=chosenPlan(), st=STYLES[S.style], d=S.dims;
  var ok=plan.fit;

  var h=stepHTML("P05");
  h+='<div class="pad" style="padding-bottom:0"><h1 class="big" style="font-size:28px">'+st.name+' · '+S.planSel+'</h1>'
    +'<div class="sub">'+goals[S.planSel]+' · 拖动编号摆放，点下方物品可微调。</div></div>';

  /* 第一眼：能不能放、还剩多少空间 */
  h+='<div style="padding:14px 16px 0"><div class="conclbar'+(!ok?" bad":verdict(plan)==="需要复核"?" check22":"")+'">'
    +'<div class="concl-head"><b>'+(ok&&verdict(plan)==="推荐摆放"?"✓ ":"")+verdict(plan)+'</b><span>'+money(toBuy(plan))+'</span></div>'
    +'<div class="sub2">'+(spaceFits23(plan)?'前方留空 '+plan.free+' cm · 右侧余宽 '+plan.clearance.w+' cm<br>'+esc(ok?requirement(plan):plan.issues.join("；")):esc(plan.issues.join("；")))+'</div></div>';
  if(plan.notes.length)h+='<div class="notice22">'+plan.notes.map(esc).join('<br>')+'</div>';
  if(plan.missing.length)h+='<button class="edit22" onclick="go(\'P04\')">调整收纳需求 ›</button>';
  if(S.kept.length||S.zone==="bed"||!plan.fit)h+='<button class="edit22" onclick="go(\'KEEP\')">'+(S.kept.length?'保留物品 '+S.kept.length+' 件 · ':'')+'调整位置与净空 ›</button>';
  if(plan.placed.some(p=>p.rotated))h+='<div class="turnnote">已旋转 90° · '+plan.placed.filter(p=>p.rotated).map(p=>esc(p.item.name)).join("、")+'</div>';
  if(!ok&&spaceFits23(plan))h+='<button class="edit22" data-go="P04" onclick="go(this.dataset.go)">调整预算与件数 ›</button>';

  if(plan.excluded&&plan.excluded.length){
    var sizeEx=plan.excluded.filter(function(e){return e.reasons.some(reason=>/^超[宽深高]/.test(reason));});
    var otherEx=plan.excluded.filter(function(e){return !sizeEx.includes(e);});
    h+='<details class="exclnote"><summary>查看尺寸排除项（'+sizeEx.length+'）</summary>'
      +(sizeEx.length?'已按尺寸排除放不下的：'+sizeEx.map(function(e){return esc(e.item.name)+"（"+e.reasons.join("、")+"）";}).join("；")+'。':'')
      +(otherEx.length?'未选入：'+otherEx.map(function(e){return esc(e.item.name)+"（"+e.reasons.join("、")+"）";}).join("；")+'。':'')
      +'</details>';
  }
  h+='</div>';
  /* 等比例摆位图 */
  h+='<div style="padding:14px 16px 0">'+planHTML(plan,d,true,false)+'</div>';
  h+='<div style="padding:0 16px">'+explain23(plan)+'</div>';
  h+=nudgePanel(plan);
  /* 一份物品清单（不再重复展示） */
  h+='<div class="pad"><div class="sec-t" style="margin-top:8px">需要准备 <small>编号与摆位图对应</small></div>';
  h+=plan.placed.map(function(p,i){
    return '<div class="listrow">'+itemThumb(p.item)+'<div><b>'+(i+1)+'. '+esc(p.item.name)+'</b>'
      +'<p class="num">'+p.item.w+'×'+p.item.d+'×'+p.item.h+'cm · '+esc(p.item.mat)+' · '+esc(p.item.color)+(p.rotated?' · 已旋转 90°':'')+'</p>'
      +'<p><span class="chip sage" style="min-height:24px;padding:2px 9px;font-size:11px">'+esc(p.item.src)+'</span></p></div>'
      +'<div class="price num">'+(p.item.kept?'已有':money(p.item.price))+'<br><button class="chip" type="button" '+(p.item.fixed?'disabled':'')+' onclick="rotateItem('+i+')">'+(p.item.fixed?'锁定':'旋转')+'</button></div></div>';
  }).join("");
  /* 价格与收纳降为次级信息 */
  h+='<p class="sub" style="margin:4px 2px 0">采购估算 '+money(plan.total)
    +(plan.total<=S.budget?"，在 "+money(S.budget)+" 预算内":"，超出预算 "+money(plan.total-S.budget))
    +' · '+esc(requirement(plan))+'</p>'
    +'<p class="foot-note">按外尺寸试摆。橙色斜纹表示区域内的开门、抽拉或走线预留，柜门按矩形包络估算。收纳数量和价格仅供参考。</p>';
  h+='<div class="btnrow" style="margin-top:14px"><button class="btn ghost" onclick="undoManual()"'+(S.undoStack.length?"":" disabled")+'>↩ 撤销上一步</button>'
    +'<button class="btn ghost" onclick="confirmAuto()">恢复自动摆放</button></div>'
    +'<div class="btnrow" style="margin-top:11px">'
    +'<button class="btn sage" '+(plan.fit?'':'disabled')+' onclick="go(\'P06\')">效果预览</button></div>'
    +'<button class="btn" style="margin-top:11px" onclick="go(\'P07\')">比较方案</button>'
    +'<div class="btnrow" style="margin-top:11px"><button class="btn ghost" onclick="go(\'P04\')">更换风格</button>'
    +'<button class="btn ghost" onclick="go(\'P03\')">重新量尺寸</button></div></div>';
  return h;
}
// Both screens render the same anchored scene. Sample backgrounds have measured image landmarks.
const exampleScenes={
  desk:{src:"assets/desk-scene-a5d9aa9bea.webp",width:120,depth:60,corners:[[249,490],[1285,490],[1488,852],[45,852]]},
  bed:{src:"assets/bed-scene-f9438b8b73.webp",width:80,depth:45,corners:[[384,510],[1195,510],[1330,893],[256,893]]}
};
function sceneSource(){
  if(S.photo && S.photoCorners && photoProjection(S.photoCorners)){
    return {src:S.photo,width:S.photoSize.w,height:S.photoSize.h,corners:S.photoCorners,personal:true};
  }
  const sample=exampleScenes[S.zone];
  const frame=photoProjection(sample.corners.map(([x,y])=>({x:x/1536,y:y/1024})));
  const scale=Math.max(1,S.dims.w/sample.width,S.dims.d/sample.depth);
  const w=S.dims.w/(sample.width*scale),d=S.dims.d/(sample.depth*scale);
  const x=(1-w)/2;
  return {src:sample.src,width:1536,height:1024,
    corners:[frame(x,0),frame(x+w,0),frame(x+w,d),frame(x,d)],personal:false};
}
function photoControl(){
  return '<input type="file" id="trial-photo-file" accept="image/*" hidden onchange="onPhoto(this)">'+
    '<button class="btn '+(S.photo?'ghost':'sage')+'" onclick="document.getElementById(\'trial-photo-file\').click()">'+(S.photo?'更换照片':'添加空间照片')+'</button>';
}
function preview23(){
 const p=chosenPlan();
 return photoComparison()+'<button class="btn ghost" style="margin-top:14px" onclick="poster23()" '+(p.fit?'':'disabled')+'>保存前后对比图 · PNG</button>';
}
function poster23(){
 const c=document.getElementById('photo-placements'),before=document.querySelector('.trial-view .before img'),plan=chosenPlan();
  if(location.protocol==="file:"&&!sceneSource().personal){toast("请在线打开以导出示例，或使用自己的照片");return} if(!plan.fit||!c?.dataset.ready||!before?.naturalWidth){toast('请等待试摆图加载完成');return}
 const sheet=document.createElement('canvas'),w=1080,h=Math.min(1120,Math.round(984*c.height/c.width)),picW=Math.round(h*c.width/c.height);
 sheet.width=w;sheet.height=2*h+460;
 const ctx=sheet.getContext('2d');
 ctx.fillStyle='#faf5e9';ctx.fillRect(0,0,w,sheet.height);
 function label(t,x,y,size,color='#403428',width=984){ctx.fillStyle=color;ctx.font='600 '+size+'px "Microsoft YaHei",sans-serif';ctx.fillText(t,x,y,width)}
 label('先摆为敬    /    '+(sceneSource().personal?'我的空间':'示例空间')+'     '+S.planSel,48,73,30,'#526949');
 label(projectName23||zoneName22(S.zone)+'改造',48,146,50);
 for(const [i,im] of [before,c].entries()){
  const y=185+i*(h+28);
  ctx.fillStyle='#efe9dc';ctx.beginPath();ctx.roundRect(48,y,984,h,30);ctx.fill();
  ctx.save();ctx.clip();ctx.drawImage(im,(w-picW)/2,y,picW,h);ctx.restore();
  ctx.fillStyle='#fffaf1';ctx.beginPath();ctx.roundRect(70,y+20,154,55,27);ctx.fill();
  label(i?'试摆后':'原空间',99,y+59,30);
 }
 const y=2*h+300;
 label('前方留空 '+plan.free+' cm',48,y,44,'#40593b',570);label('预计采购 '+money(toBuy(plan)),640,y,38,'#40593b',390);
 label(STYLES[S.style].name+'    /    '+S.dims.w+' × '+S.dims.d+' cm    /    净高 '+S.dims.h+' cm',48,y+60,30);
 label((S.confirmed?'':'尺寸待复核 · ')+'按输入尺寸模拟，外观、容量与价格仅供参考。',48,y+115,27,'#775f48');
 sheet.toBlob(blob=>{if(!blob){toast('无法导出图片');return}const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='先摆为敬-'+(S.photo?'实景':'示例')+'-对比图.png';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)},'image/png');
}
function openStudio(){
 const dlg=document.createElement('dialog');
 dlg.className='editor23';dlg.setAttribute('aria-label','自由摆位');
 dlg.innerHTML='<header><button data-cmd="cancel">取消</button><b>自由摆位 · '+S.planSel+'</b><button class="go23" data-cmd="save">完成</button></header>'+
 '<div class="tools23"><button data-cmd="undo">↶ 撤销</button><button data-cmd="redo">↷ 重做</button><span></span><button data-cmd="out" aria-label="缩小">−</button><button data-cmd="reset">100%</button><button data-cmd="in" aria-label="放大">＋</button></div>'+
 '<section class="viewport23"><small>'+S.dims.w+' × '+S.dims.d+' cm　·　后沿</small><div class="board23"></div><small>拖动物品 · 拖空白平移 · 双指缩放</small></section>'+
 '<footer><div class="report23" role="status"></div><div class="rail23"></div><div class="detail23"></div><div class="tools23 actions23"></div></footer>';
 document.body.append(dlg);dlg.showModal();
 const find=s=>dlg.querySelector(s),view=find('.viewport23'),board=find('.board23'),report=find('.report23'),rail=find('.rail23');
 let rows=cloneDraft(chosenPlan().placed),idx=Math.min(activeItem,Math.max(0,rows.length-1)),zoom=1,tx=0,ty=0;
 const d=S.dims,limit=d.d-(S.zone==='desk'?d.front:0),undo=[],redo=[],pointers=new Map();
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 let gesture,dirty=false;
 function snapshot(){return cloneDraft({rows,idx})}
 function push(){undo.push(snapshot());if(undo.length>40)undo.shift();redo.length=0;dirty=true}
 function travel(from,to){if(!from.length)return;to.push(snapshot());({rows,idx}=from.pop());dirty=true;draw()}
 function status(){
  const p=analyze22(rows,d,S.zone,S.budget,S.outside,S.needs);
  report.className='report23'+(!p.fit?' bad23':p.notes.length||p.missing.length?' warn23':'');
  report.innerHTML='<b>'+(spaceFits23(p)?'前方留空 '+p.free+' cm':rows.length?'需调整摆位':'请选择物品')+'</b><strong>'+money(p.total)+'</strong>'+
    '<small>'+esc(p.issues.concat(p.notes,p.missing).join(' · ')||'尺寸符合，未发现重叠')+'</small>';
  find('[data-cmd=undo]').disabled=!undo.length;find('[data-cmd=redo]').disabled=!redo.length;
  find('[data-cmd=save]').disabled=!rows.length;
  const p1=rows[idx];
  find('.detail23').innerHTML=p1?'<b>'+esc(p1.item.name)+'</b><span>'+p1.item.w+' × '+p1.item.d+' × '+p1.item.h+' cm</span><small>距左 '+p1.x+' cm　距后 '+p1.y+' cm'+(p1.item.fixed?'　已锁定':'')+(p1.item.kept?'　已有':'')+'</small>':'点「添加」从物品目录挑选';
  return p;
 }
 function transform(){
   zoom=clamp(zoom,1,4);
   const w=view.clientWidth,h=view.clientHeight;
   board.style.width=Math.max(1,Math.min(w-36,(h-74)*d.w/d.d))+'px';
   const dx=Math.max(0,(board.offsetWidth*zoom-w)/2+30),dy=Math.max(0,(board.offsetHeight*zoom-h)/2+42);
   tx=clamp(tx,-dx,dx);ty=clamp(ty,-dy,dy);
   board.style.transform='translate(calc(-50% + '+tx+'px),calc(-50% + '+ty+'px)) scale('+zoom+')';
   find('[data-cmd=reset]').textContent=Math.round(zoom*100)+'%';
 }
 function draw(){
  const p=status(),t=rows[idx]?.item;
  board.style.aspectRatio=d.w+'/'+d.d;
  board.innerHTML='<div class="reserve23" style="height:'+100*(spaceFits23(p)?p.free:Math.max(0,d.d-limit))/d.d+'%">'+(spaceFits23(p)&&p.free/d.d>.10?'留空 '+p.free+' cm':'')+'</div>'+markAreas(p,d)+
  rows.map(({item:t,x,y,fits,overlap},i)=>'<div class="tile23'+(i===idx?' selected23':'')+(!fits||overlap?' clash23':'')+'" data-tile="'+i+'" style="left:'+clamp(x/d.w*100,0,97)+'%;top:'+clamp(y/d.d*100,0,97)+'%;width:'+Math.min(t.w/d.w*100,100)+'%;height:'+Math.min(t.d/d.d*100,100)+'%"><b>'+(i+1)+(t.fixed?' ▪':'')+'</b>'+(t.w/d.w>.21&&t.d/d.d>.2?'<span>'+esc(t.name.split('·')[0])+'</span>':'')+'</div>').join('');
  const old=rail.scrollLeft;
  rail.innerHTML=rows.map(({item:t},i)=>'<button data-pick="'+i+'" aria-pressed="'+(idx===i)+'"><img alt="" src="'+itemPhoto(t)+'"><span>'+(i+1)+'</span></button>').join('');
  rail.scrollLeft=old;
  const pinned=t?.kept&&S.kept.find(k=>k.name===t.name)?.fixed;
  find('.actions23').innerHTML=[['add','＋ 添加',S.mode===2||rows.filter(r=>!r.item.kept).length>=S.maxItems],['rotate','旋转',!t||t.fixed],['lock',t?.fixed?'解锁':'锁定',!t||pinned],['swap','替换',!t||t.fixed||t.kept],['remove','移除',!t||t.fixed||t.kept]].map(([c,label,disabled])=>'<button data-cmd="'+c+'" '+(disabled?'disabled':'')+'>'+label+'</button>').join('');
  if(pinned||t?.kept||S.mode===2||find('[data-cmd=add]').disabled)find('.actions23').innerHTML+='<small>'+(pinned?'原位固定，请回保留物品页解锁。':t?.kept?'已有物品请在保留物品页增删。':S.mode===2?'零元模式仅可移动已有物品。':'已达新增件数上限，可替换或调整偏好。')+'</small>';
  transform();
 }
 function pickItem(swap){
  const others=rows.filter((p,i)=>!swap||i!==idx);
  const available=catalogFor(S.style,S.zone,S.custom,{},S.spine,true).filter(t=>!rows.some(p=>p.item.name===t.name));
  const options=available.map(t=>{
    const slot=nextSlots(others,t,d,limit,S.outside)[0]?.placed.at(-1);
    const over=others.reduce((n,p)=>n+p.item.price,t.price)>S.budget+.001;
    return {t,slot,over};
  }).sort((a,b)=>Number(!a.slot)-Number(!b.slot)||a.over-b.over||a.t.price-b.t.price);
  const picker=openSheet('<p class="sub">按剩余空间匹配，超预算的物品可先试摆。</p>'+options.map(({t,slot,over},i)=>'<button class="keep-row" data-option="'+i+'" '+(!slot?'disabled':'')+'>'+itemThumb(t)+'<span>'+esc(t.name)+'<small>'+t.w+' × '+t.d+' × '+t.h+' cm · '+(!slot?'暂无合适位置':over?'超预算':capLabel(t))+'</small></span><b>'+money(t.price)+'</b></button>').join(''),swap?'替换所选物品':'添加物品');
  picker.onclick=e=>{
   const el=e.target.closest('[data-option]');if(!el||el.disabled)return;
   push();const {slot,t}=options[+el.dataset.option];
   if(swap){
    const old=rows[idx],candidate={item:t,x:old.x,y:old.y};
    rows[idx]=candidate.x+t.w<=d.w&&candidate.y+t.d<=limit&&!others.some(p=>hits(p,candidate))?candidate:slot;
   }else{rows.push(slot);idx=rows.length-1}
   picker.close();draw();
  };
 }
 function close23(){
   if(!dirty){dlg.close();return}
   const question=openSheet('<p class="sub">退出后将丢弃本次全屏编辑的改动。</p><button class="btn">放弃修改</button>','退出自由摆位？');
   question.querySelector('.btn').onclick=()=>{question.close();dlg.close()};
 }
 dlg.oncancel=e=>{e.preventDefault();close23()};
 dlg.onclick=e=>{
  const pick=e.target.closest('[data-pick]');if(pick){idx=+pick.dataset.pick;draw();return}
  const btn=e.target.closest('[data-cmd]');if(!btn||btn.disabled)return;
  const cmd=btn.dataset.cmd,r=rows[idx];
  if(cmd==='save'){if(dirty){freeze23(rows);S.tasks={};activeItem=idx}dlg.close();render();return}
  if(cmd==='cancel')return close23();
  if(cmd==='undo')return travel(undo,redo);
  if(cmd==='redo')return travel(redo,undo);
  if(cmd==='in'||cmd==='out'||cmd==='reset'){if(cmd==='reset'){zoom=1;tx=ty=0}else zoom+=cmd==='in'?.5:-.5;transform();return}
  if(cmd==='swap'||cmd==='add')return pickItem(cmd==='swap');
  push();
  if(cmd==='rotate'){r.item=asTurn(r.item);r.rotated=!r.rotated;r.x=roundCm(clamp(r.x,0,d.w-r.item.w));r.y=roundCm(clamp(r.y,0,limit-r.item.d))}
  if(cmd==='lock')r.lock23=r.item.fixed=!r.item.fixed;
  if(cmd==='remove'){rows.splice(idx,1);idx=Math.max(0,idx-1)}
  draw();
 };
 function pair(){const [a,b]=[...pointers.values()];return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,dist:Math.hypot(a.x-b.x,a.y-b.y)||1}}
 view.onpointerdown=e=>{
   if(e.button!==0||pointers.size>=2)return;
   view.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   if(pointers.size===2){gesture={...pair(),zoom,tx,ty};return}
   const tile=e.target.closest('[data-tile]');
   if(tile){idx=+tile.dataset.tile;draw()}
   const r=rows[idx];gesture={x:e.clientX,y:e.clientY,tx,ty,drag:tile&&!r.item.fixed,left:r?.x,top:r?.y};
 };
 view.onpointermove=e=>{
   if(!pointers.has(e.pointerId)||!gesture)return;
   pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
   const g=gesture;
   if(pointers.size===2){const m=pair();zoom=g.zoom*m.dist/g.dist;tx=g.tx+m.x-g.x;ty=g.ty+m.y-g.y;transform();return}
   const dx=e.clientX-g.x,dy=e.clientY-g.y;
   if(!g.drag){tx=g.tx+dx;ty=g.ty+dy;transform();return}
   if(!g.started){if(Math.hypot(dx,dy)<3)return;push();g.started=true}
   const r=rows[idx],rect=board.getBoundingClientRect();
   function snap(v,max,axis,size){
    const edges=[0,max];
    for(const q of rows)if(q!==r)edges.push(q[axis]+q.item[size],q[axis]-r.item[size],q[axis]);
    const best=edges.filter(x=>x>=0&&x<=max&&Math.abs(v-x)<1/zoom).sort((a,b)=>Math.abs(a-v)-Math.abs(b-v))[0];
    return roundCm(clamp(best??v,0,max));
   }
   r.x=snap(g.left+dx*d.w/rect.width,d.w-r.item.w,'x','w');
   r.y=snap(g.top+dy*d.d/rect.height,limit-r.item.d,'y','d');
   const tile=board.querySelector('[data-tile="'+idx+'"]');tile.style.left=r.x/d.w*100+'%';tile.style.top=r.y/d.d*100+'%';
   const state=status();
   board.querySelectorAll('[data-tile]').forEach((el,i)=>el.classList.toggle('clash23',rows[i].overlap||!rows[i].fits));
   board.querySelector('.reserve23').style.height=100*(spaceFits23(state)?state.free:d.d-limit)/d.d+'%';
   board.querySelector('.reserve23').textContent=spaceFits23(state)&&state.free/d.d>.10?'留空 '+state.free+' cm':'';
 };
 view.onpointercancel=view.onpointerup=e=>{pointers.delete(e.pointerId);gesture=null;draw()};
 view.onwheel=e=>{e.preventDefault();zoom+=e.deltaY<0?.25:-.25;transform()};
 const watcher=new ResizeObserver(transform);watcher.observe(view);
 dlg.onclose=()=>{watcher.disconnect();dlg.remove()};draw();
}
function pageP06(){
  let h=stepHTML("P06")+'<div class="pad"><h1 class="big">实景试摆</h1>';
  if(S.photo && (!S.photoCorners||S.cornerDraft)){
    if(!S.cornerDraft)S.cornerDraft=defaultCorners();
    return h+cornerEditor()+'<div class="photo-actions">'+photoControl()+'</div></div>';
  }
  return h+preview23()+'<div class="photo-actions"><div class="btnrow"><button class="btn ghost" data-go="P05" onclick="go(this.dataset.go)">调整摆位</button>'+
    '<button class="btn sage" data-go="P07" onclick="go(this.dataset.go)">比较方案</button></div>'+
    '<button class="btn" data-go="P08" onclick="go(this.dataset.go)">查看清单</button></div></div>';
}
function placementImage(scene,key){
  return '<canvas class="placed-image" data-layout="'+key+'" width="1" height="1" role="img" aria-label="方案 '+key+' 的'+(scene.personal?'实景':'示例')+'摆位"></canvas>';
}
function photoComparison(){
  const scene=sceneSource(),plan=chosenPlan();
  const description=scene.personal?"已按照片四角定位":"示例"+(S.zone==="desk"?"桌面":"床边")+" · 添加照片试摆自己的空间";
  const selected=scene.personal?S.comparePos:0;
  const hidden=plan.placed.filter(p=>!isVisible(p)).length;
  const note=!plan.placed.length?'暂无可摆放物品，请检查尺寸与预算。':hidden?hidden+' 件物品有冲突，已隐藏。请先调整摆位。':'按输入尺寸摆放，物品外观和高度为示意。';
  const image=placementImage(scene,S.planSel).replace('<canvas','<canvas id="photo-placements"');
  return '<div class="scene-caption"><b>方案 '+S.planSel+'</b><span>'+description+'</span></div>'+
    '<div class="compare trial-view" style="--pos:'+selected+'%">'+
    '<div class="layer before"><img src="'+scene.src+'" width="'+scene.width+'" height="'+scene.height+'" alt="原始空间"></div>'+
    '<div class="layer after">'+image+'</div>'+
    '<div class="handle" aria-hidden="true"><div class="knob">⇔</div></div>'+
    '<input type="range" min="0" max="100" value="'+selected+'" aria-label="对比原图与摆位" oninput="setWipe(+this.value)"></div>'+
    '<div class="trial-switch">'+['试摆','滑动对比','原图'].map((label,i)=>'<button aria-pressed="'+(i===(selected===0?0:selected===100?2:1))+'" onclick="setWipe('+i*50+')">'+label+'</button>').join('')+'</div>'+
    '<p class="trial-note">'+note+'</p>'+previewNotices(plan)+
    '<div class="btnrow" style="margin:12px 0">'+photoControl()+(scene.personal?'<button class="btn ghost" onclick="beginCornerEdit()">重新标记四角</button>':'')+'</div>'+
    '<ul class="placement-list" aria-label="照片试摆物品">'+plan.placed.map((p,i)=>
      '<li><span>'+(i+1)+'</span><b>'+esc(p.item.name)+'</b><span>'+(isVisible(p)?p.item.w+'×'+p.item.d+'×'+p.item.h+' cm':'摆位冲突')+'</span></li>').join('')+'</ul>';
}
function setWipe(value){
  const view=document.querySelector('.trial-view');
  if(!view)return;
  S.comparePos=value;
  view.style.setProperty('--pos',value+'%');
  view.classList.toggle('raw-photo',value===100);
  view.querySelector('input').value=value;
  view.querySelector('.handle').hidden=value===0||value===100;
  document.querySelectorAll('.trial-switch button').forEach((button,index)=>{
    button.setAttribute('aria-pressed',index===(value===0?0:value===100?2:1));
  });
}
function isVisible(p){return p.fits&&!p.overlap&&p.item.h<=S.dims.h;}
function openLayoutViewer(){
  const scene=sceneSource();
  const dialog=document.createElement('dialog');
  dialog.className='layout-viewer';
  dialog.setAttribute('aria-label','同视角方案对比');
  dialog.innerHTML='<div class="viewer-top"><b>'+(scene.personal?'我的空间':'示例空间')+' · 同视角对比</b><button autofocus onclick="this.closest(\'dialog\').close()">关闭</button></div>'+
    (same22()?[S.planSel]:comparePair.split('')).map(key=>{
      const plan=arrangement(key);
      return '<div class="viewer-label"><b>'+key+' · '+goals[key]+'</b><span>'+(plan.fit?verdict(plan)+' · 留空 '+plan.free+' cm　'+money(toBuy(plan)):'请调整冲突物品')+'</span></div>'+placementImage(scene,key);
    }).join('');
  document.body.append(dialog);
  dialog.addEventListener('close',()=>dialog.remove(),{once:true});
  dialog.showModal();
  paintScenes(dialog,scene);
}

var CORNER_NAMES=["后左角","后右角","前右角","前左角"];
function defaultCorners(){
  return [{x:.23,y:.25},{x:.77,y:.25},{x:.88,y:.73},{x:.12,y:.73}];
}
function photoImage(alt){
  return '<img src="'+S.photo+'" width="'+S.photoSize.w+'" height="'+S.photoSize.h+'" alt="'+alt+'" draggable="false">';
}
function cornerEditor(){
  var zone=S.zone==="desk"?"桌面":"床边摆放区域";
  return '<p class="photo-tip" id="corner-help">把 1 到 4 依次放到'+zone+'后左、后右、前右、前左四角。可以拖动标记，或先选标记再点照片。方向键可微调。</p>'
    +'<div class="corner-photo" id="corner-photo">'+photoImage("用于标出四角的原始照片")
    +'<canvas id="corner-outline" aria-hidden="true"></canvas>'
    +CORNER_NAMES.map(function(name,i){
      return '<button type="button" class="corner-mark" aria-label="'+name+'" aria-describedby="corner-help" aria-pressed="'+(i===0)+'">'+(i+1)+'</button>';
    }).join("")+'</div><p class="corner-status" id="corner-status" role="status"></p>'
    +'<div class="btnrow"><button class="btn ghost" onclick="'+(S.photoCorners?"cancelCornerEdit()":"resetPhotoCorners()")+'">'+(S.photoCorners?"取消":"重置标记")+'</button>'
    +'<button class="btn sage" id="confirm-corners" onclick="confirmPhotoCorners()">确认四角并试摆</button></div>';
}

// Project a unit rectangle onto the four visible corners of the placement surface.
function photoProjection(corners){
  var [a,b,c,d]=corners;
  var convex=corners.every(function(p,i){
    var q=corners[(i+1)%4], r=corners[(i+2)%4];
    return (q.x-p.x)*(r.y-q.y)-(q.y-p.y)*(r.x-q.x)>.001;
  });
  if(!convex)return null;
  var dx1=b.x-c.x, dx2=d.x-c.x, dx3=a.x-b.x+c.x-d.x;
  var dy1=b.y-c.y, dy2=d.y-c.y, dy3=a.y-b.y+c.y-d.y;
  var det=dx1*dy2-dx2*dy1;
  var g=(dx3*dy2-dx2*dy3)/det, h=(dx1*dy3-dx3*dy1)/det;
  return function(u,v){
    var scale=1+g*u+h*v;
    return {
      scale,
      x:((b.x-a.x+g*b.x)*u+(d.x-a.x+h*d.x)*v+a.x)/scale,
      y:((b.y-a.y+g*b.y)*u+(d.y-a.y+h*d.y)*v+a.y)/scale
    };
  };
}
function beginCornerEdit(){
  S.cornerDraft=S.photoCorners.map(function(p){return {x:p.x,y:p.y};});
  go("P06");
  document.querySelector(".corner-mark").focus({preventScroll:true});
}
function cancelCornerEdit(){S.cornerDraft=null;go("P06");}
function resetPhotoCorners(){S.cornerDraft=defaultCorners();render();}
function confirmPhotoCorners(){
  if(!photoProjection(S.cornerDraft))return;
  S.photoCorners=S.cornerDraft; S.comparePos=0;
  S.cornerDraft=null;
  go("P06");
  document.querySelector(".compare input")?.focus({preventScroll:true});
}
function photoCanvas(id){
  var canvas=document.getElementById(id);
  if(!canvas)return null;
  canvas.width=Math.max(1,Math.round(S.photoSize.w*Math.min(1,1440/Math.max(S.photoSize.w,S.photoSize.h))));
  canvas.height=Math.max(1,Math.round(canvas.width*S.photoSize.h/S.photoSize.w));
  return canvas.getContext("2d");
}
function tracePolygon(ctx,points){
  ctx.beginPath();
  points.forEach(function(p,i){if(i)ctx.lineTo(p.x,p.y);else ctx.moveTo(p.x,p.y);});
  ctx.closePath();
}
function bindCornerEditor(){
  var stage=document.getElementById("corner-photo");
  if(!stage)return;
  var marks=Array.from(stage.querySelectorAll(".corner-mark")), active=0;
  var canvas=photoCanvas("corner-outline"), status=document.getElementById("corner-status");
  var confirm=document.getElementById("confirm-corners");
  function select(i){
    active=i;
    marks.forEach(function(mark,index){mark.setAttribute("aria-pressed",String(index===i));});
  }
  function paint(){
    var points=S.cornerDraft, valid=!!photoProjection(points);
    points.forEach(function(p,i){
      marks[i].style.left=p.x*100+"%";
      marks[i].style.top=p.y*100+"%";
    });
    var message=valid?"四角围成可用区域。对准后就可以试摆。":"四角顺序交叉或区域过窄，请按 1 到 4 沿边缘重新摆正。";
    if(status.textContent!==message)status.textContent=message;
    status.classList.toggle("bad",!valid);
    confirm.disabled=!valid;
    var w=canvas.canvas.width,h=canvas.canvas.height;
    canvas.clearRect(0,0,w,h);
    tracePolygon(canvas,points.map(function(p){return {x:p.x*w,y:p.y*h};}));
    canvas.fillStyle=valid?"#F5E6B930":"#B9332F40";
    canvas.fill();
    canvas.strokeStyle=valid?"#304B35":"#B9332F";
    canvas.lineWidth=Math.max(2,w/240);
    canvas.stroke();
  }
  function move(i,x,y){
    S.cornerDraft[i]={x:Math.min(1,Math.max(0,x)),y:Math.min(1,Math.max(0,y))};
    paint();
  }
  function moveByPointer(i,e){
    var bounds=stage.getBoundingClientRect();
    if(bounds.width&&bounds.height)move(i,(e.clientX-bounds.left)/bounds.width,(e.clientY-bounds.top)/bounds.height);
  }
  stage.onclick=function(e){if(!e.target.closest("button"))moveByPointer(active,e);};
  marks.forEach(function(mark,i){
    var drag=null;
    mark.onfocus=function(){select(i);};
    mark.onclick=function(){select(i);};
    mark.onpointerdown=function(e){
      if(e.button!==0||!e.isPrimary)return;
      select(i);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,point:S.cornerDraft[i],bounds:stage.getBoundingClientRect()};
      mark.setPointerCapture(e.pointerId);
    };
    mark.onpointermove=function(e){
      if(!drag||drag.id!==e.pointerId)return;
      move(i,drag.point.x+(e.clientX-drag.x)/drag.bounds.width,drag.point.y+(e.clientY-drag.y)/drag.bounds.height);
    };
    mark.onlostpointercapture=function(){drag=null;};
    mark.onkeydown=function(e){
      var arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if(!Object.hasOwn(arrows,e.key))return;
      e.preventDefault();
      var step=e.shiftKey ? .02 : .003, direction=arrows[e.key], p=S.cornerDraft[i];
      move(i,p.x+step*direction[0],p.y+step*direction[1]);
    };
  });
  paint();
}
// A homography fixes the contact plane. Estimate its upward normal from two camera rays.
// A single photo has no focal-length metadata here, so the height is indicative.
function sceneCamera(scene,dims,width,height){
  const projection=photoProjection(scene.corners);
  const origin=projection(0,0);
  const lens=Math.max(width,height)*1.08;
  function cameraAxis(u,v,cm){
    const q=projection(u,v),scale=q.scale;
    return [width*((q.x-.5)*scale-(origin.x-.5))/cm,
      height*((q.y-.5)*scale-(origin.y-.5))/cm,lens*(scale-1)/cm];
  }
  const a=cameraAxis(1,0,dims.w),b=cameraAxis(0,1,dims.d);
  const normal=[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
  const unit=Math.min(Math.hypot(...a),Math.hypot(...b));
  const normalScale=-unit/(Math.hypot(...normal)||1);
  const up=normal.map(value=>value*normalScale);
  if(!scene.personal){
    up[0]=0;up[1]=-unit*.80;up[2]=-unit*.12;
  }else{
    // Phone photographs often have vertical perspective correction.
    up[2]*=.48;
  }
  return (x,y,z=0)=>{
    const q=projection(x/dims.w,y/dims.d);
    const depth=Math.max(.04,q.scale+up[2]*z/lens);
    return {x:width*.5+((q.x-.5)*width*q.scale+up[0]*z)/depth,
      y:height*.5+((q.y-.5)*height*q.scale+up[1]*z)/depth,depth};
  };
}
function sceneLight(photo){
  const tile=document.createElement("canvas");
  tile.width=16;tile.height=12;
  const brush=tile.getContext('2d');
  brush.drawImage(photo,0,0,16,12);
  const pixels=brush.getImageData(0,0,16,12).data;
  let left=0,right=0;
  for(let i=0;i<pixels.length;i+=4){
    const luminance=(pixels[i]*.3+pixels[i+1]*.6+pixels[i+2]*.1)/96;
    if((i/4)%16<8)left+=luminance;else right+=luminance;
  }
  return {direction:left>=right?1:-1,exposure:Math.min(1.06,.64+(left+right)/1020)};
}
function drawPhotoPlacements(){
  const view=document.querySelector('.trial-view');
  if(view)setWipe(+view.querySelector('input').value);
  if(document.querySelector('#scroll .placed-image'))paintScenes(document.getElementById('scroll'),sceneSource());
}
async function paintScenes(root,scene){
  const canvases=Array.from(root.querySelectorAll('canvas.placed-image'));
  const photo=new Image();
  photo.src=scene.src;
  try{await photo.decode();}
  catch(error){
    if(canvases.some(c=>c.isConnected))toast('照片无法显示，请更换图片');
    return;
  }
  if(!canvases.some(c=>c.isConnected))return;
  const light=location.protocol==="file:"&&!scene.personal?{direction:1,exposure:1}:sceneLight(photo);
  // Use one crop for both portrait thumbnails. The viewer and P06 always show the full frame.
  const thumbPoints = scene.corners.map(c=>c.y);
  const portraitCards=scene.personal&&scene.height>scene.width&&canvases.every(c=>c.closest('.plancard'));
  for(const canvas of canvases){
    if(!canvas.isConnected)continue;
    const plan=scene.examplePlan||arrangement(canvas.dataset.layout);
    const factor=Math.min(1,1440/Math.max(scene.width,scene.height));
    const width=canvas.width=Math.max(1,Math.round(scene.width*factor));
    const height=canvas.height=Math.max(1,Math.round(scene.height*factor));
    const ctx=canvas.getContext("2d");
    ctx.drawImage(photo,0,0,width,height);
    const project=sceneCamera(scene,scene.dims||S.dims,width,height);
    const rows=scene.examplePlan?plan.placed:plan.placed.filter(isVisible);
    const cropped=rows.some(({x,y,item:{w,d,h}})=>[[x,y],[x+w,y],[x+w,y+d],[x,y+d]].some(([u,v])=>{
      const peak=project(u,v,h);
      return peak.x < -1 || peak.x>width+1 || peak.y < -1 || peak.y>height+1;
    }));
    if(portraitCards){
      for(const {item:{w,d,h},x,y} of rows){
        for(const [u,v] of [[x,y],[x+w,y],[x+w,y+d],[x,y+d]])thumbPoints.push(project(u,v,h).y/height);
      }
    }
    if(cropped){
      const note=canvas.closest('.plancard')?.querySelector('.pic')||canvas.closest('.trial-view')||canvas;
      const label=document.createElement('span');
      label.className="framing-hint";
      label.textContent=scene.personal?'部分超出画面':'示例取景有限';
      if(note===canvas)canvas.previousElementSibling.append(label);
      else note.append(label);
    }
    const depth=p=>project(p.x+p.item.w/2,p.y+p.item.d/2).depth;
    rows.sort((a,b)=>depth(b)-depth(a)||a.y-b.y);
    ctx.lineJoin="round";ctx.lineCap="round";
    if(!scene.personal){
      // The rear edge of the sample desk is against the wall.
      for(const p of rows){
        if(p.y>1||p.item.d>6||p.item.h<18||p.rotated)continue;
        const x=p.x+1.6*light.direction;
        ctx.save();
        ctx.filter='blur('+width*.009+'px)';
        tracePolygon(ctx,[project(x,0),project(x+p.item.w,0),project(x+p.item.w,0,p.item.h-.5),project(x,0,p.item.h-.5)]);
        ctx.fillStyle='rgba(42,23,11,.45)';ctx.fill();ctx.restore();
      }
    }
    ctx.save();
    tracePolygon(ctx,scene.corners.map(c=>({x:c.x*width,y:c.y*height})));
    ctx.clip();
    for(const p of rows)drawSurfaceShadow(ctx,project,p,light);
    ctx.restore();
    for(const p of rows)drawPlacementItem(ctx,project,p,light);
    canvas.dataset.ready="true";
  }
  if(portraitCards&&canvases.length){
    const min=Math.max(0,Math.min(...thumbPoints)-.045),max=Math.min(1,Math.max(...thumbPoints)+.095);
    const span=Math.max(max-min,scene.width/scene.height/1.5);
    const center=Math.min(1-span/2,Math.max(span/2,(min+max)/2));
    for(const canvas of canvases){
      canvas.style.transform='scale('+(1/span)+') translateY('+((.5-center)*100)+'%)';
    }
  }
}
function drawSurfaceShadow(ctx,project,p,light){
  const {w,d,h,name}=p.item;
  const path=(x,y,dx,dy)=>[[x,y],[x+dx,y],[x+dx,y+dy],[x,y+dy]].map(([u,v])=>project(p.x+u,p.y+v));
  const shadow=(points,alpha,blur)=>{
    ctx.save();
    ctx.filter='blur('+Math.max(.45,ctx.canvas.width*blur)+'px)';
    tracePolygon(ctx,points);ctx.fillStyle='rgba(40,24,14,'+alpha+')';ctx.fill();
    ctx.restore();
  };
  const stand=/增高|床边几|植物架/.test(name);

  const cast=Math.min(h*.26,14)*light.direction;
  if(p.item.kept&&/显示器/.test(name)){
   const base=p.rotated?path(.08*w,.22*d,w*.62,d*.56):path(.22*w,.30*d,.56*w,.62*d);
   shadow(base,.33,.008);shadow(base,.5,.002);return;
  }
  if(/灯|耳机|水杯|盆|筒/.test(name)){
    const count=/三件/.test(name)?3:/组/.test(name)?2:1;
    const radius=Math.min(w/count,d)*(/盆|筒/.test(name)? .345 :.43);
    for(let i=0;i<count;i++){
      const footprint=(dx,k)=>Array.from({length:36},(_,j)=>{
        const angle=j*Math.PI/18;
        return project(p.x+(p.rotated? .5 :(i+.5)/count)*w+dx+k*radius*Math.cos(angle),
          p.y+(p.rotated?(i+.5)/count:.5)*d+radius*Math.sin(angle));
      });
      shadow(footprint(cast*.55,1+Math.abs(cast)*.48/radius),.32,.005);
      shadow(footprint(0,1.12),.47,.003);
      shadow(footprint(0,1.03),.74,.001);
    }
    return;
  }
  const floor=path(0,0,w,d);
  shadow(path(cast,h*.04,w,d),.26,.01);
  shadow(floor,stand? .15 :.25,.004);
  if(stand){
    if(p.rotated){
      for(const y of [0,d*.93])shadow(path(0,y,w,d*.07),.57,.0018);
    }else{
      for(const x of [0,w*.93])shadow(path(x,0,w*.07,d),.57,.0018);
    }
  }else{
    shadow(floor,.47,.0017);
  }
}
function surfaceTone(item){
  const tint=item.color;
  if(/黑|深灰|枪灰|墨/.test(tint))return [51,52,54];
  if(/胡桃|深藤/.test(tint))return [133,84,52];
  if(/藤|原木|竹/.test(tint))return [208,162,107];
  if(/焦糖|陶土/.test(tint))return [183,110,69];
  if(/绿/.test(tint))return [132,153,119];
  if(/金/.test(tint))return [194,148,70];
  if(/银/.test(tint))return [179,177,170];
  if(/米|燕麦|奶油/.test(tint))return [234,219,192];
  return [233,231,224];
}
function drawPlacementItem(ctx,project,p,light){
  const item=p.item;
  const w=p.rotated?item.d:item.w,d=p.rotated?item.w:item.d,h=item.h;
  const base=item.kept&&/显示器|键盘|笔记本/.test(item.name)?[65,63,61]:surfaceTone(item);
  const stroke=Math.max(.5,ctx.canvas.width/1200);
  function point(x,y,z){
    return p.rotated?project(p.x+d-y,p.y+x,z):project(p.x+x,p.y+y,z);
  }
  function color(shade,add=0){
    return 'rgb('+base.map(c=>Math.round(Math.min(255,Math.max(0,c*shade*light.exposure+add)))).join(',')+')';
  }
  function surface(vertices,paint,edge){
    tracePolygon(ctx,vertices);
    ctx.fillStyle=paint;ctx.fill();
    if(edge){ctx.strokeStyle=edge;ctx.lineWidth=stroke;ctx.stroke();}
  }
  function line(a,b,paint,size=1){
    ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);
    ctx.strokeStyle=paint;ctx.lineWidth=stroke*size;ctx.stroke();
  }
  function gradient(a,b,stops){
    const fill=ctx.createLinearGradient(a.x,a.y,b.x,b.y);
    stops.forEach(([offset,paint])=>fill.addColorStop(offset,paint));
    return fill;
  }
  function rect(x,y,z,width,depth){
    return [point(x,y,z),point(x+width,y,z),point(x+width,y+depth,z),point(x,y+depth,z)];
  }
  function block(x,y,z,width,depth,height){
    const bottom=rect(x,y,z,width,depth),top=rect(x,y,z+height,width,depth);
    const ordered=[0,1,2,3].sort((a,b)=>bottom[b].depth+bottom[(b+1)%4].depth-bottom[a].depth-bottom[(a+1)%4].depth);
    for(const i of ordered){
      const j=(i+1)%4, a=bottom[i],b=bottom[j],c=top[j],e=top[i];
      if((b.x-a.x)*(e.y-a.y)-(b.y-a.y)*(e.x-a.x)<=0)continue;
      const brightness=i%2===0? .94 :(i===3?1:.7);
      const lit=(i===3&&light.direction>0)||(i===1&&light.direction<0);
      const front=i%2===0;
      const paint=gradient(front&&light.direction<0?c:e,front&&light.direction<0?a:b,
        [[0,color(brightness,front?19:lit?24:0)],[.24,color(brightness,front?6:0)],[.72,color(brightness*.84)],[1,color(brightness*.63,2)]]);
      surface([a,b,c,e],paint,'rgba(31,20,13,.33)');
      line(e,c,'rgba(255,251,239,.36)',1.1);
      if(front){
        const seam=gradient(a,e,[[0,'#2a130b55'],[.08,'#301b1111'],[.6,'#301b1100'],[.965,'#fffef900'],[1,'#fffef91a']]);
        surface([a,b,c,e],seam);
        line(a,e,'rgba(255,242,215,.22)',1.3);
      }
      line(a,b,'rgba(25,18,12,.38)',1.2);
    }
    const topPaint=gradient(top[light.direction>0?0:1],top[light.direction>0?2:3],[[0,color(1.14,27)],[.24,color(1.07,14)],[.7,color(.98,4)],[1,color(.84,1)]]);
    surface(top,topPaint,'rgba(67,51,37,.33)');
    if(/木|松|竹|藤/.test(item.mat+item.color)){
      for(let i=1;i<42;i++){
        const v=y+depth*(i+.34*Math.sin(8*i))/42;
        line(point(x,v,z+height),point(x+width,v,z+height),i%3?'#76432012':'#fff7d930',.7);
      }
    }
    line(top[3],top[2],'rgba(255,246,225,.55)',1.1);
  }
  function cylinder(x,y,z,r1,r2,height){
    const circle=(radius,level)=>Array.from({length:48},(_,i)=>{
      const angle=i*Math.PI/24;
      return point(x+radius*Math.cos(angle),y+radius*Math.sin(angle),level);
    });
    const rim=circle(r2,z+height),foot=circle(r1,z);
    const left=Math.min(...rim.map(v=>v.x)),right=Math.max(...rim.map(v=>v.x));
    const paint=gradient({x:left,y:0},{x:right,y:0},[[0,color(.67)],[.24,color(1.03,16)],[.62,color(.94)],[1,color(.53)]]);
    surface(foot,paint);
    for(let i=0;i<48;i++){
      const j=(i+1)%48;
      surface([foot[i],foot[j],rim[j],rim[i]],paint,paint);
    }
    surface(rim,color(1.1,10),'#fff8ec70');
  }
  const name=item.name;
  const t=Math.min(1.6,w*.09,d*.12,h*.11);
  if(item.kept&&/显示器|笔记本/.test(name)){
    const laptop=name.includes("笔记本");
    block(laptop?0:w*.22,laptop?0:d*.3,0,laptop?w:w*.56,laptop?d:d*.62,h*.055);
    if(!laptop)block(.45*w,.41*d,h*.05,.1*w,d*.2,h*.49);
    const v=laptop?0:d*.4,z=laptop?h*.05:h*.27;
    block(0,v,z,w,.09*d,h-z);
    const screen=[point(.03*w,v+.09*d,z+.06*h),point(.97*w,v+.09*d,z+.06*h),point(.97*w,v+.09*d,h*.97),point(.03*w,v+.09*d,h*.97)];
    surface(screen,gradient(screen[0],screen[2],[[0,"#22303a"],[.6,"#38445a"],[1,"#697e80"]]));
  }else if(item.kept&&/水杯/.test(name)){
    const r=Math.min(w,d)*.48;cylinder(w/2,d/2,0,r*.84,r,h);
    surface(Array.from({length:36},(_,j)=>point(w/2+r*.89*Math.cos(j*Math.PI/18),d/2+r*.89*Math.sin(j*Math.PI/18),h)),color(.46));
  }else if(item.kept&&/键盘/.test(name)){
    block(0,0,0,w,d,h*.68);
    for(let i=0;i<12;i++)for(let j=0;j<5;j++)block(w*(i+.12)/12,d*(j+.09)/5,h*.68,w*.067,d*.166,h*.32);
  }else if(/洞洞板|留言板/.test(name)){
    block(0,0,0,w,d,h);
    const face=rect(0,0,0,w,d);
    const l=face[3],r=face[2],q=point(w,d,h);
    if((r.x-l.x)*(q.y-l.y)-(r.y-l.y)*(q.x-l.x)>=0)return;
    if(/洞洞板/.test(name)){
      const nx=Math.max(4,Math.round(w/3.6)),ny=Math.max(4,Math.round(h/4.6));
      for(let i=1;i<nx;i++)for(let j=1;j<ny;j++){
        const x=w*i/nx,z=h*j/ny;
        const a=point(x,d,z-.55),b=point(x,d,z+.55);
        const s=Math.max(.7,Math.hypot(a.x-b.x,a.y-b.y)*.52);
        line(a,b,'#fffaf274',s/stroke+1);
        line(a,b,'#130f0ce8',s/stroke);
      }
    }
  }else if(/增高|床边几|植物架/.test(name)){
    const leg=/金属/.test(name)?t*.5:t;
    block(0,0,0,leg,d,h-leg);
    block(w-leg,0,0,leg,d,h-leg);
    if(/植物架|床边几/.test(name))block(leg,0,h*.25,w-2*leg,d,t);
    block(0,0,h-leg,w,d,leg);
    line(point(0,d,h),point(w,d,h),'#fff9ea99',1.5);
  }else if(/夜灯/.test(name)){
    const r=Math.min(w,d)*.48;
    cylinder(w/2,d/2,0,r,r,h*.24);
    cylinder(w/2,d/2,h*.24,r,r*.88,h*.76);
    const center=point(w*.5,d*.5,h*.62);
    const radius=Math.max(1,Math.abs(point(w*.5,d*.5,h).y-center.y)*1.6);
    const glow=ctx.createRadialGradient(center.x,center.y,0,center.x,center.y,radius);
    glow.addColorStop(0,"#fffbe7");glow.addColorStop(.51,"#ffd285dd");glow.addColorStop(1,"#ffc45e00");
    ctx.fillStyle=glow;ctx.fillRect(center.x-radius,center.y-radius,radius*2,radius*2);
  }else if(/灯|耳机/.test(name)){
    const r=Math.min(w,d);
    cylinder(w*.5,d*.5,0,r*.43,r*.41,h*.055);
    const a=point(w*.48,d*.5,h*.05),b=point(w*.20,d*.43,h*.49),c=point(w*.58,d*.5,h*.87);
    const thickness=Math.max(2,Math.abs(point(w,d,0).x-point(0,0,0).x)*.05/stroke);
    for(const [from,to] of [[a,b],[b,c]]){
      line(from,to,color(.45),thickness+2);
      line(from,to,color(.98,12),thickness);
      line(from,to,'#fff8ee50',1);
    }
    if(/耳机/.test(name))block(w*.22,d*.32,h*.87,w*.65,d*.35,h*.13);
    else{
      cylinder(w*.62,d*.50,h*.68,r*.34,r*.16,h*.32);
      line(point(w*.62-r*.28,d*.59,h*.68),point(w*.62+r*.28,d*.59,h*.68),'#ffe5b7',1.8);
    }
  }else if(/盆|筒/.test(name)){
    const count=/三件/.test(name)?3:/组/.test(name)?2:1;
    for(let i=0;i<count;i++){
      const radius=.445*Math.min(w/count,d);
      const x=w*(i+.5)/count;
      cylinder(x,d*.5,0,radius*.77,radius,h*(/盆栽/.test(name)? .56 :1));
      if(/盆栽|花盆|笔筒|工具筒/.test(name)){
        const top=/盆栽/.test(name)?h*.56:h;
        const rim=Array.from({length:48},(_,i)=>point(x+radius*.88*Math.cos(i*Math.PI/24),d*.5+radius*.88*Math.sin(i*Math.PI/24),top));
        surface(rim,/盆栽/.test(name)?'#4f382c':color(.47),'#fff2dc77');
      }
      if(/盆栽/.test(name)){
        for(let j=-2;j<=2;j++){
          const end=point(x+j*radius*.41,d*.55,h*(1-Math.abs(j)*.1));
          line(point(x,d*.5,h*.55),end,'#526638',4);
          for(let k=0;k<3;k++){
            const angle=j*.53+(k-1)*.96;
            const len=Math.max(1,Math.abs(end.y-point(x,d*.5,h*.55).y)*.35);
            ctx.save();ctx.translate(end.x,end.y+k*len*.42);ctx.rotate(angle);
            ctx.beginPath();ctx.moveTo(0,len*.48);ctx.bezierCurveTo(-len*.82,-len*.04,-len*.3,-len*.72,0,-len);
            ctx.bezierCurveTo(len*.41,-len*.49,len*.57,len*.17,0,len*.48);
            ctx.fillStyle=gradient({x:-len*.38,y:0},{x:len*.38,y:0},[[0,'#97a858'],[.49,'#728539'],[.5,'#526825'],[1,'#334817']]);ctx.fill();ctx.restore();
          }
        }
      }
    }
  }else if(/柜|理线盒|收纳箱/.test(name)){
    block(0,0,0,w,d,h);
    const a=point(0,d,0),b=point(w,d,0),c=point(0,d,h);
    if((b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x)>=0)return;
    if(/理线盒/.test(name)){
      block(0,0,h*.94,w,d,h*.06);
      line(point(w*.31,d,h*.75),point(w*.69,d,h*.75),'#ffffff40',6);
      line(point(w*.31,d,h*.76),point(w*.69,d,h*.76),'#111112',6);
    }else{
      if(/柜/.test(name)){
        const gap=Math.min(w,h)*.041;
        const border=[point(gap,d,gap),point(w-gap,d,gap),point(w-gap,d,h-gap),point(gap,d,h-gap)];
        tracePolygon(ctx,border);ctx.strokeStyle='#291e1599';ctx.lineWidth=stroke*2.2;ctx.stroke();
        if(/带门/.test(name))return;
      }
      const count=/抽屉/.test(name)?3:/两抽/.test(name)?2:1;
      for(let i=1;i<count;i++)line(point(0,d,h*i/count),point(w,d,h*i/count),'#3024149c',2);
      for(let i=0;i<count;i++){
        const z=h*(i+.8)/count;
        line(point(.36*w,d,z),point(.64*w,d,z),'#322820a8',3);
      }
    }
  }else if(/盘|盒|篮|筐|袋|收纳|文件架|书立|书架/.test(name)){
    const rack=/书|文件架/.test(name),thin=t*.6;
    block(0,0,0,w,d,thin);
    block(0,0,thin,w,thin,h-thin);
    for(const x of [0,w-thin])block(x,thin,thin,thin,d-thin,h-thin);
    if(/分区|文件架|书架/.test(name)){
      for(const at of [.33,.66])block(w*at,thin,thin,thin,d-thin,(h-thin)*.87);
    }
    if(/信盘|桌面收纳/.test(name)){
      for(let i=1;i<4;i++)block(0,0,h*i/4,w,d,thin);
    }else{
      block(0,d-thin,thin,w,thin,(h-thin)*(rack? .18 :1));
      if(/藤/.test(item.mat)){
        for(let j=1;j<20;j++)line(point(0,d,h*j/20),point(w,d,h*j/20),j%2?'#48290465':'#fff0bf7a',1.5);
      }
    }
  }else block(0,0,0,w,d,h);
}

const goals={A:"收纳优先",B:"留空优先",C:"预算优先"};

function selectPlan(key){
  if(key===S.planSel)return;
  Object.assign(S.layouts,{[S.planSel]:{...S.layouts[S.planSel],manual:S.manual,rot:S.manualRot,tasks:S.tasks,undo:S.undoStack}});
  const state=S.layouts[key]||{};
  activeItem=0; S.planSel=key; S.manual=state.manual||{}; S.manualRot=state.rot||{};
  S.tasks=state.tasks||{}; S.undoStack=state.undo||[];
  render();
}
function legacySavedChoice(saved){
  const oldB=planFor(S.style,S.zone,S.dims,S.budget,Math.max(1,S.maxItems-1),[]);
  const names=p=>JSON.stringify(p.placed.map(row=>row.item.name));
  return names(oldB)===JSON.stringify(saved.items)&&names(currentPlan())!==names(oldB)?"B":"A";
}
function roundCm(value){return +value.toFixed(2);}

function chosenPlan(){return arrangement(S.planSel);}
function altPlan(){return arrangement("B");}
function miniPlan(plan){
  const d=S.dims;
  return '<div class="mini-map" style="aspect-ratio:'+d.w+'/'+d.d+'">'+plan.placed.map((p,i)=>
    '<span class="'+(p.item.d/d.d<.18||p.item.w/d.w<.12?'sliver':'')+'" style="left:'+100*p.x/d.w+'%;top:'+100*p.y/d.d+'%;width:'+100*p.item.w/d.w+'%;height:'+100*p.item.d/d.d+'%"><b>'+(i+1)+'</b></span>').join("")+
    '<i style="height:'+100*plan.free/d.d+'%"></i></div>';
}
let comparePair="AB";
function switchPair(pair){
  comparePair=pair;
  if(!pair.includes(S.planSel)) selectPlan(pair[0]);
  else render();
}
function comparisonCard(key,plan,scene){

  const selected=S.planSel===key;
  const amount=money(toBuy(plan)).slice(1);
  const products=plan.placed.map(p=>'<img src="'+itemPhoto(p.item)+'" alt="'+esc(p.item.name)+'" title="'+esc(p.item.name)+'">').join("");
  return '<button class="plancard '+(selected?'sel':'')+'" data-key="'+key+'" onclick="selectPlan(this.dataset.key)" aria-pressed="'+selected+'">'+
    (selected?'<span class="sticker">已选中</span>':'')+
    '<div class="pic">'+placementImage(scene,key)+'</div>'+
    '<div class="data glass"><b>'+key+' · '+goals[key]+'</b>'+
    '<div class="free-value">'+(spaceFits23(plan)?plan.free+'<small> cm</small>':'待调整')+'</div>'+
    '<span class="fit-text">'+(plan.fit?verdict(plan)+' · 前方留空':spaceFits23(plan)?'前方留空 · 采购待调整':'有冲突，请调整')+'</span>'+
    '<div class="card-cost'+(amount.length>6?' long-price':'')+'">'+(plan.placed.length?'<span class="yuan">¥</span>'+amount:'—')+'</div>'+
    '<div class="samples">'+products+'<small>'+plan.placed.length+' 件</small></div></div></button>';
}
function same22(){const f=k=>JSON.stringify(arrangement(k).placed.map(q=>[q.item.name,q.x,q.y,q.item.w,q.item.d]));return f(comparePair[0])===f(comparePair[1])}
function pageP07(){
  const scene=sceneSource();
  if(!comparePair.includes(S.planSel))comparePair=S.planSel==="C"?"AC":"AB";
  const keys=comparePair.split(""),plans=keys.map(arrangement);
  const [left,right]=plans,delta=roundCm(right.free-left.free);
  const more=delta>0?keys[1]:keys[0],less=delta>0?keys[0]:keys[1];
  const equal=JSON.stringify(left.placed.map(p=>[p.item.name,p.x,p.y,p.item.w,p.item.d]))===JSON.stringify(right.placed.map(p=>[p.item.name,p.x,p.y,p.item.w,p.item.d]));
  const headline=!left.fit||!right.fit?(spaceFits23(left)&&spaceFits23(right)?"摆得下，采购条件待调整":"先调整有冲突的方案"):equal?"两项目标推荐同一摆法":delta?more+" 比 "+less+" 多留 "+Math.abs(delta)+" cm":"两套方案前方留空相同";
  const summary=left.fit&&right.fit&&equal?(left.missing.length?"两套方案都还需补足 · "+requirement(left):"当前条件下，两项目标的摆位一致。"):left.fit&&right.fit?("按 "+S.dims.w+" cm 全宽计算，连续留空面积相差 "+roundCm(S.dims.w*Math.abs(delta))+" cm²"):(spaceFits23(left)&&spaceFits23(right)?esc([...left.issues,...right.issues].join(' · ')):"选择冲突方案，点「调整摆位」复核尺寸");
  const removed=left.placed.filter(p=>!right.placed.some(q=>q.item.name===p.item.name));
  const added=right.placed.filter(p=>!left.placed.some(q=>q.item.name===p.item.name));
  const change=removed.length===1&&added.length===1?keys[1]+" 将"+removed[0].item.name.split("·")[0]+"换成"+added[0].item.name.split("·")[0]+"。":"";
  const diff=roundCm(toBuy(left)-toBuy(right));
  const saving=!left.fit||!right.fit?"":equal?"":diff===0?"两套同价":(diff>0?keys[1]:keys[0])+" 省 "+money(Math.abs(diff));
  const tabs=["AB","AC","BC"].map(pair=>'<button data-pair="'+pair+'" aria-pressed="'+(pair===comparePair)+'" onclick="switchPair(this.dataset.pair)">'+({AB:"收纳 / 留空",AC:"收纳 / 预算",BC:"留空 / 预算"})[pair]+'</button>').join("");
  let h=stepHTML("P07")+'<div class="pad pick"><div class="pair-heading"><h1 class="big">方案对比</h1><button onclick="openLayoutViewer()"><svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 8V2H8 M12 2H18V8 M18 12V18H12 M8 18H2V12"/></svg>放大对照</button></div><div class="sub">'+S.dims.w+' × '+S.dims.d+' cm · '+STYLES[S.style].name+' · '+(scene.personal?"我的照片":S.photo?"示例 · 请先标记四角":S.zone==="desk"?"示例桌面":"示例床边")+'</div>'+
    '<div class="pair-tabs">'+tabs+'</div><div class="plans '+(equal?'only22':'')+'">'+(equal?[comparisonCard(S.planSel,chosenPlan(),scene)]:keys.map((k,i)=>comparisonCard(k,plans[i],scene))).join("")+'</div>'+
    '<div class="gap-summary"><div class="facts"><b>'+headline+'</b><span class="saving">'+saving+'</span></div><p>'+esc(change) +summary+''+'</p></div>'+
    previewNotices(chosenPlan())+'<details class="helper map-details"><summary>查看摆位与收纳差异</summary><div class="body"><div class="maps">'+(equal?[chosenPlan()]:plans).map((p,i)=>'<div>'+miniPlan(p)+'<small>'+(equal?S.planSel:keys[i])+' · '+esc(requirement(p))+'</small><p>'+p.placed.map((row,n)=>(n+1)+' '+esc(row.item.name)+(row.rotated?' ↻':'')).join('<br>')+'</p></div>').join("")+'</div>斜纹表示前方连续留空。</div></details>'+
    '<details class="helper"><summary>查看物品明细与差价</summary><div class="body">'+(equal?[chosenPlan()]:plans).map((p,i)=>'<p><b>'+(equal?S.planSel:keys[i])+' · '+goals[equal?S.planSel:keys[i]]+'</b><br>'+esc(p.placed.map(row=>row.item.name).join("、")||"暂无匹配物品")+'</p>').join("")+'需购金额相差 '+money(Math.abs(toBuy(left)-toBuy(right)))+'。造型和高度为示意，冲突物品已隐藏。</div></details>';
  return h+'<div class="btnrow" style="margin-top:14px"><button class="btn ghost" data-page="P05" onclick="go(this.dataset.page)">调整摆位</button><button class="btn sage" data-page="P06" onclick="go(this.dataset.page)">实景试摆</button></div><button class="btn" '+(chosenPlan().fit?'':'disabled')+' style="margin-top:10px" data-page="P08" onclick="go(this.dataset.page)">采用方案 '+S.planSel+'，生成清单</button></div>';
}
let refRequest=0;
function ownedItem(item){return item.kept||S.owned.includes(item.name)}
function toBuy(plan){return roundCm(plan.placed.reduce((sum,p)=>sum+(ownedItem(p.item)?0:p.item.price),0))}

function taskStage(i,n){return i===0?"改造前准备":i<=n?"采购与摆放":"复核与验收"}
function taskList(plan){
  var tasks=[{t:"保留固定物品，整理"+(S.zone==="desk"?"桌面":"床边"),p:"先拍一张"+(S.zone==="desk"?"桌面":"床边")+"照片，方便对照"}];
  plan.placed.forEach(function(p,i){
    tasks.push({item:p.item,t:(p.item.fixed?"保留原位 · ":p.item.kept?"移动 · ":"放置 · ")+p.item.name,p:("左侧距边 "+p.x+" cm，后方距边 "+p.y+" cm")+" · "+p.item.w+"×"+p.item.d+"×"+p.item.h+"cm"});
  });
  if(S.zone==="desk"&&S.dims.front>0)tasks.push({t:"保留前方 "+S.dims.front+" cm",p:"键盘和手腕前方不要再堆东西"});
  tasks.push({t:"确认安装和使用空间",p:plan.notes.concat(plan.missing).join("；")||"复核安装余量与开合范围，再决定是否购买"});
  return tasks;
}
function pageP08(){
  var plan=chosenPlan(), tasks=taskList(plan);
  var done=tasks.filter(function(_,i){return S.tasks[i];}).length;
  var pct=tasks.length?done/tasks.length*100:0;
  var h='<div class="pad"><button class="backbtn" onclick="back()" aria-label="返回">‹</button>'
    +'<h1 class="big" style="margin-top:0">照着摆，不用再猜</h1>'
    +'<div class="sub">按顺序完成，摆完一件勾一件。'+STYLES[S.style].name+' · '+S.dims.w+'×'+S.dims.d+'cm · '+plan.placed.length+' 件 · '+('预计需购 '+money(toBuy(plan)))+'</div>';
  h+=previewNotices(plan);
  h+='<div class="card" style="margin:16px 0"><div style="display:flex;justify-content:space-between;font-weight:800"><span>改造进度</span><span class="num">'+done+' / '+tasks.length+' 已完成</span></div>'
    +'<div class="progress" style="margin-top:10px"><i style="width:'+pct+'%"></i></div></div>';
  tasks.forEach(function(t,i){
    const stage=taskStage(i,plan.placed.length);
    if(i===0||stage!==taskStage(i-1,plan.placed.length)){
      const indexes=tasks.map((_,n)=>n).filter(n=>taskStage(n,plan.placed.length)===stage);
      h+='<div class="task-phase">'+stage+'<small>'+indexes.filter(n=>S.tasks[n]).length+' / '+indexes.length+'</small></div>';
    }
    h+='<button aria-pressed="'+!!S.tasks[i]+'" class="task'+(S.tasks[i]?" done":"")+'" onclick="S.tasks['+i+']=!S.tasks['+i+'];render()">'
      +'<span class="box">'+(S.tasks[i]?"✓":"")+'</span>'+(t.item?'<span style="flex:0 0 46px;height:46px;border-radius:12px;overflow:hidden;display:block"><img src="'+itemPhoto(t.item)+'" alt="'+esc(t.item.name)+'产品图" style="width:100%;height:100%;object-fit:cover;display:block"></span>':'')+'<span><b>'+(i+1)+'. '+esc(t.t)+'</b><p>'+esc(t.p)+'</p></span></button>';
    if(t.item?.kept)h+='<div class="buy-line"><span>已有 · 无需购买</span>'+(t.item.original23&&S.mode!==2&&!t.item.fixed?'<button aria-pressed="true" onclick="toggleOwned('+(i-1)+')">撤销已有</button>':'')+'</div>';else if(t.item)h+='<div class="buy-line"><span>预计需购 '+money(t.item.price)+'</span><button aria-pressed="false" onclick="toggleOwned('+(i-1)+')">我已有这件</button></div>';
  });
  h+='<div class="card" style="padding:16px;margin-top:6px"><div class="ringwrap"><div>'
    +ringHTML(S.budget?Math.min(100,toBuy(plan)/S.budget*100):0,"预算占用")+'</div>'
    +'<div style="flex:1"><div class="sub" style="font-size:12px;font-weight:700">还需购买</div><div class="bigprice num">'+money(toBuy(plan))+'</div>'
    +'<div class="sub" style="font-size:12.5px">已有 '+S.kept.length+' 件不计入采购。价格为估算。</div></div></div></div>';
  h+='<button class="btn" style="margin-top:16px" onclick="saveList()">保存清单</button>'
    +'<div class="btnrow" style="margin-top:11px"><button class="btn ghost" onclick="exportList()">导出清单</button>'
    +'<button class="btn ghost" onclick="window.print()">打印 / A3 展板</button></div></div>';
  return h;
}

var RENDER={P01:pageP01,P02:pageP02,P03:pageP03,KEEP:pageKeep,P04:pageP04,P05:pageP05,P06:pageP06,P07:pageP07,P08:pageP08,P09:pageP09};

/* ================= 交互 ================= */

function startZone(zone){openStart(false,zone)}

function showCase(id){
  S.caseResult=runCase(id);render();
  var el=document.getElementById("caseresult");
  if(el)el.scrollIntoView({behavior:"smooth",block:"center"});
  renderLiveCase(S.caseResult);
}
function toggleA4(){
  S.a4=!S.a4;
  if(S.photo&&S.a4&&!S.measurement)S.measurement=newMeasurement();
  render();
}
function newMeasurement(){
  return {
    landscape:true,confirmed:false,
    paper:{x:.16,y:.12,w:.30,h:.32},
    area:{x:.08,y:.50,w:.78,h:.42}
  };
}
function measurementEditor(){
  if(!S.photo)return '<p class="measure-note" role="status">先添加一张拍到 A4 纸的照片。</p>';
  var m=S.measurement, size=S.photoSize;
  var photo='<div class="measure-photo" id="measure-photo" style="max-width:'+(400*size.w/size.h)+'px">'
    +'<img src="'+S.photo+'" width="'+size.w+'" height="'+size.h+'" alt="用于 A4 比例估算的原始照片">';
  [["paper","A4 纸"],["area","测量区域"]].forEach(function(box){
    photo+='<div class="measure-box" data-box="'+box[0]+'">'
      +'<button type="button" class="measure-move" aria-label="移动'+box[1]+'框" aria-describedby="measure-help"><span>'+box[1]+'</span></button>'
      +'<button type="button" class="measure-resize" aria-label="调整'+box[1]+'框大小" aria-describedby="measure-help">'
      +'<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3 11L11 3M7 11l4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div>';
  });
  return '<p id="measure-help" class="measure-note">拖动框移动，拖右下角缩放。键盘可用方向键微调。把两个框分别对准纸边和同一平面上的测量区域。</p>'
    +photo+'</div><label class="measure-settings">纸张方向 <select id="paper-orientation" autocomplete="off">'
    +'<option value="landscape"'+(m.landscape?' selected':'')+'>横放 29.7 × 21 cm</option>'
    +'<option value="portrait"'+(!m.landscape?' selected':'')+'>竖放 21 × 29.7 cm</option></select></label>'
    +'<label class="checkline"><input id="measure-confirm" type="checkbox" '+(m.confirmed?'checked':'')+'>照片中有 A4 纸，且两个框已对准边缘</label>'
    +'<p class="measure-note" id="measure-result" aria-live="polite"></p>';
}
function photoEstimate(){
  var m=S.measurement;
  if(!m||!m.confirmed)return null;
  return {
    w:+((m.landscape?29.7:21)*m.area.w/m.paper.w).toFixed(1),
    d:+((m.landscape?21:29.7)*m.area.h/m.paper.h).toFixed(1)
  };
}
function updateMeasurementReview(){
  var estimated=photoEstimate(), review=document.getElementById("measure-review");
  if(!review||!estimated)return;
  var d=S.dims;
  var differs=["w","d"].some(function(k){
    return d[k]>0&&Math.abs(estimated[k]-d[k])>Math.max(3,d[k]*.10);
  });
  review.classList.toggle("bad",differs);
  review.textContent="照片粗估 "+estimated.w+" × "+estimated.d+" cm。"
    +(differs?"与卷尺读数差异较大，请复量，或从正上方重拍。布局以卷尺读数为准。":"照片粗估仅供比对，布局以卷尺读数为准。");
}
function bindMeasurement(){
  var surface=document.getElementById("measure-photo");
  if(!surface)return;
  var m=S.measurement, result=document.getElementById("measure-result");
  function announce(){
    var estimated=photoEstimate();
    result.textContent=estimated?"照片粗估 "+estimated.w+" × "+estimated.d+" cm，下一步可和卷尺读数比对。"
      :"确认照片里的 A4 纸和测量区域后显示粗估尺寸。";
  }
  document.getElementById("paper-orientation").onchange=function(){m.landscape=this.value==="landscape";announce();};
  document.getElementById("measure-confirm").onchange=function(){m.confirmed=this.checked;announce();};
  surface.querySelectorAll(".measure-box").forEach(function(box){
    var key=box.dataset.box;
    function paint(){
      var r=m[key];
      Object.assign(box.style,{left:r.x*100+"%",top:r.y*100+"%",width:r.w*100+"%",height:r.h*100+"%"});
    }
    function adjust(start,dx,dy,resize){
      function clamp(value,min,max){return Math.max(min,Math.min(max,value));}
      m[key]=resize
        ?{x:start.x,y:start.y,w:clamp(start.w+dx,.10,1-start.x),h:clamp(start.h+dy,.10,1-start.y)}
        :{x:clamp(start.x+dx,0,1-start.w),y:clamp(start.y+dy,0,1-start.h),w:start.w,h:start.h};
      paint();
    }
    box.querySelectorAll("button").forEach(function(control){
      var resize=control.classList.contains("measure-resize"), drag=null;
      control.onpointerdown=function(e){
        if(e.button!==0||!e.isPrimary)return;
        var bounds=surface.getBoundingClientRect();
        drag={id:e.pointerId,start:m[key],x:e.clientX,y:e.clientY,w:bounds.width,h:bounds.height};
        control.setPointerCapture(e.pointerId);
      };
      control.onpointermove=function(e){
        if(drag&&drag.id===e.pointerId)adjust(drag.start,(e.clientX-drag.x)/drag.w,(e.clientY-drag.y)/drag.h,resize);
      };
      control.onlostpointercapture=function(){drag=null;announce();};
      control.onkeydown=function(e){
        var arrows={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
        if(!Object.hasOwn(arrows,e.key))return;
        e.preventDefault();
        var direction=arrows[e.key], step=e.shiftKey ? .05 : .01;
        adjust(m[key],direction[0]*step,direction[1]*step,resize);
        announce();
      };
    });
    paint();
  });
  announce();
}
function toggleBorrow(t){
  var i=S.borrowed.indexOf(t);
  if(i>=0)S.borrowed.splice(i,1);else S.borrowed.push(t);
  render();
}
var photoRequest=0;
function onPhoto(input){
  var f=input.files&&input.files[0];if(!f)return;
  var request=++photoRequest;
  var reader=new FileReader();
  function failure(){
    if(request===photoRequest){input.value="";toast("照片读取失败，请换一张 JPG、PNG 或 WebP 照片");}
  }
  reader.onerror=failure;
  reader.onload=function(){
    var image=new Image();
    image.onerror=failure;
    image.onload=function(){
      if(request!==photoRequest)return;
      visual23.delete(projectId23);S.photo=reader.result; S.photoName=f.name; input.value="";
      S.photoSize={w:image.naturalWidth,h:image.naturalHeight};
      S.measurement=S.a4?newMeasurement():null;
      S.photoCorners=null;S.cornerDraft=defaultCorners();S.comparePos=0;
      render();
      toast("照片已添加，仅本地预览");
    };
    image.src=reader.result;
  };
  reader.readAsDataURL(f);
}
function removePhoto(){++photoRequest;visual23.delete(projectId23); S.photo=S.photoName=S.photoSize=S.measurement=S.photoCorners=S.cornerDraft=null;S.a4=false;render();}

function setDim(key,val){
  var nv=parseFloat(val)||0;
  if(S.dims[key]!==nv){S.dims[key]=nv;S.confirmed=false; resetLayouts();
    var cb=document.getElementById("confirmbox");if(cb)cb.checked=false;}
  clearErr();var c=document.getElementById("dim-"+key);
  if(c&&S.dims[key]>=0.1&&S.dims[key]<=500)c.classList.remove("warn");
  updateMeasurementReview();updateRuler(key);renderLive();
}
function clearErr(){var e=document.getElementById("dimerr");if(e){e.className="err";e.textContent="";}}
function submitDims(){
  var d=S.dims,err=document.getElementById("dimerr"),msgs=[];
  if(S.zone==="desk" && (!dimensionField('front').value || d.front<0 || d.front>=d.d)){err.className="err show";err.textContent="前方留空须大于等于 0 且小于桌面深度。";return;}
  ["w","d","h"].forEach(function(k){
    if(!(d[k]>=0.1&&d[k]<=500)){msgs.push("请填写 0.1 至 500 厘米的尺寸，再继续。");var c=document.getElementById("dim-"+k);if(c)c.classList.add("warn");}
  });
  if(d.d>=100)msgs.push("净深 "+d.d+"cm 偏大。请确认输入的是厘米，并检查宽和深是否填反。");
  else if(d.d>d.w&&d.w>0)msgs.push("净深明显大于净宽。请检查宽和深的方向，窄长空间也可以按实测继续。");
  if(d.h>=220)msgs.push("净高 "+d.h+"cm 偏大。请确认量到的是正上方最低障碍的底面，而不是天花板。");
  if(!S.confirmed)msgs.push("请先勾选已用卷尺复核，再继续。");
  var hard=msgs.some(function(m){return m.indexOf("0.1 至 500")>=0||m.indexOf("勾选")>=0;});
  if(msgs.length&&err){
    err.className="err show";err.innerHTML=msgs.map(esc).join("<br>")
      +(hard?"":'<br><button class="chip sage" style="margin-top:9px;min-height:44px" onclick="go(\'KEEP\')">已复核，按实测继续</button>');
    if(hard)return;
    return;
  }
  go("KEEP");
}
function setStyle(k){if(S.style===k)return;S.style=k;resetLayouts();render();}
function setMax(delta){const next=Math.min(6,Math.max(S.kept.length?0:1,S.maxItems+delta));if(S.maxItems!==next){S.maxItems=next;resetLayouts();render()}}
function addCustom(){
  var name=document.getElementById("cu-name").value.trim();
  var w=parseFloat(document.getElementById("cu-w").value),d=parseFloat(document.getElementById("cu-d").value),
      h=parseFloat(document.getElementById("cu-h").value),price=parseFloat(document.getElementById("cu-price").value)||0;
  if(!name||!Number.isFinite(price)||price<0||Math.max(w,d,h)>500||!(w>0)||!(d>0)||!(h>0)){toast("请填全自定义物品的名称和尺寸");return;}
  const attr=readCaps('cu');if(!attr){toast("请核对数量或预留距离");return}
  if(S.custom.concat(S.kept,catalogFor(S.style,S.zone,[],{},S.spine,true)).some(i=>i.name===name)){toast("名称重复，请加上编号");return}
  resetLayouts();S.custom.push({...it(name,w,d,h,roundCm(price),"自定义","—","自行录入",attr.store),...attr});
  render();toast("已添加「"+name+"」");
}
/* 清单存储 */

function storeSaved(list){
  try{localStorage.setItem(LS_KEY,JSON.stringify(list));return true;}
  catch(e){toast("浏览器暂时无法保存清单，请先导出");return false;}
}

function saveList(){
  if(!chosenPlan().fit){toast("请先调整摆位");return;} var plan=chosenPlan(),tasks=taskList(plan);
  var done=tasks.filter(function(_,i){return S.tasks[i];}).length;
  var list=loadSaved();
  remember22();
  list.unshift({id:newId23(),version:23,state:journal22.find(j=>j.id===projectId23).state,title:projectName23+' · '+STYLES[S.style].name,

    meta:S.dims.w+" × "+S.dims.d+" cm · "+plan.placed.length+" 件 · "+"需购 "+money(toBuy(plan)),
    doneText:done+" / "+tasks.length+" 已完成",
    style:S.style,zone:S.zone,dims:S.dims,budget:S.budget,maxItems:S.maxItems,
    items:plan.placed.map(function(p){return p.item.name;}),total:toBuy(plan),catalogTotal:plan.total,
    savedAt:new Date().toISOString()
  });
  if(!storeSaved(list))return;toast("清单已保存");
  tab23=3;go('P09');
}
function deleteSaved(i){var list=loadSaved();list.splice(i,1);if(!storeSaved(list))return;render();toast("已删除");}
function restoreReady(i){
  var s=loadSaved()[i];if(!s)return;
  if(s.state){activate23({zone:s.zone,id:newId23(),name:s.title.slice(0,20)+' · 副本',state:s.state});go('P08');return}
  projectId23=newId23();projectName23=s.title+' · 副本';
  ++photoRequest; ++refRequest; snapshotDraft();
  S.zone=s.zone; Object.assign(S,defaultDraft(s.zone));
  Object.assign(S,{kept:s.kept||[],needs:s.needs||(s.minBooks?{book:s.minBooks}:{}),spine:s.spine||2.5,outside:s.outside||0,style:s.style,minBooks:s.minBooks||0,owned:s.owned||[],dims:cloneDraft(s.dims),budget:s.budget,maxItems:s.maxItems,custom:s.custom||[],confirmed:!!s.confirmed,recordId:s.id||null,borrowed:s.borrowed||[],layouts:s.layouts||{}});
  S.planSel=s.planSel||legacySavedChoice(s);
  S.manual=s.manual?.[S.planSel]||s.manual||{};
  S.manualRot=s.manualRot||{}; S.tasks=s.tasks||{};
  if(s.items?.length && (s.version!==22 || JSON.stringify(chosenPlan().placed.map(p=>p.item.name))!==JSON.stringify(s.items))){
    const pool=catalogFor(S.style,S.zone,S.custom,S.needs).concat(S.kept);
    const recovered=s.items.map(name=>pool.find(item=>item.name===name));
    if(recovered.length && recovered.every(Boolean)){
      S.layouts[S.planSel]={...S.layouts[S.planSel],legacy:recovered};
    }else{S.tasks={};S.manual={};S.manualRot={};toast("旧清单缺少物品规格，请复核当前方案");}
  }
  snapshotDraft();

  go("P05");
}
function exportList(){
  var plan=chosenPlan();
  var text="先摆为敬｜改造清单\n"+(S.confirmed?"":"尺寸尚未复核，仅供试摆。\n")+STYLES[S.style].name+" · "+S.dims.w+"×"+S.dims.d+"cm · 净高"+S.dims.h+"cm\n"
    +plan.placed.map(function(p,i){return (i+1)+". "+p.item.name+" 左 "+p.x+"cm 后 "+p.y+"cm · "+p.item.w+"×"+p.item.d+"×"+p.item.h+"cm "+(ownedItem(p.item)?"已有 · 无需购买":money(p.item.price))+"（"+p.item.src+"）";}).join("\n")
    +"\n物品总价 "+money(plan.total)+" · 还需购买 "+money(toBuy(plan))+"\n"+requirement(plan)+"\n"+plan.notes.join("\n")+"\n"+taskList(plan).map((t,i)=>taskStage(i,plan.placed.length)+" "+(S.tasks[i]?"[已完成] ":"[待完成] ")+t.t).join("\n")+"\n价格为估算，以实际到手价为准。";
  var blob=new Blob([text],{type:"text/plain;charset=utf-8"});
  var a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="先摆为敬-改造清单.txt";a.click();
  setTimeout(function(){URL.revokeObjectURL(a.href);},800);
  toast("清单已导出");
}

/* P05 拖拽吸附 / 撤销 / 双击旋转 */
function pushUndo(){
 const l=S.layouts[S.planSel];if(!l?.studio)S.layouts[S.planSel]={studio:chosenPlan().placed,kind:'manual'};else l.kind='manual';
  S.undoStack.push(JSON.stringify({manual:S.manual,rot:S.manualRot,tasks:S.tasks}));
  if(S.undoStack.length>30)S.undoStack.shift();
}
function undoManual(){
  var last=S.undoStack.pop();if(!last)return;
  var st=JSON.parse(last);S.manual=st.manual;S.manualRot=st.rot;S.tasks=st.tasks||{};render();toast("已撤销上一步");
}
function rotateItem(idx){
  var plan=chosenPlan(),p=plan.placed[idx];if(!p)return;if(p.item.fixed){toast("请在全屏摆位或保留物品页解锁");return}
  activeItem=idx;pushUndo();
  S.tasks={};S.manualRot[idx]=!S.manualRot[idx];
  var nw=p.item.d, nd=p.item.w;
  var maxY=Math.max(0,S.dims.d-(S.zone==="desk"?S.dims.front:0))-nd;
  S.manual[idx]={x:+Math.max(0,Math.min(S.dims.w-nw,p.x)).toFixed(2),
                 y:+Math.max(0,Math.min(maxY,p.y)).toFixed(2)};
  render();toast("已旋转 90°，"+nw+"×"+nd+"cm");
}
let activeItem=0,stepSize=1;
function nudgePanel(plan){
  if(!plan.placed.length)return "";
  activeItem=Math.min(activeItem,plan.placed.length-1);
  if(plan.placed[activeItem]?.item.fixed&&plan.placed.some(p=>!p.item.fixed))activeItem=plan.placed.findIndex(p=>!p.item.fixed);
  return '<section class="adjust card" aria-label="精细摆位">'+
    '<div class="object-tabs '+(plan.placed.length>3?'wide22':'')+'">'+plan.placed.map((p,i)=>'<button data-select="'+i+'" onclick="focusObject('+i+')" aria-label="选择 '+esc(p.item.name)+'"><i>'+(i+1)+'</i><img alt="" src="'+itemPhoto(p.item)+'"></button>').join('')+'</div>'+
    '<div class="adjust-info"><b id="obj-name"></b><span id="obj-coords" aria-live="polite"></span></div>'+
    '<div class="adjust-buttons">'+[[-1,0,"←","左移"],[0,-1,"↑","向后移"],[0,1,"↓","向前移"],[1,0,"→","右移"]].map(([x,y,s,label])=>'<button data-dx="'+x+'" data-dy="'+y+'" onclick="nudge('+x+','+y+')" aria-label="'+label+'">'+s+'</button>').join('')+
    '<button class="turn" onclick="rotateItem(activeItem)">↻ 旋转</button></div>'+
    '<div class="fine-step"><button onclick="toggleStep()" id="step-button" aria-label="切换微调步长">每步 '+stepSize+' cm ⇄</button>'+
    '<button onclick="undoManual()" '+(S.undoStack.length?'':'disabled')+'>↶ 撤销</button></div></section>';
}
function toggleStep(){
  stepSize=stepSize===1 ? .1 : 1;
  document.getElementById('step-button').textContent='每步 '+stepSize+' cm ⇄';
}
function focusObject(i){
  activeItem=i;
  const row=chosenPlan().placed[i];if(!row)return;
  document.querySelectorAll("#planbox .planitem,[data-select]").forEach(el=>{
    el.setAttribute("aria-pressed",String(+(el.dataset.idx??el.dataset.select)===i));
  });
  document.getElementById("obj-name").textContent=(i+1)+" · "+row.item.name;
  document.querySelectorAll('.adjust-buttons button').forEach(b=>b.disabled=!!row.item.fixed);
  showOffset(row);
}
function showOffset(row){
  document.getElementById('obj-coords').textContent=(row.item.fixed?"已固定 · ":row.rotated?"已旋转 · ":"")+"距左 "+row.x+" · 距后 "+row.y+" cm";
}
function nudge(dx,dy){
  const plan=chosenPlan(),row=plan.placed[activeItem];
  if(!row||row.item.fixed)return;
  const x=roundCm(Math.max(0,Math.min(S.dims.w-row.item.w,row.x+dx*stepSize)));
  const y=roundCm(Math.max(0,Math.min(plan.usableD-row.item.d,row.y+dy*stepSize)));
  if(x===row.x&&y===row.y){toast("已到可摆放边界");return}
  pushUndo();S.tasks={};S.manual[activeItem]={x,y};
  const marker=document.activeElement;
  const target=marker.closest('#planbox')?'#planbox [data-idx="'+activeItem+'"]':'[data-dx="'+dx+'"][data-dy="'+dy+'"]';
  render();
  document.querySelector(target)?.focus({preventScroll:true});
}
function bindDrag(){
  const box=document.getElementById('planbox');
  if(!box)return;
  const plan=chosenPlan();if(!plan.placed.length)return;
  const items=Array.from(box.querySelectorAll(".planitem"));
  items.forEach((el,i)=>{
    el.tabIndex=0;el.setAttribute("role","button");
    el.setAttribute("aria-label",plan.placed[i].item.name+"，方向键微调，回车选中");
    el.addEventListener("keydown",e=>{
      const directions={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if(directions[e.key]||e.key==="Enter"||e.key===" "){
        e.preventDefault();focusObject(i);
        if(directions[e.key])nudge(...directions[e.key]);
      }
    });
    el.addEventListener('dblclick',()=>rotateItem(i));
  });
  focusObject(activeItem);
  let busy=false;
  // The floor footprint stays exact. Adjacent 44 px touch areas resolve to the nearest actual item.
  box.addEventListener('pointerdown',ev=>{
    if(busy||!ev.isPrimary||ev.button!==0)return;
    let best=Infinity,idx=-1;
    items.forEach((el,i)=>{
      const r=el.getBoundingClientRect();
      const x=Math.abs(ev.clientX-(r.left+r.right)/2),y=Math.abs(ev.clientY-(r.top+r.bottom)/2);
      if(x>Math.max(22,r.width/2)||y>Math.max(22,r.height/2))return;
      const dist=Math.hypot(Math.max(0,x-r.width/2),Math.max(0,y-r.height/2));
      if(dist<best||dist===best&&i===activeItem){idx=i;best=dist}
    });
    if(idx<0)return;
    ev.preventDefault();busy=true;focusObject(idx);
    const el=items[idx],p=plan.placed[idx],rect=box.getBoundingClientRect();
    if(p.item.fixed){busy=false;toast("请在全屏摆位或保留物品页解锁");return}
    el.setPointerCapture(ev.pointerId);
    const maxX=Math.max(0,S.dims.w-p.item.w),maxY=Math.max(0,plan.usableD-p.item.d);
    const sx=S.dims.w/rect.width,sy=S.dims.d/rect.height;
    const xs=[0,maxX],ys=[0,maxY];
    plan.placed.forEach((q,j)=>{
      if(j===idx)return;
      xs.push(q.x,q.x+q.item.w-p.item.w,q.x+q.item.w,q.x-p.item.w);
      ys.push(q.y,q.y+q.item.d-p.item.d,q.y+q.item.d,q.y-p.item.d);
    });
    let preview=null;
    function clear(){box.querySelectorAll('.snapline').forEach(l=>l.remove())}
    function axis(value,max,targets,tolerance,dim,dir){
      value=Math.max(0,Math.min(max,value));
      const near=targets.filter(t=>t>=0&&t<=max&&Math.abs(value-t)<=tolerance).sort((a,b)=>Math.abs(value-a)-Math.abs(value-b))[0];
      if(near==null)return roundCm(value);
      const line=document.createElement('div');line.className='snapline '+dir;
      line.style[dir==="v"?"left":"top"]=near/dim*100+'%';box.append(line);
      return roundCm(near);
    }
    function move(e){
      if(e.pointerId!==ev.pointerId)return;
      const dx=e.clientX-ev.clientX,dy=e.clientY-ev.clientY;
      if(!preview&&Math.hypot(dx,dy)<4)return;
      clear();
      preview={x:axis(p.x+dx*sx,maxX,xs,Math.min(6*sx,2),S.dims.w,'v'),y:axis(p.y+dy*sy,maxY,ys,Math.min(6*sy,2),S.dims.d,'h')};
      el.style.left=preview.x/S.dims.w*100+"%";el.style.top=preview.y/S.dims.d*100+"%";
      el.classList.add("dragging");
      el.classList.toggle("conflict",!p.fits||plan.placed.some((q,j)=>j!==idx&&overlaps({...p,...preview},q)));
      showOffset(preview);
    }
    function finish(e){
      if(e.pointerId!==ev.pointerId)return;
      busy=false;clear();
      el.removeEventListener("pointermove",move);
      for(const type of ["pointercancel","pointerup","lostpointercapture"])el.removeEventListener(type,finish);
      if(!preview)return;
      if(e.type==="pointerup"&&(preview.x!==p.x||preview.y!==p.y)){
        pushUndo();S.manual[idx]=preview;S.tasks={};
      }
      render();
    }
    el.addEventListener("pointermove",move);
    for(const type of ["pointercancel","pointerup","lostpointercapture"])el.addEventListener(type,finish);
  });
}

/* 右侧实时俯视图 */
function renderLive(){
  remember22();
  refreshDemand(); if(typeof matchMedia!=="undefined"&&matchMedia("(max-width:1020px)").matches)return;
  var cap=document.getElementById("livecap"),box=document.getElementById("liveplan"),con=document.getElementById("liveconcl");
  if(!cap)return;
  const heading=cap.previousElementSibling;
  if(S.page==="P09"){if(heading)heading.textContent="我的空间";cap.textContent="当前浏览器中的项目与清单";box.innerHTML='<div class="guide22"><b>改造项目 · '+journal22.length+'</b>继续上次改造，或复制一份尝试另一种布局。<b>已有物品 · '+inventory23.length+'</b>在保留物品页可以直接复用。<b>历史清单 · '+loadSaved().length+'</b>打开副本后可以继续调整。</div>';con.className="liveconcl";con.textContent="清除浏览器数据会删除本机记录，请及时导出重要清单。";return}
  if(heading)heading.textContent=S.page==="P01"?"开始之前":"当前方案俯视图";
  if(S.page==="P01"){
    cap.textContent="量好这三个尺寸，推荐更准确。";
    box.innerHTML='<div class="guide22"><b>01　可用宽度</b>沿后沿量到两侧障碍之间。<b>02　可用深度</b>从后沿量到前沿，留出操作空间。<b>03　可用净高</b>量到上方最近的层板或吊柜。</div>';
    con.className="liveconcl";con.textContent="桌上已有的物品可以固定，也可以交给系统重新摆放。";return;
  }
  if(!(S.dims.w>0&&S.dims.d>0&&S.dims.h>0)){box.innerHTML="";con.textContent="请补充有效尺寸";return;}
  var plan=chosenPlan();
  cap.textContent=(S.confirmed?"":"待复核 · ")+(S.zone==="desk"?"桌面":"床边")+" "+S.dims.w+" × "+S.dims.d+" cm · 净高 "+S.dims.h+" cm · "+STYLES[S.style].name;
  box.innerHTML=planHTML(plan,S.dims,false,true);

  con.className="liveconcl"+((plan.fit)?"":" bad");
  con.innerHTML=(plan.fit)
    ?""+verdict(plan)+" · 共 "+plan.placed.length+" 件，需购 <b>"+money(toBuy(plan))+"</b>，剩余宽 "+plan.clearance.w+" / 深 "+plan.clearance.d+" / 高 "+plan.clearance.h+"cm。"
    :"尺寸结论：有冲突——"+esc(plan.issues.join("；"))+"。";
}
function renderLiveCase(r){
  var cap=document.getElementById("livecap"),box=document.getElementById("liveplan"),con=document.getElementById("liveconcl");
  if(!cap)return;
  if(r.id==="door"){
    cap.textContent="床边开门案例 · 柜体 35×35×35cm";
    box.innerHTML=planHTML({placed:[{item:DOOR_CABINET,x:4,y:4,fits:true}],fit:false,door:true,clearance:r.clearance},{w:80,d:45,h:70,front:0},false,true);
  }else{
    var hgt=r.id==="low"?30:35;
    cap.textContent="验收案例 · 角落 32×24×"+hgt+"cm";
    box.innerHTML=planHTML({placed:[{item:CORNER_SHELF,x:0,y:0,fits:r.fit}],fit:r.fit,clearance:r.clearance},{w:32,d:24,h:hgt,front:0},false,true);
  }
  con.className="liveconcl"+(r.fit?"":" bad");
  con.textContent=r.text;
}
function render(){
  var sc=document.getElementById("scroll");
  sc.innerHTML='<div class="page'+(sc.dataset.lastPage===S.page?' reflow':'')+'">'+RENDER[S.page]()+'</div>';
  if(!S.confirmed&&['KEEP','P04','P05','P06','P07','P08'].includes(S.page)){
   const before=sc.querySelector('.stepbar')||sc.querySelector('.big');
   before?.insertAdjacentHTML('afterend','<button class="pending23" data-page="P03" onclick="go(this.dataset.page)">尺寸待复核 · 当前仅供试摆　去确认 ›</button>');
  }
  sc.dataset.lastPage=S.page;
  var scr=document.querySelector(".screen");if(scr){
    scr.dataset.page=S.page;
    scr.classList.toggle("glass-flow",["P02","P03","KEEP","P05","P06","P07","P08","P09"].includes(S.page));
    scr.classList.toggle("immersive",S.page==="P01");
  }
  const tabButtons=document.querySelectorAll('.tabbar button');
  if(!tabButtons[0].querySelector("svg")){
   tabButtons[0].innerHTML=sym('home',18)+'首页';tabButtons[1].innerHTML=sym("plus",18)+"改造";tabButtons[2].innerHTML=sym("save",18)+"我的空间";
  }
  document.getElementById("tab-home").className=S.page==="P01"?"on":"";
  document.getElementById("tab-mine").className=S.page==="P09"?"on":"";
  var nav=document.getElementById("sidenav");
  nav.innerHTML=PAGES.map(function(p){
    return '<button class="'+(S.page===p[0]?"on":"")+'" onclick="go(\''+p[0]+'\')"><span class="no">'+(STEP[p[0]]||({P01:"⌂",P08:"✓",P09:"♡"})[p[0]])+'</span>'+p[1]+'</button>';
  }).join("");
  loadVisibleCovers();  needInputs();bindRuler();bindMeasurement();updateMeasurementReview();bindDrag();bindCornerEditor();drawPhotoPlacements();renderLive();
}
if(typeof matchMedia!=="undefined")matchMedia("(max-width:1020px)").addEventListener("change",renderLive);

window.addEventListener("pagehide",remember22);document.addEventListener("change",remember22);
/* 供外部验证（node 抽取脚本运行） */
if(typeof module!=="undefined"&&module.exports){
  module.exports={checkSingle:checkSingle,runCase:runCase,planFor:planFor,CATALOG:CATALOG,STYLES:STYLES};
}