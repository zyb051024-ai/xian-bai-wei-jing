const layout = require('../../lib/layout');

const steps = ['项目', '照片', '尺寸', '偏好', '布局', '试摆', '对比', '清单'];
const sizeFields = [
  { key: 'width', label: '可用宽度' },
  { key: 'depth', label: '可用深度' },
  { key: 'height', label: '可用净高' },
  { key: 'front', label: '前方留空' }
];
const objectFields = sizeFields.slice(0, 3).map(field => ({
  ...field, label: { width: '宽', depth: '深', height: '高' }[field.key]
}));
const zoneName = { desk: '桌面改造', bed: '床边收纳' };
const references = ['洞洞板', '灯光', '原木色'];
const styleOptions = [
  { id: 'gaming', detail: '深色设备与理线' },
  { id: 'minimal', detail: '干净白灰与利落收纳' },
  { id: 'wood', detail: '木纹桌面与开放层架' },
  { id: 'industrial', detail: '黑钢网格与做旧木面' },
  { id: 'soft', detail: '奶油浅色与圆角物件' },
  { id: 'green', detail: '草木色与靠窗植物' }
].map(option => ({ ...option, name: layout.styles[option.id] }));

function formFor(zone, caseId) {
  const defaults = { zone, width: '', depth: '', height: '', front: '0', budget: '100', style: 'gaming',
    maxAdditions: 2, openingType: 'open', openingDepth: '30', poses: {}, photo: '', reference: '',
    items: [], marks: [], region: null };
  return caseId ? { ...defaults, ...layout.caseForm(caseId), sample: true } : defaults;
}

function readPoint(event) {
  const touch = event.changedTouches?.[0] || event.touches?.[0];
  return touch && { x: touch.clientX, y: touch.clientY };
}
const clamp = number => Math.max(0, Math.min(1, number));
function relative(point, rect) {
  return { x: clamp((point.x - rect.left) / rect.width), y: clamp((point.y - rect.top) / rect.height) };
}
function regionStyle(region) {
  return region ? 'left:' + region.x*100 + '%;top:' + region.y*100 + '%;width:' +
    region.w*100 + '%;height:' + region.h*100 + '%;' : '';
}
function regionBetween(a,b,rect) {
  const start = relative(a,rect), end = relative(b,rect);
  return { x: Math.min(start.x,end.x), y: Math.min(start.y,end.y),
    w: Math.abs(start.x-end.x), h: Math.abs(start.y-end.y) };
}

function keepPhoto(path) {
  if (!path || path.startsWith(wx.env.USER_DATA_PATH)) return Promise.resolve(path);
  return new Promise((resolve, reject) => {
    wx.getFileSystemManager().saveFile({
      tempFilePath: path, success: result => resolve(result.savedFilePath), fail: reject
    });
  });
}

function exportProject(project) {
  const { photo, reference, marks, region, ...form } = project.form;
  form.referenceTags = (marks || []).map(mark => mark.label);
  if (region) form.photoRegion = { x: region.x * 100, y: region.y * 100, width: region.w * 100, height: region.h * 100 };
  const selection = project.preference || 0;
  const steps = layout.plan(form, form.style, selection).steps;
  const marked = steps.flatMap((text, index) => (project.checkedSteps || []).includes(text) ? [index] : []);
  return JSON.stringify({ schema: 'small-space-list', version: 1,
    project: { name: project.title, form, style: form.style, selection, steps, marked } }, null, 2);
}

