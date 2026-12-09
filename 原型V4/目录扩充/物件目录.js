// This data is inserted inside the V4 layout module, beside the original catalog.
const black = ['哑光黑', '#292d34'];
const grey = ['深灰', '#53575f'];
const white = ['白色', '#eeefed'];
const cream = ['奶油白', '#f1dfc8'];
const warmWhite = ['暖白', '#f5e8d8'];
const oak = ['橡木色', '#b4895e'];
const bamboo = ['原竹色', '#c8a16e'];
const moss = ['苔绿', '#6c8052'];
const plant = ['植物绿', '#53734e'];

function finish(material, [name, hex]) {
  return { material, color: { name, hex } };
}

function teachingItem(sku, name, size, price, material, color, note = '') {
  return { ...product(sku, name, ...size, price), ...finish(material, color),
    source: teachingSource + (note ? ' ' + note : '') };
}

function ikeaItem(sku, name, size, price, material, color, slug, note = '') {
  const number = sku.slice(-8);
  const article = [number.slice(0, 3), number.slice(3, 6), number.slice(6)].join('.');
  const url = 'https://www.ikea.cn/cn/zh/p/' + slug + '/';
  return { ...product(sku, name, ...size, price), ...finish(material, color), article,
    source: '宜家中国官网 2026-12-04 核对，货号 ' + article + '，价格以官网为准。' + (note ? ' ' + note : ''),
    sourceUrl: url, priceUrl: url };
}

const priorFinishes = {
  desk: {
    gaming: [['粉末喷涂金属', black], ['金属', grey], ['ABS 塑料', ['煤黑', '#353638']]],
    minimal: [['涂层钢', white], ['磨砂塑料', ['浅灰', '#d8dcdd']], ['涂层钢', white]],
    wood: [['橡木', oak], ['竹', bamboo], ['木材', ['浅木色', '#d3a776']]],
    industrial: [['涂层钢', grey], ['涂层钢', ['石墨灰', '#494d51']], ['铁', ['铁灰', '#656461']]],
    soft: [['塑料', cream], ['塑料', ['燕麦色', '#e5d2bb']], ['塑料', warmWhite]],
    green: [['木材', oak], ['涂层金属', plant], ['塑料', moss]]
  },
  bed: {
    gaming: [['粉末喷涂钢', black], ['涂层钢', grey], ['ABS 塑料', ['煤黑', '#353638']]],
    minimal: [['饰面板材', white], ['饰面板材', ['雾灰', '#d9dcdb']], ['塑料', ['浅灰', '#cbd2d1']]],
    wood: [['橡木', oak], ['竹', bamboo], ['木质板材', ['暖木色', '#c09267']]],
    industrial: [['铁', black], ['涂层金属', grey], ['钢', ['铁灰', '#666965']]],
    soft: [['饰面板材', cream], ['饰面板材', warmWhite], ['塑料', ['燕麦色', '#e5d2bb']]],
    green: [['木材', oak], ['木材', ['浅木色', '#d1ab7f']], ['塑料', moss]]
  }
};

const sharedOrganizer = ikeaItem('kvissle-50397215', 'KVISSLE 克维索办公桌收纳件', [36, 18, 14], 99.99,
  '钢、软木护垫', white, 'kvissle-ke-wei-suo-ban-gong-zhuo-shou-na-jian-50397215');
const lampNote = '灯罩直径 17 cm，E27 灯泡另购。2D 以 17 × 17 × 40 cm 估算灯头与灯臂活动占位，安装前查看夹具范围并复量。';
const doorNote = '使用前确认安装配件与固定方式。布局校验请在尺寸页填入实测开启半径。';
const drawerNote = '抽屉内深与拉出距离不同。布局校验请在尺寸页填入实测最大拉出深度。';
const beigeLamp = {
  ...ikeaItem('tertial-80507731', 'TERTIAL 特提亚工作灯（米黄）', [17, 17, 40], 79.99,
    '钢、ABS 塑料夹具', ['米黄色', '#d8c5a3'], 'tertial-te-ti-ya-gong-zuo-deng-mi-huang-se-80507731'),
  source: '货号 805.077.31、¥79.99 来自附件的 2026-12-04 宜家中国记录。当前商品页暂不可复核，售价以官网为准。 ' + lampNote,
  sourceUrl: 'https://www.ikea.cn/cn/zh/assembly_instructions/tertial-te-ti-ya-gong-zuo-deng-mi-huang-se__AA-2047102-3-1.pdf'
};

