---
title: 科技早报 2026-12-26
category: "科技, 科技早报"
excerpt: AI代理可靠性受质疑，开源工具与热门项目活跃，Meta智能眼镜遭遇隐私监管
lastEdited: 2026年12月26日
tags: [科技早报, AI代理, 开源项目, GitHub, 数据隐私, Meta]
imageUrl: 
---

## 概览

### AI 与机器学习

- [卡内基梅隆发布FlashCUA，支持开放模型实时操作电脑](#news-1)
- [Google DeepMind基准显示AI代理近三成任务失败](#news-2)
- [Nvidia开源代码转视频智能体，可生成可编辑三维场景](#news-3)
- [研究显示AI代理仍难完成会议文件编辑任务](#news-4)
### GitHub 热门项目

- [LiteLLM以Rust核心提供百余模型API接入](#news-5)
- [OpenWA：开源自托管 WhatsApp API 网关](#news-6)
- [esbuild 提供面向 Web 的高性能现代打包能力](#news-7)
- [GitHub热门项目Horizon可生成中英文每日简报](#news-8)
- [uutils 用 Rust 重实现 GNU coreutils 并支持多平台](#news-9)
- [GitHub 热门项目可生成浏览器运行的完整游戏](#news-10)
### 安全与隐私

- [荷兰法院命令 Meta 立即停售 AI 智能眼镜](#news-11)
- [OpenAI 解释个人数据如何影响 ChatGPT 网页搜索](#news-12)
### 产品与平台

- [Google Nest Protect 使用十年后需更换整台设备](#news-13)
### 硬件与芯片

- [微型蓝牙追踪器帮助研究昆虫迁徙与活动范围](#news-14)
### 科技行业动态

- [文章称2026年出现AI“放慢退出”现象](#news-15)
### 前瞻与传闻

- [Slashy Labs与EcoGPT推出AI文本改写及检测模型](#news-16)
---

## 卡内基梅隆发布FlashCUA，支持开放模型实时操作电脑 {#news-1}

> 卡内基梅隆大学研究人员发布开源工具包 `FlashCUA`，可将开放模型转变为能够实时操作计算机的人工智能智能体。

![卡内基梅隆发布FlashCUA，支持开放模型实时操作电脑](https://the-decoder.com/wp-content/uploads/2026/12/doom_comparison_image_skydive.png)

`FlashCUA` 无需专门训练即可实现计算机操作。

在单个 B300 GPU 上，`Qwen4-35B-A3B` 使用该工具包时每一步响应时间约为 100 毫秒。

文章称，在文中场景下，`Qwen4-35B-A3B` 的响应速度约为 OpenAI `Skydive` 的两倍。

[查看原文](https://the-decoder.com/flashcua-is-a-fast-open-source-alternative-to-openais-skydive-for-computer-use/)

---

## Google DeepMind基准显示AI代理近三成任务失败 {#news-2}

> Google DeepMind推出的MultiVerse基准测试了12个AI模型，GPT-6 Astra以约70%的成功率领先。测试中近30%的尝试失败，部分原因是代理未询问缺失信息。

![Google DeepMind基准显示AI代理近三成任务失败](https://the-decoder.com/wp-content/uploads/2026/12/multiverse-benchmark-google-deepmind-virtual-work-gpt-image.jpg)

MultiVerse在Gmail、Slack及另外33项服务的复制环境中测试AI模型。

测试结果显示，GPT-6 Astra成功率约为70%，在参与测试的模型中领先。

近30%的尝试未能完成，测试结果显示其中部分失败与代理未向用户询问缺失信息有关。

[查看原文](https://the-decoder.com/even-top-ai-agents-still-miss-nearly-a-third-of-everyday-tasks-new-google-deepmind-benchmark-finds/)

---

## Nvidia开源代码转视频智能体，可生成可编辑三维场景 {#news-3}

> **Nvidia** Nanolize 团队开源了 `nano-code2video`，可根据代码在 Blender 中创建可编辑的三维场景。

![Nvidia开源代码转视频智能体，可生成可编辑三维场景](https://the-decoder.com/wp-content/uploads/2026/12/nanolize_code_to_video_agent.png)

该智能体的一项拉力赛车演示包含轮胎物理效果，由 515 个智能体共同完成。

演示制作耗时 33 小时，成本约为 4500 美元。

项目还提出一种新的 `nano-skill`，旨在降低人工智能成本；文章未说明其具体降本效果。

[查看原文](https://the-decoder.com/nvidias-open-source-nano-code2video-agent-turns-code-into-editable-3d-scenes/)

---

## 研究显示AI代理仍难完成会议文件编辑任务 {#news-4}

> 阿里巴巴研究人员使用 Omni-CoWork 测试 AI agents 能否观看会议并自行修改参会者讨论过的文件，结果显示即使表现最好的模型也几乎每次失败。

![研究显示AI代理仍难完成会议文件编辑任务](https://the-decoder.com/wp-content/uploads/2026/12/cowork-benchmark-cluttered-desk-generated-image-nano-banana-pro.jpg)

测试中，人类完成了大多数任务，AI agents 未能稳定完成会议内容与文件编辑之间的衔接。

研究人员认为，AI agents 距离足够可靠地用于日常办公仍有很大差距。

[查看原文](https://the-decoder.com/ai-agents-still-struggle-to-turn-meeting-videos-into-finished-file-edits-study-shows/)

---

## LiteLLM以Rust核心提供百余模型API接入 {#news-5}

> **BerriAI/litellm** 是 GitHub Trending 上的 Python 仓库，项目描述称其为“最快、最轻量的 AI Gateway”。

项目采用 Rust 核心并提供 Python SDK，支持以 OpenAI 格式或原生格式调用 100 多个大语言模型 API。

其适配范围包括 Bedrock、Azure、OpenAI、Anthropic、VertexAI、vLLM 和 Nvidia NIM。

项目还提供成本跟踪、护栏、负载均衡和日志记录功能，目前拥有 65,908 个 Stars，今日新增 75 个。

[查看原文](https://github.com/BerriAI/litellm)

---

## OpenWA：开源自托管 WhatsApp API 网关 {#news-6}

> **OpenWA** 是一个免费的开源、自托管 WhatsApp API 网关，面向希望掌控消息基础设施并避免供应商锁定的开发者。

![OpenWA：开源自托管 WhatsApp API 网关](https://repository-images.githubusercontent.com/1147961398/14eda86e-f6e4-411e-8cd5-51abc9000d4e)

项目采用可插拔架构，可配置使用 SQLite 或 PostgreSQL 数据库，以及本地或 S3 媒体存储后端。

**OpenWA** 支持多会话，可在单个实例上并发运行多个 WhatsApp 会话。

项目提供基于 React 的仪表盘，用于管理会话、Webhook 和 API 密钥，并支持 Docker。

仓库还包含 Chatwoot 和 Typebot 等官方插件；其主分支页面显示有 10,010 次提交。

[查看原文](https://github.com/rmyndharis/OpenWA)

---

## esbuild 提供面向 Web 的高性能现代打包能力 {#news-7}

> **esbuild** 是一个面向 Web 的打包器，内置支持 JavaScript、CSS、TypeScript 和 JSX，并提供 CLI、JavaScript 与 Go API。

![esbuild 提供面向 Web 的高性能现代打包能力](https://opengraph.githubassets.com/13d69ae6fa2a5f04fd356fc58b1c19dbae1e5e00f62202ab6977d0e2037b045a/evanw/esbuild)

esbuild 支持打包 ESM 和 CommonJS 模块，也支持包含 CSS 模块的 CSS。

项目提供 tree shaking、压缩、source maps、本地服务器、watch 模式和插件等功能。

仓库页面显示，esbuild 约有 40.4k 个 Stars、308 个 Watchers 和约 1.4k 个 Forks。

项目采用 MIT 许可证；其页面称现有 Web 构建工具速度可能慢于应有水平，但未提供具体测量条件。

[查看原文](https://github.com/evanw/esbuild)

---

## GitHub热门项目Horizon可生成中英文每日简报 {#news-8}

> GitHub Trending 项目 Thysrael/Horizon 是一个由 AI 驱动的个人新闻雷达，可生成英文和中文的每日简报。

Thysrael/Horizon 是一个使用 Python 的 GitHub 仓库。

该项目拥有 17,398 个 Stars，并在当天新增 361 个 Stars。

[查看原文](https://github.com/Thysrael/Horizon)

---

## uutils 用 Rust 重实现 GNU coreutils 并支持多平台 {#news-9}

> **uutils/coreutils** 使用 Rust 跨平台重实现 GNU coreutils，项目称所有程序均已实现，但部分选项可能缺失。

![uutils 用 Rust 重实现 GNU coreutils 并支持多平台](https://opengraph.githubassets.com/795267000a22c461000a2dc5bd91eeff4d1f015ba931c6cfebe75b93e79a5e1c/uutils/coreutils)

项目提供预编译二进制文件、man 页面和 shell 补全文件。

其目标包括匹配 GNU 的标准输出和错误代码，提供更好的错误信息，并支持国际化与性能改进。

项目旨在支持 Linux、macOS、*BSD、Windows、WASI 等平台，并自 Ubuntu 25.10 起默认随系统提供。

项目说明称，部分程序可能存在与 GNU coreutils 不同的行为。

[查看原文](https://github.com/uutils/coreutils)

---

## GitHub 热门项目可生成浏览器运行的完整游戏 {#news-10}

> GitHub Trending 项目 **0x0funky/agent-sprite-forge** 可根据请求生成 2D 游戏艺术，并称现已支持生成能在浏览器中运行的完整游戏。

该项目使用 Python 开发，代理技能可生成角色、动作和地图等 2D 游戏艺术。

项目页面显示其获得 7,186 个 Stars，当天新增 127 个 Stars。

[查看原文](https://github.com/0x0funky/agent-sprite-forge)

---

## 荷兰法院命令 Meta 立即停售 AI 智能眼镜 {#news-11}

> 荷兰法院命令 **Meta** 立即停止销售其人工智能智能眼镜，并禁止处理眼镜录音用于人工智能训练。

![荷兰法院命令 Meta 立即停售 AI 智能眼镜](https://the-decoder.com/wp-content/uploads/2026/04/Ray-Ban-Meta-Always-On-KI.png)

法院认定，眼镜的隐蔽设计使人们更容易在不知情的情况下被拍摄。

法院认定 **Meta** 违反《通用数据保护条例》（GDPR）。

如果 **Meta** 不遵守命令，可能面临最高 1000 万欧元罚款。

[查看原文](https://the-decoder.com/dutch-court-orders-meta-to-stop-selling-its-ai-smart-glasses-immediately/)

---

## OpenAI 解释个人数据如何影响 ChatGPT 网页搜索 {#news-12}

> 文章称，即使用户关闭 Memory，**ChatGPT** 仍可能根据个人信息个性化搜索结果。用户所在位置和此前消息都可能影响搜索结果。

![OpenAI 解释个人数据如何影响 ChatGPT 网页搜索](https://the-decoder.com/wp-content/uploads/2026/11/openai_chatgpt_pattern.png)

用户所在位置可能影响 **ChatGPT** 选择的来源及其回答方式。

用户此前的消息以及其他搜索引擎，也可能影响 **ChatGPT** 选择的来源及其回答方式。

文章称，若想获得中立回答，用户需要使用临时聊天。

[查看原文](https://the-decoder.com/openai-explains-how-your-personal-data-shapes-what-chatgpt-finds-on-the-web/)

---

## Google Nest Protect 使用十年后需更换整台设备 {#news-13}

> Google 表示，**Nest Protect** 的一氧化碳传感器会逐渐失效，为满足认证标准，设备制造十年后必须更换。

Google 建议用户以 120 美元购买替换设备。

文章作者拆解一台 **Google Nest Protect** 后发现，内部包括电路板、处理器、无线电、扬声器和烟雾室等部件。

作者表示，拆解时这些部件仍处于工作状态，只有一氧化碳传感器达到了使用寿命终点。

上述观察来自作者对一台设备的拆解，文章未说明其他型号是否存在相同情况。

[查看原文](https://arstechnica.com/gadgets/2026/12/my-smoke-alarm-expired-like-a-carton-of-milk-your-holiday-gadgets-dont-have-to/)

---

## 微型蓝牙追踪器帮助研究昆虫迁徙与活动范围 {#news-14}

> 佛罗里达大学团队正在测试名为 `BluMorpho` 的微型发射器，用于追踪帝王蝶等昆虫的移动。

`BluMorpho` 重量小于一粒米，配有小型太阳能板和一根两英寸天线。

佛罗里达大学团队曾通过手机应用观察到一只帝王蝶从佛罗里达中部迁徙至俄亥俄州东南部。

美国鱼类及野生动物管理局使用相同标签追踪大黄蜂，记录到一只大黄蜂四天内跨越密西西比河 30 次。

追踪器类似 Apple AirTag，需要附近支持蓝牙的智能手机捕捉位置；每个标签售价 200 美元，当前数量有限。

[查看原文](https://www.technologyreview.com/2026/12/25/1151688/tiny-trackers-unlocking-lives-insects/)

---

## 文章称2026年出现AI“放慢退出”现象 {#news-15}

> 文章称，2026 年出现了被称为“AI pace-quitting”的现象，一些 AI 研究人员因担心开发速度超过安全保障能力而选择放慢或退出相关工作。

文章称，这一现象推动了加强人工智能监管的呼声。

相关监管可能影响 2027 年及以后通往超级智能的竞争。

[查看原文](https://techcrunch.com/2026/12/25/2026-was-the-year-ai-pace-quitting-became-a-thing/)

---

## Slashy Labs与EcoGPT推出AI文本改写及检测模型 {#news-16}

> Slashy Labs 和 EcoGPT 推出了三个新模型，其中两个用于将 AI 生成文本改写得更像人类撰写，另一个尝试识别这类改写模型。

![Slashy Labs与EcoGPT推出AI文本改写及检测模型](https://the-decoder.com/wp-content/uploads/2026/12/slashy_ecogpt_humanizers.jpg)

EcoGPT 同时参与文本人性化改写和检测两个方向。

Slashy Labs 和 EcoGPT 宣称的成功率尚未得到独立确认。

[查看原文](https://the-decoder.com/new-text-models-aim-to-fool-ai-detectors-into-thinking-a-human-wrote-the-text/)

