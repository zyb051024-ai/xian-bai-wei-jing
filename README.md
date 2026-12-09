# 先摆为敬 · 小空间试摆助手

输入桌面角落或床边净空，试摆收纳物件，检查尺寸和开门冲突，再生成改造清单。

[在线原型 · Netlify](https://xian-bai-wei-jing.netlify.app/) · [GitHub Pages](https://zyb051024-ai.github.io/xian-bai-wei-jing/) · [A3 展板](https://xian-bai-wei-jing.netlify.app/?board=all)

## 仓库内容

- [index.html](index.html) 是两处托管共用的网页发布版，可以直接用浏览器打开。
- [原型V4](原型V4/) 包含可编辑的 HTML、CSS、JavaScript、目录数据、构建脚本、Logo 和场景素材。最新流程的改动在 [实测优化](原型V4/实测优化/)。
- [miniprogram](miniprogram/) 包含微信小程序工程和布局算法。用微信开发者工具导入仓库根目录。现有配置为测试 AppID，真机功能需要在有对应 AppID 的环境验证。

## 重新构建网页

在仓库根目录用 Node.js 22 或更新版本运行：

    node build.mjs

它会重建各阶段的单文件，更新根目录的 index.html，并生成「原型V4」中的实测优化版单文件与配套本地 AI 服务。GitHub Pages 和 Netlify 从 main 分支发布根目录。修改完成后，把源码和构建出的 index.html 一起提交到 main。

线上直接体验内置效果演示。本地生成设置见[使用说明](<原型V4/实测优化版 使用说明.md>)。
