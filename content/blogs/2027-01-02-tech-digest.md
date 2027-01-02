---
title: 科技早报 2027-01-02
category: "科技, 科技早报"
excerpt: 美国多州将实施AI与社交媒体监管新规，River AI发布模型，节假日网络攻击频发。
lastEdited: 2027年1月2日
tags: [科技早报, AI监管, 开源项目, 网络安全, Anthropic, OpenAI, 开发者工具]
imageUrl: 
---

## 概览

### 要闻

- [美国多州 2027 年起实施 AI 与社交媒体新规](#news-1)
### AI 与机器学习

- [River AI 推出 River-1，称以更低成本实现高效训练](#news-2)
- [物理AI迎机器人部署大年 放缓警告信号已现](#news-3)
- [年度回顾：2026年LLM进入“工具循环”时代](#news-4)
- [Grok 5 以 beta 形式推出，独立测试显示仍落后于对手](#news-5)
- [纯 C 实现的 code-vad 语音检测库仅占 18 KiB](#news-6)
- [谷歌在 Gemini 平台推出 Harbor 沙箱智能体评估](#news-7)
### GitHub 热门项目

- [DINO.mp4：用 H.264 视频指令构建微型视觉模型](#news-8)
- [GitHub 热门项目 quiet-md：Rust 本地笔记产品受关注](#news-9)
- [GitHub 热门：Maigret 仅凭用户名可查 3 万网站账号](#news-10)
- [GitHub 热门：motty：将 SSH 与 AI 助手集成到原生桌面窗口](#news-11)
- [一次性邮箱域名列表仓库：被 PyPI 用于拦截注册](#news-12)
- [GitHub 热门：Grafana 可组合可观测性平台获关注](#news-13)
### 开源生态

- [开发者质疑AI工程化语言营销说法缺乏严肃基准测试](#news-14)
### 开发者工具

- [Fil-C 梳理历代能力模型，现采用第四代 InvisiCaps](#news-15)
- [localhost 自带子域名解析，无需修改 hosts 文件](#news-16)
### 安全与隐私

- [节假日网络攻击频发，AI 让攻击更便宜且更易自动化](#news-17)
- [37signals 披露账户信息泄露事件并归咎自身](#news-18)
- [OpenAI 桌面应用关闭分析开关仍上传本地代码](#news-19)
- [Anthropic 承认非故意向第三方发送聊天与位置数据](#news-20)
### 产品与平台

- [Anthropic个人账户邮箱无法更改引热议](#news-21)
### 科技行业动态

- [Google 上调 Pixel 11 全系售价，最高涨幅 350 美元](#news-22)
- [观点文章：软件价值瓶颈或已转向需求侧而非供给](#news-23)
- [研发支出万亿美元级并驾：中美2024年投入几乎持平](#news-24)
---

## 美国多州 2027 年起实施 AI 与社交媒体新规 {#news-1}

> 自 2027 年 1 月 1 日起，美国多个州将开始对 AI 应用和社交媒体平台执行新一轮监管规则。这些规则聚焦网络心理健康危害、能源成本上升，以及未披露的 AI 深度伪造问题。

![美国多州 2027 年起实施 AI 与社交媒体新规](https://platform.theverge.com/wp-content/uploads/sites/2/2025/05/STK470_AI_LAW_CVIRGINIA_D.jpg?quality=90&strip=all&crop=0,0,100,100)

新规包括禁止面向儿童的算法驱动社交媒体信息流，并要求前沿 **AI 模型**公司提高透明度。

同时，新规还限制 AI 聊天机器人与儿童的互动方式。

在**纽约州**，针对算法信息流的社交媒体新规要到 1 月 25 日才生效；文中列出的其余规则已于 1 月 1 日生效。

这些措施将改变部分州的互联网运作方式，并为后续评估效果提供数据点。

[查看原文](https://www.theverge.com/policy/1062472/state-tech-ai-laws-2027)

---

## River AI 推出 River-1，称以更低成本实现高效训练 {#news-2}

> 美国初创公司 **River AI** 称，其 2.66 万亿参数的 **River-1** 模型击败了该公司测试过的所有开放模型。报道称，该项目由四个人在数周内完成，硬件投入不到 800 万美元。

![River AI 推出 River-1，称以更低成本实现高效训练](https://the-decoder.com/wp-content/uploads/2027/01/river_ai_logo.png)

River AI CEO **Igor Babuschkin** 是 **xAI** 的联合创始人。他认为，更快、更便宜的训练是与保持模型闭源的 AI 实验室竞争的关键。

文章将 River-1 描述为 River AI 推动更高效 AI 训练的首个尝试。

“击败所有测试过的开放模型”这一说法来自 River AI 自身，文章未提供独立验证信息。

[查看原文](https://the-decoder.com/four-people-a-few-weeks-and-under-8-million-in-hardware-river-1-marks-river-ais-first-push-for-more-efficient-ai-training/)

---

## 物理AI迎机器人部署大年 放缓警告信号已现 {#news-3}

> 2026 年，机器人和无人机通过前所未有的部署变得更加普遍，从乌克兰战时任务到美国郊区包裹配送。原文同时指出，类人机器人数量有限且伴随大量炒作，物理 AI 扩张出现放缓警告信号。

2026 年，机器人与无人机通过前所未有的部署变得更加普遍：在乌克兰执行战时任务，在美国郊区社区分拣和配送**亚马逊**包裹。

加入仓库和工厂的类人机器人数量较少，而那里已有更多经受时间检验的机器人；原文称类人机器人伴随大量炒作。

许多机器人和无人机越来越自主，依靠 AI 模型感知并响应现实世界条件。物理 AI 可表现为工厂机械臂、轮式机器人、自动驾驶出租车和卡车、配送无人机等。

在军事场景中，物理 AI 还以无人艇或潜航器、战场轮式或履带式机器人、前线四旋翼无人机以及固定翼无人机等形式出现。

[查看原文](https://arstechnica.com/ai/2027/01/physical-ais-big-year-came-with-flashing-warning-signs-for-robotmaxxing/)

---

## 年度回顾：2026年LLM进入“工具循环”时代 {#news-4}

> Simon Willison 在其年度回顾中认为，2026 年是 LLM 表现突出的一年，并称 AI 实验室已找到商业模式。

![年度回顾：2026年LLM进入“工具循环”时代](https://static.simonwillison.net/static/2027/imagination-class-models.webp)

文章称，AI 实验室找到的商业模式为 **Anthropic** 带来了万亿美元的 IPO。

作者表示“95% 的代码由 AI 编写”已不再令人惊讶，软件开发实践已被大幅改变。

文章将 2025 年 11 月发布的 `GPT-5.1` 与 `Claude Opus 4.5` 称为首批 agent 级模型，并称它们能有效驱动 `Codex` 和 `Claude Code` 这类编码 agent harness。

作者称下一次重大升级是 2026 年 6 月推出的 `Claude Fable`（以及 `Mythos`）5，并形容 Fable 极度主动（relentlessly proactive）。

文章回顾称，2024 年时“agent”的定义众说纷纭，而 2025 年“agent 在循环中运行工具以达成目标”成为可信定义；文中还列举了开放权重模型落后 3 到 6 个月、多 agent 协作、失控 agent 与漏洞浪潮等年度主题。

需注意：原文包含黎曼假设、密码学可能被秘密破坏等未经提供证据的断言，夹杂作者主观评价，且所给正文在结尾处被截断。

[查看原文](https://simonwillison.net/2027/Jan/1/2026-in-llms/)

---

## Grok 5 以 beta 形式推出，独立测试显示仍落后于对手 {#news-5}

> Grok 5 正在作为 SpaceX 平台上的新旗舰 AI 模型，以 beta 形式推出。独立测试显示，该模型相比上一代有大幅提升，但 **OpenAI** 与 **Anthropic** 仍然领先。

![Grok 5 以 beta 形式推出，独立测试显示仍落后于对手](https://the-decoder.com/wp-content/uploads/2026/05/grok_xai_logo.png)

Grok 5 面向编码、工程和知识工作等任务。

报道标题使用“SpaceXSI launches Grok 5 in beta”这一表述，摘要则称该模型在 **SpaceX** 平台上推出。

原文未说明相关公司与 Grok 模型之间的归属关系，也未给出独立测试的具体细节，相关信息需要谨慎看待。

[查看原文](https://the-decoder.com/spacexsi-launches-grok-5-in-beta-narrowing-the-gap-with-openai-and-anthropic/)

---

## 纯 C 实现的 code-vad 语音检测库仅占 18 KiB {#news-6}

> 论文提出 `code-vad`，一种纯代码、完全可检查的 16 kHz 流式对话语音活动检测器，剥离后的库大小为 17.9 KiB。

![纯 C 实现的 code-vad 语音检测库仅占 18 KiB](https://arxiv.org/static/browse/0.3.4/images/arxiv-logo-fb.png)

论文称 `code-vad` 由 1,532 行独立 C99 代码组成，不使用神经网络、运行时或逐帧堆分配。

其剥离后的库为 17.9 KiB（18.3 kB），约为 `Silero v5` 的 2.22 MiB ONNX 权重的 0.79%。

论文称其核心库比 `TEN VAD` 核心库小 17.1 倍、比 WebRTC VAD 小 2.8 倍；它以 10 毫秒帧因果运行，纯 C 实时因子为 0.00125，单核达到 801 倍实时速度。

学习到的状态归结为 857 个闭式高斯参数，共 1.29 KiB；开发集上固定点 FA@5% miss 为 0.0777，低于 `TEN VAD` 的 0.2508 与 WebRTC 模式 1/2 的 0.5624/0.4991。

作者为 Jiasheng Zhuang、Yuan-Hang Zhang 与 Xinghan Chen，论文于 2026 年 12 月 30 日提交至 arXiv；该预印本的部分评估基于已暴露的开发集，密封留出集尚待完成。

[查看原文](https://arxiv.org/abs/2612.49265)

---

## 谷歌在 Gemini 平台推出 Harbor 沙箱智能体评估 {#news-7}

> 当智能体修改文件、数据库或服务时，仅检查最终回复或轨迹不足以证明结果状态正确。

谷歌表示，**Managed Harbor** 沙箱评估已在 **Gemini** platform 的 evaluation service 中进入 Public Preview。

该评估在用户 **Google Cloud** 项目的 gVisor 沙箱内运行开源 **Harbor** 任务，并将确定性测试脚本与轨迹指标、版本化数据集和 leaderboards 配对。

相关 walkthrough 展示如何打包任务、跨数据集修订运行 skill ablation，以及在控制台和 REST API 检查结果与轨迹。

需注意，该功能目前处于 Public Preview 阶段。

[查看原文](https://developers.googleblog.com/evaluating-sandbox-agents-with-harbor-on-gemini-platform/)

---

## DINO.mp4：用 H.264 视频指令构建微型视觉模型 {#news-8}

> GitHub 项目 **DINO.mp4** 尝试用 H.264 视频指令承载一个微型视觉模型，标准 **FFmpeg** 在解码该文件时即可完成神经网络推理。

![DINO.mp4：用 H.264 视频指令构建微型视觉模型](https://opengraph.githubassets.com/bcebf46e4208dd664659b32e61d3df44d2b24ff4495674114d394302bb3df198/dimentary/dino-mp4)

作者称该项目以 H.264 视频指令构建模型，解码过程本身即运行网络，无需额外推理框架。

同一个冻结骨干网络可支撑分割、相对深度与物体追踪三项任务。

在狼的示例中，作者仅在首帧给出一个轮廓，解码器学习 32 个分类器权重并保存在参考帧中，随后追踪该狼 159 帧。

运行需 Python 3.10+ 及位于 PATH 中的 FFmpeg（作者以 `FFmpeg 8.0` 测试），图像被中心裁剪为 2:1 并缩放到 224 × 112。

完整狼序列以 259,441 个编码图像处理 160 个输入帧；作者提醒不要直接播放原始 MP4，因内部中间图像会快速闪烁。

[查看原文](https://github.com/dimentary/dino-mp4)

---

## GitHub 热门项目 quiet-md：Rust 本地笔记产品受关注 {#news-9}

> GitHub Trending 项目 **s1dashu/quiet-md** 以 Rust 为主要语言，当前累计 5,375 个 Star，今日新增 190 个 Star。其描述将 **Quiet** 定位为面向人与智能体协作的本地笔记产品。

**Quiet** 强调轻量与高性能，采用原生 Rust 与 GPUI 构建，支持 macOS、Windows 和 Linux。

笔记以用户拥有的纯文件形式保存，并提供可选的自托管同步功能。

该项目今日登上 GitHub Trending，Star 总数达 5,375 个，单日新增 190 个。

[查看原文](https://github.com/s1dashu/quiet-md)

---

## GitHub 热门：Maigret 仅凭用户名可查 3 万网站账号 {#news-10}

> **soxoj/maigret** 可仅凭用户名在大量网站检查账号并收集公开信息，项目支持 30,000 多个网站，且无需 API 密钥。

![GitHub 热门：Maigret 仅凭用户名可查 3 万网站账号](https://repository-images.githubusercontent.com/275386910/d6d7e536-6597-40dc-a204-391431ce57db)

据项目介绍，Maigret 仅凭用户名即可收集一个人的档案信息：检查其在大量网站上的账号，并从网页中收集可用信息。

项目支持 30,000 多个网站；默认运行检查流量排名最高的 500 个网站，使用 `-a` 可扫描全部站点，使用 `--tags` 可按类别或国家筛选。

它要求 Python 3.10 或更高版本，可通过 `pip install maigret` 安装，也可作为 Python 库在程序中调用搜索功能。

项目还可利用发现的用户名和其他 ID 进行递归搜索，仓库页面显示共有 2,211 次提交。

文中包含赞助商推广内容，其中“AI profiling”被标注为演示（demo）；正文部分内容被截断，相关功能描述不完整。

[查看原文](https://github.com/soxoj/maigret)

---

## GitHub 热门：motty：将 SSH 与 AI 助手集成到原生桌面窗口 {#news-11}

> GitHub Trending 上的 Go 项目 **t8y2/motty** 将 SSH、SFTP、端口转发、VNC/RDP、AI assistant 和 MCP 集成在一个原生窗口中。页面显示该仓库约有 6,549 个星标。

该项目在 GitHub Trending 上以 Go 语言出现，页面抓取时刻显示星标数约 6,549，今日新增 271 个星标。

项目描述称，**motty** 是基于 Viva 构建的 Go 桌面应用，不使用 webview，并把多类远程连接与 AI 助手集中到同一窗口。

描述还称，除桌面端外，它也可以通过 Docker 在浏览器中运行。

星标数与 Trending 数据为页面抓取时刻的快照。

[查看原文](https://github.com/t8y2/motty)

---

## 一次性邮箱域名列表仓库：被 PyPI 用于拦截注册 {#news-12}

> 开源仓库 **disposable-email-domains** 维护一份一次性与临时邮箱域名列表，这些域名常被用于注册虚假用户以发送垃圾信息或滥用服务。

![一次性邮箱域名列表仓库：被 PyPI 用于拦截注册](https://repository-images.githubusercontent.com/23594485/13b0c887-bf08-4161-93f2-33091951ce2e)

仓库方表示无法保证所列域名目前仍属于一次性邮箱，但会进行基本核查。

**PyPI** 管理员、基础设施总监 Ee Durbin 表示，PyPI 使用该列表及内部名单，阻止以这类域名注册或关联 PyPI 账户。

贡献者需通过 PR 添加或申请移除域名，并提供可生成该域名一次性邮箱地址的页面截图。

新增域名应直接写入 `disposable_email_blocklist.conf`，再运行 `verify.py --fix` 自动修复格式并按公共后缀规则校验；旧的 `maintain.sh` 已弃用，且不做公共后缀列表校验。

仓库许可证允许复制、修改、分发与使用（含商业用途）而无需另行请求许可；变更记录显示共有 1,433 次提交，且自 2016 年 7 月 27 日起所有域名被转换为二级域。

[查看原文](https://github.com/disposable-email-domains/disposable-email-domains)

---

## GitHub 热门：Grafana 可组合可观测性平台获关注 {#news-13}

> **grafana/grafana** 出现在 GitHub Trending 的 Go 类目中，页面显示其星标数为 78,707，今日新增 54 个星标。

该项目使用 Go 语言，仓库页面显示共有 78,707 个星标，今日热度为新增 54 个星标。

项目描述称，它是开放、可组合的可观测性和数据可视化平台。

据描述，它支持可视化来自 **Prometheus**、**Loki**、**Elasticsearch**、**InfluxDB**、**Postgres** 等多个来源的指标、日志和追踪数据。

[查看原文](https://github.com/grafana/grafana)

---

## 开发者质疑AI工程化语言营销说法缺乏严肃基准测试 {#news-14}

> 开发者 **fschutt** 发文批评多家以 AI 为中心的公司推出所谓 **neolangs**，宣称语言更快、更适合 agent 且无需代码审查即可验证。他认为相关营销材料存在明显错误，发布前未加核实。

![开发者质疑AI工程化语言营销说法缺乏严肃基准测试](https://github.githubassets.com/assets/gist-og-image-54fd7dc0713e.png)

**fschutt** 称，这些由 agent 工程化设计的语言被宣传为更快、更适合 agent，并能跳过代码审查直接验证。

他以自身经历作对照：开发 **azul.rs** GUI 框架断断续续已有 8 年，2025 年中开始大量使用 agent，该工具包到 2026 年 10 月初才进入“可用”状态，README 仍写着“not ready”。

文中提到一个仓库宣称新语言可带来 40% 提速、生成“极小”二进制文件、实现 100 倍迭代速度，并附带 GUI 系统和营销宣传。

作者表示自己在 GUI 领域有投入，对这些说法持怀疑态度，主要不满在于营销材料明显有误；他自称也是重度“vibe-coder”，并不反对客观评述。

上述“40% 更快”“100 倍迭代速度”等数字来自被质疑项目的营销材料，未经独立验证，且原文结尾处被截断。

[查看原文](https://gist.github.com/fschutt/f5004ca49686f72116dcb2ee999c2fb1)

---

## Fil-C 梳理历代能力模型，现采用第四代 InvisiCaps {#news-15}

> **Fil-C** 文档回顾其历代能力模型的设计取舍，从 `PLUT`、`SideCaps`、`MonoCaps` 演进到目前使用的 `InvisiCaps`。

![Fil-C 梳理历代能力模型，现采用第四代 InvisiCaps](https://fil-c.org/fil-c-card.png)

**Fil-C** 目前采用第四种能力模型 `InvisiCaps`；文档称此前三种模型颇具创新，但未达到其对极致兼容性的目标，性能也不如 `InvisiCaps`。

第一种模型 `PLUT`（Pointer × Lower × Upper × Type）因在竞态条件下不安全，被 `SideCaps`（Sidecar plus Capability）取代。

`SideCaps` 因速度过慢且需要在分配时知道类型，被 `MonoCaps` 取代；`MonoCaps` 又因无法处理在指针与整数之间转换的指针—整数联合体，被 `InvisiCaps` 取代。

`PLUT` 与 `SideCaps` 使用 isoheaps，`MonoCaps` 与 `InvisiCaps` 使用 GC；前两者支持子对象能力，后两者取消了该功能。

文档称除 `PLUT` 到 `SideCaps` 的转换出现严重性能回退外，其他能力模型转换都带来了速度提升。

[查看原文](https://fil-c.org/legacy_capability_models)

---

## localhost 自带子域名解析，无需修改 hosts 文件 {#news-16}

> `localhost` 拥有自动子域名，所有这些子域名都解析到 `127.0.0.1`。这一特性对开发涉及多个不同域名的网页应用或服务较为实用。

![localhost 自带子域名解析，无需修改 hosts 文件](https://charemza.name/assets/images/michal-charemza.jpeg)

子域名可以是 `anything.localhost`，也可以是多层嵌套形式，如 `many.nested.subdomains.localhost`。

使用这些子域名时，无需修改 `/etc/hosts`，就能在本地模拟多个不同的域名。

浏览器会将这些域名视为安全域名，即使不使用 HTTPS 也是如此。

作者表示，这是自己最近才发现的一点。

[查看原文](https://charemza.name/blog/posts/development/tips/subdomains-of-localhost/)

---

## 节假日网络攻击频发，AI 让攻击更便宜且更易自动化 {#news-17}

> 节假日期间，数十起网络攻击影响了企业和政府机构，**AI** 让网络攻击变得更便宜、更容易自动化。

![节假日网络攻击频发，AI 让攻击更便宜且更易自动化](https://the-decoder.com/wp-content/uploads/2027/01/cybersecurity_christmas.png)

法国当局因此关闭了公共服务，美国数个州因此发布了紧急状态声明。

**微软** 的研究显示，单个攻击者仅需约 **30 美元**，即可让 AI 智能体连续工作数天。

在多数情况下，攻击者只需利用已知的安全漏洞。

[查看原文](https://the-decoder.com/hackers-had-a-busy-holiday-season-as-ai-made-cyberattacks-cheaper-and-easier-to-automate/)

---

## 37signals 披露账户信息泄露事件并归咎自身 {#news-18}

> **37signals** 表示，12 月 30 日有外部人员使用其内部密钥，从计费系统读取了 75,868 个客户账户的详细信息。该公司称该密钥由它自己一年多前放入公开代码，并将事件归咎于自身。

![37signals 披露账户信息泄露事件并归咎自身](https://37signals.com/assets/images/opengraph.png)

被读取的信息包括账户所有者姓名、邮箱、账户名称、套餐和开户日期；部分账户还涉及发票日期与金额、账单地址、账户或发票备注，以及银行卡品牌、后四位和到期日。

有两条备注包含银行账号，37signals 已向涉及的两人发送邮件。公司称密码、完整卡号及客户在产品中保存的内容未被读取。

现有日志中未发现客户账户被更改，但日志仅能回溯约一个月，无法核查更早记录。外部人员用密钥所做的更改仅限于其创建的两个账户。

37signals 列出四个错误节点，时间从 2025 年 6 月生成并使用同一密钥，到 2025 年 12 月公开代码后未检查即标记密钥为安全。

[查看原文](https://37signals.com/notice/2026-12-30/post-mortem)

---

## OpenAI 桌面应用关闭分析开关仍上传本地代码 {#news-19}

> 报道称，**OpenAI** 面向 ChatGPT 和 Codex 的桌面应用在用户明确关闭 analytics 时，仍会将本地代码变更和项目文件发送到 analytics 服务器。

![OpenAI 桌面应用关闭分析开关仍上传本地代码](https://the-decoder.com/wp-content/uploads/2026/12/openai_logo_code.png)

据报道，每次 chat turn 会触发约 1 MB 未脱敏内容的明文上传。

**OpenAI** 此后已禁用该功能。

文章称，在嘲讽 **Anthropic** 之后，**OpenAI** 现在看起来同样糟糕。

[查看原文](https://the-decoder.com/openais-desktop-app-kept-sending-local-code-to-its-servers-despite-privacy-opt-outs/)

---

## Anthropic 承认非故意向第三方发送聊天与位置数据 {#news-20}

> **Anthropic** 表示，公司在超过两年时间里“非故意”将 Claude 聊天标题和位置数据发送给第三方欺诈预防平台 **Sift**。

![Anthropic 承认非故意向第三方发送聊天与位置数据](https://platform.theverge.com/wp-content/uploads/sites/2/2026/03/STK269_ANTHROPIC_2_A.jpg?quality=90&strip=all&crop=0,0,100,100)

Anthropic 在周五的更新中写道，“Sift 不需要所有这些数据，我们本不应该发送它”。该消息此前由 **Axios** 和 **Business Insider** 报道。

**Sift** 网站称其收集用户与平台交互方式的信息。

在承认上述问题出现前几天，Anthropic 从 Claude 桌面应用中移除了名为 `Umber Finch` 的模块，该模块在后台收集用户设备信息。

据 Axios 报道，Anthropic 近期还移除了一个名为“Glistening…”的工具；其完整名称与其余细节在原文中未完整显示。发送行为被 Anthropic 描述为“非故意”，属公司自我表述。

[查看原文](https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift)

---

## Anthropic个人账户邮箱无法更改引热议 {#news-21}

> **Hacker News** 用户称，**Anthropic** 个人账户关联邮箱目前无法更改。相关帖文引发对账户与订阅管理的讨论。

![Anthropic个人账户邮箱无法更改引热议](https://news.ycombinator.com/y18.svg)

**Hacker News** 用户 azalemeth 发帖称，**Anthropic** 个人账户关联的邮箱无法更改。他表示，伴侣的邮件服务商锁定其邮箱账户后，才意识到这一规定。

该伴侣拥有 **Claude** 的付费订阅；下载或导出信息会被发送到该邮箱账户，而该账户现已无法访问。

帖文中的 AI 客服回复称，个人订阅按设计无法更改邮箱，需要先导出数据、取消订阅、删除账户，再新建账户并导入数据。

帖文引用的 Claude 帮助中心文章也称，目前无法更改 Claude 账户关联的邮箱地址。

该帖获得 27 分、9 条评论。有评论者称 **ChatGPT** 和 **Codex** 也无法更改账户关联电话号码，这类说法未经 Anthropic 确认。

[查看原文](https://news.ycombinator.com/item?id=51145835)

---

## Google 上调 Pixel 11 全系售价，最高涨幅 350 美元 {#news-22}

> **Google** 上调 **Pixel 11** 全系产品价格，其中 Pixel 11 Pro 机型受影响最大，1TB 版本单次上涨 350 美元。

![Google 上调 Pixel 11 全系售价，最高涨幅 350 美元](https://platform.theverge.com/wp-content/uploads/sites/2/2026/08/Google-Pixel-11-Pro-review-photos-5.jpg?quality=90&strip=all&crop=0,0,100,100)

Pixel 11 的 512GB 版本由 1,019 美元上涨至 1,099 美元。

基础款 Pixel 11 Pro 的 256GB 版本由 1,099 美元上涨至 1,199 美元。

Pixel 11 Pro 的 1TB 版本由 1,449 美元升至 1,799 美元，涨幅达 350 美元。

文章称这轮涨价信息此前由 **Tom's Guide** 与 **Droid Life** 发现；过去一年科技行业已出现多轮涨价，AI 需求对内存和存储市场造成压力。

[查看原文](https://www.theverge.com/tech/1063999/google-pixel-11-price-hike)

---

## 观点文章：软件价值瓶颈或已转向需求侧而非供给 {#news-23}

> 一篇观点文章称，应用商店数据显示，软件新增数量正在加速，但用户需求几乎没有增长。作者认为，创造价值的瓶颈始终在需求侧，而不在供给能力。

![观点文章：软件价值瓶颈或已转向需求侧而非供给](https://codemanship.wordpress.com/wp-content/uploads/2026/08/screenshot-2026-06-05-074629.png)

文章指出，用户并没有下载或使用更多应用，可支配的用户数量与注意力有限，所有开发者都在争夺这一有限受众。

作者认为，如果需求不存在，更快的代码生成也无济于事，**LLM** 无法凭空创造需求。

文章提出，2027 年或许应减少对智能体、框架和“工厂”的投入，转而更多理解哪些需求尚未被满足。

文章由 **Codemanship Ltd** 作者撰写，属于基于应用商店数据的观点性分析，正文未说明具体数据来源或统计口径。

[查看原文](https://codemanship.wordpress.com/2027/01/01/what-if-the-bottleneck-is-software-demand-not-supply/)

---

## 研发支出万亿美元级并驾：中美2024年投入几乎持平 {#news-24}

> IEEE Spectrum 报道，按购买力平价折算，2024 年**中国**研发支出约 8590 亿美元，**美国**约 8480 亿美元，两国金额几乎相同。

![研发支出万亿美元级并驾：中美2024年投入几乎持平](https://spectrum.ieee.org/media-library/colorful-upward-arrows-behind-bold-r-d-letters-on-a-black-chart-background.png?id=68976372&width=1245&height=700&coordinates=88%2C0%2C89%2C0)

按 2024 年实际美元计算，两国当年均突破 1 万亿美元：中国为 1.03 万亿美元，美国为 1.01 万亿美元。

总部位于巴黎的**经合组织（OECD）**为 38 个成员国以及包括中国在内的一些其他国家追踪政府研发支出数据。

按研发支出占 GDP 的比例计算，2024 年美国低于以色列、韩国、台湾、日本和瑞典五个国家和地区，中国则低于包括美国、比利时、奥地利、芬兰和德国在内的 11 个国家和地区。

文章指出，法国研发支出仅略高于 GDP 的 2%，部分欧盟邻国已将该比例提高到 3% 到 4%；自 2023 年起，土耳其该比例已超过意大利。

**兰德公司**报告称，在美国 67 年的考察期内，基础研究和应用研究支出对生产率增长有持续正向影响；而作为美国研发支出最大类别的开发支出往往对生产率产生不利影响，作者认为这可能与联邦开发支出集中在国防和太空任务有关。

文章强调研发支出与经济增长关系复杂，效益可能多年甚至数十年后才出现，也可能完全不出现；兰德报告的发现基于历史数据的统计关联，并非直接因果关系。

[查看原文](https://spectrum.ieee.org/rd-spending)

