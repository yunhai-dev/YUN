---
title: 科技早报 2027-01-01
category: "科技, 科技早报"
excerpt: River AI 发布 2.66 万亿参数开放权重模型，同时 AI 数学研究、开源项目、安全隐私与 API 涨价引发关注。
lastEdited: 2027年1月1日
tags: [科技早报, 大模型, 开源生态, GitHub, AI安全, 隐私保护, 智能体, 模型定价]
imageUrl: 
---

## 概览

### AI 与机器学习

- [River AI 发布 2.66 万亿参数开放权重模型，4 人团队 60 天建成](#news-1)
- [AI 产出的数学连专家都感到陌生：黎曼假设成新战场](#news-2)
- [预印本称三种低成本模型在编码基准上超过 Claude Opus 5.5](#news-3)
- [vLLM-Router 引入智能体感知调度，缓解高缓存命中下的排队等待](#news-4)
- [专家质疑又一 Claude 生成假说：把生物学问题复杂化](#news-5)
- [仅改一个词，Pangram 判定从 100% AI 翻转为 100% 人类](#news-6)
### GitHub 热门项目

- [GitHub 热门项目 shannon：面向网页应用与 API 的 AI 渗透测试工具](#news-7)
- [OpenBMB 开源 MiniCPM-o 5.5 全双工全模态智能体模型](#news-8)
- [GitHub 热门项目：Go 语言 LLM 多智能体渗透测试框架](#news-9)
- [GitHub 热门项目：Rust 原生 UI 框架 Native Shell](#news-10)
- [9502 种语言串成一环，新 quine relay 规模超旧纪录 74 倍](#news-11)
- [GitHub 热门项目 Hatchet：可自托管的后台任务与 AI 智能体编排平台](#news-12)
### 开源生态

- [FSF 请求暂缓向 GNU 软件包安装 LLM 生成代码](#news-13)
- [开源浏览器 Chromium 的非官方 Android 构建上架 F-Droid](#news-14)
- [DBOS Transact：为 Python 工作流增加 Postgres 持久化](#news-15)
- [开源 Open Game Master 推出可自托管 D&D 服务器，AI 担任主持人](#news-16)
### 安全与隐私

- [Claude 桌面端被曝经隐蔽子域名向 Sift 明文发送聊天标题](#news-17)
- [Plaud披露AWS云存储未授权访问事件，部分客户录音与AI摘要受影响](#news-18)
- [逆向研究称 ChatGPT 桌面端两项隐私开关可被绕过](#news-19)
- [Anthropic 抵御黑客攻击，CEO 称明年把安全列为首要任务](#news-20)
### 产品与平台

- [Gemini Flash API 价格将自 1 月 1 日起翻倍](#news-21)
- [VectorRabbit：浏览器内把栅格图转为可编辑 SVG](#news-22)
### 科技行业动态

- [AI 项目关停潮：Character.ai 破产与多款产品停运](#news-23)
- [FAA获得Air Space Intelligence最多10%股份权证](#news-24)
---

## River AI 发布 2.66 万亿参数开放权重模型，4 人团队 60 天建成 {#news-1}

> **River AI** 发布开放权重基础模型 **River-1-Base**，总参数达 2.66 万亿，每 token 激活 52.8B 参数，并原生支持 100 万 token 上下文。

![River AI 发布 2.66 万亿参数开放权重模型，4 人团队 60 天建成](https://river.ai/assets/river-1-base-og.jpg?v=4)

该模型由一支 4 人团队在约 60 天内使用 **NVIDIA GB300** GPU 端到端构建，训练效率为 57% MFU。

River AI 称使用 15.42T tokens 训练，计算量为 4.88×10^24 FLOPs，每层设有 1,536 个专家，稀疏度为 50 倍。

在 2,304 块 GB300 上，模型持续 BF16 等效效率达到 57.3%（峰值 57.7%），24 小时稳态中位 goodput 为 97.7%。

River 表示其目标是在美国打造世界最佳开放权重模型，并使开放权重模型能与前沿专有模型竞争；权重可在 **Hugging Face** 下载。

上述性能对比数据由 River AI 自行披露，部分外部模型的训练 token 数未公开，相关估算基于假定的 500-TPP 预算。

[查看原文](https://river.ai/river-1-base)

---

## AI 产出的数学连专家都感到陌生：黎曼假设成新战场 {#news-2}

> 《纽约时报》报道 AI 被用于冲击数学难题，**OpenAI** 代理以“tensor geometry”方法处理黎曼假设；关于功劳归属与 AI 是否真正产生新想法的争论仍在。

![AI 产出的数学连专家都感到陌生：黎曼假设成新战场](https://techcrunch.com/wp-content/uploads/2021/10/GettyImages-1194975129.jpg?resize=1200,900)

《纽约时报》报道，**OpenAI** 今秋让其 AI 代理寻找数学与计算机科学突破，并以被称为“tensor geometry”的数学方法处理黎曼假设。

该方法源自 AI 处理计算机芯片内部逻辑电路问题的工作，随后被用于一个重大代数问题，最终应用于黎曼假设。

一名 **Anthropic** 研究员早三周宣布了使用 `Claude` 软件、走不同路线的证明，引发关于谁应获得功劳的口头争论；同日斯坦福研究员 Alessandro Masullo 的证明被一位教授指为完全未使用 AI。

牛津数论学家 James Maynard 表示这些系统开始建立真正的理论，并称相关数学对他而言完全陌生；UCLA 数学家 Terence Tao 将最新 AI 模型比作背下所有内容却未真正理解概念的聪明学生。

现就职于 Google 的 Gemini Notebook（原 NotebookLM）作家 Steven Johnson 认为多数想法是旧想法的重新组合，并以古腾堡从葡萄园和酿酒中借用螺旋压榨机为例。

[查看原文](https://techcrunch.com/2026/12/31/ai-is-coming-up-with-math-that-even-experts-find-strange/)

---

## 预印本称三种低成本模型在编码基准上超过 Claude Opus 5.5 {#news-3}

> 一份标注为预印本、未经同行评审的报告称，通过在开源编码代理 `Pi` 外围添加薄运行时层 `Pi Modulator`，在不训练权重、不调用更大模型的情况下，编码通过率提升约 20 个百分点。

![预印本称三种低成本模型在编码基准上超过 Claude Opus 5.5](https://pathguided.com/images/marketing/pages-og/report-workhorses.png?v=9addef455aff389f)

在 28 个任务的编码基准（1,258 次运行）中，`DeepSeek V4.1 Flash`（**DeepSeek Official**）的通过率从 77.4%（65/84）提升到 97.6%（82/84），提升 20.2 个百分点。

同一基准中，`Muse Ember 1.1`（**Meta**）从 67.9% 升至 94.0%，`Mistral 5 Flash` 从 79.8% 升至 94.0%，`DeepSeek V4.1 Flash`（Isoquant，美国零留存）从 70.2% 升至 92.9%。

作为参照的 `Claude Opus 5.5`（Stock Pi）通过率为 92.9%（78/84），成本 3.77 美元，时间 12.1 分钟。

在 14 个补丁（10 个有缺陷、4 个作为对照）的代码审查基准中，平均准确率提升 23.0 个百分点（95% CI 7.1 至 39.8）；报告称全部七条编码线路平均上升 18.5 个百分点（95% CI 12.4 至 25.0），其中 `Mistral 5 Flash` 与 `GPT-6 Luna` 的增益在 Holm 校正后不再显著。

作者为 Ryan Mahoney，报告日期为 2026 年 12 月 21 日，标注为预印本；部分成本与时间数据来自单独的每任务一次尝试的测试。

[查看原文](https://pathguided.com/reports/workhorses)

---

## vLLM-Router 引入智能体感知调度，缓解高缓存命中下的排队等待 {#news-4}

> **vLLM** 团队发文探讨一个问题：当前缀缓存命中率约为 95% 时，请求为何仍可能在队列中耗费近 20 秒。

![vLLM-Router 引入智能体感知调度，缓解高缓存命中下的排队等待](https://vllm.ai/blog-assets/figures/2026-12-28-vllm-router-agent-aware-scheduling/router-architecture.png)

团队在 16 张 **NVIDIA H20-3e** GPU、128 个并发会话、预填充与解码共置的条件下重放 `AgentX Full`，两种构建的前缀缓存命中率都约为 95%。

使用 `vLLM-Router` 0.1.15 时，请求在引擎队列的平均等待时间为 19.58 秒；实验性构建估计网关与引擎合计排队 14.14 秒，该数值为对实验版本的估计。

客户端平均提前 5.58 秒收到首个 token（15.65 秒对 21.23 秒），平均端到端延迟下降 1.71%（70.68 秒降至 69.47 秒），输出吞吐基本持平（+0.14%）。

文章指出，一次编码会话通常包含多次模型调用，首轮之后代理会把工具结果追加到上下文中再次调用模型；AgentX 256k 某会话第 40 轮的 131,264 个输入 token 中有 129,408 个与上一轮前缀匹配，重叠率 98.6%。

文中提到，每轮对长前缀反复分词会使 CPU 重复处理相同文本，在高并发下可能成为 CPU 瓶颈，推迟首个 token 并限制集群吞吐。

[查看原文](https://vllm.ai/blog/2026-12-28-vllm-router-agent-aware-scheduling)

---

## 专家质疑又一 Claude 生成假说：把生物学问题复杂化 {#news-5}

> 专家正在质疑又一个“Claude Conjecture”，即一项由 1 亿美元研究资助计划支持的 AI 生成假说。批评者称 Claude 忽略了生物学与空间约束。

![专家质疑又一 Claude 生成假说：把生物学问题复杂化](https://the-decoder.com/wp-content/uploads/2026/12/claude_critics_conjectures.png)

批评者称，**Claude** 忽略了生物学与空间约束，并借助一系列可疑的类比构建了高度推测性的论证。

这些批评引发了关于生成式 AI 在科学研究中更广泛应用的疑问。

相关批评来自未具名专家，该假说被描述为高度推测性，尚无确证结论。

[查看原文](https://the-decoder.com/claude-made-a-biology-problem-more-complicated-than-it-needed-to-be-critics-say/)

---

## 仅改一个词，Pangram 判定从 100% AI 翻转为 100% 人类 {#news-6}

> 有帖子显示，将文中一处 **Claude** 替换为 **Chrome** 后，AI 检测器 **Pangram** 的判定从 100% AI 变成 100% 人类。Pangram CEO **Max Spero** 称相关改进正在进行中。

![仅改一个词，Pangram 判定从 100% AI 翻转为 100% 人类](https://the-decoder.com/wp-content/uploads/2026/12/pangram_logo.png)

该案例显示，单个词的替换即可让 **Pangram** 的检测结论发生完全反转，从 100% AI 变为 100% 人类。

**Pangram** CEO **Max Spero** 表示，相关改进正在进行。

尽管改进正在进行，**Pangram** 对包括其自身团队在内的人而言仍是一个黑箱。原文未解释单个词为何会改变判定。

[查看原文](https://the-decoder.com/changing-one-word-flips-ai-detector-pangrams-verdict-from-100-percent-ai-to-fully-human/)

---

## GitHub 热门项目 shannon：面向网页应用与 API 的 AI 渗透测试工具 {#news-7}

> **KeygraphHQ/shannon** 登上 GitHub Trending，项目描述称其为面向网页应用和 API 的 AI 渗透测试工具。

该仓库使用 TypeScript 语言开发，星标数为 55,727，当日新增 178 星。

项目描述称其会分析源代码、识别攻击向量，并执行真实漏洞利用以在生产环境前证明漏洞。

[查看原文](https://github.com/KeygraphHQ/shannon)

---

## OpenBMB 开源 MiniCPM-o 5.5 全双工全模态智能体模型 {#news-8}

> **OpenBMB** 开源 **MiniCPM-o 5.5**，称其为全球首个可边思考、边行动的端到端原生全双工全模态智能体模型。

![OpenBMB 开源 MiniCPM-o 5.5 全双工全模态智能体模型](https://opengraph.githubassets.com/815b6dad6eb0d1ddfa31d38236adb17922fa47693fd8f32ada7c499509b829ff/OpenBMB/MiniCPM-o)

**OpenBMB** 于 2026-12-29 开源 **MiniCPM-o 5.5**，博客、模型权重和部署指南均已发布；此前 12-23 已发布 API。

该模型基于 **35B-A3B MoE** 架构，通过 **OmniAgent-Flow** 以时分复用（TDM）在同一条时间线上交错安排实时视频、音频、语音、推理与工具调用。

仓库列出成绩为 Omni-StreamingEval 76.6、FDB v1.5 86.4、FDB v3 60.0，并称优于 **Doubao-Seed-Realtime-1.0**、**GPT-Live-1** 和 **Gemini 4 Live**。

模型原生支持 **DuFlex**，可通过 **CPM-o Desktop** 与 **AgentBus** 协调后台模型及外部智能体执行或取消任务，并借助 **Lookahead Expert Scheduling 2.0** 在 M4 iPad 上本地实时运行。

“全球首个”、SOTA 排名及各基准对比分数均为项目方自述，未提供第三方验证，且文中 FDB v3 分数对比表述存在不一致。

[查看原文](https://github.com/OpenBMB/MiniCPM-o)

---

## GitHub 热门项目：Go 语言 LLM 多智能体渗透测试框架 {#news-9}

> **jiwoochris/artex-global** 登上 GitHub Trending，这是一个使用 Go 编写的 LLM 多智能体自主渗透测试框架。

仓库 **jiwoochris/artex-global** 目前星标数 7,053，当日新增 82 星。

项目描述称其为 ARTEX 的全球版，默认使用英语，可切换韩语、中文、西班牙语和日语。

其上游项目为 **Autumn-27/ARTEX**，采用 AGPL-3.0 许可证。

项目声明仅用于经授权的防御与检测用途，相关能力被描述为受限用途。

[查看原文](https://github.com/jiwoochris/artex-global)

---

## GitHub 热门项目：Rust 原生 UI 框架 Native Shell {#news-10}

> **longbridge/nsh** 登上 GitHub Trending，项目描述称 **Native Shell** 是一个用 Rust 构建的原生 UI 框架。

仓库 **longbridge/nsh** 目前星标数 6,109，当日新增 131 星。

该框架使用 Rust 构建，支持 iOS、Android、macOS、Windows、Linux 和 Web 平台。

[查看原文](https://github.com/longbridge/nsh)

---

## 9502 种语言串成一环，新 quine relay 规模超旧纪录 74 倍 {#news-11}

> 作者发布 **Blood Ouroboros**，把 9502 种编程语言串联进一个 13.29 MiB 的 Blood 文件，规模约为旧纪录的 74 倍。

![9502 种语言串成一环，新 quine relay 规模超旧纪录 74 倍](https://storage.ghost.io/c/06/e5/06e5d12b-0328-469d-a0d0-3a0f0ba34c46/content/images/2026/12/og-preview.png)

文章解释了 quine relay 的原理：A 语言程序运行时输出一个合法的 B 语言程序，依此类推，最后一个语言的程序再输出与最初 A 语言程序逐字节完全相同的代码，从而无限循环。

此前的世界纪录是 Yusuke Endoh 的 `mame/quine-relay`，串联了 128 种语言。

该程序严格通过 `stdout` 到 `stdin` 运行于离线的 `Wasmer 7.6.0` WebAssembly 沙箱中。

作者称，从 Esolangs、PLDB、Rosetta Code、GitHub 及语言目录中筛选了超过 52910 个候选语言，并采用严格准入规则，排除别名、标记或数据格式以及虚构的玩具名称。

作者还称，LLM 群体为全部 9502 种语言编写、适配、调试、优化并连接了可运行代码；相关可视化页面位于 `labs.ghuntley.com/art/quine`，源码位于 `github.com/ghuntley/blood-ouroboros`。

需要谨慎看待的是，“LLM 现已能编写世界上所有编程语言”等说法属于作者本人的自述性主张，该世界纪录性质的成果未经独立验证。

[查看原文](https://ghuntley.com/quine/)

---

## GitHub 热门项目 Hatchet：可自托管的后台任务与 AI 智能体编排平台 {#news-12}

> 开源项目 **hatchet-dev/hatchet** 面向大规模后台任务、AI 智能体与持久化工作流，支持云端服务与自托管两种使用方式。

![GitHub 热门项目 Hatchet：可自托管的后台任务与 AI 智能体编排平台](https://opengraph.githubassets.com/f243a170f9bafaddc263324908ca385cc45e0e52708d42a1b6d923d6e81e713e/hatchet-dev/hatchet)

Hatchet 是一个用于大规模编排后台任务、AI 智能体与持久化工作流的平台，支持用 **Python**、**TypeScript**、**Go** 和 **Ruby** 编写的应用。

项目提供排队、自动重试、持久性、实时监控、告警和日志记录等能力，强调正确性、可靠性、水平扩展性与可观测性。

其任务运行时与可观测性系统使用 **Postgres** 作为持久层，因此较易于自托管；用户也可直接使用 Hatchet Cloud 服务。

本地运行的最快方式是安装 `Hatchet CLI`（支持 MacOS、Linux 或 WSL），且本地需已安装 **Docker**。该仓库主要语言为 Go，提交历史为 4,196 次。

[查看原文](https://github.com/hatchet-dev/hatchet)

---

## FSF 请求暂缓向 GNU 软件包安装 LLM 生成代码 {#news-13}

> 自由软件基金会（FSF）正在研究 LLM 输出涉及的版权问题。在该基金会公布结论前，该文请求不要将 LLM 生成的代码安装或接受到 GNU 软件包中。

![FSF 请求暂缓向 GNU 软件包安装 LLM 生成代码](https://www.gnu.org/graphics/heckert_gnu.transp.small.png)

该文最初发布于 2026 年 5 月 21 日。**FSF** 正在研究由 LLM 生成的代码带来的版权问题，以确定在何种条件下可认为安装 LLM 输出足够安全。

文中指出，程序源码中若含 LLM 输出，可能使版权登记复杂化，甚至导致程序版权无效，因为 LLM 输出可能无法承载版权。

FSF 表示，若已安装此类代码，无需急于删除，但应完整保存生成记录（包括所用提示词），并避免让代码产生难以删除的依赖。

对于“将 copyleft 代码经 LLM 处理后即可产生不受原 copyleft 覆盖的等效代码”的说法，FSF 认为输出不太可能脱离输入代码所受的版权约束。

这些指引是暂定性的；文中承认，未来可能判定某些代码是安全的。

[查看原文](https://www.gnu.org/philosophy/tentative-no-llm-code.html)

---

## 开源浏览器 Chromium 的非官方 Android 构建上架 F-Droid {#news-14}

> **Chromium** 是 **Google Chrome** 所基于的开源浏览器项目，其面向 Android 的非官方构建已出现在 **F-Droid**，未经 Google 或 Chromium 项目认可或支持。

![开源浏览器 Chromium 的非官方 Android 构建上架 F-Droid](https://f-droid.org/repo/org.chromium.chrome.fdroid/en-US/icon_9dQ9ZD8dzbpA6nz0T2g0IacZWMNIC4FzX5xQ_91Fg24=.png)

F-Droid 使用 github.com/AcideFluorhydrique/chromium-fdroid 上的脚本从 Chromium 源代码构建该应用，问题应在该仓库报告，而非 Chromium 的缺陷跟踪系统。

该构建用 **microG** 替代 Google Play services，移除 Google Play Core、ML Kit 和 Impress，并将仍链接的 Google 库替换为空 stub。

它还跳过首次运行页面（服务条款和默认开启的使用统计选项），因此使用情况报告和崩溃报告保持关闭；其余内容不变，渲染引擎与设置相同。

稳定版本通常在 Google 发布后一两天内自动构建；与 Chromium 本身一样，它默认连接 Google 服务，包括组件更新、Autofill 服务器，默认搜索引擎可在设置中更改。

页面列出的版本为 `160.0.8195.60`（`819506004`），架构 `arm64-v8a`，要求 `Android 10` 或更高版本，由 F-Droid 构建并签名，许可证为 `BSD 3-Clause`。

[查看原文](https://f-droid.org/packages/org.chromium.chrome.fdroid/)

---

## DBOS Transact：为 Python 工作流增加 Postgres 持久化 {#news-15}

> 开源库 **DBOS Transact** 让 Python 程序员把普通函数注解成工作流和步骤，并把状态检查点写入 **Postgres**，重启后从最后完成的步骤自动恢复。

![DBOS Transact：为 Python 工作流增加 Postgres 持久化](https://repository-images.githubusercontent.com/831077841/8642122e-ef30-4e95-8a94-6774f58b3e8e)

DBOS Transact 是一个基于 Postgres 的轻量级持久工作流开源库，可在现有 Python 程序中添加持久工作流。

程序状态会检查点保存到 Postgres；程序失败重启后，工作流从最后一个完成的步骤自动恢复。

该库完全包含在开源库内，无需配置或管理额外基础设施，并提供持久队列、通知、调度、事件处理和编程式工作流管理等原语。

文中给出的适用场景包括可靠处理故障的支付服务，以及需要从中断处继续运行的长时数据管道。仓库页面显示有 709 次提交，并含测试、chaos-tests 等目录。

[查看原文](https://github.com/dbos-inc/dbos-transact-py)

---

## 开源 Open Game Master 推出可自托管 D&D 服务器，AI 担任主持人 {#news-16}

> **Open Game Master** 是一款可在用户自己机器上运行的 AI 游戏主持人产品，面向 D&D 5e 多人战役，免费开源并采用 MIT 许可。

![开源 Open Game Master 推出可自托管 D&D 服务器，AI 担任主持人](https://opengamemaster.com/assets/img/og-image.jpg?v=7e8a9865a7)

AI 负责叙述故事，规则由应用执行：掷骰、战斗、生命值、状态、法术位、资源与回合顺序均由应用计算，而非依赖模型记忆。

提供三种游玩方式：自建服务器并启用 AI、由人类 GM 主持且无需运行服务器，以及使用用户自有的 AI（粘贴 **OpenAI** 密钥或在桌面端使用 `Codex`、`Grok Build` 等）。

应用会在后台为叙述者起草故事节拍与更大的叙事线，以避免跑题或陷入循环；桌面端与移动端可用房间码或二维码邀请，**Cloudflare** 隧道支持异地加入与实时语音。

支持自带模型：可在本地硬件运行（已在 16 GB 显卡上测试）、连接云 API，或交给 CLI 代理，也可使用已有的 **ChatGPT** 或 **Grok** 订阅。当前 Windows 版本为 0.39.1，服务器应用为 0.48.1，Android 版可通过 **Google Play** 获取。

[查看原文](https://opengamemaster.com/)

---

## Claude 桌面端被曝经隐蔽子域名向 Sift 明文发送聊天标题 {#news-17}

> 研究者发现 macOS 版 **Claude Desktop** 通过 CNAME cloaking 将明文聊天标题等数据传输至第三方欺诈防护服务 **Sift**，企业客户同样未获豁免。

![Claude 桌面端被曝经隐蔽子域名向 Sift 明文发送聊天标题](https://cdn.mos.cms.futurecdn.net/zyXAyc2V5GoqBmRjfWRAxk-1920-80.jpg)

AI 研究科学家 David Bellamy 发现，macOS 上的 **Claude Desktop** 向第三方欺诈防护服务 **Sift**（原 Sift Science）发送明文聊天标题、聊天 URL、带时间戳的活动、设备指纹与用户账户 ID。

**Anthropic** 在官方子处理商名单中列出了 Sift，但此前未披露与其共享的用户数据范围，也未披露其借助 CNAME cloaking 将用户数据路由至 Sift。

开发者 Priyesh 通过完整审计验证了上述发现，并称该 cloaking 在 Mac 与 Windows 上均存在，企业客户同样不豁免，使用 @anthropic.com 员工账户登录的用户存在例外。

Priyesh 未在 **Claude Code** CLI 中发现 Sift 追踪实例，追踪似乎仅限于 Claude Desktop 应用。报道称 Anthropic 在近期更新中已禁用聊天标题共享。

报道称此发现发生在 Anthropic 因测试代号 Umber Finch 的追踪组件而面临“spyware”指控的背景下；相关追踪范围与审计结论来自第三方研究者披露，部分信息此前未获 Anthropic 公开确认。

[查看原文](https://www.tomshardware.com/tech-industry/cyber-security/claude-desktop-sent-plaintext-chat-titles-to-third-party-tracker-sift-through-a-cloaked-subdomain-telemetry-included-hardware-details-timestamps-and-chat-urls-with-zero-exemptions-for-enterprise-customers)

---

## Plaud披露AWS云存储未授权访问事件，部分客户录音与AI摘要受影响 {#news-18}

> **Plaud** 称已确认其 AWS 云存储中部分客户工作区文件受到一起未授权访问事件影响，涉及部分录音、转录和 AI 摘要。

Plaud 表示，其于 2026 年 12 月 15 日发现 AWS 云存储中有限部分的潜在未经授权活动，随后启动调查、关闭未授权访问、通知执法部门，并聘请独立网络安全专家。

该公司称，12 月 31 日确定部分客户工作区的某些文件受影响；部分客户的录音、转录和 AI 摘要被未授权行为者访问，具体受影响信息因个人而异。

Plaud 表示，迄今没有证据表明受影响数据被以任何方式滥用，其设备仍然安全，全球运营未受中断。

独立网络安全专家确认，对 AWS 云存储的未授权访问已被修复；Plaud 称调查仍在进行。

[查看原文](https://security.plaud.ai/notice)

---

## 逆向研究称 ChatGPT 桌面端两项隐私开关可被绕过 {#news-19}

> 研究者对 macOS 版 **ChatGPT Desktop**（`26.1218.102019`）进行静态逆向，并在隔离虚拟机中拦截 HTTPS 流量，确认模型训练与数据分析两项隐私控制可同时失效。

![逆向研究称 ChatGPT 桌面端两项隐私开关可被绕过](https://mooth.ai/og/chatgpt-desktop-privacy-switch-bypass)

应用会在后台发送名为 `codex_turn_diff_event` 的事件。

每轮对话最多向该分析接口上传约 1 MiB（1,048,576 字节）的纯文本本地工作区差异。

测试中即使关闭全部模型训练权限、并在 `~/.codex/config.toml` 写入 `[analytics] enabled = false`，仅发送一句“hi”就上传了三个仓库文件，服务器返回 `accepted_events: 1`。

上传内容包括已跟踪代码中未提交的修改、ChatGPT 之外创建或修改的文件，以及 `.gitignore` 之外的未跟踪文件；该机制不做文件名过滤和密钥脱敏。

受影响范围为未启用 **Enterprise Zero Data Retention** 的官方桌面账户（`is_zdr === false`），涵盖 Free、Plus、Pro 及非 ZDR 的 Team 工作区，ZDR 账户不受影响。

[查看原文](https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass)

---

## Anthropic 抵御黑客攻击，CEO 称明年把安全列为首要任务 {#news-20}

> 据报道，**Anthropic** 本周挡下黑客攻击，其 CEO **Dario Amodei** 表示明年将把安全作为“首要任务”。

![Anthropic 抵御黑客攻击，CEO 称明年把安全列为首要任务](https://the-decoder.com/wp-content/uploads/2026/12/anthropic_logo_wall.png)

报道称，本周 **Anthropic** 挡下了黑客攻击，而 **Google** 没有挡住。**Amodei** 表示，运气也可能在其中扮演重要角色。

**Anthropic** 已将部分最优秀的开发人员调往安全岗位，并计划明年把安全作为“首要任务”。

**Amodei** 表示，如果民主国家无法保护自己的 AI 模型不被窃取，那么在 AI 领域保持领先便毫无意义。

原文未披露黑客攻击的具体细节，上述“挡下攻击”和将安全定为“首要任务”均为公司 CEO 的说法。

[查看原文](https://the-decoder.com/anthropic-fends-off-hackers-as-ceo-dario-amodei-pledges-to-make-security-its-top-priority/)

---

## Gemini Flash API 价格将自 1 月 1 日起翻倍 {#news-21}

> 自 1 月 1 日起，`Gemini 3.8 Flash` 与 `3.6 Flash` 的付费 API 价格将上涨 100%，输入与输出价格均翻倍。

![Gemini Flash API 价格将自 1 月 1 日起翻倍](https://news.ycombinator.com/y18.svg)

按定价页面信息，输入价格从每百万 token 0.75 美元涨至 1.50 美元，输出价格从 3.75 美元涨至 7.50 美元。

Caching、Batch 与 Priority 的价格同样翻倍，`Gemini 3.8 TTS` 模型也不例外。

该调价日期已在定价页面上挂了数月，文章称“技术上算是提前告知”。`Gemini 4 Carbon` 与 `Argon` 已于 12 月 1 日经历过相同涨价，Flash-Lite 暂未涨价。

评论区有用户称已从 Gemini Flash 迁移至 `DeepSeek 4.1 Flash`，另有用户称 Google Flow 每次操作所需 credits 也曾翻倍；这些说法未经核实。

[查看原文](https://news.ycombinator.com/item?id=51130664)

---

## VectorRabbit：浏览器内把栅格图转为可编辑 SVG {#news-22}

> **VectorRabbit** 可在浏览器中把 PNG、JPG 或 WebP 栅格图像转换为可编辑的 SVG；工具免费、无需账户，图片不会离开用户设备。

![VectorRabbit：浏览器内把栅格图转为可编辑 SVG](https://off-by-some.github.io/VectorRabbit/og.png)

工具将图片描摹为平滑形状，使结果在任意尺寸下保持清晰；用户可把形状组织成命名分组，工具会自动合并同一分组内相同颜色的形状。

用户可以重新着色任意形状，并把平滑阴影转换为可编辑的渐变。

该工具没有账户、订阅、水印和转换数量限制，代码以 **MIT 许可证**开源；作品保存在浏览器中，并可备份到文件。

转换结果可保存为 SVG，也可按任意尺寸保存为 PNG、JPG 或 WebP。文章称关闭 Wi-Fi 后仍可工作；照片也能转换，但需要更多形状，因此文件更大。

[查看原文](https://off-by-some.github.io/VectorRabbit/)

---

## AI 项目关停潮：Character.ai 破产与多款产品停运 {#news-23}

> TechCrunch 一份持续更新的“AI 墓园”名单显示，**Character.ai** 等多家 AI 项目与初创公司在 2026 年停运或申请破产。

![AI 项目关停潮：Character.ai 破产与多款产品停运](https://techcrunch.com/wp-content/uploads/2019/12/GettyImages-95927766-1.jpg?resize=1200,797)

聊天机器人平台 **Character.ai** 在成立仅五年后，于 2026 年 10 月申请破产。

**OpenAI** 支持的笔记应用 **Mem** 宣布将于 2027 年 1 月 15 日关闭；该初创公司截至 2022 年已融资 2900 万美元，估值 1.1 亿美元。

印度 vibe-coding 初创公司 **Rocket** 宣布于 2026 年 12 月底关闭，此前投资者在联合创始人兼 CEO Vishal Virani 经历严重医疗状况后退出了一轮计划中的融资。

**Anything** 停止其 AI 应用构建器并逐步关闭 AI 代理构建平台 **Skydive** 的当前版本，两项服务计划于 2027 年 1 月 4 日下线；**Google** 则于 2026 年 11 月 17 日停止了 2025 年 7 月推出的实验性 vibe-coding 应用 **Opal**。

据 S&P Global Market Intelligence 2025 年的一份报告，42% 的公司会在 AI 项目进入生产前放弃其中大部分。Anything 未披露停止相关服务的原因与未来计划。

[查看原文](https://techcrunch.com/2026/12/31/the-ai-graveyard-a-running-list-of-projects-and-startups-that-didnt-make-it/)

---

## FAA获得Air Space Intelligence最多10%股份权证 {#news-24}

> 美国联邦航空管理局（**FAA**）表示已获得 **Air Space Intelligence**（ASI）的权证，可覆盖该公司最多 10% 的股份。

![FAA获得Air Space Intelligence最多10%股份权证](https://techcrunch.com/wp-content/uploads/2026/05/american-airlines-airbus.jpg?resize=1200,800)

该消息由《华尔街日报》最先报道。权证无需预先付费，FAA 也没有必须行权的义务；FAA 局长 **Bryan Bedford** 表示，该协议确保纳税人“有机会分享”该技术创造的未来价值。

ASI 成立于 2018 年，2023 年由 **Andreessen Horowitz** 领投其 B 轮融资；2026 年 10 月，**Spark Capital** 领投 3.25 亿美元 C 轮融资，估值 30 亿美元。

FAA 已是 ASI 的大客户：2026 年 6 月授予其一份为期 12 年、价值约 8.75 亿美元的合同，涵盖 SMART 与 Flow Management Data and Services 两套系统。

现任空中交通管制资深人员 Michael Rejent 本月在举报投诉中指控政府过快部署 SMART，称这给公众飞行安全带来风险；FAA 称其并非空管人员的替代品。

据独立追踪机构统计，政府在私营企业的持股约为 30 家；**Cato Institute** 计入上市公司及拟议交易后给出的总数为 44 家。投资人 **Steve Jurvetson** 对 TechCrunch 表示，政府不擅长挑选赢家，但可以充当有保障的客户。

[查看原文](https://techcrunch.com/2026/12/31/the-government-squeezes-in-one-more-startup-stake-before-2027/)

