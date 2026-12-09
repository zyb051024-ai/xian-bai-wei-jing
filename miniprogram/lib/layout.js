(function () {
'use strict';

const dimensions = ['width', 'depth', 'height'];
const epsilon = 0.00001;
const round = value => Math.round(value * 10) / 10;
const money = value => Math.round(value * 100) / 100;
const styles = {
  gaming: '沉浸电竞', minimal: '浅色简约', wood: '自然原木',
  industrial: '复古工业', soft: '奶油暖居', green: '绿植自然'
};
const teachingSource = 'V4 课程演示假设：外尺寸和估价用于测试，采购前须按实物复量、询价。';
const designSource = '《小空间改造微信小程序 项目工作稿》V0.1「用于验收的尺寸案例」给出外尺寸，价格为课程演示假设。';
const ikeaPage = 'https://www.ikea.cn/cn/zh/p/variera-wa-rui-la-ge-ban-cha-jian-bai-se-70177726/';
const ikeaPrices = 'https://www.ikea.cn/cn/zh/cat/24984/';

function product(sku, name, width, depth, height, price, inner) {
  return { sku, name, width, depth, height, price, inner, source: teachingSource };
}
const cornerShelf = {
  ...product('corner-shelf', '桌角增高架', 30, 22, 34, 55, [28, 20, 30]),
  source: designSource
};
const lowShelf = {
  ...product('variera-70177726', 'VARIERA 瓦瑞拉搁板插件', 32, 13, 16, 14.99),
  source: '宜家中国 VARIERA 瓦瑞拉 701.777.26，商品页外尺寸 32 × 13 × 16 cm，参考售价 ¥14.99，2026-12-04 核对。层板净尺寸待复量。',
  sourceUrl: ikeaPage, priceUrl: ikeaPrices
};
const testCabinet = {
  ...product('swing-cabinet', '单门床边柜', 40, 30, 50, 89, [36, 26, 42]),
  openingType: 'door', openingDepth: 40,
  source: '开门与过道冲突情形来自工作稿 V0.1；柜体、门扇尺寸、内部净空和价格为演示建模假设。'
};
const catalog = {
  desk: {
    gaming: [
      product('monitor-shelf', '显示器增高架', 49, 21, 10, 65),
      product('narrow-riser', '窄款增高架', 35, 18, 7, 40),
      product('cable-box', '桌边理线盒', 20, 9, 8, 19),
      cornerShelf, lowShelf
    ],
    minimal: [
      product('file-holder', '立式文件架', 26, 19, 26, 35, [24, 18, 25]),
      product('low-organizer', '矮款收纳盒', 23, 15, 11, 24, [21, 13, 9]),
      product('shallow-tray', '浅口整理盘', 15, 10, 4, 12),
      cornerShelf, lowShelf
    ]
  },
  bed: {
    gaming: [
      product('equipment-rack', '开放式设备架', 44, 32, 57, 110, [40, 28, 48]),
      product('narrow-rack', '窄边设备架', 33, 25, 45, 69, [29, 22, 38]),
      product('parts-box', '配件收纳盒', 24, 18, 14, 25, [22, 16, 12]), testCabinet
    ],
    minimal: [
      product('bedside-open', '床边开放收纳柜', 40, 29, 52, 99, [36, 25, 46]),
      product('bedside-narrow', '窄款床边收纳柜', 31, 25, 42, 65, [28, 22, 35]),
      product('low-box', '低位收纳盒', 24, 18, 12, 24, [21, 16, 10]), testCabinet
    ]
  }
};

// Historical templates remain resolvable when reopening a V4 checklist.
const legacyOptions = {
  desk: {
    wood: [["橡木书架",30,19,25,58],["竹制盒",24,17,13,28],["原木托盘",16,10,3,16]],
    industrial: [["金属分层架",34,21,29,76],["钢制文件架",22,16,25,39],["铁制收纳盘",15,10,4,19]],
    soft: [["奶油色抽屉柜",32,24,17,72],["圆角带盖盒",24,16,12,32],["暖白浅口盘",17,12,4,18]],
    green: [["木质盆栽收纳架",31,20,23,66],["绿植托架",19,18,12,32],["苔绿整理盘",15,10,4,16]]
  },
  bed: {
    wood: [["橡木床边架",40,28,50,96],["竹质窄边架",27,24,37,62],["木纹整理盒",23,17,12,25]],
    industrial: [["黑铁床边架",41,30,54,112],["金属窄边筐",28,24,42,62],["钢制置物盒",21,16,11,24]],
    soft: [["圆角床边柜",37,30,48,118],["暖白矮柜",29,25,37,69],["奶油色带盖盒",25,18,12,25]],
    green: [["矮木植物托架",39,28,46,93],["窄款木色层架",29,24,34,59],["苔绿收纳盒",23,18,14,25]]
  }
};
for (const [zone, templates] of Object.entries(legacyOptions)) {
  for (const [style, options] of Object.entries(templates)) {
    catalog[zone][style] = options.map(([name, w, d, h, price], index) =>
      product(zone + '-' + style + '-' + index, name, w, d, h, price));
  }
}

function caseForm(caseId) {
  if (!['corner', 'low', 'door'].includes(caseId)) throw new Error('未知验收案例');
  const bedside = caseId === 'door';
  return {
    caseId, zone: bedside ? 'bed' : 'desk', style: bedside ? 'minimal' : 'gaming',
    width: bedside ? '80' : '32', depth: bedside ? '80' : '24',
    height: bedside ? '65' : caseId === 'low' ? '30' : '35', front: bedside ? '30' : '0',
    budget: '120', items: [], poses: {}, maxAdditions: 1,
    openingType: bedside ? 'door' : 'open', openingDepth: bedside ? '40' : '',
    sample: true, photo: '', reference: ''
  };
}

function optionsFor(form, style) {
  const options = catalog[form.zone]?.[style] || [];
  let first = [];
  if (form.zone === 'desk' && ['corner', 'low'].includes(form.caseId)) first = [cornerShelf, lowShelf];
  if (form.zone === 'bed' && form.caseId === 'door') first = [testCabinet];
  return first.concat(options.filter(item => !first.some(pinned => pinned.sku === item.sku)));
}

function overlaps(a, b) {
  return a.x < b.x + b.width - epsilon && b.x < a.x + a.width - epsilon &&
    a.y < b.y + b.depth - epsilon && b.y < a.y + a.depth - epsilon;
}
function validNumber(value, min, max) {
  return value !== null && value !== undefined && String(value).trim() !== '' &&
    Number.isFinite(Number(value)) && Number(value) >= min && Number(value) <= max;
}
function validate(form, checkBudget = true) {
  if (!dimensions.every(key => validNumber(form[key], 0.1, 500))) return '请填写 0.1 至 500 厘米之间的有效尺寸。';
  if (checkBudget && !validNumber(form.budget, 0, Infinity)) return '请填写预算，可填 0 元。';
  if (form.front && (!validNumber(form.front, 0, 500) || round(+form.front) >= round(+form.depth))) return '前方留空深度须小于区域深度。';
  if (form.zone === 'bed' && ['door', 'drawer'].includes(form.openingType) && !validNumber(form.openingDepth, 0.1, 500))
    return '请填写门扇半径或抽屉拉出深度（0.1 至 500 cm）。';
  for (const item of form.items || []) {
    if (!String(item.name || '').trim() || !dimensions.every(key => validNumber(item[key], 0.1, 500)))
      return '请补全每件物品的名称和有效长宽高。';
    if (item.fixed && !['x', 'y'].every(key => validNumber(item[key], 0, Infinity)))
      return '请填写固定物品与左边、后边的距离。';
  }
  return '';
}

function rotate(item, angle = 0) {
  const rotation = [0, 90, 180, 270].includes(Number(angle)) ? Number(angle) : 0;
  const rotated = rotation % 180 !== 0;
  return { ...item, width: rotated ? item.depth : item.width, depth: rotated ? item.width : item.depth,
    originalWidth: item.width, originalDepth: item.depth, rotated, rotation };
}

function geometryIssues(space, item, obstacles) {
  const problems = [];
  if (item.x < -epsilon || item.x + item.width > space.width + epsilon) problems.push(item.name + '超出左右边界。');
  if (item.y < -epsilon || item.y + item.depth > space.depth + epsilon) problems.push(item.name + '超出前后边界。');
  if (item.height > space.height + epsilon) problems.push(item.name + '高度超出 ' + round(item.height - space.height) + ' cm。请复量净高、换矮款或调整位置。');
  for (const other of obstacles) if (overlaps(item, other)) problems.push(item.name + '与' + other.name + '重叠。');
  return problems;
}
function positions(space, item, obstacles, alignRight) {
  const candidates = [];
  const angles = item.width === item.depth ? [0] : [0, 90];
  for (const angle of angles) {
    const shape = rotate(item, angle);
    if (shape.height > space.height || shape.width > space.width || shape.depth > space.depth) continue;
    const xs = [0, space.width - shape.width];
    const ys = [0, space.depth - shape.depth];
    for (const obstacle of obstacles) {
      xs.push(obstacle.x + obstacle.width, obstacle.x - shape.width);
      ys.push(obstacle.y + obstacle.depth, obstacle.y - shape.depth);
    }
    const sortedX = [...new Set(xs)].sort((a, b) => alignRight ? b - a : a - b);
    const sortedY = [...new Set(ys)].sort((a, b) => a - b);
    for (const y of sortedY) {
      for (const x of sortedX) {
        const candidate = { ...shape, x: round(x), y: round(y) };
        if (!geometryIssues(space, candidate, obstacles).length) candidates.push(candidate);
      }
    }
  }
  return candidates;
}
function cssRect(rect, space) {
  return 'left:' + rect.x / space.width * 100 + '%;top:' + rect.y / space.depth * 100 +
    '%;width:' + rect.width / space.width * 100 + '%;height:' + rect.depth / space.depth * 100 + '%;';
}

function operatingArea(item, kind, reach, space) {
  if (!['door', 'drawer'].includes(kind) || reach <= 0) return null;
  const { x, y, width, depth, rotation } = item;
  const span = kind === 'door' ? reach : item.originalWidth;
  let bounds, hingeX, hingeY, corners;
  if (rotation === 90) {
    hingeX = x; hingeY = y; corners = '0 0 0 100%';
    bounds = { x: x - reach, y, width: reach, depth: span };
  } else if (rotation === 180) {
    hingeX = x + width; hingeY = y; corners = '100% 0 0 0';
    bounds = { x: hingeX - span, y: y - reach, width: span, depth: reach };
  } else if (rotation === 270) {
    hingeX = x + width; hingeY = y + depth; corners = '0 100% 0 0';
    bounds = { x: hingeX, y: hingeY - span, width: reach, depth: span };
  } else {
    hingeX = x; hingeY = y + depth; corners = '0 0 100% 0';
    bounds = { x, y: hingeY, width: span, depth: reach };
  }
  return { ...bounds, id: 'opening-' + item.id, owner: item.id, kind, hingeX, hingeY, radius: reach, rotation,
    label: kind === 'door' ? '柜门开启区' : '抽屉拉出区', conflict: false,
    css: cssRect(bounds, space) + (kind === 'door' ? 'border-radius:' + corners + ';' : '') };
}
function openingHits(area, rect) {
  if (!overlaps(area, rect)) return false;
  if (area.kind === 'drawer') return true;
  const x = Math.max(rect.x, Math.min(area.hingeX, rect.x + rect.width));
  const y = Math.max(rect.y, Math.min(area.hingeY, rect.y + rect.depth));
  return (x - area.hingeX) ** 2 + (y - area.hingeY) ** 2 < area.radius ** 2 - epsilon;
}

function openingIssues(area, space, places) {
  const issues = [];
  if (area.x < -epsilon || area.y < -epsilon || area.x + area.width > space.width + epsilon || area.y + area.depth > space.depth + epsilon)
    issues.push(area.label + '超出测量边界。');
  for (const obstacle of places) {
    if (obstacle.id === area.owner || !openingHits(area, obstacle)) continue;
    issues.push(area.label + '与' + (obstacle.kind === 'clear' ? '预留过道' : obstacle.name) + '重合。');
  }
  return issues;
}

function placementIssues(layout, item, x, y) {
  const { space, places, openings } = layout;
  const candidate = { ...item, x: round(x), y: round(y) };
  const obstacles = places.filter(other => other.id !== item.id);
  const issues = geometryIssues(space, candidate, obstacles);
  for (const area of openings) {
    if (area.owner === item.id) {
      issues.push(...openingIssues(operatingArea(candidate, area.kind, area.radius, space), space, obstacles));
    } else if (openingHits(area, candidate)) {
      issues.push(area.label + '与' + item.name + '重合。');
    }
  }
  return issues;
}

function estimateCapacity(items) {
  let books = 0, clothes = 0, estimatedItems = 0;
  const assumptions = [];
  for (const item of items) {
    if (!item.inner) {
      assumptions.push(item.name + '：净尺寸待复量，暂不计入容量。');
      continue;
    }
    estimatedItems++;
    const [width, depth, height] = item.inner;
    const bookCount = depth >= 18 && height >= 24 ? Math.floor(width / 2.5) : 0;
    const stacks = Math.max(Math.floor(width / 25) * Math.floor(depth / 20),
      Math.floor(width / 20) * Math.floor(depth / 25));
    const garmentCount = stacks * Math.floor(height / 5);
    books += bookCount;
    clothes += garmentCount;
    assumptions.push(item.name + '：假设单格净宽深高 ' + item.inner.join(' × ') +
      ' cm，估算可放 ' + bookCount + ' 本书或 ' + garmentCount + ' 件叠衣。');
  }
  if (estimatedItems) assumptions.push('单本书厚 2.5、深 18、高 24 cm，竖放一排；每件叠衣 25 × 20 × 5 cm。按同类装满分别估算，两种数量不可相加。');
  return { books, clothes, assumptions, estimatedItems, unknownItems: items.length - estimatedItems };
}
function plan(form, style = form.style || 'gaming', preference = 0) {
  const space = Object.fromEntries(dimensions.map(key => [key, round(Number(form[key]))]));
  const front = round(Number(form.front || 0));
  const budget = Number(form.budget);
  const poses = form.poses?.[style] || {};
  const warnings = [];
  const issues = [];
  const occupied = front ? [{
    id: 'clear', kind: 'clear', name: form.zone === 'desk' ? '学习留空' : '通行留空',
    x: 0, y: round(space.depth - front), width: space.width, depth: front, height: 0
  }] : [];
  const movable = [];

  function place(item, pose, collisionChecks) {
    const rectangle = { ...rotate(item, pose.rotation), x: round(Number(pose.x)), y: round(Number(pose.y)) };
    if (!Number.isFinite(rectangle.x) || !Number.isFinite(rectangle.y)) {
      issues.push(item.name + '位置待确认。请重新在图上定位。');
      rectangle.x = 0; rectangle.y = 0;
    }
    const problems = geometryIssues(space, rectangle, collisionChecks);
    if (problems.length) {
      issues.push(...problems);
      rectangle.conflict = true;
    }
    return rectangle;
  }

  for (const item of form.items || []) {
    const normalized = { ...item, kind: 'existing', width: round(+item.width), depth: round(+item.depth), height: round(+item.height) };
    if (item.fixed || poses[item.id]) {
      occupied.push(place(normalized, item.fixed ? item : poses[item.id], occupied));
    } else {
      movable.push(normalized);
    }
  }

  movable.sort((a, b) => b.width * b.depth - a.width * a.depth);
  let searchBudget = 3000;
  function arrangeExisting(index, placed) {
    if (index === movable.length) return placed;
    if (--searchBudget < 0) return null;
    for (const candidate of positions(space, movable[index], placed, style === 'gaming')) {
      const result = arrangeExisting(index + 1, placed.concat(candidate));
      if (result) return result;
    }
    return null;
  }
  let places = arrangeExisting(0, occupied);
  if (!places) {
    places = occupied.slice();
    for (const item of movable) {
      const best = positions(space, item, places, style === 'gaming')[0];
      places.push(best || place(item, { x: 0, y: 0 }, places));
    }
  }

  const options = optionsFor(form, style);
  const index = Number.isInteger(preference) && preference >= 0 && preference < options.length ? preference : 0;
  const selected = form.selectedSkus?.[style];
  const explicit = Array.isArray(selected);
  const order = explicit
    ? [...new Set(selected)].map(sku => options.find(option => option.sku === sku)).filter(Boolean)
    : options.slice(index).concat(options.slice(0, index));
  const limit = explicit ? order.length : Math.min(3, Math.max(1, Math.floor(Number(form.maxAdditions) || 2)));
  const manualAdditions = order.slice().filter(option => poses['new-' + option.sku]).slice(0, limit);
  const manualBounds = manualAdditions.map(option => {
    const id = 'new-' + option.sku;
    const pose = poses[id];
    return { ...rotate(option, pose.rotation), id, x: round(Number(pose.x)), y: round(Number(pose.y)) };
  });
  const additions = [];
  let price = 0;

  for (const [optionIndex, option] of order.entries()) {
    if (additions.length >= limit) break;
    const item = { ...option, id: 'new-' + option.sku, kind: 'new' };
    const manual = poses[item.id];
    const remainingManual = manualAdditions.filter(row => !additions.some(placed => placed.sku === row.sku)).length;
    if (!manual && limit - additions.length <= remainingManual) continue;
    const pinned = explicit || Boolean(manual) || (Boolean(form.caseId) && optionIndex === 0);
    if (!explicit && !manual && money(price + item.price) > budget) continue;
    if (issues.length && !pinned) continue;
    let candidate;
    if (manual) {
      candidate = place(item, manual, places);
    } else if (form.caseId === 'door' && option.sku === testCabinet.sku) {
      candidate = place(item, { x: 0, y: 0 }, places);
    } else {
      const obstacles = places.concat(manualBounds.filter(rect => !places.some(placed => placed.id === rect.id)));
      candidate = positions(space, item, obstacles, style === 'minimal')[0];
      if (!candidate && pinned) candidate = place(item, { x: 0, y: 0 }, places);
    }
    if (!candidate) continue;
    additions.push(candidate);
    places.push(candidate);
    price = money(price + candidate.price);
  }
  if (price > budget) issues.push('选中物件合计 ¥' + price + '，超出预算 ¥' + money(price - budget) + '。');

  const addition = additions[0] || null;
  const clearance = addition ? {
    width: round(space.width - addition.width), depth: round(space.depth - addition.depth),
    height: round(space.height - addition.height)
  } : null;
  if (clearance && clearance.height >= 0 && clearance.height <= 1)
    warnings.push('净高仅余 ' + clearance.height + ' cm，请复量净高并检查取物空间。');
  if (form.zone === 'bed' && front < 60)
    warnings.push('前方通行留空 ' + front + ' cm，小于工作稿讨论值 60 cm。请结合实际通行需求复量。');

  const openings = [];
  if (form.zone === 'bed' && addition) {
    const configured = !form.caseId || addition.sku === testCabinet.sku;
    const kind = configured ? (form.openingType || (form.caseId ? addition.openingType : 'open')) : addition.openingType;
    const reach = Number((configured && form.openingDepth) || addition.openingDepth || addition.originalWidth);
    const area = operatingArea(addition, kind, reach, space);
    if (area) {
      const problems = openingIssues(area, space, places);
      area.conflict = problems.length > 0;
      if (area.conflict) issues.push(...problems, '请旋转、移位或选择其他开合方式后复查。');
      openings.push(area);
    }
  }
  const used = places.filter(item => item.kind !== 'clear').reduce((sum, item) => sum + item.width * item.depth, 0);
  const free = issues.length ? null : round(space.width * space.depth - used);
  const travelArea = openings.reduce((sum, area) => sum +
    (area.kind === 'door' ? Math.PI * area.radius ** 2 / 4 : area.width * area.depth), 0);
  const usableFree = free === null ? null : round(Math.max(0, free - front * space.width - travelArea));
  const capacity = estimateCapacity(additions);
  const steps = [];
  if (!issues.length) {
    for (const item of places.filter(item => item.kind === 'existing' && !item.fixed))
      steps.push('将' + item.name + '放到距区域左边 ' + item.x + ' cm、后边 ' + item.y + ' cm 的位置。');
    for (const item of additions)
      steps.push('试摆' + item.name + '（' + item.originalWidth + ' × ' + item.originalDepth + ' × ' + item.height + ' cm，¥' + item.price + '），确认后再添置。');
    if (front) steps.push('保留前方 ' + front + ' cm 供' + (form.zone === 'desk' ? '学习使用' : '通行') + '。');
    if (!steps.length) steps.push('按图保留现有位置。');
  }
  const source = [...new Set(additions.map(item => item.source))].join(' ');
  return { style, title: styles[style], space, places, free, usableFree, addition, additions, clearance,
    capacity, openings, warnings, issues, steps, front, price, source };
}

function drawing(plan) {
  const { space } = plan;
  return plan.places.map(item => {
    const x = Math.max(0, Math.min(space.width, item.x));
    const y = Math.max(0, Math.min(space.depth, item.y));
    const width = Math.max(0, Math.min(space.width, item.x + item.width) - x);
    const depth = Math.max(0, Math.min(space.depth, item.y + item.depth) - y);
    return { ...item, kind: item.conflict ? 'conflict' : item.kind, hidden: !width || !depth,
      css: cssRect({ x, y, width, depth }, space) };
  });
}

const api = { plan, validate, drawing, styles, catalog, optionsFor, caseForm, placementIssues };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
if (typeof window !== 'undefined') window.SmallSpaceLayout = api;
})();

