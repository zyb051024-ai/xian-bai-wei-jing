# 先摆为敬 · 小空间试摆助手

输入桌面角落或床边净空，试摆收纳物件，检查尺寸和开门冲突，再生成改造清单。

**[实景试摆版 · 网页演示](https://xian-bai-wei-jing.netlify.app/prototype/)** · [GitHub Pages](https://zyb051024-ai.github.io/xian-bai-wei-jing/photo-trial/)

上传照片并标记桌面四角，在同一张照片里查看按方案摆放的物品。

[12 月 9 日原型 · Netlify 存档](https://6b1910b1f3e7f87c64ac61d2--xian-bai-wei-jing.netlify.app/) · [12 月 9 日原型 · GitHub Pages](https://zyb051024-ai.github.io/xian-bai-wei-jing/prototype/) · [V4 在线版](https://zyb051024-ai.github.io/xian-bai-wei-jing/) · [V4 A3 展板](https://zyb051024-ai.github.io/xian-bai-wei-jing/?board=all)

## 仓库内容

- [photo-trial/index.html](photo-trial/index.html) 是实景试摆版的可编辑源码，也是 Netlify 的上线版本。
- [prototype/index.html](prototype/index.html) 是 2026 年 12 月 9 日版的可编辑源码，包含样式、脚本和内嵌素材，直接打开即可体验。
- [index.html](index.html) 是 V4 网页发布版，可以直接用浏览器打开。
- [原型V4](原型V4/) 包含 V4 的可编辑 HTML、CSS、JavaScript、目录数据、构建脚本、Logo 和场景素材。V4 的实测流程见[实测优化](原型V4/实测优化/)。
- [miniprogram](miniprogram/) 包含微信小程序工程和布局算法。用微信开发者工具导入仓库根目录。现有配置为测试 AppID，真机功能需要在有对应 AppID 的环境验证。

## 更新在线演示

修改 `photo-trial/index.html` 后推送到作品仓库的 `main` 分支。提交消息须省略 `[skip netlify]` 或 `[skip ci]`。Netlify 会自动发布 `photo-trial/`，首页和展示墙的 `/prototype/` 都会打开实景试摆版。保留 `photo-trial/index.html` 和 [netlify.toml](netlify.toml) 中的展示墙路由。

## 重新构建 V4 网页

在仓库根目录用 Node.js 22 或更新版本运行：

    node build.mjs

它会重建各阶段的单文件，更新根目录的 index.html，并生成「原型V4」中的实测优化版单文件与配套本地 AI 服务。GitHub Pages 从 main 分支发布根目录。修改完成后，把 V4 源码和构建出的 index.html 一起提交到 main。

线上直接体验内置效果演示。本地生成设置见[使用说明](<原型V4/实测优化版 使用说明.md>)。
