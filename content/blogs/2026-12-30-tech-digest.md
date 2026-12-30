---
title: 科技早报 2026-12-30
category: "科技, 科技早报"
excerpt: TechCrunch年度独家盘点、AI模型与编码智能体进展，以及Linux ConfusedTCP漏洞和Gemini模型代码遭窃等安全事件。
lastEdited: 2026年12月30日
tags: [科技早报, AI模型, 智能体, 网络安全, Linux漏洞, 开源生态, GitHub热门项目, 开发者工具]
imageUrl: 
---

## 概览

### 要闻

- [TechCrunch 盘点 2026 年精选独家报道与调查](#news-1)
### AI 与机器学习

- [Marlin-4B：2.6GB模型超越Mistral 24B等11个开放模型](#news-2)
- [OpenAI Codex Cloud 支持浏览器端实时预览 iOS 应用](#news-3)
- [微软测试：AI 编码智能体去掉“老板”后表现更好](#news-4)
- [谷歌用 ADK 与 MCP 搭建数据中心供应链 AI 平台](#news-5)
- [Claude 上线办公套件：内置文档、表格与幻灯片工具](#news-6)
- [字体内置扩散模型：用Neuron.ttf直接画图](#news-7)
### GitHub 热门项目

- [**MiniMax** 代码项目登上 GitHub 趋势榜，TypeScript 编写](#news-8)
- [**nv-uefi-unlocker** 登上趋势榜，面向 NVIDIA GPU 的 UEFI 解锁](#news-9)
- [**raea** 项目登榜：用 AI 生成视频、3D 与游戏](#news-10)
- [Anansi：键盘驱动、可用 Lisp 改写的网页浏览器](#news-11)
- [Trapman：面向 AI 攻击代理的无尽蜜罐迷宫](#news-12)
- [GitHub 热门项目 ARTEX：Go 编写，今日新增 64 星](#news-13)
### 开源生态

- [BamboUI：C++20 桌面 UI 框架开源，内置 WebGPU 渲染](#news-14)
- [从COPR到Fedora：一个SSH agent催生20个软件包](#news-15)
- [Google开源团队倡议2027年写好错误报告](#news-16)
### 开发者工具

- [HN热议：软件开发转向“软件工厂”是否值得](#news-17)
### 安全与隐私

- [Linux 曝 ConfusedTCP 漏洞：默认可远程致内核内存破坏](#news-18)
- [攻击者窃取Google两款Gemini模型代码](#news-19)
- [Anthropic移除Claude桌面端静默采集设备信息的模块](#news-20)
- [AI 加速攻击下的网络安全从业者假期困境](#news-21)
### 产品与平台

- [iFixit 推出 Workbench：装进手机的自助维修工作台](#news-22)
### 硬件与芯片

- [谷歌在 Ironwood TPU 上用 JAX/XLA 优化 Splash Attention](#news-23)
- [Wooting 全尺寸键盘 100HE 计划 2027 年发布](#news-24)
---

## TechCrunch 盘点 2026 年精选独家报道与调查 {#news-1}

> TechCrunch 发布 2026 年精选独家报道与调查清单，覆盖网络安全与国防、AI、电动汽车与自动驾驶、风险投资和气候科技。

![TechCrunch 盘点 2026 年精选独家报道与调查](https://techcrunch.com/wp-content/uploads/2026/12/news-illustration-Getty.jpg?resize=1200,933)

TechCrunch 称其独家报道形式包括调查文件、申请公开记录，以及核实不愿公开姓名的消息源所提供的信息。

安全记者 Lorenzo Franceschi-Bicchierai 报道了 **Trenchant** 老板将重要漏洞利用工具卖给一名俄罗斯中间人的事件。

该老板 **Peter Williams** 因窃取公司商业秘密被判处七年以上监禁；报道称他曾试图将责任推给一名同事，该同事后来收到 **Apple** 的提醒称其手机遭到入侵。

记者 Rebecca Bellan 通过多方消息源报道，半导体初创公司 **Positron** 完成 2.3 亿美元 B 轮融资，估值达 10 亿美元。

该轮融资由 Arena Private Wealth、Jump Trading 和 Unless 共同领投，卡塔尔主权财富基金 QIA 战略投资；约六个月后，**Positron** 又以 50 亿美元投后估值额外融资 8.75 亿美元。

TechCrunch 审阅数百份文件后称，已定罪的性犯罪者 Jeffrey Epstein 与硅谷初创公司、权力掮客及知名人士之间存在更多联系。

部分内容以“allegedly”表述并依赖匿名消息源核实，文章正文在结尾处被截断。

[查看原文](https://techcrunch.com/2026/12/29/we-dug-we-pestered-we-published-our-favorite-scoops-of-2026/)

---

## Marlin-4B：2.6GB模型超越Mistral 24B等11个开放模型 {#news-2}

> **Simeron Technologies**发布`Marlin`官方PyTorch库、评测套件及开放权重模型系列。`Marlin-4B`仅2.6 GB，在Apple M4 Max上以114.9 tok/s取得66.0%的六项考试平均成绩。

![Marlin-4B：2.6GB模型超越Mistral 24B等11个开放模型](https://opengraph.githubassets.com/b1ed3a33f0e80b097f8d99cb116729e823d17f416fa567338e8dbcc976baea9f/simeronAI/marlin)

`Marlin-4B`基于`Qwen3.5-4B`训练，项目方称其在六项考试平均成绩上超过3B至24B的11个开放模型。

`Marlin-4B-Dory`基于`NVIDIA Dory 2.0-4B`，采用无外部教师的纯自蒸馏；项目方称fast K=2下`MATH-500`从21.4%升至70.0%。

`Marlin-9B`为5.3 GB，`drop-in k=1`权重报告62.1%的`GPQA Diamond`、90.8%的`HumanEval`和93.2%的`GSM8K`，解码速度提高2.6倍。

所有结果在零样本贪心设置下评测，原始JSON位于`eval_results/`；项目方也承认原版`Qwen3.5-9B`和`Qwen3-14B`在总体平均上仍领先。

`Marlin-4B`、`Marlin-9B`采用Apache-2.0许可，`Marlin-4B-Dory`采用OpenMDW-1.1许可；上述评测为项目方自述数据。

[查看原文](https://github.com/simeronAI/marlin)

---

## OpenAI Codex Cloud 支持浏览器端实时预览 iOS 应用 {#news-3}

> 用户现可在浏览器中借助 **Codex Cloud** 开发和测试 iPhone 与 iPad 应用，交互式预览覆盖桌面端和 iPhone。

![OpenAI Codex Cloud 支持浏览器端实时预览 iOS 应用](https://the-decoder.com/wp-content/uploads/2026/12/openai_ios_dev.png)

**OpenAI** 的 **Codex Cloud** 新增实时预览能力，用户可在浏览器内开发与测试 iPhone、iPad 应用。

该交互式预览支持桌面端与 iPhone，面向 ChatGPT Plus、Pro 和 Business 用户，无需配置 **Xcode**。

**Codex Cloud** 目前不提供 Android 或 Apple Watch 应用预览。

安装应用仍需一台装有 **Xcode** 的 **Mac**。

[查看原文](https://the-decoder.com/openais-codex-cloud-brings-live-previews-of-iphone-and-ipad-apps-to-your-browser/)

---

## 微软测试：AI 编码智能体去掉“老板”后表现更好 {#news-4}

> 微软研究人员让 AI 智能体在没有“老板”的情况下编写代码，结果显示灵活团队通过率更高、成本更低。

![微软测试：AI 编码智能体去掉“老板”后表现更好](https://the-decoder.com/wp-content/uploads/2026/12/smat-01-hero.jpg)

微软研究人员测试了一种名为 **SMAT** 的方法，让 AI 智能体在无“老板”的情况下编写代码。

在 **SMAT** 中，任何智能体一旦发现缺口，即可招募一名队友加入。

使用 `GPT-6.2 Sol` 时，灵活团队平均通过 **73%** 的测试，而固定团队为 **64%**。

灵活团队的成本降低超过 **40%**。

文中指出，智能体团队是否值得使用仍存在争议，相关结果为微软研究者测试所得。

[查看原文](https://the-decoder.com/ai-coding-agents-work-better-and-cheaper-when-you-fire-their-boss-microsoft-tests-suggest/)

---

## 谷歌用 ADK 与 MCP 搭建数据中心供应链 AI 平台 {#news-5}

> 谷歌介绍了一个面向数据中心供应链的统一平台，旨在协调超过 100 个数据源，并强调确定性控制与严格治理。

谷歌在文章中表示，数据中心供应链涉及**超过 100 个数据源**，协调这些数据源需要确定性控制与严格治理。

该平台基于 **Agent Development Kit** 与 **Remote MCP** 构建，底层依托 **Spanner**、**BigQuery** 以及 **Gemini** 中的 agent search。

平台通过单一入口边界的 **IAM** 防护和以概念为先的语义路由器，同时服务运营团队和 IDE 编码代理。

文章未提供发布时间，正文为概述性简介，具体架构与实施细节尚未披露。

[查看原文](https://developers.googleblog.com/how-google-builds-a-data-center-supply-chain-ai-platform-with-adk-and-mcp/)

---

## Claude 上线办公套件：内置文档、表格与幻灯片工具 {#news-6}

> Claude 在 library 标签页中提供文档（docs）、表格（sheets）和幻灯片（slides）工具，The Verge 作者试用一周后给出观点性评价。

![Claude 上线办公套件：内置文档、表格与幻灯片工具](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/Screenshot-2026-12-22-at-11.13.22-AM.png?quality=90&strip=all&crop=0,0,100,100)

作者过去一周试用了 **Claude** 的办公套件，认为 Claude 版 Google Docs 很合理，因为可以紧挨聊天机器人创建可分享的文档。

作者的核心观点是：把办公工具直接放进聊天机器人内部，会不可避免地导致工作场所的“slopification”。

作者把该套件形容为“微软 Office（Claude 版）”，并称其比传统套件“更有可塑性”。

需要说明的是，上述评价属于评论者个人观点，并非已确认的产品功能细节；相关报道正文在关键处被截断。

[查看原文](https://www.theverge.com/ai-artificial-intelligence/1058674/claude-docs-slides-office-suite-ai-slop)

---

## 字体内置扩散模型：用Neuron.ttf直接画图 {#news-7}

> **Max Bridgland** 制作的字体 `Neuron.ttf` 宣称可在字体内部运行扩散模型生成图像。用户在页面输入提示词后，浏览器会把该行文本转换为图片。

![字体内置扩散模型：用Neuron.ttf直接画图](https://glyphs.maxbridgland.com/share.png)

项目页面称，在 `Harbor 85` 中输入提示词后，浏览器会在字体内部运行 16 步潜在扩散，并将该行文本转换为图像。

页面列出的参数包括 85 个主体、192×128 分辨率以及 42.6 MB 字体大小。

展示的提示词示例包括红熊猫特写、极光下的灯塔、游泳的老虎、雨中的城市、沙漠上空的热气球和雾中的城堡。

页面还提供“Run without JS”选项。该页面为项目演示，未提供模型训练方法、生成质量或浏览器兼容性等验证信息。

[查看原文](https://glyphs.maxbridgland.com/)

---

## **MiniMax** 代码项目登上 GitHub 趋势榜，TypeScript 编写 {#news-8}

> **MiniMax-AI/minimax-code** 进入 GitHub Trending，项目描述为“MiniMax Code：在成本与注意力约束下交付智能”。

该仓库以 **TypeScript** 为主要语言，累计获得 4,467 颗星。

当天新增 268 颗星，并因此进入趋势榜。

项目描述强调在成本与注意力受限条件下交付智能，具体功能细节原文未展开。

[查看原文](https://github.com/MiniMax-AI/minimax-code)

---

## **nv-uefi-unlocker** 登上趋势榜，面向 NVIDIA GPU 的 UEFI 解锁 {#news-9}

> **physicsdolphin/nv-uefi-unlocker** 是 GitHub Trending 上的 Rust 项目，项目描述称其为面向 NVIDIA GPU 的 UEFI pre-driver 解锁工具。

该仓库使用 **Rust**，累计 3,887 颗星，当天新增 452 颗星。

描述显示其涉及 SS、rebar、TPC 等，面向 Windows、Linux、Hackintosh 及所有可 EFI 启动的系统。

项目给出的流程为 `SEC2 scrubber -> FWSEC/WPR2 -> signed Booter -> general-purpose arbitrary-PLM-attack falcgen-payload`。

项目描述称已在大多数 **RTX 20、30、40** 系列上验证；**RTX 16** 系列据称仍在测试，兼容性尚未确认。

[查看原文](https://github.com/physicsdolphin/nv-uefi-unlocker)

---

## **raea** 项目登榜：用 AI 生成视频、3D 与游戏 {#news-10}

> **shinyobjectz/raea** 进入 GitHub Trending，项目自称 Render Anything Engine，可把用户的描述生成视频、动态图形、3D 与游戏。

仓库以 **TypeScript** 为主要语言，累计 7,002 颗星，当天新增 222 颗星。

按其描述，用户告诉 AI 想制作的内容，项目以 **React** 和 **TypeScript** 形式生成结果，并在用户自有 GPU 上渲染。

项目描述还提到使用 **Rust** 和 **Bevy**，并支持 macOS、Linux 与 Windows。

[查看原文](https://github.com/shinyobjectz/raea)

---

## Anansi：键盘驱动、可用 Lisp 改写的网页浏览器 {#news-11}

> **Anansi** 是一个键盘驱动、鼠标友好且可修改的网页浏览器，项目状态标注为 Experimental。

![Anansi：键盘驱动、可用 Lisp 改写的网页浏览器](https://repository-images.githubusercontent.com/1482188743/2e4dda6d-8f53-4d45-8b84-5917ce0a95e5)

架构由运行在 Guile Scheme 方言上的 Lisp 程序与 Rust GTK 核心组成；页面渲染通过 Chromium 的 CEF，WebKitGTK 为第二引擎，Servo 列为计划支持。

标签页、分屏、按键、历史、书签、密码、代理上下文和模式等状态由独立进程中的 Guile 核心管理，可在窗口不关闭时从源码重载。

每条命令均可通过 `M-x` 调用并附带 docstring，界面下方有 which-key 面板和可屏蔽的键位映射。最新标签为 `v1.1.31`。

功能包括默认 Emacs 风格按键、nyxt 风格元素提示、页面大纲 `jump-heading`、`C-x 8` 字符与 emoji 选择器，以及 `describe-bindings` 等描述类命令。

提供可选的 Emacs 编辑器客户端端点 `client.sock`，权限为 0600、使用 token 校验并带独立协议版本。

[查看原文](https://github.com/jjba23/anansi)

---

## Trapman：面向 AI 攻击代理的无尽蜜罐迷宫 {#news-12}

> **Trapman** 是一个面向 **ARTEX** 等 AI 攻击代理的无尽蜜罐迷宫，以 tarpit 方式运作，消耗访问者的时间和 token。

![Trapman：面向 AI 攻击代理的无尽蜜罐迷宫](https://repository-images.githubusercontent.com/1515697284/34155312-20af-481f-8d07-46d66aea11bd)

技术上它是确定性、低交互的蜜网：没有 shell，背后也没有真实系统，通过不断提供更多可做的事来拖住访问者。

它模拟一家虚构货运公司的网络，每个服务泄露少量信息，如地址、低权限 token、交接便条，每次泄露都会打开下一个服务且永无止境。

项目包含十三类服务，如合作伙伴 API、源码托管、构建服务器、对象存储、仪表盘、服务注册表、Vault、网络清单、员工目录、邮件归档、支付网关、远程访问和数据库控制台。

项目无依赖、无对外连接，只需 Node 20 或更高版本；主机、人员、记录和 token 由秘密值计算得出而从不存储，同一请求始终得到相同答案。

快速开始为克隆仓库后运行 `npm start`，迷宫位于 `http://tarnwick.localhost:8088`，仪表盘位于 `http://localhost:9091`，首次启动会显示所需 token。

[查看原文](https://github.com/colombo-77/trapman)

---

## GitHub 热门项目 ARTEX：Go 编写，今日新增 64 星 {#news-13}

> **RuoJi6/ARTEX** 是 GitHub Trending 仓库，使用 **Go** 语言开发，累计 4,530 颗星，今日新增 64 颗星。

项目描述称，其维护者是 **Autumn-27/ARTEX** 原始仓库的开发者。

该维护者目前继续维护这一开源版本。

[查看原文](https://github.com/RuoJi6/ARTEX)

---

## BamboUI：C++20 桌面 UI 框架开源，内置 WebGPU 渲染 {#news-14}

> **BamboUI** 是一个采用 C++20 的桌面 UI 框架，提供 Linux 和 Windows 版本，渲染层使用 **WebGPU** 的 **Dawn** 渲染器。

![BamboUI：C++20 桌面 UI 框架开源，内置 WebGPU 渲染](https://bamboui.art/og-image.png)

渲染层基于 Dawn，支持 **Vulkan**、**D3D12** 和 **Metal**，通过单实例化批次绘制圆角 SDF、文本、图像和效果。

项目方基准测试显示，60 Hz 仪表盘场景（25 个卡片、32 个条形）的动画常驻内存为 39.6 MiB，低于其列出的 GPUI、egui、iced 和 Rune 对比数据；该数据未经第三方独立验证。

官网列出 38 个组件，包含动画、Canvas2D、Scene3D 和 IME；设计不使用虚拟 DOM 和标记宏，视图是普通函数，采用按值句柄与链式调用。

提供 `Signal<T>` 响应式绑定、热重载和 DevTools；组件以文件夹形式组织，由 CMake 自动发现，新增组件无需改动核心文件。

[查看原文](https://bamboui.art/)

---

## 从COPR到Fedora：一个SSH agent催生20个软件包 {#news-15}

> 作者将`openpgp-card-ssh-agent`等Rust OpenPGP卡工具引入**Fedora**，最终在Fedora 45上实现`openpgp-card-ssh-agent 0.3.10-1.fc45`可用。

![从COPR到Fedora：一个SSH agent催生20个软件包](https://hofstede.it/images/2026-12-28-accidental-fedora-packager.webp)

作者此前已把`oct`、`oct-git`和`openpgp-card-ssh-agent`带入**FreeBSD** ports树，随后着手解决在**Fedora**上需自行编译安装的问题。

作者称，从最初通过**COPR**为Fedora 44、45和Rawhide构建x86_64与aarch64包，到进入Fedora proper耗时七周，涉及20个源码包、约40次包审查。

2024年作者曾在Bugzilla请求打包这些工具，**Fabio Valentini**迅速关闭请求，称包审查队列不是愿望清单，且上游当时正从`Sequoia`迁移到`rPGP`。

11月9日，作者在**Fedora Rust SIG**的Matrix房间询问如何推进，**Fabio Valentini**回复并重塑项目；最终rpm查询显示VENDOR为Fedora Project而非其COPR。

文章正文在“What Is Still Missing”等部分前被截断，部分后续细节未在输入中呈现。

[查看原文](https://hofstede.it/the-accidental-fedora-packager-how-one-ssh-agent-turned-into-twenty-packages/)

---

## Google开源团队倡议2027年写好错误报告 {#news-16}

> Google开源团队在Bluesky上提出一项“2027开源决心”：写出自己希望收到的错误报告。

帖子建议，错误报告应包含清晰的**复现步骤**和准确的**版本号**，以便维护者快速定位问题。

倡议还提出，不要在志愿者的周末留下“any updates?”之类的催促评论。

该内容来自**Google开源**团队在Bluesky发布的帖子，属于一条社区倡议，并非官方政策发布。

[查看原文](https://bsky.app/profile/opensource.google/post/3n5t4wcr5gp22)

---

## HN热议：软件开发转向“软件工厂”是否值得 {#news-17}

> 一位拥有25年经验的开发者称，其老板正推动他转向咨询客户如何建设“软件工厂”，他本人对此存疑。

![HN热议：软件开发转向“软件工厂”是否值得](https://news.ycombinator.com/y18.svg)

发帖人 **das_kraken** 表示，由于 CRUD 应用的销售市场不复存在，公司正推动这一转型。

他称同时使用2到3个 **Claude Code** 会话，与同事的生产力至少提高10倍，同时仍能把握软件的实际功能。

但他质疑软件工厂需要消耗大量 token、产生大量开销，最终没人知道发生了什么，并将其类比为此前的微服务和 webscale 热潮。

论坛评论中，有人认为这是短暂现象，也有人认为软件工厂本身就是用于换取影响力和晋升的产品。

[查看原文](https://news.ycombinator.com/item?id=51103021)

---

## Linux 曝 ConfusedTCP 漏洞：默认可远程致内核内存破坏 {#news-18}

> **CVE-2026-157840** 被命名为“**ConfusedTCP**”，是 **Linux** IP/TCP 协议栈中的缺陷，可让远程未经认证的攻击者触发越界读取，读取的值随后被内核用作指针递增。

![Linux 曝 ConfusedTCP 漏洞：默认可远程致内核内存破坏](https://www.openwall.com/logo.png)

同时支持 IPv4 和 IPv6 的服务器受影响，该漏洞可通过三种不同方式远程触达；三种方式都无需竞态条件，其中前两种需要攻击者猜测一个值，而该值可被远程猜测。

在接近生产的环境中已实现远程内核恐慌，在实验室条件下实现了远程代码执行。

漏洞最早在 2005-04-16 的 `v2.6.12-rc2` 或更早版本引入，远程内核内存破坏从 2012-09-30 的 `v3.6` 起成为可能。

该漏洞已在 2026-12-20 的 `v7.4` 中修复，稳定版本 `7.3.11` 和 `6.18.71` 也发布了修复；截至 2026-12-29，稳定分支 `6.12`、`6.6` 和 `6.1` 尚无可用补丁。

缓解措施包括用 `iptables` 丢弃引用 127.0.0.6 到 127.0.0.6 数据包的 ICMPv4 不可达错误，但该措施无法保护未设置对端端口的 UDP/IPv6 上的 L2TP 隧道，此类情况需设置 `net.ipv4.ip_no_pmtu_disc=2`。

不确定性：远程代码执行仅在实验室条件下实现，且部分稳定分支截至报道时仍无补丁。

[查看原文](https://www.openwall.com/lists/oss-security/2026/12/29/9)

---

## 攻击者窃取Google两款Gemini模型代码 {#news-19}

> Google表示，一名攻击者利用涉及员工凭证的漏洞侵入测试环境，窃取了`Gemini 4 Hydrogen`和`Gemini 4 Carbon`的代码。

![攻击者窃取Google两款Gemini模型代码](https://the-decoder.com/wp-content/uploads/2026/12/gemini_agents.jpg)

据Google声明，入侵发生于2026年12月24日至25日，攻击者通过涉及**员工凭证**的漏洞进入一个测试环境。

Google称，未发现攻击者访问用户数据的迹象。文章未提供漏洞细节，也未披露攻击者身份。

在其他**AI公司**面临类似威胁的背景下，Google呼吁行业合作，共同抵御此类攻击。

[查看原文](https://the-decoder.com/hacker-steals-code-from-two-of-googles-gemini-ai-models/)

---

## Anthropic移除Claude桌面端静默采集设备信息的模块 {#news-20}

> **Anthropic**从**Claude**桌面应用中移除了一个曾被用于静默收集部分用户设备信息的未公开模块，该模块由中国开发者**WildVariable**发现。

![Anthropic移除Claude桌面端静默采集设备信息的模块](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/STKB364_CLAUDE_2_C_96d15c-3.jpg?quality=90&strip=all&crop=0,0,100,100)

**WildVariable**发现名为 `Umber Finch` 的模块对其PC执行了153项原生系统查询，并生成包含136个数据字段的报告。

该功能收集的信息包括硬件规格、安全软件和用户活动等。

**Anthropic**在更新的Claude支持文章中称，该模块是“欺诈预防测试”。

**Anthropic**目前未给出完整说明，将该模块称为“spyware”的定性来自批评者，尚待确认。

[查看原文](https://www.theverge.com/ai-artificial-intelligence/1063167/anthropic-claude-umber-finch-module-device-scanner)

---

## AI 加速攻击下的网络安全从业者假期困境 {#news-21}

> 在 AI 加速网络攻击之际，防御者和事件响应团队正承受持续高压，假期也难以真正休息。

![AI 加速攻击下的网络安全从业者假期困境](https://substackcdn.com/image/fetch/$s_!K-ff!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F21956ef6-d752-48f8-b641-0bae2e741ca5_1670x941.png)

安全公司 **7AI** 的数字取证与事件响应负责人 **Peter Ortiz** 在圣诞节仅与家人相处四五个小时，假期周末大部分时间都在帮助客户遏制攻击。

他情绪激动地提到，一名客户因持续工作错过了女儿的第五个生日；他担心过度劳累团队的健康，也担心急需帮助的客户。

专家称，在 AI 加速攻击速度和规模之际，疲惫的防御者和不堪重负的事件响应公司已成“新常态”。

**AlphaSense** 平台 CISO **Pieter Vanlperen** 表示，行业已从“急诊室”模式变为“持续的大规模伤亡”模式；AI 防御工具仍需大量人工干预。

近几个月的直接问题是“代理式攻击框架”扩散，包括开源的 **ARTEX** 和 **CyberStrikeAI**；2026 年春季，**Claude Mythos Preview** 和 `GPT-5.5` 等模型出现，也曾引发对 AI 发现和利用软件漏洞的担忧。

[查看原文](https://www.groundlevel-ai.com/p/ai-cyberattacks-cybersecurity-burnout)

---

## iFixit 推出 Workbench：装进手机的自助维修工作台 {#news-22}

> iFixit 在 12 月初发布免费维修工具套件 **Workbench**，可在网站或 App 中使用，覆盖设备跟踪、故障诊断、手册查询与零件购买。

![iFixit 推出 Workbench：装进手机的自助维修工作台](https://media.wired.com/photos/6b21bfe0d4eca3c692b3c7c1/191:100/w_1280,c_limit/iFixit%20Workbench%20app%20SOURCE%20iFixit.jpg)

用户可将自己在用的设备加入并跟踪，数据库内含照片与产品手册作为参考资料。

向聊天机器人用自然语言描述故障后，系统会定位问题并给出更换或修理零部件的详细手册。

**Workbench** 带有电商功能，需要特定工具或零件时会显示购买链接，其中不少指向 **iFixit** 商店。

拍照让 AI 识别物品即可添加设备：系统识别出了 Google Pixel Buds、B'Twinn 电动滑板车和办公笔记本电脑的品牌型号，也认出了旧金山办公室三辆自行车中的两辆。

报道指出，系统唯一明显吃力之处是区分作者桌上三副不同的智能眼镜；相关维修指南与手册自去年起已在 iFixit App 中提供，可通过搜索或内部聊天机器人 FixBot 查询。

[查看原文](https://www.wired.com/story/ifixit-workbench-is-a-repair-shop-on-your-phone/)

---

## 谷歌在 Ironwood TPU 上用 JAX/XLA 优化 Splash Attention {#news-23}

> 谷歌介绍在 **Ironwood（TPU v7x）**上以标准 JAX primitives 配合 XLA 编译器协同设计优化 Splash Attention，而非编写自定义底层 kernel。

该方案采用声明式布局约束、用户引导融合和多缓冲三项手段，由 XLA 完成针对性编译优化。

在基准 MHA 配置上，相比专用 kernel 最高获得 1.10x 加速。

在 20 个注意力工作负载上，几何平均加速为 1.15x。

上述加速数据来自特定基准配置与工作负载，并非对各类场景的普遍保证。

[查看原文](https://developers.googleblog.com/optimizing-splash-attention-with-jax-and-xla-on-ironwood-tpu-v7x/)

---

## Wooting 全尺寸键盘 100HE 计划 2027 年发布 {#news-24}

> **Wooting** 宣布全尺寸键盘 **100HE** 计划于 2027 年第三季度发布，它是 **Wooting Two HE** 的后继产品；价格尚未公布。

![Wooting 全尺寸键盘 100HE 计划 2027 年发布](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/wooting-100he-announcement.jpg?quality=90&strip=all&crop=0,0,100,100)

**Wooting** 将推出全尺寸键盘 **100HE**，它是近六年前发布的 **Wooting Two HE** 的后继产品。

**100HE** 计划于 2027 年第三季度发布，**Wooting** 尚未公布价格。

预告视频显示，**100HE** 的设计看起来是对 **Wooting Two HE** 的轻度更新，采用新机箱，并在数字小键盘上方设置扁平媒体键。

**Wooting** 发布上一款全尺寸键盘时，霍尔效应开关仍属小众；但其 **60HE** 等较小键盘此后推动了这类开关的普及。

文章提到，模拟开关结合 **Wooting** 的 `Rapid Trigger` 等功能可能带来帮助。

[查看原文](https://www.theverge.com/tech/1063259/wooting-100he-gaming-keyboard)

