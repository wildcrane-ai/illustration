<h1 align="center">WildCrane Illustration Skill</h1>

<p align="center">
  <strong>开源的通用多模式配图 Agent Skill。</strong><br>
  帮助 AI Agent 根据上下文选择最合适的配图方式——软件截图、真实照片、Meme 二创、AI 艺术、数据图表、终端/代码/对话卡片、引文卡片或编程图文合成——内置参考图驱动的视觉定调、零依赖 TSX 框组件与多后端图片压缩。
</p>

<p align="center">
  <a href="README.md">English</a> · 简体中文
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#模式矩阵与可叠加组件">模式与组件</a> ·
  <a href="#参考图驱动视觉定调">视觉定调</a> ·
  <a href="#示例效果">示例效果</a> ·
  <a href="#内置图片压缩">图片压缩</a> ·
  <a href="#开源协议">开源协议</a>
</p>

---

## 快速开始

支持**所有兼容 Agent Skills 规范的 AI Agent** —— 包括 Claude Code、Codex、Cursor、Windsurf、Antigravity、OpenCode、Claude Cowork、OpenClaw 等。

通过 Skills CLI 一键安装：

```sh
npx skills add wildcrane-ai/illustration
```

安装后即可直接向 Agent 发出配图指令，例如：

> 使用 `illustration` skill 为这篇技术博客制作 3 张风格统一的 WebP 配图：架构对比图、延迟与 Token 基准柱状图，以及一张精简终端执行日志卡片。

---

## 为什么做这个 Skill

自由发挥的配图提示词往往掉进两个坑：纯 AI 生图容易画错架构归属和产品界面，而无约束的代码画图又容易坍缩成「米色底 + 圆角白卡片 + 塞满小字」的模板味。

`illustration` 用四条简洁原则解决这两个问题：

- **上下文驱动的多模式路由**：按题材与素材条件从 8 种基础模式与 2 类可叠加组件中选择最合适的方式，而不是把所有配图硬塞进同一种工具。
- **参考图优先（Reference-First）**：动笔前先锚定真实高审美参考（项目已有配图、精选风格库或公开编辑标杆），提炼网格、字体、60/30/10 配色、质感线条与视觉焦点 5 项基因，告别 AI 卡片味。
- **结构准确与低信息密度**：一图一意，绘制前逐项核对实体归属、箭头方向与数据比例，图内标签控制在 1–3 个词，在阅读宽度下也能一眼扫懂。
- **自包含且可跨环境复用**：内置零依赖 TSX 设备/窗口/终端/X 帖子框组件、环境自适应的生图与渲染回退链，以及内置多后端图片压缩脚本。

---

## 模式矩阵与可叠加组件

### 8 种基础模式

