<h1 align="center">
  <img src="apps/web/public/cinePilotIcon.png" width="51" align="absmiddle" alt=""> CinePilot
</h1>

<p align="center">AIGC 漫剧工作台。逐镜改稿，保留定稿画面，从剧本和分镜做到成片。</p>

<p align="center">
  <a href="https://bailu-04.github.io/#case-cinepilot"><img src="docs/readme/tryCase.svg" alt="试改一句字幕，打开作品集交互演示" width="134"></a>&nbsp;
  <a href="https://bailu-04.github.io/CinePilot/"><img src="docs/readme/openProject.svg" alt="实机界面" width="110"></a>
</p>

<p align="center"><strong><a href="https://github.com/BAILU-04/CinePilot/releases/download/v0.1.1/CinePilot-0.1.1-macOS-arm64.dmg" title="CinePilot 0.1.1 · Apple 芯片 · macOS 14+ · 未公证">下载 Mac 版 ↓</a></strong> · <a href="#创作流程">创作流程</a> · <a href="#工作台">工作台</a> · <a href="docs/verification.md">验证记录</a> · <a href="#本地运行">本地运行</a></p>

## 只改字幕，能保留定稿画面吗？

<a href="https://bailu-04.github.io/#case-cinepilot"><img align="right" width="36%" src="https://raw.githubusercontent.com/BAILU-04/BAILU-04/dba172decfb794a51b8f35b17a747550238a8a55/assets/demos/cinepilot.gif" alt="CinePilot · 修改《海岸列车》第一镜的字幕，连播四镜，查看读速并导出 SRT。"></a>

<sub><strong>柴佳丽</strong>　/　AI 产品经理</sub>

**编导的顾虑**　画面已经定稿，编导只想缩短一句字幕。重新生成视频既要付费，又可能改变人物动作，让前后两镜接不上。

**为什么先做局部改稿**　我负责首版规划、改稿规则和交付验收。一个镜头出错就可能耽误交片。我把单镜试做和局部修改排在多人协作之前，让编导只重做受影响的部分。

**样片实测**　5 秒样片《午后的窗边》沿用原视频改字幕，<strong>没有新增图片或视频生成任务</strong>。导出的 1080p MP4 通过全片解码和播放检查。

**字幕交付**　剪辑师要 SRT，网页播放器要 WebVTT。我让两种文件共用已保存的时间轴。编导能看到哪一镜字幕最密，遇到无效或重叠的时间段，先定位问题再导出。切换镜头时，未保存的草稿仍可找回。

