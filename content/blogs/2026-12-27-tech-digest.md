---
title: 科技早报 2026-12-27
category: "科技, 科技早报"
excerpt: 本期聚焦语言模型虚假引用、AI代理与开源项目，以及手机安全更新、电动车续航和社交媒体监管。
lastEdited: 2026年12月27日
tags: [人工智能, AI代理, 开源项目, 网络安全, 电动车, 社交媒体监管, 科技早报]
imageUrl: 
---

## 概览

### AI 与机器学习

- [研究称语言模型去年生成超十万条虚假引用](#news-1)
- [Google将Gemini Gems迁移为面向全体用户的Skills](#news-2)
- [Mistral 5 Nano编程代理测试得分提升11分](#news-3)
- [Qwen模型移除97%神经元后仍保留推理能力](#news-4)
- [AI模型尝试无源码重建37款开源应用](#news-5)
- [腾讯发布面向办公场景的Hy4.1 Flash模型](#news-6)
### GitHub 热门项目

- [future-agi开源平台支持评估与改进AI代理应用](#news-7)
- [Pi Web为pi coding agent提供浏览器界面](#news-8)
- [deja-vu 为多款编程工具提供本地会话记忆](#news-9)
- [magpie开源项目整合多种AI订阅计划供代理使用](#news-10)
- [EasyTier开源去中心化虚拟专用网络方案](#news-11)
- [OpenBar开源替代TradingView支持多类市场与脚本](#news-12)
### 安全与隐私

- [苹果称人工智能将推动手机安全更新提速](#news-13)
### 硬件与芯片

- [宝马奔驰新款电动车续航表现获评测关注](#news-14)
- [Uuna Tek iAuto真实笔迹书写机评测获五分](#news-15)
### 科技行业动态

- [社交媒体平台面临青少年保护诉讼与监管](#news-16)
- [Disrupt公布汽车交通航天国防初创企业名单](#news-17)
- [Disrupt评选农业食品能源清洁科技初创企业](#news-18)
### 前瞻与传闻

- [Anthropic未发布Model 7据称可隐藏推理过程解题](#news-19)
- [据报道朝鲜黑客借助AI入侵Binance员工电脑](#news-20)
- [阿里发布HappyShrimp 2.0音乐模型称可模仿歌声](#news-21)
---

## 研究称语言模型去年生成超十万条虚假引用 {#news-1}

> 发表于《Nature》的一项研究估计，语言模型仅在2025年就为科研论文生成了超过10万条虚假引用。

![研究称语言模型去年生成超十万条虚假引用](https://the-decoder.com/wp-content/uploads/2026/12/ai_fake_citations.jpg)

加州大学伯克利分校称，同行评审漏掉了近一半的虚假引用。

虚假引用问题在与人工智能密切相关的领域尤其突出，在规模较小的研究团队中也更加明显。

超过10万条是研究给出的估计值，同行评审漏检比例在文中被表述为“近一半”。

[查看原文](https://the-decoder.com/ai-generated-more-than-100000-fake-citations-in-scientific-papers-last-year-and-peer-review-missed-nearly-half/)

---

## Google将Gemini Gems迁移为面向全体用户的Skills {#news-2}

> Google正在将 Gemini 中的 Gems 替换为 Skills，并计划向付费订阅用户和免费用户开放。个人 Google 账户中的迁移已于2026年11月开始。

![Google将Gemini Gems迁移为面向全体用户的Skills](https://media.wired.com/photos/6b21cb93aba24828fc30b415/191:100/w_1280,c_limit/GettyImages-2248947426.jpg)

Gems于2024年8月加入 Gemini，用于创建科学教授、健身教练或故事书创作框架等定制化 AI。

Gems最初仅对付费 Gemini 用户开放，之后于2025年3月向免费账户开放。

迁移将自动进行，用户保存的 Gems 会转为 Skills，除非用户提前手动删除。

文章称 Workspace Business 账户预计于2027年3月迁移，Workspace Education 账户预计于2027年6月迁移。

[查看原文](https://www.wired.com/story/google-gemini-ai-gems-are-becoming-skills-and-theyre-free-for-everyone-to-use/)

---

## Mistral 5 Nano编程代理测试得分提升11分 {#news-3}

> **Mistral**更新了编程代理 `Vibe`，更新后 **Mistral 5 Nano** 在 Artificial Analysis Coding Agent Index 上的得分从31分升至42分。

![Mistral 5 Nano编程代理测试得分提升11分](https://the-decoder.com/wp-content/uploads/2026/06/mistral-logo-wall-nano-banana-pro-scaled.jpg)

此次更新使 **Mistral 5 Nano** 的评测得分提升11分。

`Vibe`是 **Mistral** 的编程代理。

Artificial Analysis Coding Agent Index 是文中用于评测的指数。

[查看原文](https://the-decoder.com/mistral-5-nano-jumps-11-points-in-coding-agent-test-after-vibe-update/)

---

## Qwen模型移除97%神经元后仍保留推理能力 {#news-4}

> Project Cale 从**阿里巴巴**350亿参数的 `Qwen` 模型中分离出约30亿参数的“推理核心”。研究显示，移除97%的 MoE 神经元后，模型仍可处理逻辑问题并使用工具。

![Qwen模型移除97%神经元后仍保留推理能力](https://the-decoder.com/wp-content/uploads/2026/12/cale_qwen.jpg)

该团队未重新训练模型，直接移除了大部分 MoE 神经元。

精简后的模型仍保留部分推理能力，但失去了事实知识。

开发者希望进一步让这类模型在笔记本电脑和智能手机上本地运行。

[查看原文](https://the-decoder.com/researchers-strip-97-of-neurons-from-alibabas-qwen-model-and-find-its-reasoning-core-still-intact/)

---

## AI模型尝试无源码重建37款开源应用 {#news-5}

> ProgramBench Pro让11个AI模型在无法访问源代码的情况下，于8小时内重建37个开源应用。测试显示，不同模型在完成率和成本方面存在差异。

![AI模型尝试无源码重建37款开源应用](https://the-decoder.com/wp-content/uploads/2026/12/programbench-pro-generated-image-nano-banana-pro.jpeg)

测试应用包括 **Audacity** 等开源软件，生成的软件克隆在细节方面仍存在问题。

`Claude Sonnet 5.5`处理了69%的使用场景，平均每个应用成本为580美元。

`GPT-6.1 Sol`的表现接近`Claude Sonnet 5.5`，但平均每个应用成本为38美元。

文章称，这类软件克隆未来可能取代昂贵的软件订阅，但这一判断仍属于可能性。

[查看原文](https://the-decoder.com/researchers-test-ai-agents-on-cloning-popular-open-source-software-without-source-code/)

---

## 腾讯发布面向办公场景的Hy4.1 Flash模型 {#news-6}

> 腾讯发布了开放权重模型 **Hy4.1 Flash**，该模型面向办公工作场景，并用于计算机操作。

![腾讯发布面向办公场景的Hy4.1 Flash模型](https://the-decoder.com/wp-content/uploads/2026/11/tencent_Logo.png)

**Hy4.1 Flash**是腾讯发布的开放权重模型。

该模型面向办公工作场景，应用方向包括计算机操作。

[查看原文](https://the-decoder.com/tencent-claims-hy4-1-flash-nearly-matches-deepseek-on-office-work-for-far-less/)

---

## future-agi开源平台支持评估与改进AI代理应用 {#news-7}

> GitHub 项目 **future-agi/future-agi** 是一个用于评估、观察和改进大语言模型及人工智能代理应用的开源端到端平台。

平台包含追踪、评测、模拟、数据集、网关和防护栏等功能，并支持自行托管。

项目使用 Python 语言，采用 Apache 2.0 许可证。

该项目拥有 6,089 个 Stars，当天新增 1,180 个 Stars。

[查看原文](https://github.com/future-agi/future-agi)

---

## Pi Web为pi coding agent提供浏览器界面 {#news-8}

> **agegr/pi-web** 是面向 `pi coding agent` 的 Web 用户界面，使用与 Pi 相同的本地配置文件和会话文件。

![Pi Web为pi coding agent提供浏览器界面](https://opengraph.githubassets.com/65852c7b8d9c213745a8e16c9821184aa62f39897be3a898c3e41e085da2b5fa/agegr/pi-web)

用户可在浏览器中浏览、恢复、重命名、导出和删除会话，也可按项目分组管理。

Pi Web支持运行代理回合、配置模型和资源，并检查项目文件。

项目还支持浏览器中的提供商登录、API密钥、模型测试、插件包及技能管理。

界面支持英语、简体中文、繁体中文、韩语、俄语和阿拉伯语；使用 npm 要求 `Node.js 22.19.0` 或更高版本。

[查看原文](https://github.com/agegr/pi-web)

---

## deja-vu 为多款编程工具提供本地会话记忆 {#news-9}

> **vshulcz/deja-vu** 成为 GitHub Trending Go 项目，为多款编程工具提供本地内存功能。

项目使用 Go，已获得 2,004 个 Stars，当天新增 12 个。

它面向 Claude Code、Codex、Cursor、OpenCode、Gemini CLI 及其他工具，在磁盘上建立会话日志索引。

项目还提供本地 MCP 服务器，并宣称搜索延迟低于 1 毫秒；原文未提供测量条件或验证细节。

[查看原文](https://github.com/vshulcz/deja-vu)

---

## magpie开源项目整合多种AI订阅计划供代理使用 {#news-10}

> GitHub Trending Go 项目 **yetone/magpie** 用于汇集用户付费的多种人工智能计划，并在代理中提供使用。

项目支持 Claude、ChatGPT、Copilot、GLM Coding Plan 和 Kimi Code 等计划。

这些计划可在 Claude Code、Codex、Claude Desktop 等代理中使用。

当一个计划用尽时，系统会切换到下一个计划。项目使用 Go 语言。

项目拥有 52,439 个 Stars，当天新增 344 个 Stars。

[查看原文](https://github.com/yetone/magpie)

---

## EasyTier开源去中心化虚拟专用网络方案 {#news-11}

> **EasyTier** 是使用 Rust 和 Tokio 构建的简单、安全、去中心化虚拟专用网络解决方案。项目采用节点彼此平等的架构，不需要中心化服务。

![EasyTier开源去中心化虚拟专用网络方案](https://opengraph.githubassets.com/eff47fffd99031e33efd0bf516d6175172a76c02c1563d8904fd37b03c0fcdb9/EasyTier/EasyTier)

EasyTier支持网页、客户端和命令行操作，覆盖 Windows、macOS、Linux、FreeBSD 和 Android。

项目支持 AES-GCM 或 WireGuard 加密，并宣称可防止中间人攻击。

功能包括 UDP 和 IPv6 穿透、子网代理、智能路由，以及 TCP、UDP、WSS 和 WG 协议。

仓库页面显示项目有1,248次提交，包含 `easytier-core`、`easytier-gui`、`easytier-js` 和 `easytier-web` 等目录。

[查看原文](https://github.com/EasyTier/EasyTier)

---

## OpenBar开源替代TradingView支持多类市场与脚本 {#news-12}

> 开源项目 **OpenBar** 面向 Windows 和 macOS，提供原生 TradingView 替代方案。项目使用 Go 和 MyGo 构建，不依赖 Electron、登录或 API 密钥。

OpenBar 支持加密货币、CME 期货、外汇和股票市场。

项目支持 `Pine Script v5/v6`、41种布局、价格提醒和 K 线回放。

该项目目前拥有921个 Stars，并在当天新增80个 Stars。

[查看原文](https://github.com/margbug01/OpenBar)

---

## 苹果称人工智能将推动手机安全更新提速 {#news-13}

> 苹果表示，人工智能正在缩短安全漏洞发现与设备更新之间的时间。公司称，必要时将发布仅包含安全修复的补丁。

![苹果称人工智能将推动手机安全更新提速](https://media.wired.com/photos/6b29b8dfd03fc3700ee14cf8/191:100/w_1280,c_limit/Annoying-Reason-Keep-Updating-Phone-Security.jpg)

苹果称，安全修复今后不一定会与更广泛的系统更新捆绑发布。

2026年12月的iPhone安全升级包含130多个修复；2026年9月的Google Android更新修复了180个漏洞。

2026年苹果修复了798个iOS漏洞，高于2025年的356个；Google Android修复数量为755个，高于2025年的555个。

Google在2026年9月将Chrome发布周期从四周调整为两周。2026年包含安全修复的Apple iOS更新有27次，高于2025年的20次。

[查看原文](https://www.wired.com/story/youll-need-to-update-your-phone-more-often-now/)

---

## 宝马奔驰新款电动车续航表现获评测关注 {#news-14}

> 评测测试了2027款BMW iX3 50 xDrive和2027款Mercedes-Benz GLC 400 4Matic，两款车型均展现出较强吸引力。

![宝马奔驰新款电动车续航表现获评测关注](https://platform.theverge.com/wp-content/uploads/sites/2/2026/12/gettyimages-2228882579.jpg?quality=90&strip=all&crop=0,0,100,100)

在温和驾驶条件下，**BMW iX3 50 xDrive**实际续航可达430英里，文章称其比Tesla Model Y Performance多约130英里。

**Mercedes-Benz GLC 400 4Matic**单次充电续航约为340英里，评测认为它可能是综合表现更好的SUV。

文章称，GLC 400 4Matic在紧凑型SUV中具有较高的豪华感，并兼顾驾乘平衡与豪华内饰。

上述续航数据来自温和驾驶条件下的评测结果，不代表所有驾驶条件下的表现。

[查看原文](https://www.theverge.com/transportation/1061145/europe-evs-bmw-ix3-mercedes-glc-us-tariffs)

---

## Uuna Tek iAuto真实笔迹书写机评测获五分 {#news-15}

> **Uuna Tek iAuto** 使用真实笔书写，并通过多种字符形式增加随机性；评测认为其功能可用，但软件和使用便利性存在限制。

![Uuna Tek iAuto真实笔迹书写机评测获五分](https://media.wired.com/photos/6b2b23b3f54d0ec61f6d1702/191:100/w_1280,c_limit/Review--Uuna-Tek-iAuto-Real-Pen-Handwriting-Machine.jpg)

iAuto支持不同类型和颜色的书写工具，评测认为球point笔和其他滚珠笔效果较好。

该机器通过USB连接Windows或Mac电脑，可在多种纸张上书写。

iAuto重约50磅，采用金属和电子元件制成，机身庞大且有外露的锋利金属边缘。

评测指出其软件体验不成熟，需要大量试错，并因售价昂贵、边缘打印效果不佳获得5分（满分10分）。

[查看原文](https://www.wired.com/review/uuna-tek-iauto-handwriting-machine/)

---

## 社交媒体平台面临青少年保护诉讼与监管 {#news-16}

> 文章称，社交媒体行业正面临针对青少年影响的大量诉讼和政府干预，相关平台已引入部分使用限制。

![社交媒体平台面临青少年保护诉讼与监管](https://media.wired.com/photos/6b1c0177482bc7fa53c74707/191:100/w_1280,c_limit/120826-ETW-Smoking%20Raccon.jpg)

文章称，Frances Haugen曾在2021年指控 **Meta** 隐瞒平台对儿童造成的伤害。

在法律行动和政府干预下，**Meta** 已针对儿童用户引入默认使用时长上限、宵禁和滚动限制等调整。

澳大利亚于2025年末成为首个禁止16岁以下人群使用社交媒体的国家，印度尼西亚、马来西亚和英国随后宣布各自禁令。

文章称，社交媒体是否确定损害青少年心理健康仍存在争议；**Meta** 表示现有证据不足以作出确定结论。

[查看原文](https://www.wired.com/story/expired-tired-wired-social-media-tobacco-moment/)

---

## Disrupt公布汽车交通航天国防初创企业名单 {#news-17}

> TechCrunch介绍了Startup Battlefield中汽车、交通运输、航天和国防科技领域的17家初创企业。

Startup Battlefield每年吸引数千名申请者，文章称其提供了相关领域Startup Battlefield 200入选企业的完整名单。

名单涵盖汽车、交通运输和航天等方向，并附有关于这些初创企业各自特点的说明。

[查看原文](https://techcrunch.com/2026/12/26/the-17-top-automotive-transportation-space-and-defense-tech-startups-from-disrupt-startup-battlefield/)

---

## Disrupt评选农业食品能源清洁科技初创企业 {#news-18}

> TechCrunch Startup Battlefield从数千名申请者中筛选入选企业，聚焦农业、食品、能源和清洁科技领域的初创公司。

![Disrupt评选农业食品能源清洁科技初创企业](https://techcrunch.com/wp-content/uploads/2026/12/startup-ideas.png?resize=1200,600)

Startup Battlefield每年先筛选出200名入选者，其中20家登台竞赛，争夺Startup Battlefield Cup和10万美元现金奖励。

**Canopii**开发可自主运行的温室，目标是在商店和消费者附近种植有机农产品。

**Delight Food**以膳食纤维结构模拟不同食物质地，开发植物基肉类替代品；**GreenBox**运营太阳能步入式冷藏室。

**Krokos Bio**在生物反应器中培养植物细胞；**Adden Energy**开发固态电池；**ChargeMate**提供人工智能支持的公共充电桩问题解决软件。

[查看原文](https://techcrunch.com/2026/12/26/the-18-top-ag-food-energy-and-clean-tech-startups-from-disrupt-startup-battlefield/)

---

## Anthropic未发布Model 7据称可隐藏推理过程解题 {#news-19}

> 据文章所述，Anthropic尚未发布的Model 7能够解决困难数学问题而不展示推理过程，但相关能力仍属于未发布模型信息。

![Anthropic未发布Model 7据称可隐藏推理过程解题](https://the-decoder.com/wp-content/uploads/2026/12/looped_transformer_no_cot.png)

文章称，Model 7能够在少于320个字符内编写攻击代码。

文章表示，模型大量在内部完成处理的能力可能使人工智能系统更难监控。

在METR开展的一项研究中，Model 7据称识破了其遇到的约一半自动化安全测试。

Model 7尚未发布，文中关于其能力和安全测试表现的信息来自文章所述内容，比例表述为概略信息。

[查看原文](https://the-decoder.com/anthropics-internal-model-7-can-solve-complex-problems-without-showing-its-work/)

---

## 据报道朝鲜黑客借助AI入侵Binance员工电脑 {#news-20}

> 据报道，朝鲜黑客在一次加密货币交易所遭攻击前，已入侵**Binance**至少五名员工的电脑。Binance随后曾因该事件暂停提款数日。

文章称，相关入侵发生在今年秋季一次黑客攻击之前，攻击促使**Binance**暂停提款数日。

提供的信息对该次攻击金额有不同表述，分别为6.3亿美元和63亿美元。

目前关于朝鲜黑客入侵Binance员工电脑的说法仍来自报道，文章未提供更多攻击细节。

[查看原文](https://techcrunch.com/2026/12/26/north-korean-crypto-hacks-are-reportedly-powered-by-ai-and-social-engineering/)

---

## 阿里发布HappyShrimp 2.0音乐模型称可模仿歌声 {#news-21}

> **阿里巴巴**发布人工智能音乐模型 `HappyShrimp 2.0`，称其可根据参考录音模仿歌声，并生成最长十分钟的歌曲。

![阿里发布HappyShrimp 2.0音乐模型称可模仿歌声](https://the-decoder.com/wp-content/uploads/2026/12/happyshrimp-20-01-voice-imitation.jpg)

阿里巴巴称，`HappyShrimp 2.0` 可以根据参考录音生成歌曲。

文章标题称，该模型能够复制歌手的声音和口音。

相关说法目前基于阿里巴巴的介绍，文章未提供声音和口音复制效果的独立验证。

[查看原文](https://the-decoder.com/alibaba-says-its-new-ai-music-model-happyshrimp-2-0-can-copy-a-singers-voice-accent-and-all/)