| 适用场景 | 模式 | 详细指南 |
| --- | --- | --- |
| 真实产品界面（有源码或无源码） | **软件截图（Software screenshot）** | [capture-and-composites.md](skills/illustration/references/capture-and-composites.md#software-screenshot) |
| 真实人物、场景、硬件或活动 | **真实照片（Real photo）** | [capture-and-composites.md](skills/illustration/references/capture-and-composites.md#real-photo) |
| 社区共鸣、幽默反转与梗图表达 | **Meme 二创（Meme remix）** | [ai-and-memes.md](skills/illustration/references/ai-and-memes.md#meme-remix) |
| 社论封面、概念隐喻或氛围艺术 | **创意艺术（Creative art）** | [ai-and-memes.md](skills/illustration/references/ai-and-memes.md#creative-art) |
| 量化指标、趋势变化或性能基准 | **数据图表（Data chart）** | [code-visuals.md](skills/illustration/references/code-visuals.md#data-chart) |
| CLI 日志、代码 Diff 或 Prompt/对话记录 | **终端 / 代码 / 对话卡片（Snippet）** | [code-visuals.md](skills/illustration/references/code-visuals.md#terminal-code-and-chat-snippet) |
| 论文段落、X 帖子或文档高亮摘录 | **引文与证据摘录（Quote & excerpt）** | [code-visuals.md](skills/illustration/references/code-visuals.md#quote-and-evidence-excerpt) |
| 结合文案、图像、排版与 2D/3D 示意的幻灯片式构图 | **图形合成（Graphic composition）** *（默认回退）* | [code-visuals.md](skills/illustration/references/code-visuals.md#graphic-composition) |

### 2 类可叠加组件（Add-ons）

按需叠加到任意基础模式上：

- **标注与对比合成（Callouts & before/after）**：在真实截图、照片或编程图上叠加清晰的矢量序号徽章、箭头、高亮框、局部放大镜或左右前后对比层（[capture-and-composites.md](skills/illustration/references/capture-and-composites.md#callouts-and-before-after-add-on)）。
- **零依赖 TSX 框组件**（`skills/illustration/assets/frames/`）：纯内联样式、无 Hook 依赖，无需 Tailwind 或额外运行库即可离线渲染：
  - [`DeviceFrames.tsx`](skills/illustration/assets/frames/DeviceFrames.tsx) — `MacBookProFrame`、`IPadProFrame`、`IPhone16ProFrame`、`ScaledScreen`
  - [`MacWindowFrame.tsx`](skills/illustration/assets/frames/MacWindowFrame.tsx) — 响应式 macOS 应用/浏览器窗口外框（浅色/深色）
  - [`TerminalFrame.tsx`](skills/illustration/assets/frames/TerminalFrame.tsx) — 清晰的终端命令与高亮日志外框
  - [`XPostCard.tsx`](skills/illustration/assets/frames/XPostCard.tsx) — 还原 X / Twitter 排版规范的引文证据卡片

---

## 参考图驱动视觉定调

动笔前按 [visual-direction.md](skills/illustration/references/visual-direction.md) 锁定视觉系统：

1. 优先复用当前项目的已有配图或品牌页面，保持天然统一。
2. 其次检索精选风格库（如 [`wildcrane-ai/carousel-styles`](https://github.com/wildcrane-ai/carousel-styles) 或 `akb template search`），或按对应模式查阅 1–2 张高审美公开编辑标杆。
3. 提炼 5 项视觉基因并在同组配图间保持一致，导出后在目标阅读宽度下核验细节。

### 工具链自适应

- **AI 生图 / 改图**：优先调用宿主 Agent 或 MCP 原生生图能力；不可用时检测并使用 `akb tool image`；两者均不可用或失败时直接平滑回退到编程视觉（底图排字或图形合成）。
- **代码视觉渲染**：安装了 `akb` 时调用 `akb tool capture`，否则使用本地无头 Chromium / Playwright 渲染。

---

## 示例效果

以下 3 张示例图由本 Skill 为一篇「AI Agent 工具路由架构」技术博客生成，横跨 3 种不同模式并统一锚定同一套瑞士编辑网格与配色体系：

| 图形合成（Graphic composition） | 数据图表（Data chart） | 终端卡片（`TerminalFrame`） |
| --- | --- | --- |
| ![架构对比示例](examples/fig-01-architecture.webp) | ![基准测试图表](examples/fig-02-benchmark.webp) | ![终端执行日志](examples/fig-03-terminal.webp) |

---

## 内置图片压缩

`skills/illustration/scripts/compress-images.mjs` 会自动检测本地可用编码器（`sharp`、`cwebp`、ImageMagick、`ffmpeg`、Python Pillow、macOS `sips` 或 `uv-pillow`），将最终成图无损/高质量压缩为 WebP（或按需指定 JPG/PNG）：

```sh
node skills/illustration/scripts/compress-images.mjs fig-01.png fig-02.png
node skills/illustration/scripts/compress-images.mjs ./images --format webp --max-width 1600 --quality 85
```

---

## 目录结构

```text
skills/illustration/
├── SKILL.md                              # 模式路由表、可叠加组件与通用铁律
├── references/
│   ├── visual-direction.md               # 参考图优先的视觉定调流程
│   ├── capture-and-composites.md         # 软件截图、真实照片与标注对比合成
│   ├── code-visuals.md                   # 图形合成、数据图表、终端/代码卡片与引文摘录
│   └── ai-and-memes.md                   # 生图优先级与回退链、Meme 二创与创意艺术
├── assets/frames/
│   ├── DeviceFrames.tsx                  # MacBook Pro、iPad Pro、iPhone 16 Pro 与 ScaledScreen
│   ├── MacWindowFrame.tsx                # 响应式 macOS 窗口外框
│   ├── TerminalFrame.tsx                 # 终端命令与日志外框
│   └── XPostCard.tsx                     # X / Twitter 帖子卡片
└── scripts/
    └── compress-images.mjs               # 多后端 WebP/JPG/PNG 图片压缩脚本
```

---

## 在 WildCrane 中使用

本 Skill 已内置于 WildCrane 官方 **博客文章（`blog-post`）** 工作室中，将选题大纲、配图审阅与正文交付串成一条顺畅的工作流。访问 [wildcrane.ai](https://wildcrane.ai) 了解更多。

---

## 开源协议

[MIT License](LICENSE) © 2026 WildCrane