const addedItems = {
  desk: {
    gaming: [
      teachingItem('clamp-monitor-arm', '显示器支架（夹式）', [12, 12, 45], 129, '铝合金', black),
      teachingItem('headphone-stand', '耳机支架', [12, 10, 25], 49, '金属', black),
      teachingItem('rgb-controller-box', 'RGB 灯带控制器盒', [10, 6, 3], 39, '塑料', ['黑色', '#383b42'], '占地只计算控制器。'),
      ikeaItem('tertial-30355438', 'TERTIAL 特提亚工作灯（深灰）', [17, 17, 40], 89.99,
        '钢、ABS 塑料夹具', grey, '30355438', lampNote),
      ikeaItem('skadis-90534376', 'SKÅDIS 斯考迪斯洞洞板（黑色）', [56, null, 56], 99.99,
        '纤维板、丙烯酸漆', black, 'skadis-si-kao-di-si-dong-dong-ban-hei-se-90534376',
        '板厚和安装后占地深度待复量。壁装螺丝另购，夹桌安装需单独购买连接器并测量桌板厚度。')
    ],
    minimal: [
      lowShelf,
      ikeaItem('kvissle-80203956', 'KVISSLE 克维索信盘', [32, 25, 32], 179,
        '钢、软木护垫', white, 'kvissle-ke-wei-suo-xin-pan-bai-se-80203956'),
      sharedOrganizer,
      ikeaItem('tertial-20355721', 'TERTIAL 特提亚工作灯（白色）', [17, 17, 40], 79.99,
        '钢、ABS 塑料夹具', white, 'tertial-te-ti-ya-gong-zuo-deng-bai-se-20355721', lampNote),
      teachingItem('white-pen-cup', '白色笔筒', [8, 8, 11], 19, '塑料', white)
    ],
    wood: [
      teachingItem('bamboo-phone-stand', '竹制手机支架', [13, 8, 2], 29, '竹', bamboo),
      teachingItem('woven-bamboo-basket', '竹编收纳篮', [25, 18, 12], 45, '竹编', ['竹编原色', '#c9a66f']),
      sharedOrganizer
    ],
    industrial: [
      teachingItem('black-wire-book-shelf', '黑铁网格书架', [30, 20, 28], 89, '铁', black),
      teachingItem('metal-mesh-pen-cup', '网格金属笔筒', [9, 9, 11], 25, '铁', ['黑色', '#36393a']),
      teachingItem('industrial-letter-tray', '深灰金属信盘', [32, 25, 32], 89, '喷涂钢', grey)
    ],
    soft: [
      teachingItem('soft-mini-drawer', '圆角桌面小抽屉柜', [28, 20, 18], 79, '塑料', cream),
      beigeLamp,
      teachingItem('cloud-pen-cup', '云朵造型笔筒', [10, 8, 10], 22, '硅胶', warmWhite)
    ],
    green: [
      teachingItem('desktop-mini-plant', '桌面小盆栽', [9, 9, 19], 29, '陶瓷盆、仿真绿植', plant),
      teachingItem('pine-plant-shelf', '木质花架（单层）', [30, 15, 12], 55, '松木', ['松木色', '#c8a275']),
      teachingItem('moss-desk-bin', '苔绿收纳盒', [23, 18, 14], 35, '塑料', moss)
    ]
  },
  bed: {
    gaming: [
      ikeaItem('eket-00373740', 'EKET 伊克特带门单柜（深灰）', [35, 35, 35], 250,
        '刨花板、纤维板', grey, 'eket-yi-ke-te-dai-men-dan-gui-shen-hui-se-00373740', doorNote),
      teachingItem('bedside-charge-station', '床边设备充电站', [25, 15, 12], 89, 'ABS 塑料', black)
    ],
    minimal: [
      ikeaItem('eket-50332115', 'EKET 伊克特带门单柜（白色）', [35, 35, 35], 250,
        '刨花板、纤维板', white, 'eket-yi-ke-te-dai-men-dan-gui-bai-se-50332115', doorNote),
      ikeaItem('lennart-10326178', 'LENNART 列纳特抽屉柜', [30, 34, 56], 79.99,
        '涂层钢、塑料脚轮', white, '10326178', '抽屉内深 33 cm。' + drawerNote)
    ],
    wood: [
      ikeaItem('eket-00574593', 'EKET 伊克特两抽储物柜（胡桃木纹）', [35, 35, 35], 450,
        '板材、胡桃木纹贴面', ['胡桃木纹', '#775338'], 'eket-yi-ke-te-chu-wu-gui-han-2-jian-chou-ti-he-se-hu-tao-mu-wen-00574593',
        '抽屉内宽 26 cm、内深 27 cm，净高待复量。' + drawerNote),
      teachingItem('bamboo-bed-basket', '竹制床边挂篮', [30, 12, 18], 49, '竹', bamboo)
    ],
    industrial: [
      teachingItem('low-black-iron-rack', '矮款黑铁床边架', [37, 28, 45], 99, '铁', black)
    ],
    soft: [
      ikeaItem('ankarlaegg-20612853', 'ANKARLÄGG 昂卡莱格 LED 感应夜灯', [7.5, 3, 10.5], 19.99,
        '聚碳酸酯、聚丙烯塑料', warmWhite, 'ankarlaegg-ang-qia-lai-ge-led-gan-ying-ye-deng-dian-chi-cao-zuo-20612853',
        '官网标注宽 7.5 cm、高 10.5 cm。深 3 cm 为布局演示假设。电池另购。'),
      teachingItem('rounded-bedside-cabinet', '圆角床头小柜', [35, 28, 40], 119, '饰面板材', cream)
    ],
    green: [
      teachingItem('bedside-mini-plant', '床边小盆栽', [9, 9, 19], 29, '陶瓷盆、仿真绿植', plant),
      teachingItem('pine-bedside-shelf', '木质床边置物架', [35, 25, 45], 99, '松木', ['原木色', '#bd976b'])
    ]
  }
};

Object.assign(cornerShelf, finish('木质板材', oak));
Object.assign(testCabinet, finish('饰面板材', ['灰褐色', '#9a8574']));
Object.assign(lowShelf, ikeaItem('variera-70177726', lowShelf.name, [32, 13, 16], 14.99,
  '粉末喷涂钢', white, 'variera-wa-rui-la-ge-ban-cha-jian-bai-se-70177726', '层板净尺寸待复量。'));

for (const [zone, templates] of Object.entries(priorFinishes)) {
  for (const [style, finishes] of Object.entries(templates)) {
    const retained = finishes.map(([material, color], index) =>
      ({ ...catalog[zone][style][index], ...finish(material, color) }));
    catalog[zone][style] = retained.concat(addedItems[zone][style]).map(item => ({ ...item, styleTag: style }));
  }
}