Page({
  data: {
    step: 0, steps, sizeFields, objectFields, zoneName, styleOptions, projects: [], error: '',
    form: formFor('desk', false), preference: 0, plan: null, other: null, drawing: [], saving: false,
    savedView: false, resumeStep: null, references, activeTag: '洞洞板', regionCss: '', checkedSteps: [],
    selectedId: '', dragCss: '', dragConflict: '', fixedIndex: -1, previewExample: false, previewSplit: 50, previewMode: 'split'
  },

  onShow() {
    this.setData({ projects: wx.getStorageSync('projects') || [] });
  },

  show(step) {
    this.setData({ step, error: '' });
  },

  start(event) {
    const { zone, caseId } = event.currentTarget.dataset;
    this.projectId = undefined;
    this.setData({ form: formFor(zone, caseId), preference: 0, savedView: false, resumeStep: null, regionCss: '', checkedSteps: [], selectedId: '', fixedIndex: -1 });
    this.show(1);
  },

  openSaved(event) {
    const project = this.data.projects.find(item => item.id === event.currentTarget.dataset.id);
    if (!project) return;
    this.projectId = project.id;
    const form = { ...formFor(project.form.zone), maxAdditions: 1, ...project.form };
    this.setData({ form, preference: project.preference || 0, savedView: true, resumeStep: null,
      checkedSteps: project.checkedSteps || [], regionCss: regionStyle(form.region), fixedIndex: -1, selectedId: '' });
    this.refresh(form, project.preference || 0);
    this.show(7);
  },

  manageSaved(event) {
    const id = event.currentTarget.dataset.id;
    const project = this.data.projects.find(item => item.id === id);
    if (!project) return;
    wx.showActionSheet({ itemList: ['重命名', '导出或分享清单', '删除清单'],
      success: ({ tapIndex }) => {
        if (tapIndex === 1) { this.shareSaved(project); return; }
        const deleting = tapIndex === 2;
        wx.showModal({ title: deleting ? '删除这份清单？' : '重命名清单', content: project.title,
          editable: !deleting, confirmText: deleting ? '删除' : '保存',
          success: result => {
            if (!result.confirm) return;
            const name = (result.content || '').trim().slice(0, 40);
            if (!deleting && !name) { wx.showToast({ title: '请输入清单名称', icon: 'none' }); return; }
            try {
              const projects = (wx.getStorageSync('projects') || []).flatMap(item => item.id !== id ? [item] :
                deleting ? [] : [{ ...item, title: name }]);
              wx.setStorageSync('projects', projects);
              this.setData({ projects });
              if (deleting && this.projectId === id) this.projectId = undefined;
            } catch (_) {
              wx.showToast({ title: '无法更新本机清单', icon: 'none' });
            }
          }
        });
      }
    });
  },
  shareSaved(project) {
    const data = exportProject(project);
    const copy = () => wx.setClipboardData({ data });
    if (typeof wx.shareFileMessage !== 'function') { copy(); return; }
    const name = '小空间改造 - ' + project.title.replace(/[<>:"/\\|?*\x00-\x1f]/g, '_') + '.json';
    const filePath = wx.env.USER_DATA_PATH + '/checklist-' + project.id + '.json';
    wx.getFileSystemManager().writeFile({ filePath, data, encoding: 'utf8', fail: copy,
      success: () => wx.shareFileMessage({ filePath, fileName: name,
        fail: error => { if (!String(error.errMsg).includes('cancel')) copy(); }
      })
    });
  },

  switchTab(event) {
    if (this.data.saving) return;
    const { step, savedView } = this.data;
    if (step > 0 && step < 8 && !savedView) this.setData({ resumeStep: step });
    this.show(Number(event.currentTarget.dataset.step));
  },

  resume() {
    const step = this.data.resumeStep;
    if (step === null) return;
    this.setData({ resumeStep: null });
    this.show(step);
  },

  edit(event) {
    if (this.data.saving) return;
    this.setData({ savedView: false });
    this.show(Number(event.currentTarget.dataset.step));
  },

  back() {
    if (this.data.saving) return;
    const { step, savedView } = this.data;
    if (step === 7 && savedView) this.show(8);
    else if (step > 0 && step < 8) this.show(step === 6 ? 4 : step - 1);
  },

  next() {
    const { step, form, preference, plan } = this.data;
    if (step === 2 || step === 3) {
      const error = layout.validate(form, step === 3);
      if (error) {
        this.setData({ error });
        return;
      }
    }
    if (step === 3) this.refresh(form, preference);
    if (step === 4 && plan.issues.length) {
      this.setData({ error: '请先修改尺寸、留空或固定物品的位置。' });
      return;
    }
    this.show(step === 4 ? 6 : step + 1);
  },

  change(event) {
    const key = event.currentTarget.dataset.key;
    this.setData({ ['form.' + key]: event.detail.value, checkedSteps: [], error: '' });
  },

  changeItem(event) {
    const { index, key } = event.currentTarget.dataset;
    this.setData({ ['form.items[' + index + '].' + key]: event.detail.value, checkedSteps: [], error: '' });
  },

  addItem() {
    if (this.data.form.items.length >= 8) {
      this.setData({ error: '当前项目最多支持 8 件已有物品。' });
      return;
    }
    this.setData({ 'form.items': this.data.form.items.concat({
      id: String(Date.now()), name: '', width: '', depth: '', height: '', x: '0', y: '0', fixed: false
    }) });
  },

  deleteItem(event) {
    const index = Number(event.currentTarget.dataset.index);
    this.setData({ 'form.items': this.data.form.items.filter((_, i) => i !== index), error: '' });
  },

  photo(event) {
    const key = event.currentTarget.dataset.key;
    wx.chooseMedia({
      count: 1, mediaType: ['image'], sourceType: ['album', 'camera'],
      success: result => this.setData({ ['form.' + key]: result.tempFiles[0].tempFilePath, error: '',
        ...(key === 'photo' ? { 'form.region': null, regionCss: '' } : { 'form.marks': [] }) }),
      fail: error => {
        if (!String(error.errMsg).includes('cancel')) this.setData({ error: '无法选取照片。可在系统设置中检查微信的相机和相册权限，也可以直接填写尺寸。' });
      }
    });
  },

  bounds(selector, callback) {
    wx.createSelectorQuery().in(this).select(selector).boundingClientRect(rect => {
      if (rect && rect.width && rect.height) callback(rect);
    }).exec();
  },

  beginRegion(event) {
    this.regionStart = readPoint(event);
    this.regionBounds = null;
    this.bounds('#space-photo', rect => { this.regionBounds = rect; });
  },
  updateRegion(event) {
    const end = readPoint(event);
    if (this.regionStart && this.regionBounds && end)
      this.setData({ regionCss: regionStyle(regionBetween(this.regionStart, end, this.regionBounds)) });
  },
  endRegion(event) {
    const start = this.regionStart, end = readPoint(event);
    this.regionStart = null;
    if (!start || !end) return;
    this.bounds('#space-photo', rect => {
      const box = regionBetween(start,end,rect);
      const selected = box.w > .02 && box.h > .02 ? box : this.data.form.region;
      this.setData({ 'form.region': selected, regionCss: regionStyle(selected) });
    });
  },
  clearRegion() { this.regionStart = null; this.setData({ 'form.region': null, regionCss: '' }); },
  cancelRegion() { this.regionStart = null; this.setData({ regionCss: regionStyle(this.data.form.region) }); },
  selectTag(event) { this.setData({ activeTag: event.currentTarget.dataset.tag }); },
  markReference(event) {
    const point = readPoint(event);
    if (!point) return;
    this.bounds('#reference-photo', rect => {
      const { x, y } = relative(point, rect), label = this.data.activeTag;
      const marks = this.data.form.marks.filter(mark => mark.label !== label);
      marks.push({ label, x, y, css: 'left:'+x*100+'%;top:'+y*100+'%;' });
      this.setData({ 'form.marks': marks });
    });
  },
  removeMark(event) {
    this.setData({ 'form.marks': this.data.form.marks.filter(mark => mark.label !== event.currentTarget.dataset.tag) });
  },
  locateFixed(event) {
    this.setData({ fixedIndex: Number(event.currentTarget.dataset.index) });
  },
  setFixedPosition(event) {
    const point = readPoint(event), { form, fixedIndex } = this.data, item = form.items[fixedIndex];
    if (!point || !item || !Number(form.width) || !Number(form.depth)) return;
    this.bounds('#fixed-map', rect => {
      const pos = relative(point,rect);
      const x = Math.max(0, Math.min(Number(form.width)-Number(item.width), Math.round(pos.x*form.width)));
      const y = Math.max(0, Math.min(Number(form.depth)-Number(item.depth), Math.round(pos.y*form.depth)));
      this.setData({ ['form.items['+fixedIndex+'].x']: String(x), ['form.items['+fixedIndex+'].y']: String(y), fixedIndex: -1 });
    });
  },
  setOption(event) {
    const { key, value } = event.currentTarget.dataset;
    const form = { ...this.data.form, [key]: value };
    this.setData({ form, checkedSteps: [], error: '' });
    if (this.data.step === 4) this.refresh(form, this.data.preference);
  },

  selectStyle(event) {
    this.setData({ 'form.style': event.currentTarget.dataset.value, preference: 0 });
  },

  refresh(form, preference) {
    const primary = layout.plan(form, form.style, preference);
    const otherPreference = ['corner', 'low'].includes(form.caseId) && primary.addition?.sku === 'corner-shelf' ? 1 : 0;
    const other = layout.plan(form, form.style === 'gaming' ? 'minimal' : 'gaming', otherPreference);
    const picture = layout.drawing(primary);
    const previewScale = Math.min(606 / primary.space.width, 500 / primary.space.depth);
    const previewExample = !form.photo;
    const adjustable = primary.places.filter(item => item.kind !== 'clear' && !item.fixed);
    const selected = adjustable.find(item => item.id === this.data.selectedId) || adjustable[0];
    this.setData({
      plan: primary, other, otherPreference, drawing: picture, otherDrawing: layout.drawing(other), adjustable,
      selectedId: selected?.id || '', dragCss: '', dragConflict: '', selectedName: selected?.name || '',
      previewExample,
      previewMode: previewExample ? 'split' : 'before', previewSplit: 50,
      checklist: primary.steps.map(text => ({ text, checked: this.data.checkedSteps.includes(text) })),
      mapWidth: primary.space.width * previewScale, mapHeight: primary.space.depth * previewScale
    });
  },

  chooseItem(event) {
    const item = this.data.adjustable.find(item => item.id === event.currentTarget.dataset.id);
    if (item) this.setData({ selectedId: item.id, selectedName: item.name });
  },
  beginDrag(event) {
    const item = this.data.adjustable.find(item => item.id === event.currentTarget.dataset.id);
    const point = readPoint(event);
    this.drag = item && point ? { item, point } : null;
    if (!this.drag) return;
    const drag = this.drag;
    this.setData({ selectedId: item.id, selectedName: item.name });
    this.bounds('#layout-map', rect => { if (this.drag === drag) drag.rect = rect; });
  },
  moveDrag(event) {
    const p = readPoint(event), d = this.drag;
    if (!d || !p) return;
    const dx = p.x - d.point.x, dy = p.y - d.point.y;
    const { plan } = this.data;
    const issues = d.rect ? layout.placementIssues(plan, d.item,
      d.item.x + dx * plan.space.width / d.rect.width,
      d.item.y + dy * plan.space.depth / d.rect.height) : [];
    this.setData({ dragCss: 'transform:translate('+dx+'px,'+dy+'px);', dragConflict: issues[0] || '' });
  },
  endDrag(event) {
    const d = this.drag, p = readPoint(event);
    this.cancelDrag();
    if (!d || !p) return;
    const dx = p.x-d.point.x, dy = p.y-d.point.y;
    if (Math.abs(dx)+Math.abs(dy)<3) return;
    const apply = rect => this.savePose(d.item, d.item.x+dx*this.data.plan.space.width/rect.width,
      d.item.y+dy*this.data.plan.space.depth/rect.height, d.item.rotation);
    if (d.rect) apply(d.rect);
    else this.bounds('#layout-map', apply);
  },
  cancelDrag() { this.drag = null; this.setData({ dragCss: '', dragConflict: '' }); },
  tapMap(event) {
    const point = readPoint(event);
    const item = this.data.adjustable.find(row => row.id === this.data.selectedId);
    if (!point || !item) return;
    this.bounds('#layout-map', rect => {
      const pos = relative(point,rect);
      this.savePose(item, pos.x*this.data.plan.space.width-item.width/2,
        pos.y*this.data.plan.space.depth-item.depth/2,item.rotation);
    });
  },
  savePose(item,x,y,rotation) {
    const form = this.data.form;
    const poses = { ...form.poses, [form.style]: { ...form.poses?.[form.style],
      [item.id]: { x: Math.round(x*10)/10, y: Math.round(y*10)/10, rotation: rotation ?? (item.rotated ? 90 : 0) } } };
    const updated = { ...form, poses };
    this.setData({ form: updated, checkedSteps: [], error: '' });
    this.refresh(updated,this.data.preference);
  },
  rotateSelected() {
    const item = this.data.adjustable.find(row => row.id === this.data.selectedId);
    if (item) this.savePose(item,item.x,item.y,((item.rotation ?? (item.rotated ? 90 : 0))+90)%360);
  },
  resetPlacement() {
    const form = this.data.form;
    const updated = { ...form, poses: { ...form.poses, [form.style]: {} } };
    this.setData({ form: updated, checkedSteps: [], error: '' });
    this.refresh(updated,this.data.preference);
  },
  changeSplit(event) {
    const previewSplit = Number(event.detail.value);
    const previewMode = previewSplit === 100 ? 'before' : previewSplit === 0 ? 'after' : 'split';
    this.setData({ previewMode, previewSplit });
  },

  selectPreview(event) {
    const mode = event.currentTarget.dataset.mode;
    if (this.data.previewExample && (mode === 'before' || mode === 'after')) {
      this.setData({ previewMode: mode, previewSplit: mode === 'before' ? 100 : 0 });
    }
  },
  togglePreviewExample() {
    this.setData({ previewExample: !this.data.previewExample, previewSplit: 50, previewMode: 'split' });
  },

  tryAlternative() {
    const { form, preference, plan } = this.data;
    const count = layout.optionsFor(form, form.style).length;
    const poses = { ...form.poses?.[form.style] };
    if (plan.addition) delete poses[plan.addition.id];
    const updated = { ...form, poses: { ...form.poses, [form.style]: poses } };
    for (let offset = 1; offset < count; offset++) {
      const selection = (preference + offset) % count;
      const candidate = layout.plan(updated, form.style, selection);
      if (candidate.addition && !candidate.issues.length && candidate.addition.sku !== plan.addition?.sku) {
        this.setData({ form: updated, preference: selection, error: '' });
        this.refresh(updated, selection);
        return;
      }
    }
    this.setData({ error: '在当前尺寸和预算内，已显示可用的物件规格。' });
  },

  choosePlan(event) {
    this.setData({ savedView: false });
    if (event.currentTarget.dataset.other) {
      const form = { ...this.data.form, style: this.data.other.style };
      const preference = this.data.otherPreference;
      this.setData({ form, preference, checkedSteps: [] });
      this.refresh(form, preference);
    }
    this.show(7);
  },

  openAR() {
    const item = this.data.plan.additions.find(row => row.id === this.data.selectedId) || this.data.plan.addition;
    if (!item) return;
    const query = 'w=' + item.width + '&d=' + item.depth + '&h=' + item.height + '&name=' + encodeURIComponent(item.name);
    wx.navigateTo({ url: '/pages/ar/index?' + query });
  },

  checkStep(event) {
    const checkedSteps = event.detail.value;
    if (this.data.savedView && this.projectId) {
      try {
        const projects = (wx.getStorageSync('projects') || []).map(project =>
          project.id === this.projectId ? { ...project, checkedSteps } : project);
        wx.setStorageSync('projects',projects);
        this.setData({ projects });
      } catch (_) {
        this.setData({ error: '进度未保存，请检查本机存储后重试。' });
        return;
      }
    }
    this.setData({ checkedSteps, checklist: this.data.plan.steps.map(text => ({ text, checked: checkedSteps.includes(text) })), error: '' });
  },

  async save() {
    if (this.data.saving || this.data.plan.issues.length) return;
    this.setData({ saving: true, error: '' });
    try {
      const { form, preference, plan } = this.data;
      const photos = await Promise.all([keepPhoto(form.photo), keepPhoto(form.reference)]);
      const savedForm = { ...form, photo: photos[0], reference: photos[1] };
      const id = this.projectId || (Date.now().toString(36) + '-' + Math.random().toString(36).slice(2));
      const existing = wx.getStorageSync('projects') || [];
      const title = existing.find(item => item.id === id)?.title || zoneName[form.zone];
      const project = { id, form: savedForm, preference, checkedSteps: this.data.checkedSteps, title, style: plan.title };
      const projects = [project].concat(existing.filter(item => item.id !== id));
      wx.setStorageSync('projects', projects);
      this.projectId = id;
      this.setData({ form: savedForm, projects, savedView: true, resumeStep: null });
    } catch (_) {
      this.setData({ error: '保存失败。请检查本机存储后重试。' });
    } finally {
      this.setData({ saving: false });
    }
  }
});

