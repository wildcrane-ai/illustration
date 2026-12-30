<h1 align="center">WildCrane Illustration Skill</h1>

<p align="center">
  <strong>开源的多模式配图 Agent Skill。</strong><br>
  按上下文在 11 种基础视觉模式、6 套可选风格配方与 2 类可叠加组件间精准路由，内置参考图驱动视觉定调、零依赖 TSX 设备/窗口框组件与多后端 WebP 压缩。
</p>

<p align="center">
  <a href="README.md">English</a> · 简体中文
</p>

<p align="center">
  <a href="#快速开始">快速开始</a> ·
  <a href="#11-种基础视觉模式">11 种模式</a> ·
  <a href="#风格配方">风格配方</a> ·
  <a href="#设备框与叠加组件">设备框与叠加</a> ·
  <a href="#核心机制">核心机制</a> ·
  <a href="#内置图片压缩">图片压缩</a> ·
  <a href="#开源协议">开源协议</a>
</p>

---

## 快速开始

支持**所有兼容 Agent Skills 规范的 AI Agent** —— Claude Code、Codex、Cursor、Windsurf、Antigravity、OpenCode、Claude Cowork、OpenClaw 等。

```sh
npx skills add wildcrane-ai/illustration
```

安装后即可直接向 Agent 下达配图指令：

> 使用 `illustration` skill 为这篇技术文章制作 3 张风格统一的 WebP 配图：手绘隐喻插图、基准数据柱状图，以及一张聚焦终端日志卡片。

---

## 11 种基础视觉模式

