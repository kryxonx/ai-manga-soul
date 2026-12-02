# AI 漫剧主角灵魂测试

移动端优先的二次元互动番剧式测试：50 道情景题 → 内部四维计分 → 匹配 30 部 AI 漫剧主角 → 输出 SSR 角色卡。
纯前端实现，无后端依赖。

## 线上地址

**https://kryxonx.github.io/ai-manga-soul/**

GitHub 仓库：https://github.com/kryxonx/ai-manga-soul
Pages 从 `gh-pages` 分支根路径托管构建产物；`main` 分支保存源码。

## 视觉与交互

- **整体风格**：日系二次元 / 国漫番剧感。晚霞粉 + 天空蓝渐变背景、轻噪点、集中线、速度线、星芒特效、漫画描边（3px `#2b2b3a`）+ 硬阴影（4px 4px 0）。
- **字体**：标题 ZCOOL KuaiLe（站酷快乐体，Google Fonts），正文 Noto Sans SC。
- **首页**：开场画面式剪影 + 集中线、爆炸框标题、带呼吸浮动动画的「开始冒险」按钮。
- **答题页**：HP 条式进度 + LV 等级头像、漫画对话气泡（带尾巴指向下方）、技能卡选项（hover 速度线 + 变色 + 弹出动画）；点选后播放「决定！」确认特效再平滑进下一题，只保留「回上一话」按钮。
- **结果页**：SSR 角色卡 + 金色流光，放射集中线背景上的主角立绘，战斗力/智力/魅力/幸运属性条，漫画旁白框剧情简介，「保存海报 / 分享我的番剧 / 重新测试」按钮；四维依据折叠在「看看你是怎么被匹配的」。
- **角色形象**：30 位主角按人设参数化绘制卡通立绘（发型、发色、眼睛、表情、服装、配饰各不同），形象与剧集一一对应。例如《铁律之城》雷烈 = 寸头 + 疤痕 + 军装 + 严肃脸；《碎光收集者》许知遥 = 浅粉长发 + 发夹 + 温柔笑；海报卡沿用同一形象。
- **转场**：页面切换使用擦除式翻页动画；所有按钮有向下位移 + 阴影收缩的按压反馈。

## 技术栈

- Vite 5 + React 18 + TypeScript 5
- **Tailwind CSS 3**（主题色 / 字体 / 动画在 `tailwind.config.js`，漫画特效在 `src/styles/global.css` 的 `@layer components`）
- **组件集中在单个 `src/App.tsx`**：计分逻辑、三个页面组件、转场状态都在这一份文件里。
- **可变数据抽离到 `src/data/generated.ts`**：50 题、30 角色、30 组形象参数、全部类型定义。定时任务每周只重写这一个文件，组件代码不动。

## 本地开发

```bash
npm install
npm run dev
```

浏览器打开终端输出的地址（默认 http://localhost:5173）。
建议用 Chrome DevTools 切到手机视图（如 iPhone 13）预览。

## 生产构建

```bash
npm run build
```

产物在 `dist/`，纯静态文件，可直接丢到任意静态托管。当前产物：CSS 约 22KB（gzip 5.3KB）、JS 约 171KB（gzip 61KB）。

## 部署到 GitHub Pages

`vite.config.ts` 已设 `base: './'`（相对路径），**无需按仓库名改 base**：

1. 把 `dist/` 目录内容推送到仓库的 `gh-pages` 分支，或
2. Settings → Pages → Deploy from a branch → 选 `gh-pages` / root → 保存。
3. 打开 `https://<用户名>.github.io/<仓库名>/`。

> 用 Actions 自动部署可加 `peaceiris/actions-gh-pages` 步骤发布 `dist`。

## 计分与匹配规则

- 每题按**选项后括号里的字母**计分，不按 A/B 位置（第 2 题 A 标 N、B 标 S，选 A 给 N 加分）。
- 四维题数：EI 12、SN 14、TF 12、JP 12。
- 平局取维度第一个字母（E / S / T / J）。
- 结果按 4 字母类型从 30 部主角库中精确匹配，同类型多部时取第一部为「觉醒主角」，其余展示为「同类型的其他主角」。
- 属性条（战斗力/智力/魅力/幸运）由四维分差映射而来，是展示性数值，非科学测量。

## 文件结构

```
index.html              Google Fonts 引入 + 移动端 viewport
tailwind.config.js      二次元主题色 / 字体 / 动画
postcss.config.js       Tailwind + autoprefixer
src/
├─ App.tsx              ★ 组件与计分：三页面 + 转场 + 四维计分
├─ main.tsx             入口
├─ data/
│  └─ generated.ts      ★ 可变数据：50 题 + 30 角色 + 30 组形象参数 + 类型定义（每周自动更新）
└─ styles/global.css    Tailwind 指令 + 漫画特效（集中线/速度线/气泡/翻页/按压）
scripts/
├─ deploy.py            把 dist 部署到 gh-pages 分支
├─ validate_data.py     校验题库/角色库/形象参数结构
└─ sync_source.py       同步源码到 main 分支
```

> `src/types.ts`、`src/utils/`、`src/components/` 为重构前的模块，已被 App.tsx 取代，仅作历史保留，不参与构建。

## 每周自动更新

已配置定时任务：**每周一 09:00** 自动执行。流程为：

1. 搜索红果 / 短剧百科漫剧热播榜前 50 部
2. 从中挑 30 部生成角色库（覆盖 16 型）+ 对应卡通形象参数
3. 微调 5-8 道情景题以贴合当周热门题材（计分字母位置不变）
4. 结构校验 → 构建 → 部署到 gh-pages → 线上验证
5. 摘要写入 `UPDATE_LOG.md`

任何一步失败都会自动回滚数据文件，不会留下半成品。数据源搜不到时沿用上期数据并如实记录。

手动触发同样流程：直接对 WorkBuddy 说「跑一次漫剧测试每周更新」即可。数据来源为第三方榜单快照，热度值非平台官方口径，仅供参考。

## 常见坑

1. **中文字体加载慢**：ZCOOL KuaiLe 走 Google Fonts，国内网络可能偏慢；已配 Noto Sans SC / 系统字体回退，不影响功能。若要离线可用，把字体文件下载到本地并用 `@font-face` 引入。
2. **iOS 地址栏遮挡**：页面使用 `100dvh`；旧版 iOS 仍可能有轻微遮挡，可改固定高度 + `overflow-y: auto`。
3. **GitHub Pages 白屏**：确认 `base: './'`，且 `dist/index.html` 里资源路径为 `./assets/...`。
4. **类型全一样**：检查 `answers` 是否按题目顺序填充，以及第 2 题这类 A/B 与字母倒序的题是否按括号字母计分。
