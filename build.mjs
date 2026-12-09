import { readFile, writeFile } from 'node:fs/promises';

for (const script of [
  '原型V4/打包离线单文件.mjs',
  '原型V4/UI优化/打包.mjs',
  '原型V4/目录扩充/打包.mjs',
  '原型V4/实测优化/打包.mjs'
]) {
  await import(new URL(script, import.meta.url));
}

const source = new URL('原型V4/小空间改造 V4 实测优化版.html', import.meta.url);
const output = new URL('index.html', import.meta.url);
const html = await readFile(source, 'utf8');
const statusProbe = html.split(/\r?\n/).filter(line => line.includes("fetch('/api/status')"));
if (statusProbe.length !== 1) throw new Error('没有找到唯一的本地 AI 服务探测。');
await writeFile(output, html.replace(statusProbe[0], ''));
console.log('已生成 GitHub Pages 和 Netlify 使用的 index.html');