以下全部样图均由本 Skill 为 [WildCrane](https://wildcrane.ai) 实战制作——按媒介特性匹配画幅，经 `scripts/compress-images.mjs` 压缩为 WebP，并保留完整可编辑源文件。

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>1. 软件截图（Software screenshot）</strong> · <a href="skills/illustration/references/capture-and-composites.md#software-screenshot">指南</a><br>
      <sub>真实产品界面配 <code>MacBookProFrame</code>，杜绝 AI 伪造界面。</sub><br><br>
      <img src="examples/01-screenshot-macbook.webp" alt="基于真实组件渲染的 WildCrane 看板界面，套用 MacBookProFrame 设备框" />
    </td>
    <td width="50%" valign="top">
      <strong>2. 真实照片（Real photo）</strong> · <a href="skills/illustration/references/capture-and-composites.md#real-photo">指南</a><br>
      <sub>合规开源实拍图，统一裁切调色并配清晰大字标题栏。</sub><br><br>
      <img src="examples/02-real-photo.webp" alt="极简黑白工作室桌面实拍图，配醒目 WildCrane 标题条" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>3. Meme 二创（Meme remix）</strong> · <a href="skills/illustration/references/ai-and-memes.md#meme-remix">指南</a><br>
      <sub>基于真实经典梗图模板，叠加清晰排版文案。</sub><br><br>
      <img src="examples/03-meme-remix.webp" alt="Drake 经典梗图二创：对比终端盲审千行 AI Diff 与审阅 WildCrane 可视化 Preview" />
    </td>
    <td width="50%" valign="top">
      <strong>4. AI 创意艺术（Creative art）</strong> · <a href="skills/illustration/references/ai-and-memes.md#creative-art">指南</a><br>
      <sub>专用于编辑风封面与氛围表达，充裕留白、避免图内小字。</sub><br><br>
      <img src="examples/04-creative-art.webp" alt="深炭黑棉纸底上的象牙白折纸鹤与朱砂橙冠羽，滑翔于三层半透明蓝图硫酸纸上方" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>5. 手绘隐喻与视觉笔记（Editorial doodle &amp; sketchnote）</strong> · <a href="skills/illustration/references/ai-and-memes.md#editorial-doodle-and-sketchnote">指南</a><br>
      <sub>纯白底手绘黑线演绎概念动作，大留白配少量彩色手写批注。</sub><br><br>
      <img src="examples/13-editorial-doodle.webp" alt="纯白底手绘墨线隐喻插图：极简人物拉下 Preview 制动杆拦截传送带上的混乱代码块，配朱砂橙手写批注" />
    </td>
    <td width="50%" valign="top">
      <strong>6. 多格知识漫画（Comic strip）</strong> · <a href="skills/illustration/references/ai-and-memes.md#comic-strip">指南</a><br>
      <sub>2–4 格紧凑叙事，锁定统一角色与清晰分格节奏，配利落文字排版。</sub><br><br>
      <img src="examples/14-comic-strip.webp" alt="三格编辑风漫画：对比被 900 行 Diff 纸带淹没与轻松确认可视化 Preview" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>7. 纯代码矢量插画（Vector spot illustration）</strong> · <a href="skills/illustration/references/code-visuals.md#vector-spot-illustration">指南</a><br>
      <sub>手写可编辑 SVG 概念插画，零生图 API 依赖、任意缩放锐利。</sub><br><br>
      <img src="examples/15-vector-spot.webp" alt="纯代码绘制的一笔画折纸鹤与错位 Risograph 色块矢量插画" />
    </td>
    <td width="50%" valign="top">
      <strong>8. 数据图表（Data chart）</strong> · <a href="skills/illustration/references/code-visuals.md#data-chart">指南</a><br>
      <sub>代码精确绘制的零基线图表，展示官方 <code>STUDIO.md</code> 真实行数。</sub><br><br>
      <img src="examples/05-data-chart.webp" alt="WildCrane 10 个官方工作室 STUDIO.md 真实行数的零基线横向柱状图" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>9. 终端、代码与对话片段</strong> · <a href="skills/illustration/references/code-visuals.md#terminal-code-and-chat-snippet">指南</a><br>
      <sub>使用 <code>TerminalFrame</code> 与非对称编辑分栏，高亮关键执行行。</sub><br><br>
      <img src="examples/06-terminal-frame.webp" alt="瑞士非对称分栏排版，右侧为深色 TerminalFrame 展示 Skill 安装与 WebP 压缩日志" />
    </td>
    <td width="50%" valign="top">
      <strong>10. 引文与证据摘录</strong> · <a href="skills/illustration/references/code-visuals.md#quote-and-evidence-excerpt">指南</a><br>
      <sub>还原真实 X 详情页布局，按卡片自然比例紧贴裁切、无多余外框背景。</sub><br><br>
      <img src="examples/07-x-post-card.webp" alt="使用真实 X 详情布局 XPostCard 呈现的 WildCrane 核心主张摘录卡片" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>11. 综合图形排版</strong><em>（默认兜底）</em> · <a href="skills/illustration/references/code-visuals.md#graphic-composition">指南</a><br>
      <sub>通透的编辑风架构图与 2D/3D 信息排版，1–3 词短标签。</sub><br><br>
      <img src="examples/08-graphic-composition.webp" alt="瑞士编辑风架构对比图：无约束 Agent 循环对比 WildCrane Studio 阶段性可视化预审" />
    </td>
    <td width="50%" valign="middle">
      <strong>Mode &times; Style 风格配方</strong> · <a href="skills/illustration/references/styles.md">styles.md</a><br><br>
      <sub>主模式表严格按表达形态正交；同系列配图可按需叠加下方 <a href="#风格配方">风格配方</a> 锁定底色、线条与色板，无需膨胀主路由表。</sub>
    </td>
  </tr>
</table>

---

## 风格配方

内置于 [`skills/illustration/references/styles.md`](skills/illustration/references/styles.md) 的 6 套轻量画风 token，可在缺少外部品牌参考时与任意模式组合使用：

| 风格配方 | 视觉基因（底色、线条、色板与质感） | 推荐搭配模式 |
| --- | --- | --- |
| **手绘黑线批注**（Ink doodle & red-pen notes） | 纯白底 `#FFFFFF`、有机微抖黑墨线、主体占 40%–60%、少量朱红/钴蓝手写批注 | 手绘隐喻与视觉笔记、多格知识漫画 |
| **Notion 极简线稿**（Notion minimal linework） | 干净纯白或暖白底、均匀单色黑线配平涂中性色与一处克制强调色 | 手绘隐喻与视觉笔记、纯代码矢量插画 |
| **工程蓝图**（Engineering blueprint） | `#FAF8F5` 网格纸或深海蓝底、建筑级细线、钴蓝/白制图墨线与等宽标注 | 综合图形排版、纯代码矢量插画 |
| **白板草图**（Whiteboard sketch） | 哑光白板、马克笔或 Rough.js 笔触、低透明度荧光色块与自由箭头 | 综合图形排版、手绘隐喻与视觉笔记 |
| **一笔画与 Riso 印刷**（One-line & Risograph） | 连续等宽矢量线稿叠印轻微错位的平涂 Risograph 色块与纸纹颗粒 | 纯代码矢量插画、AI 创意艺术 |
| **暗黑技术双色**（Dark technical duotone） | 曜石黑 `#0B0D12` 底、`1px` 结构细线、银灰文字配一处高亮强调色 | 综合图形排版、纯代码矢量插画、终端代码 |

---

## 设备框与叠加组件

内置零依赖 TSX 框组件（`skills/illustration/assets/frames/`）与矢量标注能力，仅在能显著提升理解时按需叠加。`MacBookProFrame`、`TerminalFrame` 与 `XPostCard` 已见上方模式 1、9、10，其余框架与叠加示例如下：

<table>
  <tr>
    <td width="50%" valign="top">
      <strong><code>IPhone16ProFrame</code></strong> · <a href="skills/illustration/assets/frames/DeviceFrames.tsx">DeviceFrames.tsx</a><br>
      <sub>钛金属边框、灵动岛与状态栏，承接真实 WildCrane 移动端界面。</sub><br><br>
      <img src="examples/09-iphone-frame.webp" alt="深色舞台上套用 IPhone16ProFrame 展示 WildCrane 移动端 Preview 审阅界面" />
    </td>
    <td width="50%" valign="top">
      <strong><code>IPadProFrame</code> &amp; <code>IPadMiniFrame</code></strong> · <a href="skills/illustration/assets/frames/DeviceFrames.tsx">DeviceFrames.tsx</a><br>
      <sub>M4 iPad Pro（11&quot;/13&quot;）超窄边硬件框与紧凑 iPad mini 框，支持横竖屏。</sub><br><br>
      <img src="examples/10-ipad-frame.webp" alt="横屏 M4 IPadProFrame 展示 WildCrane 3D 模型预览与实时对话审阅面板" />
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong><code>MacWindowFrame</code></strong> · <a href="skills/illustration/assets/frames/MacWindowFrame.tsx">MacWindowFrame.tsx</a><br>
      <sub>还原 macOS 浅/深色应用与浏览器窗口质感，边角利落无重影。</sub><br><br>
      <img src="examples/11-mac-window-frame.webp" alt="浅色 MacWindowFrame 承接 WildCrane STUDIO.md 原生预览界面与右侧要点栏" />
    </td>
    <td width="50%" valign="top">
      <strong>标注与前后对比叠加</strong> · <a href="skills/illustration/references/capture-and-composites.md#callouts-and-beforeafter-add-on">指南</a><br>
      <sub>在真实截图上方叠加互不遮挡的 SVG 精准聚焦框与编号标注。</sub><br><br>
      <img src="examples/12-callouts-overlay.webp" alt="在 WildCrane 真实预览与对话审阅界面上叠加 3 处互不遮挡的朱砂橙编号标注" />
    </td>
  </tr>
</table>

| 组件文件 | 导出组件 | 典型搭配场景 |
| --- | --- | --- |
| [`DeviceFrames.tsx`](skills/illustration/assets/frames/DeviceFrames.tsx) | `MacBookProFrame`、`IPadProFrame`、`IPadMiniFrame`、`IPhone16ProFrame`、`ScaledScreen` | 产品界面截图、多端演示 |
| [`MacWindowFrame.tsx`](skills/illustration/assets/frames/MacWindowFrame.tsx) | `MacWindowFrame` | Web 控制台、代码 Diff、对话卡片、`STUDIO.md` 预览 |
| [`TerminalFrame.tsx`](skills/illustration/assets/frames/TerminalFrame.tsx) | `TerminalFrame`、`TerminalLine` | CLI 安装命令、运行轨迹、压测日志 |
| [`XPostCard.tsx`](skills/illustration/assets/frames/XPostCard.tsx) | `XPostCard`、`XMediaItem`、`XQuotedPost`、`XPostMetrics` | 1:1 X / Twitter 详情与信息流卡片（含引用与 1–4 格多图/视频） |

---

## 核心机制

- **参考图优先（Reference-First）**（[`visual-direction.md`](skills/illustration/references/visual-direction.md)）：优先复用项目既有视觉、精选风格库（`akb template search`、[`wildcrane-ai/carousel-styles`](https://github.com/wildcrane-ai/carousel-styles)）、内置 [`styles.md`](skills/illustration/references/styles.md) 风格配方或公开高审美编辑标杆，锁定网格、字体、60/30/10 配色、线条质感与视觉焦点 5 项基因，彻底摆脱“圆角白卡片”模板味。
- **结构准确、删小字与社媒友好**：一图一意、核对每个实体与数据比例，拒绝蚂蚁小字（要么清晰大字，要么不放字），面向社媒配图避免显式域名/外链，并在成品旁保留可编辑源文件。
- **环境自适应工具链**：
  - **AI 生图回退链**：优先使用宿主 Agent 原生或 MCP 生图能力，其次回退 `akb tool image`，均不可用时优雅降级为编程化 HTML/SVG/TSX 视觉。
  - **代码渲染**：安装 WildCrane CLI 时离线调用 `akb tool capture`，否则回退本地无头 Chromium / Playwright。

---

## 内置图片压缩

`skills/illustration/scripts/compress-images.mjs` 自动检测本机可用后端（`sharp`、`cwebp`、ImageMagick、`ffmpeg`、Python Pillow、macOS `sips` 或 `uv-pillow`），将静态输出压缩为 WebP（或 JPG/PNG）：

```sh
node skills/illustration/scripts/compress-images.mjs fig-01.png fig-02.png
node skills/illustration/scripts/compress-images.mjs ./images --out ./webp --format webp --max-width 1200 --quality 86
```

---

## 仓库结构

```text
skills/illustration/
├── SKILL.md                              # 模式路由表、叠加组件与核心铁律
├── references/
│   ├── visual-direction.md               # 参考图驱动视觉定调流程
│   ├── styles.md                         # 可选 Mode × Style 轻量风格配方
│   ├── capture-and-composites.md         # 软件截图、真实照片与标注叠加
│   ├── code-visuals.md                   # 综合图形、矢量插画、数据图表、终端与引文卡片
│   └── ai-and-memes.md                   # 生图回退链、Meme、AI 艺术、手绘隐喻与多格漫画
├── assets/frames/
│   ├── DeviceFrames.tsx                  # MacBook Pro、iPad Pro、iPad mini、iPhone 16 Pro 与 ScaledScreen
│   ├── MacWindowFrame.tsx                # 响应式 macOS 应用/浏览器窗口框
│   ├── TerminalFrame.tsx                 # 终端命令与日志框
│   └── XPostCard.tsx                     # X / Twitter 帖子卡片
└── scripts/
    └── compress-images.mjs               # 多后端 WebP/JPG/PNG 图片压缩脚本
```

---

## 在 WildCrane 中使用

本 Skill 已内置于 WildCrane 官方 **博客文章（`blog-post`）** 与 **软件开发（`coding`）** 工作室，覆盖文章配图与界面设计预审。了解更多请访问 [wildcrane.ai](https://wildcrane.ai)。

<sub>素材署名：样图 02 摄影作者 Nadir Balcikli（Unsplash / CC0）；样图 03 梗图底板源自 Imgflip（Drake Hotline Bling）。</sub>

## 开源协议

[MIT License](LICENSE) © 2026 WildCrane