**[打开《海岸列车》交互演示 →](https://bailu-04.github.io/#case-cinepilot)**

<br clear="all">

<p align="center">
  <picture>
    <source media="(max-width: 600px)" srcset="docs/readme/subtitleTrackMobile.svg">
    <img src="docs/readme/subtitleTrack.svg" width="100%" alt="《午后的窗边》原视频全长 5 秒，字幕从 0.5 秒显示至第 4 秒。">
  </picture>
</p>

### 一次修改会影响哪些素材？

我把剧本、分镜和素材的关系放到节点画布上，让编导先试做一镜，确认风格再批量生成。到了改稿环节，先判断哪些内容会受影响，再决定是否调用模型。

| 编导提出的修改 | 我设计的处理方式 | 验收时看什么 |
| --- | --- | --- |
| “这句旁白再短一点。” | 只改对应镜头的字幕，复用原视频 | 对照素材路径和生成记录，确认画面没换 |
| “把橘猫换成白猫。” | 用原图生成新候选，保留已采用版本 | 对比毛色、姿势和构图，由编导决定是否替换 |
| “刚才那一镜卡住了。” | 结果不明时先核对原任务，再决定是否补做 | 检查是否重复提交，其他已完成的镜头能否保留 |

<details>
<summary><strong>异常处理与下一轮评测</strong></summary>

**什么时候可以重试？** 《午后的窗边》改字幕时，工具第一次没通过参数校验，助手修正参数后才成功。这次可以直接修正输入。如果生成请求已经发给供应商却没有收到结果，贸然重试就可能重复计费。后者还需要真实断连测试。[查看这次导出的完整记录](docs/verification.md)

**接下来怎么衡量返工成本**　我会用同一组分镜对比两种改稿流程，记录人工修改用时、素材可用率和每个合格镜头的生成成本。单镜样片只验证了素材复用，实际节省的费用还需要供应商账单核对。

</details>

> **动手验证**　在《海岸列车》交互演示里，分别修改两镜字幕，再撤销第一镜。检查第二镜的修改是否保留，四镜画面和时长是否不变。练习可以下载四镜字幕文件。1080p 视频的导出实测使用上面的白猫样片。

## 创作流程

![CinePilot 创作首页](docs/images/home.png)

CinePilot 是面向漫剧与短片制作的 AI Video Agent Demo。创作者可以从图片、短片、故事简报、空白画布或已有素材开始，用自然语言和可视化编辑调整作品。

本项目是面向爱奇艺漫剧创作场景的个人研究与产品作品，用于展示需求分析、工作流设计和产品验证。场景名称不表示爱奇艺官方合作、委托或验收。

1. **选择入口**　输入图片、视频或故事要求。首页识别任务类型，也支持手动选择。需求还不清楚时，可以先和助手讨论。
2. **确认任务**　生成图片或视频前先核对模型与参数。制作漫剧时，先检查简报、剧本、角色和分镜。
3. **组织素材**　添加文字、图片和视频节点，连接输入，查看模型与生成参数后提交任务。
4. **逐镜审片**　对比候选版本，只替换需要重做的镜头。
5. **剪辑并导出**　排列镜头、裁剪片段、编辑字幕和配乐，预览后导出 MP4。

收费模型调用需要自行配置供应商账号。创建空白项目、整理节点和编辑已有素材不需要先提交生成任务。

## 工作台

<table>
  <tr>
    <td width="50%" valign="top"><strong>节点画布与素材引用</strong><br><br><a href="docs/images/canvas.png"><img src="docs/images/canvas.png" width="100%" alt="节点画布与素材引用"></a></td>
    <td width="50%" valign="top"><strong>时间轴、字幕与导演助手</strong><br><br><a href="docs/images/editor.png"><img src="docs/images/editor.png" width="100%" alt="时间轴、字幕与导演助手"></a></td>
  </tr>
</table>

网页与桌面共用首页、创作画布、导演助手和时间轴组件。桌面保留原生文件选择与保存入口。上图为实际界面截图，剪辑示例使用已生成的咖啡片段。

## 当前能力与边界

<details>
<summary><strong>查看 10 个模块的实现情况</strong></summary>

| 模块 | 当前实现 |
| --- | --- |
| 首页创作入口 | 明确图片或视频要求直接准备并提交对应任务；讨论、漫剧策划、空白画布和素材剪辑使用各自流程 |
| 创作简报与策划 | 单框输入想法或导入剧本 → AI 整理待确认简报 → 人工确认角色与约束 → 结构化剧本、角色、场景与分镜 |
| 节点画布 | 文字、图片、视频节点，连接、移动、编辑、撤销重做和本地保存；结果就地预览、下载、继续改图与图生视频，使用原生 @ 引用 |
| 模板库 | 10 个工作流预设，可编辑项目名、画面描述和视频动作，并主动带入首页想法；创建独立节点项目 |
| 导演 Agent | 读取项目与画布，通过工具调用准备节点及执行受支持的编辑操作；生成与制作门禁由后端校验 |
| 局部改稿 | 镜头锁定、字段级修改、素材复用及受影响内容的复查状态 |
| 版本与候选 | 新候选与已采用版本分离；显式采用、版本历史和撤销 |
| 模型接入 | DeepSeek 文字模型、OpenAI 图片接口、火山方舟视频接口；权限与可用模型取决于用户配置 |
| 异步任务 | 提交、查询、结果保存、状态展示及待核对保护；远端异常恢复尚需扩大实测 |
| 剪辑与导出 | 时间轴、裁剪、拆分、排序、字幕、已有音频与 BGM；FFmpeg 导出 H.264 MP4 |

</details>

**已验证的范围**　2026-11-02 的单镜实测覆盖从生成橘猫、改成白猫，到生成 5 秒视频、改字幕、加配乐和导出下载。另有制作条件、候选采用、模板自定义、画布 @ 引用、创建重放和非法图片拒绝的检查。[核对验证记录](docs/verification.md)

**已知限制**　完整的“两角色、六镜头、30 秒、有对白”漫剧尚未完成验收；跨镜角色一致性仍需实测，自动角色配音尚未接通。模板库已接通项目创建与画布编辑，封面为独立制作的 AI 风格示意图，尚未逐模板验证真实生成质量。现有单镜导出验收覆盖 720p 与 1080p。跨项目角色资产复用尚未贯通；区域重绘、逐句字幕与音频波形编辑未完成。当前交付用于本地单用户使用，未提供公开多用户 SaaS 的部署保障。

<details>
<summary><strong>创作框、素材导入与简报确认</strong></summary>

## 从想法开始

首页使用黑色点阵背景和单一创作框。点击加号可导入 TXT / Markdown 剧本，或添加一张不超过 8 MB、3200 万像素的 PNG / JPEG / WebP 参考图。风格、画幅、时长和文字模型在框内设置。

灵感创作会将明确的图片、视频要求分流，提交前展示模型、画幅和任务数量。当前单镜视频支持 5 / 10 秒；无参考图时先生成首帧，用户确认后再生成视频。识别使用有限规则，用户可以手动切换任务类型。图片结果旁可继续改图或准备图生视频；新节点只继承所选参考图与当前要求，保留原图。

漫剧入口点击“开始策划”后，文字模型先整理简报。确认页将用户明确的设定与 AI 建议分开，角色和必须保留项由用户确认；“无特殊要求”需要主动选择。确认后才调用模型起草剧本并创建项目。参考图随项目保存，用于后续画面生成；简报阶段不识别图片内容。无人出镜的产品短片支持空角色列表，不必编造人物才能继续。

</details>

<details>
<summary><strong>模板选择、编辑与任务创建</strong></summary>

## 使用模板

在首页“最近项目”下方选择模板，查看制作步骤，填写本次项目名称、画面描述和视频动作。可主动点击“带入首页想法”追加内容；确认后点击“使用模板”。图片模板创建“创作描述 → 图片”两个节点；视频模板创建“创作描述 → 首帧 → 视频”三个节点。进入画布后，可修改提示词、参考图、模型和参数，确认后逐步生成。每次使用都会创建独立项目；同一次创建请求的网络重试不会重复建项目。

当前提供广告、剧情镜头、角色设定与场景分镜共 10 个预设。视频预设产出单个 5 秒镜头，六格分镜预设产出一张分镜图。它们不是完整自动成片工作流，创建本身不调用模型。封面与生成提示词说明见 [素材说明](apps/web/public/studioTemplates/assetNotes.txt)。

</details>

## 本地运行

**[下载 Mac 版 0.1.1（DMG）](https://github.com/BAILU-04/CinePilot/releases/download/v0.1.1/CinePilot-0.1.1-macOS-arm64.dmg)**　Apple 芯片 · macOS 14+ · [安装说明和 SHA-256 校验](https://github.com/BAILU-04/CinePilot/releases/tag/v0.1.1)

打开镜像，将 CinePilot 拖入「应用程序」。这是本地签名、未经 Apple 公证的预览版。初次安装默认使用当前用户的资源库保存数据。模型服务需自行配置，字幕编辑与导出可在本地完成。

准备 Bun 1.3.14 或兼容版本。媒体检查与导出需要系统可用的 FFmpeg、FFprobe；中文字幕需要中文字体。

```bash
git clone https://github.com/BAILU-04/CinePilot.git
cd CinePilot
bun install --frozen-lockfile
bun run build:server
TOONFLOW_SERVER_HOST=127.0.0.1 bun run start:server
```

打开 `http://127.0.0.1:3000`。以上环境变量写法适用于 macOS/Linux 终端。PowerShell 可先执行 `$env:TOONFLOW_SERVER_HOST="127.0.0.1"`，再运行启动命令。

首次启动后，在界面的“模型设置”中配置文字、图片和视频供应商。仓库不包含 API Key，不需要数据库初始化。项目、画布和素材保存在本地，配置位于数据目录的 `settings.json`，已被 Git 忽略。

详细开发命令、数据路径和桌面构建方式见 [开发说明](docs/development.md)。

## 技术结构

网页与桌面共用 Vue 工作台，服务端用 Bun 和 Express 管理任务，FFmpeg 负责成片导出。

<details>
<summary><strong>工作流架构、技术栈与源码目录</strong></summary>

```mermaid
flowchart LR
    A[创作简报 / 画布 / 聊天] --> B[Vue 工作台]
    B --> C[Bun + Express]
    C --> D[Agent 工具与制作规则]
    D --> E[文字模型 / 图片模型 / 视频模型]
    E --> F[结构化计划 / 异步任务 / 素材]
    F --> G[人工确认与审片]
    G --> H[时间轴与字幕音轨]
    H --> I[FFmpeg 导出]
    C <--> J[本地 JSON 与素材文件]
```

- **界面**：Vue 3、TypeScript、Vite、Pinia、Element Plus、Vue Flow。
- **服务与 Agent**：Bun、Express、Zod、pi-ai / pi-coding-agent。
- **桌面**：Electrobun。
- **媒体**：WebAV、FFmpeg、FFprobe。

| 代码位置 | 职责 |
| --- | --- |
| `apps/web/src/pages/studio/` | 创作首页与项目入口 |
| `apps/web/src/pages/workspace/panels/director/` | 画布、导演助手、分镜审片和时间轴 |
| `apps/server/src/agent/tools/director.ts` | 导演编辑工具 |
| `apps/server/src/utils/director/` | 策划、版本、制作规则、任务与媒体处理 |
| `apps/server/src/lib/directorTypes.ts` | 项目、镜头、版本与任务数据结构 |
| `packages/providers/src/media/` | 图片与视频供应商适配 |
| `apps/desktop/` | 桌面运行与原生文件能力 |

</details>

## 许可

源码按 [MIT License](LICENSE) 发布。所包含组件的版权、许可和参考来源见 [开源说明](docs/credits.md)。项目开发使用了 AI 编程辅助；仓库中的能力说明以当前代码及已记录的验证结果为准。

---

<p align="center"><a href="https://bailu-04.github.io/#works">柴佳丽的作品集</a> · <a href="https://bailu-04.github.io/#notes">设计笔记</a> · <a href="https://github.com/BAILU-04/MioBot#readme">下一个项目 · MioBot →</a></p>
