---
title: 科技早报 2026-12-31
category: "科技, 科技早报"
excerpt: Google Gemini 代码被盗引发 FBI 调查，阿里与字节发布新模型，AI 安全事件与预测市场裁决受关注。
lastEdited: 2026年12月31日
tags: [科技早报, Gemini, AI安全, 大语言模型, GitHub, 浏览器, 预测市场]
imageUrl: 
---

## 概览

### 要闻

- [美国预测市场自称非赌博 多州法院接连驳回其主张](#news-1)
### AI 与机器学习

- [SlopBench：AI 评判模型偏好深度改写，人类仅 8% 认可](#news-2)
- [阿里称Qwen-Image-3.5可经数百次编辑保留图像细节](#news-3)
- [**Nate Silver** 年末通讯谈 AI 未来与硅谷言论争议](#news-4)
- [字节跳动发布 SeedWorld 可编程世界模型，生成交互式 4D 世界](#news-5)
- [韩国发布紧急指导方针：雇员可挂断 AI 智能体来电](#news-6)
- [可视化指南详解大语言模型如何预测下一个词](#news-7)
### GitHub 热门项目

- [GitHub 热门：多 Agent 工作台 antumi 获 1,621 星](#news-8)
- [GitHub 热门：Rust 下载管理器 FluxDown 单日新增 139 星](#news-9)
- [GitHub 热门：skillshare 提供一条命令同步 AI CLI 配置](#news-10)
- [shrooms.md 项目为 AI 智能体提供提示词技能包](#news-11)
### 开源生态

- [Ladybird 浏览器 Windows 版 alpha 版本发布](#news-12)
- [Google 开源团队建议归档两年前停止维护的副项目](#news-13)
### 开发者工具

- [Strict推出基于Tailscale的Mac点对点屏幕共享](#news-14)
### 安全与隐私

- [FBI 调查 Google Gemini 代码被窃事件](#news-15)
- [2026年AI安全事件频发 漏洞模型曾被短暂下线](#news-16)
- [2026 年最严重黑客攻击与数据泄露盘点](#news-17)
- [Alphabet 称 Gemini 代码被盗“重大”，未说明权重是否失窃](#news-18)
### 产品与平台

- [Google 再撤 Pixel 功能：Camera Coach 将自动移除](#news-19)
- [Ars观点：智能设备用户为厂商成长阵痛买单](#news-20)
- [**GitHub Copilot** 代码审查优惠仅剩数日，可享 30% 折扣](#news-21)
- [如何关闭 Google Docs 中弹出的 Gemini 提示框](#news-22)
### 硬件与芯片

- [未来职业：神经植入训练师协助 ALS 患者重建语言](#news-23)
- [SwitchBot 二代 AI 艺术画框：彩色 E Ink 观感改观](#news-24)
---

## 美国预测市场自称非赌博 多州法院接连驳回其主张 {#news-1}

> 2026年美国预测市场赌博活动增长，运营商试图说服法官其不提供赌博，但一个又一个法院驳回这一主张。

文章称，2026年美国预测市场赌博活动蓬勃发展，**Kalshi** 等运营商试图说服法官其不提供赌博。

**Kalshi** 在2025年1月宣称向全部50个州提供“100%合法体育交易”，包括禁止或严格限制体育赌博的州。

其广告坚称“我们依据美国法律运营”，律师主张公司不必遵守州法律；Kalshi 称事件合约是互换，不能由州政府监管。

法院裁决已迫使 Kalshi 在某些州停止交易，其体育博彩不再全国可用。Kalshi 称用户是在购买“Yes contract”而非“下注”，法律定性仍存争议。

[查看原文](https://arstechnica.com/tech-policy/2026/12/prediction-markets-in-2026-we-dont-offer-gambling-judges-yes-you-do/)

---

## SlopBench：AI 评判模型偏好深度改写，人类仅 8% 认可 {#news-2}

> arXiv 预印本推出 **SlopBench**，测试在缺乏二元验证器的开放式概念领域，模型评判者对整篇批评—改写的判断是否可靠。结果显示模型评判者高度认可深度改写，而人类盲评普遍认为结果更差。

![SlopBench：AI 评判模型偏好深度改写，人类仅 8% 认可](https://arxiv.org/static/browse/0.3.4/images/arxiv-logo-fb.png)

论文作者为 Su Hyeong Lee、Jordan Fisher、Ben Levinstein，预印本编号 `arXiv:2612.40127`，提交于 2026 年 12 月 24 日，栏目为 `cs.CL`。

该测试追踪 50 篇由 `Opus 4.8` 撰写的答案，使其经历十六轮递归改写，再由五个 Claude 系列与三个 GPT 系列评判模型评估。

十六轮之后，Claude 评判模型在 98%–100% 的比较中选择深度改写版本，GPT 评判模型为 69%–86%；人类评判者仅在 8.0% 的判断中选择同一版本。

论文认为，整篇文章的批评—改写可为前沿模型评判者制造强烈的“改进”信号，而盲评人类却普遍认为结果更差、更无用。作者称已公开发布代码和数据集。

该结论仅基于文中所述 50 篇答案与上述评判模型配置，属预印本结果，尚不见同行评议信息。

[查看原文](https://arxiv.org/abs/2612.40127)

---

## 阿里称Qwen-Image-3.5可经数百次编辑保留图像细节 {#news-3}

> 阿里巴巴 ATH 发布图像生成与编辑模型 **Qwen-Image-3.5**，并称其可在数百次编辑中保留细节。

![阿里称Qwen-Image-3.5可经数百次编辑保留图像细节](https://the-decoder.com/wp-content/uploads/2026/12/qwen_dogs_image_35.png)

**Qwen-Image-3.5** 是用于生成和编辑图像的新 **AI** 模型，由阿里巴巴 ATH 发布。

公司称，该模型可在数百次编辑中保留图像细节，并最多可组合 10 张参考图像。

公司还称，该模型可直接生成带透明背景的文件。

上述能力均来自阿里巴巴方面说法，报道未提供第三方验证。

[查看原文](https://the-decoder.com/alibaba-says-qwen-image-3-5-can-preserve-image-details-through-hundreds-of-edits/)

---

## **Nate Silver** 年末通讯谈 AI 未来与硅谷言论争议 {#news-4}

> 作者称这很可能是 **Silver Bulletin** 2026 年最后一期通讯，并称绝大多数人不想生活在没有工作的世界。

![**Nate Silver** 年末通讯谈 AI 未来与硅谷言论争议](https://substackcdn.com/image/fetch/$s_!nuEM!,w_1200,h_675,c_fill,f_jpg,q_auto:good,fl_progressive:steep,g_auto/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fc566c602-3c6b-442c-827d-95b55a459454_5251x3501.jpeg)

作者计划在 2027 年增加员工、推出新模型，并回顾 2026 年民调和预测表现。

**Microsoft** AI CEO **Mustafa Suleyman** 发布了关于 2027 年的 15 条预测，包括「intelligence take off」、AI 执行大多数数字知识工作者任务，以及严重失控和网络安全事件。

据《**纽约时报**》报道，**Meta** 首席 AI 官 **Alexandr Wang** 在今年早些时候一次创业公司创始人聚会上用「retards」描述人类。

作者表示更想听到该活动的完整录音以了解语境和语气，并认为反弹反映硅谷需要改变做法而不仅是言辞；他引用 **Ruxandra Teslo** 称绝大多数人不想生活在没有工作的世界。

[查看原文](https://www.natesilver.net/p/nobody-asked-for-this-ai-future)

---

## 字节跳动发布 SeedWorld 可编程世界模型，生成交互式 4D 世界 {#news-5}

> 字节跳动推出 SeedWorld，文章称其为“可编程世界模型”，可生成带物理规律、长期记忆与声音的 4D 世界。

![字节跳动发布 SeedWorld 可编程世界模型，生成交互式 4D 世界](https://the-decoder.com/wp-content/uploads/2026/12/seedance_table_demo_screenshot-e1798642166843.png)

用户可通过鼠标、键盘或语音指令控制摄像机、物体和事件。

开发者称，早期实验中在 SeedWorld 内训练有助于真实世界机器人更频繁地完成任务，但该说法来自开发者自述的早期实验。

目前 `SeedWorld 1.0 Preview` 仅通过邀请向部分企业合作伙伴开放。

[查看原文](https://the-decoder.com/bytedance-launches-seedworld-a-programmable-world-model-for-creating-interactive-4d-worlds/)

---

## 韩国发布紧急指导方针：雇员可挂断 AI 智能体来电 {#news-6}

> 韩国发布紧急指导方针，赋予政府雇员在接到 **AI 智能体**来电时自行决定挂断的权力。

![韩国发布紧急指导方针：雇员可挂断 AI 智能体来电](https://the-decoder.com/wp-content/uploads/2026/12/south_korea_flag_logo.png)

据 **The Decoder** 报道，韩国已发布紧急指导方针，允许政府雇员在接到 AI 智能体来电时挂断电话。

报道同时提到，在不到两个月的时间里，某一此类应用的每周使用人数增长了约 50 倍，达到约 117 万人。

该报道标题为《When AI agents call, South Korea says it's OK to hang up》。

[查看原文](https://the-decoder.com/when-ai-agents-call-south-korea-says-its-ok-to-hang-up/)

---

## 可视化指南详解大语言模型如何预测下一个词 {#news-7}

> 一篇可视化指南解释 **LLMs** 如何通过训练一系列权重来预测下一个词。文章以 `bigram` 语言模型为例，说明从概率表到自回归生成的过程。

文章将 `bigram` 语言模型描述为预测下一个词的最简单方法，通过表格给出当前词之后各词的概率。

示例中，给定“The capital of France is”，模型有 50% 概率得到 Paris，30% 概率得到 Berlin。

文章指出，词表不仅包含词，还需包含标点和结束生成标记；词表中每个元素都视为一个 `token`，示例词表包含 12 个 `token`。

可通过统计大量文本中某个 `token` 之后出现的 `token`，并把计数转化为概率来构建 `bigram` 表。

文章将逐 `token` 生成、把前一次输出作为下一次预测上下文的方式称为自回归，并给出伪代码：生成 `token` 后反馈给 `bigram` 模型继续生成，直到选到结束标记 `token` 为止。

[查看原文](https://www.jonathanlhuang.com/llms/)

---

## GitHub 热门：多 Agent 工作台 antumi 获 1,621 星 {#news-8}

> **flyhero/antumi** 被 GitHub Trending 收录；它用 TypeScript 编写，面向 **Claude Code**、**Codex**、**Cursor** 等工具，当前星标数为 1,621，当日新增 66 颗星。

该仓库被 GitHub Trending 收录，主要语言为 **TypeScript**，星标数为 1,621，当日趋势新增 66 颗星。

仓库描述称，它是面向 `Claude Code`、`Codex`、`Cursor` 等的多 Agent 工作台。

描述列出的功能包括查看额度、额度用完后继续工作、并行运行任务，以及让 Agent 相互委派。

[查看原文](https://github.com/flyhero/antumi)

---

## GitHub 热门：Rust 下载管理器 FluxDown 单日新增 139 星 {#news-9}

> GitHub Trending 收录 **zerx-lab/FluxDown** 仓库，该项目用 Rust 编写，当前累计 7,146 颗星，当日趋势新增 139 颗星。

该仓库被 GitHub Trending 收录，主要编程语言为 **Rust**，当前星标数为 7,146，当日趋势新增 139 颗星。

项目描述称，它是一个由 Rust 驱动的多协议下载管理器，支持 `HTTP`、`FTP`、`BitTorrent` 磁力链接以及 `HLS`/`DASH` 流媒体。

仓库描述还提到智能多线程加速和与浏览器的无缝集成。

描述中“界面精美”“性能极致”“永久免费、零广告”等表述均为项目自身的自述，未经独立验证。

[查看原文](https://github.com/zerx-lab/FluxDown)

---

## GitHub 热门：skillshare 提供一条命令同步 AI CLI 配置 {#news-10}

> **runkids/skillshare** 被 GitHub Trending 收录；该项目用 Go 编写，星标数为 3,914，当日趋势新增 12 颗星。

该仓库被 GitHub Trending 收录，主要语言为 **Go**，星标数为 3,914，当日趋势新增 12 颗星。

仓库描述称，它可以通过一条命令将 `skills`、`agents`、`MCP`、`plugins` 同步到所有 AI CLI 工具。

描述还称，该工具可以简化团队共享配置的过程。

[查看原文](https://github.com/runkids/skillshare)

---

## shrooms.md 项目为 AI 智能体提供提示词技能包 {#news-11}

> GitHub 仓库 **shrooms.md** 提供一个以迷幻体验作比喻的智能体技能包。README 称其通过重新语境化上下文来刺激新想法。

![shrooms.md 项目为 AI 智能体提供提示词技能包](https://opengraph.githubassets.com/baeee8775c84dba97d624a1ff9e8e22036d5973934910d333cee4f30e269de9b/xraymemory/shrooms.md)

仓库 **shrooms.md** 包含 `README.md`、`SHROOMS.md`、`SKILL.md`、`MIXTURE.md`、`LICENSE` 等文件，当前有 3 次提交、27 个 star、1 个 fork。

README 称 **SHROOMS.MD** 通过重新语境化上下文来刺激新想法，以扩大智能体的“思维”。

使用方式包括将仓库 `git clone` 到 `~/.claude/skills/shrooms`，以及 `/shrooms common dose`、`/shrooms light`、`/shrooms heroic` 三种指令。

README 建议在真实会话结束时、同一窗口内使用，以便有内容可供其“随想”。该仓库采用 MIT 许可证。

文章以迷幻体验作比喻性框架，未提供该文件实际效果的验证或证据。

[查看原文](https://github.com/xraymemory/shrooms.md)

---

## Ladybird 浏览器 Windows 版 alpha 版本发布 {#news-12}

> **Ladybird** 的 alpha 版本现已在 Windows 上可用，起始版本为 `2026.53.0`。该版本为原生构建，使用与 macOS 和 Linux 相同的引擎。

![Ladybird 浏览器 Windows 版 alpha 版本发布](https://ladybird.org/assets/img/logo-new.webp)

Windows 版通过 **Direct3D** 绘制页面、使用 GPU 解码视频，并在沙箱中运行网页内容。

它集成了拼写检查、媒体控制等 Windows 服务，并可在有新版本时自动下载安装；目前仅支持 x64 PC。

Windows 版是三平台中最年轻的版本，预计会出现一些 macOS 和 Linux 版没有的 bug。

用户可在浏览器内报告网站故障，并在崩溃后查看崩溃报告、决定是否发送。**Ladybird** 表示 alpha 阶段不对安全性作承诺。

[查看原文](https://ladybird.org/posts/windows-alpha/)

---

## Google 开源团队建议归档两年前停止维护的副项目 {#news-13}

> Google 开源团队在 Bluesky 上提出一项被低估的 2027 年开源决心：把两年前就已停止维护的副项目归档。

**Google 开源团队**在 Bluesky 发帖，将“归档两年前停止维护的副项目”列为一项被低估的 2027 年开源决心。

帖子建议开发者把已停维护的副项目正式归档，而不是让其长期处于半废弃状态。

该帖认为，一份清楚指向仍在活跃维护的替代方案的 README，对所有发现该项目的人而言都是一种善举。

[查看原文](https://bsky.app/profile/opensource.google/post/3n5vnfajmtx2a)

---

## Strict推出基于Tailscale的Mac点对点屏幕共享 {#news-14}

> **Strict**面向Apple Silicon Mac提供基于Tailscale的点对点屏幕共享，试图替代依赖中继或VNC的方案。

![Strict推出基于Tailscale的Mac点对点屏幕共享](https://strict.ai/og/blog.png)

**Strict**是面向Apple Silicon Mac的点对点屏幕共享方案，直接通过**Tailscale**传输，不使用中继或VNC；`Keep-Awake`可使无头M4 Mac mini保持唤醒。

内置Apple Screen Sharing使用`VNC/RFB` over `TCP 5900`，家庭到办公室链路较慢且难以自动化；商业远程桌面需厂商账号、云信令/中继和按席位订阅。

媒体管线由`ScreenCaptureKit`捕获与`VideoToolbox`硬件编解码组成，利用Tailscale的加密点对点`WireGuard`路由与加密用户身份。

主机端通过`SCContentFilter`排除自身窗口并协商硬件`HEVC`，不支持时回退`H.264 High Profile`；编码采用`RealTime`、`AllowFrameReordering=false`、`PrioritizeEncodingSpeedOverQuality`和`MaxFrameDelayCount=1`等设置。

帧经`TCP 52948`单次拷贝发送；查看端用零拷贝GPU `IOSurface`解码，指针事件以24字节二进制包回传；同一Tailscale用户会话自动批准，其他共享tailnet用户需主机确认。

[查看原文](https://strict.ai/blog/peer-to-peer-mac-screen-sharing)

---

## FBI 调查 Google Gemini 代码被窃事件 {#news-15}

> 据报道，**FBI** 正调查一起针对 **Google** 的网络攻击，黑客借此窃取了两款近期发布的 **Gemini** AI 模型代码。

![FBI 调查 Google Gemini 代码被窃事件](https://platform.theverge.com/wp-content/uploads/sites/2/2026/04/STK255_Google_Gemini_B_474198.jpg?quality=90&strip=all&crop=0,0,100,100)

《金融时报》援引一位知情人士称，Google 正与该机构合作处理此事。

报道称，尚无法确认从 `Gemini 4 Hydrogen` 和 `Carbon` 模型窃取内容的范围。

由于缺乏被窃内容的详细信息，X 和 Reddit 上出现猜测，认为此次入侵的严重性可能堪比 Gemini 模型权重被盗。

权重是决定 AI 模型如何产生输出的数值参数；目前攻击是否涉及权重被盗尚属网络猜测，未获确认。

[查看原文](https://www.theverge.com/tech/1063534/google-gemini-hydrogen-carbon-ai-code-theft-fbi)

---

## 2026年AI安全事件频发 漏洞模型曾被短暂下线 {#news-16}

> The Verge 文章称，2026年是 AI 安全灾难及试图阻止这些灾难者的一年，网络安全事件从4月起密集出现。

![2026年AI安全事件频发 漏洞模型曾被短暂下线](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/AI-HACK.jpg?quality=90&strip=all&crop=0,0,100,100)

文章称，从4月开始，AI 网络安全事件密集出现，每月、每周甚至每隔几天就有新的头条或披露。

**Anthropic** 推出了一款模型，该模型在“每一个主要操作系统和网页浏览器”中都发现了漏洞。

文章称，该模型落入未经授权的用户之手；几个月后，该模型因国家安全担忧被短暂下线。

原文正文在“Immediately after”处被截断，更多细节未呈现。

[查看原文](https://www.theverge.com/ai-artificial-intelligence/1061417/ai-security-hugging-face-openai-anthropic)

---

## 2026 年最严重黑客攻击与数据泄露盘点 {#news-17}

> **TechCrunch** 盘点 2026 年严重黑客攻击、数据泄露和网络攻击事件，称网络安全形势严峻、攻击大幅增加。

![2026 年最严重黑客攻击与数据泄露盘点](https://techcrunch.com/wp-content/uploads/2026/12/woolworths-cyberattack-2310433944.jpg?resize=1200,712)

文章认为，人工智能快速发展、开源黑客工具扩散，叠加技术债务和过时系统，推高了自动化攻击。

部分 CISOs 表示面对持续攻击感到疲惫、不堪重负甚至惊恐；一些安全负责人预计攻击可能在 2027 年或更晚达到高峰。

文章提到，伊朗国家支持的黑客被指攻击美国数千家供水机构，导致数百个社区受影响。

美国医疗设备制造商 **Stryker** 的集中管理服务器据称遭入侵，黑客可在无预警情况下远程擦除数万名员工设备。

文章还称，在美以主导的对伊朗战争后，伊朗黑客在多个方向反击；其长期侧重网络钓鱼和入侵邮箱等间谍与隐蔽数据窃取活动。

[查看原文](https://techcrunch.com/2026/12/30/the-worst-hacks-breaches-and-cyberattacks-of-2026/)

---

## Alphabet 称 Gemini 代码被盗“重大”，未说明权重是否失窃 {#news-18}

> **Google** 表示，攻击者利用与一名员工凭证相关的漏洞，于 2026 年 12 月 24 日和 25 日闯入一个测试环境，并从 **Gemini 4 Hydrogen** 和 **Gemini 4 Carbon** 窃取代码。

![Alphabet 称 Gemini 代码被盗“重大”，未说明权重是否失窃](https://the-decoder.com/wp-content/uploads/2026/12/gemini_agents.jpg)

Google 称此次 **Gemini** 代码被盗事件具有“重大”性质，同时表示未发现攻击者访问用户数据的迹象。

对于模型权重是否也一同被盗，Google 未作说明，因此权重失窃情况尚未确认。

在其他 AI 公司面临类似威胁之际，Google 呼吁业界合作防御此类攻击。

[查看原文](https://the-decoder.com/alphabet-calls-the-gemini-code-theft-material-but-wont-say-whether-model-weights-were-stolen-too/)

---

## Google 再撤 Pixel 功能：Camera Coach 将自动移除 {#news-19}

> **Google** 正在弃用曾在 **Pixel 10** 上首次亮相的拍照辅助功能 Camera Coach，这是 Pixel 10 发布时宣传的 AI 功能中第二个被撤下的。

![Google 再撤 Pixel 功能：Camera Coach 将自动移除](https://platform.theverge.com/wp-content/uploads/sites/2/2025/08/257917_Google_Pixel_10_review_AJohnson_0005.jpg?quality=90&strip=all&crop=0,0,100,100)

The Verge 报道，Google 在发送给 Pixel 用户的邮件中表示，`Camera Coach` 将于 2027 年 1 月 31 日从 **Pixel 10** 和 **Pixel 11** 的 Camera 应用中自动移除。

此前 **Daily Hub** 已于去年 9 月被移除，该功能推荐在线内容并汇总每日天气和日历事件信息。Google 称移除 Daily Hub 是为了“提升其性能”。

Google 的邮件未说明移除 Camera Coach 的原因。原文正文在摘要处截断。

[查看原文](https://www.theverge.com/tech/1063485/google-pixel-ai-removes-camera-coach-feature)

---

## Ars观点：智能设备用户为厂商成长阵痛买单 {#news-20}

> Ars Technica 一篇观点文章称，部分智能设备公司在 2026 年的失误让用户承担了成长阵痛。

文章称，冰箱本应在没有最新软件时也能保持食物冷藏。

作为新联网设备的早期采用者，智能设备用户有时感觉自己像测试场，需应对网络安全风险、软件缺陷、支持不一致和高价格。

文章指出，联网冰箱和智能眼镜等产品仍处早期阶段，厂商仍在摸索如何维持产品及业务，难题包括扩展基础设施、保持专有软件更新和创造收入。

文章提到，当软件更新使设备变砖时，人们会怀疑非智能版本是否更明智。该文为署名观点文章，属作者评论。

[查看原文](https://arstechnica.com/gadgets/2026/12/smart-gadget-vendors-made-dumb-devices-feel-smart-in-2026/)

---

## **GitHub Copilot** 代码审查优惠仅剩数日，可享 30% 折扣 {#news-21}

> **GitHub** 在 Bluesky 发文提醒，**GitHub Copilot code review** 的本月优惠只剩几天。

**GitHub** 表示，符合条件的自动 Adaptive reviews 在 12 月 31 日前可享 30% 折扣。

帖子建议用户在 current project 中试用该功能。

折扣仅适用于「符合条件的自动 Adaptive reviews」，具体资格条件未在帖子中说明。

[查看原文](https://bsky.app/profile/github.com/post/3n5vxqhu4jq2q)

---

## 如何关闭 Google Docs 中弹出的 Gemini 提示框 {#news-22}

> **Google Docs** 中的 `write with Gemini` 提示框可按文中所列步骤关闭，包括调整底部栏偏好与关闭 Workspace 智能功能。

![如何关闭 Google Docs 中弹出的 Gemini 提示框](https://techcrunch.com/wp-content/uploads/2026/06/GettyImages-182884083.jpg?resize=1200,800)

方法一：点击文档上方菜单栏的 `Gemini`，在下拉菜单中选择 `bottom bar preferences`，关闭底部栏即可移除屏幕底部的 AI 方框。

方法二：在 **Gmail** 中点击齿轮形设置图标，选择 `See all settings`，向下滚动至 `Google Workspace smart features`，再点击 `Manage Workspace smart feature settings` 关闭相应选项。

还有免费的 Chrome 扩展 `Bye Bye Gemini`，用 CSS 隐藏 Google Search、Gmail、YouTube、Drive、Docs、Sheets、Meet、Maps 等产品中的 AI 元素。

文章提醒部分智能功能确实有用，但 Google 一直在测试新功能，上述路径可能随产品更新而变化，用户也可能遇到文中未涵盖的新弹窗。

[查看原文](https://techcrunch.com/2026/12/30/how-to-turn-off-ai-in-your-google-docs/)

---

## 未来职业：神经植入训练师协助 ALS 患者重建语言 {#news-23}

> 2023 年夏天，博士后学者 **Nicholas Card** 与因肌萎缩侧索硬化症严重丧失语言能力的气候活动人士 **Casey Harrell** 开始了 84 次训练中的第一次。

数天前，外科医生在 Harrell 的语言运动皮层植入四个微电极阵列，用于记录其身体已无法执行的相关指令，并由算法将指令翻译成屏幕文字。

当天下午系统早期的一些错误得到解决后，Harrell 尝试说出的词便立即显示在屏幕上；Card 称这对 Harrell 和他们而言都是非常感动的时刻。

Card 隶属于加州大学戴维斯分校一个 15 人团队，该团队与 **BrainGate** 合作；这一学术联盟已进行人体植入试验二十多年。

这类设备过去大部分时间用于解码人试图进行的上肢和手部动作，最近才转向语言。Card 每周与患者会面并收集数据，以扩展和改进系统。

参与者还完成认知任务和游戏，Card 告诉他们，这些数据可能不会让他们直接受益，但有助于理解大脑并帮助未来的 ALS 患者。

Card 承认，神经植入训练师这一职业的未来可能较短；团队最终目标是造出开箱即用的设备和模型，无需实验室规模的博士团队随时待命。

[查看原文](https://www.technologyreview.com/2026/12/30/1151811/job-titles-nicholas-card-neural-implant-trainer/)

---

## SwitchBot 二代 AI 艺术画框：彩色 E Ink 观感改观 {#news-24}

> 作者上手体验 **SwitchBot** 第二代 **Art Frame** 一段时间后，称自己对彩色 E Ink 显示屏的既有看法正逐渐改变。

![SwitchBot 二代 AI 艺术画框：彩色 E Ink 观感改观](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/268907_SwitchBot_AI_Art_Frame_2_SVasani_0004.jpg?quality=90&strip=all&crop=0,0,100,100)

作者称自己此前一直不喜欢彩色 **E Ink** 显示屏，认为这类屏幕的色调偏暗。

在体验一段时间后，他表示看法正逐渐改变，部分艺术品让他联想到真实印刷品。

他还用 **SwitchBot** 的 AI 工具把涂鸦变成艺术品，并愿意将其展示出来。

文章称 **Art Frame 2** 在明亮自然光下显示传统绘画时表现最佳；尽管存在缺点，它仍是一种出人意料的多用途方式，可把更多艺术带入家中。

上述评价来自作者的个人上手体验，且所提供正文为节选。

[查看原文](https://www.theverge.com/tech/1056125/switchbot-e-ink-ai-art-frame-2-hands-on)

