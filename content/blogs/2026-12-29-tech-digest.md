---
title: 科技早报 2026-12-29
category: "科技, 科技早报"
excerpt: 特朗普拒签AI芯片出口管制法案，OpenAI提议以困惑度设AI发展节奏上限，Mistral与施普林格·自然披露安全事件。
lastEdited: 2026年12月29日
tags: [科技早报, AI芯片出口管制, OpenAI, AI安全, 开源生态, GitHub热门项目, MCP, 隐私安全]
imageUrl: 
---

## 概览

### 要闻

- [特朗普拒签AI出口管制法案，但将允许其生效](#news-1)
### AI 与机器学习

- [OpenAI 提议用困惑度给 AI 发展节奏设共同上限](#news-2)
- [DeepMind研究人员：AI协同能力不足，岗位暂时安全](#news-3)
- [Gemini Helium 与 Antigravity 机器人套件更新](#news-4)
- [Stem Fission 开源音乐源分离模型：可将歌曲拆为人声、贝斯、鼓等](#news-5)
- [新基准显示：指令含糊或拖累 AI 编程代理表现](#news-6)
- [MedGemma 2 E4B 登陆 Google AI Edge，支持 100% 离线运行](#news-7)
### GitHub 热门项目

- [GitHub 热门项目 NVIDIA Warp：GPU 加速仿真与机器学习框架](#news-8)
- [开源红队工具 RedClaw：面向 AI agent 的渗透测试进入 beta](#news-9)
- [GitHub 热门项目 Puter：可自托管的开源互联网计算机](#news-10)
- [Rust项目KONTRA：开源采样器可加载Kontakt音色库](#news-11)
- [GitHub 热门项目：Fabric，一个用 AI 增强人类能力的开源框架](#news-12)
- [Moltskin-Browser 登 GitHub Trending，自述为反检测指纹浏览器](#news-13)
### 开源生态

- [FastAPI 现已通过 FastMCP 支持 MCP](#news-14)
- [Linux man-pages 维护者宣布暂停项目：资金难以为继](#news-15)
- [Asahi Linux 发布进展报告：M5 设备初步显示企鹅画面](#news-16)
- [开源 AI 采购安全评估工具包发布：对照 OWASP LLM v2.0 与 NIST 标准](#news-17)
### 安全与隐私

- [Mistral AI 披露 Vibe 沙箱遭入侵 敦促用户轮换凭证](#news-18)
- [Anthropic 被指 Claude 应用隐藏收集数据](#news-19)
- [年度回顾称 2026 年 AI 深刻改变安全领域格局](#news-20)
- [施普林格·自然遭网络攻击 旗下网站离线数日](#news-21)
### 产品与平台

- [谷歌称 2027 年 1 月起 AI 代理访问广告平台需获许可](#news-22)
- [Google AI Studio升级：免费应用发布与数据监控](#news-23)
### 硬件与芯片

- [神经形态计算或于 2027 年进入消费市场](#news-24)
---

## 特朗普拒签AI出口管制法案，但将允许其生效 {#news-1}

> 美国总统**特朗普**表示不会签署限制中国获取先进AI芯片的出口管制法案，但会允许该法案成为法律。

![特朗普拒签AI出口管制法案，但将允许其生效](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/gettyimages-2310719563.jpg?quality=90&strip=all&crop=0,0,100,100)

特朗普周日在 Truth Social 发帖称，该立法"方向错误"，并会对美中关系造成"严重损害"。

国会上周一致通过了《2026 年出口管制现代化法案》。

法案推动因素包括对AI芯片走私的担忧，以及英伟达CEO**黄仁勋**与一名被指为中国间谍人士的婚外情传闻。

法案包含一系列规则，禁止向中国出售英伟达最先进的 **Blackwell** 芯片，并对特朗普提出要求；相关要求的具体内容因原文截断未完整呈现。

[查看原文](https://www.theverge.com/ai-artificial-intelligence/1062867/trump-export-controls-modernization-act)

---

## OpenAI 提议用困惑度给 AI 发展节奏设共同上限 {#news-2}

> **OpenAI** 首席科学家 Jakub Pachocki 在 11 月提出用“困惑度”调节 AI 发展节奏，并建议 AI 公司可就此商定共同上限。OpenAI 同时公布了多年内部测量数据，不到两周后 **Anthropic** 也公布了自身数据。

![OpenAI 提议用困惑度给 AI 发展节奏设共同上限](https://techcrunch.com/wp-content/uploads/2025/10/getty-perplexity.jpg?resize=1200,800)

**OpenAI** 于 2024 年发布的 `o1` 在复杂数学和编码问题上明显优于 `GPT-4o`。“困惑度”（perplexity）衡量模型预测文本后续内容的准确程度，模型越不“惊讶”，分数越低。

AI 评估机构 **METR** 的初步分析显示，`GPT-4o` 和 `o1` 背后的基础模型完成第一阶段训练时困惑度分数完全相同，尽管二者推理能力差异明显。

Pachocki 在 11 月提出用困惑度调节 AI 发展节奏，AI 公司可就此商定共同上限；OpenAI 使用困惑度的对数形式（即预训练损失）追踪模型表现。

首席执行官 Sam Altman 称 Pachocki 的帖子是 OpenAI 近期最重要发布之一。Pachocki 承认，公开内部分数“让竞争对手更清楚我们所处的位置”。

研究者在实践中发现困惑度指标存在明显缺陷，两家公司能否就界限达成一致尚不确定。

[查看原文](https://techcrunch.com/2026/12/28/openai-thinks-perplexity-could-help-put-a-speed-limit-on-ai-researchers-see-some-blind-spots/)

---

## DeepMind研究人员：AI协同能力不足，岗位暂时安全 {#news-3}

> **Google Deepmind** 研究人员提出理论模型认为，当前人工智能擅长单个任务却难以协同工作，这或许解释了AI尚未颠覆经济。

![DeepMind研究人员：AI协同能力不足，岗位暂时安全](https://the-decoder.com/wp-content/uploads/2026/12/neural_net_mosaic_human_intelligence.png)

研究人员的理论模型认为，这种协同能力差距可能解释了为何人工智能尚未颠覆经济。

他们称，人类团队目前凭借其所说的“mosaic intelligence”（拼贴智能）占据优势。

研究人员表示，一旦AI在协调配合方面足够出色，公司规模、就业和工资都可能突然发生变化。

[查看原文](https://the-decoder.com/your-job-is-safe-for-now-only-because-ai-is-still-terrible-at-working-together-deepmind-researchers-say/)

---

## Gemini Helium 与 Antigravity 机器人套件更新 {#news-4}

> **Google** 发布 `Gemini Helium`，并为其**Antigravity** 机器人套件新增多类插件，覆盖规划控制、仿真、硬件设计与人机交互。

![Gemini Helium 与 Antigravity 机器人套件更新](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/banner_robotics_helium.2e16d0ba.fill-1200x600.png)

**Google** 发布 `Gemini Helium`，在智能体编码与多模态推理方面增强，同时效率更高。

在多种机器人工作流中，`Helium` 相比 `Hydrogen` 提升任务准确率，并减少实际耗时与 token 用量。

**Google Antigravity** 新增机器人套件插件，覆盖规划与控制、仿真、硬件设计及人机交互等领域。

仿真场景下可直接使用 `MuJoCo Studio` 创建 3D 资产、交互式构建并验证场景，并执行物理审计。

一项交互控制任务中，配合升级技能最多提速 55%，总 token 用量最多减少 58%，基线为 `Hydrogen` 与旧插件。

硬件测试中，ChArUco 校准使相机扫描重投影误差最多降低 51%，系统辨识将留出关节跟踪误差最多降低 24%。

上述百分比来自单个任务或单条机械臂测试，并非覆盖所有场景的通用数值。

[查看原文](https://developers.googleblog.com/go-agentic-across-robotics-domains-with-gemini-helium-and-google-antigravity/)

---

## Stem Fission 开源音乐源分离模型：可将歌曲拆为人声、贝斯、鼓等 {#news-5}

> **Stem Fission** 是一个可把歌曲分离为人声、贝斯、鼓和其他乐器的音乐源分离模型。

![Stem Fission 开源音乐源分离模型：可将歌曲拆为人声、贝斯、鼓等](https://opengraph.githubassets.com/6baf331e1a7f16498e56e981eab79767e797fb12c3a45939eacf7f3908e6a500/facebookresearch/stem-fission)

项目称，该模型在发布时达到最先进水平；人类听众对输出质量的评分平均与真实分离音轨相当。这些性能表述来自项目自身说明，未附独立评测细节。

默认的 `v1-Large` 模型有 1034M 参数，需要 4.1 GB 存储，在 bf16 下需要 7 GB 显存。

`v1-Small` 模型有 444M 参数，需要 1.8 GB 存储和 4 GB 显存，运行速度约为大模型的 40 倍。

`dereverb-v1-Large` 模型有 909M 参数，用于将孤立人声分离为人声与混响。

项目需要 Python 3.11 或更高版本，并强烈建议使用 GPU；仓库包含参考推理代码，并指出可用调优内核进一步优化推理，但这些内核未在此提供。

[查看原文](https://github.com/facebookresearch/stem-fission)

---

## 新基准显示：指令含糊或拖累 AI 编程代理表现 {#news-6}

> 新基准 **Senior SWE-bench** 显示，向 AI 模型提供简短而非详细的任务指令时，表现最佳的模型得分也有限。

![新基准显示：指令含糊或拖累 AI 编程代理表现](https://the-decoder.com/wp-content/uploads/2026/12/llm_coding.png)

该基准向 18 个领先 AI 模型提供简短的编程任务指令，而非详细提示。

即使表现最好的 **Claude Fable 5**，在同时计入正确性和代码质量时也只得到 34.6%。

更精确的指令平均使正确解决方案的比例提高 24.6 个百分点。

报道未说明评测方法与样本规模等细节，相关结果尚待进一步核验。

[查看原文](https://the-decoder.com/vague-prompts-are-holding-your-ai-coding-agent-back-new-benchmark-shows/)

---

## MedGemma 2 E4B 登陆 Google AI Edge，支持 100% 离线运行 {#news-7}

> `MedGemma 2 E4B` 现已可在 **Google AI Edge** 上使用，支持多模态与工具调用，并可在完全离线的情况下运行。

该模型采用混合精度 INT4 量化，活跃内存约为 4–5 GB。

开发者可通过 `LiteRT-LM` 使用预转换的 `.litertlm` 检查点快速制作原型。

开发者也可微调并转换自定义权重，覆盖移动端、桌面端和 Web 环境。

新的 **Biosafety Docs Demo** 展示了基于 `EmbeddingGemma 2` 的设备端 RAG，支持可验证的逐行文档引用。

[查看原文](https://developers.googleblog.com/bringing-health-ai-to-the-edge-with-medgemma-2/)

---

## GitHub 热门项目 NVIDIA Warp：GPU 加速仿真与机器学习框架 {#news-8}

> **NVIDIA** 的 **Warp** 是一个用于 GPU 加速仿真、机器人和机器学习的 Python 框架，可将普通 Python 函数即时编译为可在 CPU 或 GPU 上运行的内核。

![GitHub 热门项目 NVIDIA Warp：GPU 加速仿真与机器学习框架](https://opengraph.githubassets.com/d7924dd66fe939251de81035f680cbbcd116588b1f00463f56f292e197f05579/NVIDIA/warp)

**Warp** 可将普通 Python 函数即时编译（JIT）为高效内核代码，并在 CPU 或 GPU 上执行。

框架提供物理仿真、机器人、几何处理等原语，内核可微分，并可与 **PyTorch**、**JAX**、**Paddle** 等机器学习框架配合使用。

安装 Warp 需要 `Python 3.11` 或更高版本，PyPI wheel 覆盖 Windows、Linux 和 macOS（Apple Silicon）。

Windows 和 Linux 的 wheel 支持 CPU 执行与 CUDA 加速；macOS 支持 CPU 执行但不支持 Metal 加速；Windows Arm64 支持被标注为实验性。

该仓库共有 7,783 次提交。

[查看原文](https://github.com/NVIDIA/warp)

---

## 开源红队工具 RedClaw：面向 AI agent 的渗透测试进入 beta {#news-9}

> RedClaw 被描述为具备一等 agent 红队能力的 AI 原生渗透测试工具，项目处于 beta 阶段，引擎以 AGPL-3.0 开源并提供托管 beta 版本。

![开源红队工具 RedClaw：面向 AI agent 的渗透测试进入 beta](https://opengraph.githubassets.com/6418150c5637def4e7bdbf6d4eb8bbce751e70cdc34853147ae05d261c12f2fd/1clawAI/redclaw)

项目自述称，RedClaw 可执行自主代码与 Web 评估（SAST + DAST），并针对 AI agent 本身发起攻击。

其攻击面向提示注入、工具滥用，以及通过真实攻击链进行的密钥外泄；仓库提供 `scan`、`report`、`demo`、`engage` 四个命令。

其中 `demo` 可完全本地运行，无需网络和 API 密钥；默认构建不含 TLS 栈和网络依赖，面向 HTTP 端点的实时 agent 红队功能位于 `http-target` 特性之后。

`SAFETY.md` 描述了“安全脊梁”，即带签名的默认拒绝范围机制，用于把运行约束在授权范围内；项目提醒仅可测试自有或获明确授权的系统，并称该机制是护栏而非授权。

仓库显示有 48 次提交，包含 `SPEC.md`、`SELF-HOSTING.md` 等文档。

上述信息来自项目自述的仓库说明，项目仍处于 beta，README 提示该工具执行真实攻击。

[查看原文](https://github.com/1clawAI/redclaw)

---

## GitHub 热门项目 Puter：可自托管的开源互联网计算机 {#news-10}

> **Puter** 是一个开源、可自托管的互联网计算机，设计目标为功能丰富、快速且高度可扩展，同时也在 puter.com 提供托管服务。

![GitHub 热门项目 Puter：可自托管的开源互联网计算机](https://repository-images.githubusercontent.com/766341786/5e729d54-12e9-4552-b394-b75aca569e42)

**Puter** 提供从记事本、摄像头到办公套件（Office Suite）和 AI Builder 等功能。

面向开发者，Puter 提供 AI、云存储、数据库和服务端无服务器 Worker（Serverless Workers）。

本地开发可先执行 `npm install`，再执行 `npm start`，随后访问 `http://puter.localhost:4100`。

项目提供自托管安装脚本：Linux/macOS 使用 `curl` 命令，Windows 使用 PowerShell 的 `irm` 命令。

仓库内容除非另有明确说明，均采用 AGPL-3.0 许可；原文提到许可条款存在例外，且第三方许可说明处被截断。该仓库共有 7,941 次提交。

[查看原文](https://github.com/HeyPuter/puter)

---

## Rust项目KONTRA：开源采样器可加载Kontakt音色库 {#news-11}

> GitHub Trending 项目 **DerpcatMusic/KONTRA** 以 Rust 开发，今日新增60颗星，累计271颗星。

项目描述为免费、开源的采样器，可加载 **Kontakt** 和 **UVI/Falcon** 音色库。

该软件提供 `CLAP`、`VST3`、`AU` 及独立运行版本。

支持 **Windows**、**macOS** 和 **Linux** 平台。

[查看原文](https://github.com/DerpcatMusic/KONTRA)

---

## GitHub 热门项目：Fabric，一个用 AI 增强人类能力的开源框架 {#news-12}

> **danielmiessler/Fabric** 登上 GitHub Trending，用模块化提示词系统尝试让 AI 服务于具体问题。

该仓库以 **Go** 语言开发，目前拥有 45,037 颗星，今日趋势新增 10 颗星。

据项目描述，**Fabric** 是一个使用 AI 增强人类能力的开源框架。

它提供模块化系统，通过众包的一组 AI 提示词来解决特定问题，并可在任何地方使用。

[查看原文](https://github.com/danielmiessler/Fabric)

---

## Moltskin-Browser 登 GitHub Trending，自述为反检测指纹浏览器 {#news-13}

> 仓库 **yushui2022/Moltskin-Browser** 进入 GitHub Trending 的 Python 榜单，当日新增 532 个 star。

仓库主要语言为 **Python**，星标数 1,558，当日进入 Trending。

仓库描述称其是一款基于打过补丁的 Chromium 的开源反检测指纹浏览器，支持隔离配置文件与代理。

描述还提到面向 AI agent 的本地运行时，适用对象包括 Claude、GPT/Codex、Antigravity 和 MCP。

上述定位与功能均来自仓库自述，未经第三方独立验证。

[查看原文](https://github.com/yushui2022/Moltskin-Browser)

---

## FastAPI 现已通过 FastMCP 支持 MCP {#news-14}

> FastAPI 官方文档称，其现已通过 FastMCP 实现对 Model Context Protocol（MCP）的支持。

![FastAPI 现已通过 FastMCP 支持 MCP](https://fastapi.tiangolo.com/img/sponsors/blockbee-banner.png)

安装时可执行 `uv add "fastapi[standard,mcp]"`，以包含 FastMCP 的方式安装支持 MCP 的 FastAPI。

调用 `app.mcp()` 会在 `/mcp` 创建一个 FastMCP server；`@mcp.tool` 装饰器使函数成为可被 AI 应用发现的工具，FastMCP 借助函数的 docstring 与类型注解说明工具用途及参数。

开发者可用 Streamable HTTP 将 MCP 客户端连接至 `http://127.0.0.1:8000/mcp`，并通过 FastMCP CLI 列出和调用工具；`app.mcp("/assistant")` 可更改服务器路径，同一函数还能同时用作 FastAPI 接口与 MCP 工具。

文档警告：默认情况下任何能访问 MCP 服务器的人都可以调用其工具，FastAPI 依赖（包括全局依赖）不适用于 MCP 工具，因此也未对 MCP 工具实施身份验证。

[查看原文](https://fastapi.tiangolo.com/tutorial/mcp/)

---

## Linux man-pages 维护者宣布暂停项目：资金难以为继 {#news-15}

> **Linux man-pages** 维护者 Alejandro Colomar 表示，因无法在经济上继续支撑，他将暂时且无限期停止该项目及 **shadow** 项目的工作。

![Linux man-pages 维护者宣布暂停项目：资金难以为继](https://static.lwn.net/images/logo/barepenguin-70.webp)

Colomar 称，他过去两年依据与多家赞助方的协议维护 Linux man-pages，但协议金额始于其提议区间的低端，奖金从未增加，赞助方数量也已从 5 家减少到 3 家。

他还表示，原从 **Google** 漏洞狩猎项目获得的资金似已停止，Google 认为相关 shadow 安全工作不属于项目范围；**Sovereign Tech Agency** 等机构至今未回应其赞助请求。

**Linux Foundation** 未参与赞助，尽管协助处理了赞助方事宜。Colomar 再次呼吁关心这两个项目未来的公司提供赞助；他未说明恢复条件与时间。

[查看原文](https://lwn.net/ml/all/ay2sbs7hA4yy04_x@devuan/)

---

## Asahi Linux 发布进展报告：M5 设备初步显示企鹅画面 {#news-16}

> Linux 7.4 已正式发布，Asahi Linux 同步发布本轮进展报告，M5 系列设备已有足以启动并显示画面显示的初步 DeviceTrees。

![Asahi Linux 发布进展报告：M5 设备初步显示企鹅画面](https://asahilinux.org/img/AsahiLinux_logomark_256px.png)

**Yureka** 提交了 **M5** 系列设备的初步 DeviceTrees，目前足以启动并在 framebuffer 中显示“企鹅画面”。

**Michael Reeves** 提交了 **M3** 系列 SoC 的 CPU 工作点信息，对能源感知调度与 CPU 频率控制具有重要意义。

邮件列表仍在讨论 **AVD 驱动**、**macaudio 驱动**以及 M3 设备的 USB 支持等上游化工作，尚未确定。

音频方面，扬声器已支持最高 96 kHz 播放，耳机插孔最高 192 kHz；多数机器使用 **TAS2764** 变体，M1 MacBook Air 等使用 **TAS2770**，耳机插孔则采用 **CS42L42** 的两种变体。

在 M1 MacBook Air 与 M1 MacBook Pro 上以 96 kHz 播放时出现 **speakersafetyd** 崩溃报告，原因为编解码器电压与电流传感数据损坏。原文正文在解释 I2S 时序处被截断。

[查看原文](https://asahilinux.org/2026/12/progress-report-7-4/)

---

## 开源 AI 采购安全评估工具包发布：对照 OWASP LLM v2.0 与 NIST 标准 {#news-17}

> 由 **Aligned Institute** 维护的开源工具包提供 30 项标准化控制，用于评估 AI 供应商的安全与采购风险。

![开源 AI 采购安全评估工具包发布：对照 OWASP LLM v2.0 与 NIST 标准](https://repository-images.githubusercontent.com/1515501756/cfbbe3a5-05e5-41b2-b35e-2bc89997670e)

该工具包面向企业 **CISO**、IT 风险委员会、并购技术尽职调查团队，以及网络保险承保人。

30 项控制映射至 OWASP LLM Top 10 v2.0（2025）、MITRE ATLAS、NIST AI RMF 1.0 与 NIST AI 600-1，并覆盖网络保险、科技 E&O 的 GenAI 承保前检查项 UW-1 至 UW-10。

工具包区分供应商的自我声明（`SELF_ATTESTED`）与经过实证验证（`VERIFIED_EMPIRICAL`）的状态。

仓库包含供应商评估清单、NIST AI 600-1 采购矩阵、CSV/JSON 评分表，以及用于评分的 Python 3 命令行工具。

项目还提供无需登录、不存储数据的交互式网页版本。

[查看原文](https://github.com/Aligned-Institute/owasp-llm-procurement-checklist)

---

## Mistral AI 披露 Vibe 沙箱遭入侵 敦促用户轮换凭证 {#news-18}

> **Mistral AI** 披露其 **Vibe** 沙箱遭未经授权访问，已通知受影响客户撤销或轮换可能暴露的密钥与凭证。公司表示，无法确认各个沙箱中具体存在哪些数据，也无法确认实际被复制了什么。

![Mistral AI 披露 Vibe 沙箱遭入侵 敦促用户轮换凭证](https://www.bleepstatic.com/content/hl-images/2026/12/28/Mistral-AI.jpg)

**Mistral AI** 通知客户称，攻击者在 11 月初未经授权访问了其 **Vibe** 沙箱，构成一起安全事件。

公司自 12 月 24 日起向受影响客户发送邮件，要求撤销或轮换临时 Vibe 环境中可能存放的密钥或凭证。

调查确认，被访问的是 2026 年 11 月 3 日和 4 日创建的有限数量沙箱，只有攻击期间处于活动状态的沙箱可被访问。

Mistral 表示无法确认各沙箱中具体存有哪些数据、实际被复制了什么，可能涉及 **GitHub** 源代码仓库、上传至 Vibe 的文件及会话内容与历史。

发言人表示，攻击在数小时内被控制，被盗凭证已撤销，受影响沙箱环境已下线；公司未披露受影响客户数量，也未将攻击归因于特定方。

[查看原文](https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/)

---

## Anthropic 被指 Claude 应用隐藏收集数据 {#news-19}

> 一名用户报告后，**Anthropic** 关闭了 **Claude Desktop** 中的一项设备验证测试，此举引发对隐藏数据收集的批评。

![Anthropic 被指 Claude 应用隐藏收集数据](https://the-decoder.com/wp-content/uploads/2026/07/anthropic_logoreihe.png)

该用户报告，名为 `Umber Finch` 的模块在测试期间执行了 153 次系统查询，并跟踪键盘和鼠标活动。

**Anthropic** 的 Addy Osmani 表示，该模块旨在检测账户农场，且不会读取用户的聊天内容。

相关情况源于一名用户的报告，**Anthropic** 对该模块用途的解释尚未经过独立核实。

[查看原文](https://the-decoder.com/anthropic-faces-criticism-over-hidden-data-collection-in-claude-apps/)

---

## 年度回顾称 2026 年 AI 深刻改变安全领域格局 {#news-20}

> 一篇署名年度回顾文章称，2026 年最大的安全新闻由 AI 主导，涵盖 AI 系统被黑、AI 协助发现漏洞与 AI 助长攻击。

文章称，AI 在安全领域的角色被炒作到了前所未有的程度。

**Meta** 的 agentic 助手 **Muse** 被文章视为 AI 安全失败的典型代表；文中称 **Mark Zuckerberg** 曾表示 Muse 是“built from the ground up for privacy and security”。

文中称研究员 **Patrick Wardle** 发现一个零日漏洞，可使已安装应用和终端命令完全控制该 agent。

文章称该漏洞可能不仅对用户、也可能对与之交互的非 AI 用户构成危险。

[查看原文](https://arstechnica.com/security/2026/12/2026-was-the-year-that-ai-changed-security-forever/)

---

## 施普林格·自然遭网络攻击 旗下网站离线数日 {#news-21}

> 据 Bleeping Computer 报道，**Springer Nature** 在 12 月 24 日检测到网络攻击后，**Nature**、**BioMed Central** 等网站已无法访问三天。

![施普林格·自然遭网络攻击 旗下网站离线数日](https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/23318433/akrales_220309_4977_0182.jpg?quality=90&strip=all&crop=0,0,100,100)

报道称，**Springer Nature** 在周五的 LinkedIn 帖子中表示，在调查网络安全事件期间已“主动暂停一些系统”。

公司表示，“目前没有证据表明客户数据受到影响”。

此次中断切断了研究人员对 **Nature** 数千篇同行评审文章的在线访问，这些文章属于世界上被引用最多的论文之列。

**Springer Nature** 未立即回应置评请求。网络攻击及中断时长由 Bleeping Computer 报道。

[查看原文](https://www.theverge.com/tech/1062898/springer-nature-outage-cyberattack)

---

## 谷歌称 2027 年 1 月起 AI 代理访问广告平台需获许可 {#news-22}

> **Google** 计划自 2027 年 1 月起，要求 AI 代理与自主浏览器获得许可才能访问 **Ad Manager**；**Google Ads** 已实施类似限制。谷歌强调这并非全面禁令。

![谷歌称 2027 年 1 月起 AI 代理访问广告平台需获许可](https://the-decoder.com/wp-content/uploads/2026/05/google_logo_wall.png)

据 **The Decoder** 报道，从 2027 年 1 月起，AI 代理和自主浏览器需要获得谷歌许可才能访问 **Ad Manager**。

**Google Ads** 此前已实施类似限制。

谷歌对此表示，并未对 AI 代理实施全面禁令。

报道标题使用“禁止”一词，与正文中谷歌“无全面禁令”的表述存在差异。

[查看原文](https://the-decoder.com/google-will-ban-ai-agents-from-accessing-its-ad-platforms-starting-in-january-2027/)

---

## Google AI Studio升级：免费应用发布与数据监控 {#news-23}

> **Google AI Studio** 推出三项面向应用构建的升级，覆盖应用发布额度、实时数据查看与流量监控。

用户可以免费发布最多 10 个应用。

内置的 **Firestore Database Viewer** 支持查看和编辑实时数据。

自动的 **Published App Analytics** 可用于监控实时流量。

[查看原文](https://developers.googleblog.com/publish-more-apps-google-ai-studio/)

---

## 神经形态计算或于 2027 年进入消费市场 {#news-24}

> IEEE Spectrum 报道，此前主要停留在研究与细分应用的神经形态计算，未来一年可能出现转变，让神经形态芯片进入消费市场。

![神经形态计算或于 2027 年进入消费市场](https://spectrum.ieee.org/media-library/stylized-pink-microchip-with-organic-neuron-like-pattern-on-dark-blue-background.png?id=68941512&width=1245&height=700&coordinates=0%2C266%2C0%2C266)

**SynSense** 前全球研究运营副总裁、**LexChip** 创始人 **Dylan Muir** 表示，目前尚无神经形态芯片能在数据中心规模上与 GPU 的效率竞争，早期最有前景的应用是本地运行 AI 的小型常开设备。

中国厦门的 **Joya Design** 计划在 2027 年推出智能婴儿监视器 **BabyCry**，称可实时识别婴儿哭闹原因，如饥饿、疲倦或不适；该产品与荷兰 **Innatera** 合作，采用其 **Pulsar** 微控制器，芯片通过突触间传递的脉冲进行计算。

印度 **Aaroh Labs** 正开发智能烟雾探测器，用雷达在火灾中定位人员并协助救援，并依托 **Innatera** 芯片的低功耗宣传五年电池寿命；阿曼 **Onsor Technologies** 的医疗可穿戴 **Nexa** 首款为具备脑电图能力的智能眼镜，用于预测癫痫患者发作，由悉尼 **BrainChip** 的神经形态 **Akida** 芯片驱动，目前处于临床试验阶段。

**BrainChip** CEO **Sean Hehir** 称，神经形态技术兴起的主要原因是边缘设备上 AI 的普及，其能耗优势部分来自事件驱动特性；确切节能幅度尚未被充分基准测试，厂商声称可降低 100 至 500 倍。**BrainChip** 9 月发布可插入标准 PCIe 插槽的开发卡并支持 `TensorFlow` 和 `PyTorch`；**Innatera** 与克罗地亚 **Byte Lab** 合作并开发在线平台 **Synfire**，其 CEO **Sumeet Kumar** 表示目标是到 2030 年将 AI 带到十亿台设备。

[查看原文](https://spectrum.ieee.org/neuromorphic-gadgets)

