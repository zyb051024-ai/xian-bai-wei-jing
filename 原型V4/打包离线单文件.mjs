import { readFile, writeFile } from 'node:fs/promises';

const file = name => new URL(name, import.meta.url);
const readText = name => readFile(file(name), 'utf8');
const images = [
  '原创桌面示意.png', 'AI 电竞改造样例.png',
  ...['gaming', 'minimal', 'wood', 'industrial', 'soft', 'green'].map(style => 'style-' + style + '.jpg')
];
const cssAssets = ['desk-oak.jpg', 'desk-riser.jpg', 'editorial-wave.svg', 'display-serif.woff2'];
const mimeTypes = { png: 'image/png', jpg: 'image/jpeg', svg: 'image/svg+xml', woff2: 'font/woff2' };
const entries = await Promise.all([...images, ...cssAssets].map(async name => [
  name, 'data:' + mimeTypes[name.split('.').at(-1)] + ';base64,' + (await readFile(file(name))).toString('base64')
]));
const assets = Object.fromEntries(entries);
const script = text => '<script>' + text.replace(/<\/script/gi, '<\\/script') + '</script>';
const [page, css, photos, layout, fontLicense] = await Promise.all([
  readText('小空间改造 原型V4.html'), readText('photo-ui.css'),
  readText('photo-ui.js'), readText('../miniprogram/lib/layout.js'), readText('Noto-Serif-SC-OFL.txt')
]);

let html = page;
const inline = (tag, content) => {
  if (!html.includes(tag)) throw new Error('找不到文件引用 ' + tag);
  html = html.replace(tag, () => content);
};
inline('<link rel="stylesheet" href="photo-ui.css">', '<style>' + css + '</style>');
inline('<script src="photo-ui.js"></script>',
  script('window.embeddedAssets=' + JSON.stringify(Object.fromEntries(images.map(name => [name, assets[name]]))) + ';') + script(photos));
inline('<script src="../miniprogram/lib/layout.js"></script>', script(layout));
inline('</head>', '<template id="embedded-font-license">'+fontLicense.replace(/&/g,'&amp;').replace(/</g,'&lt;')+
  '</template></head>');
html = html.replace(/url\((['"]?)([^'")]+)\1\)/g, (match, quote, name) =>
  assets[name] ? 'url("' + assets[name] + '")' : match
);
const output = file('小空间改造 V4 单文件.html');
await writeFile(output, html);
console.log('已生成小空间改造 V4 单文件.html，共 ' + Buffer.byteLength(html) + ' 字节。');
