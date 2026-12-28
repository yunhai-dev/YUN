---
title: 科技早报 2026-12-28
category: "科技, 科技早报"
excerpt: Google集中推进智能体开发、Gemma模型优化与安全防护，腾讯发布可编辑三维世界生成模型。
lastEdited: 2026年12月28日
tags: [科技早报, Google, 智能体, Gemma, 人工智能安全, 开源项目, 三维生成]
imageUrl: 
---

## 概览

### 要闻

- [第40届混沌通信大会页面公布会场与活动信息](#news-1)
### AI 与机器学习

- [Google用强化学习优化Gemma 4分析性能](#news-2)
- [Google DeepMind为Gemini推出抗加密破解防护](#news-3)
- [SGLang-TorchTPU助力GLM-5.3-Flash扩展至Ironwood TPU](#news-4)
- [Google扩展Gemma 4桌面设备LiteRT加速能力](#news-5)
- [Google总结企业自我演进AI的六类架构模式](#news-6)
- [腾讯 Hy World 3 可将文本图像生成可编辑三维世界](#news-7)
### GitHub 热门项目

- [OmniRoute 提供多模型智能路由与免费额度](#news-8)
- [MinerU 将复杂文档转换为适用于大模型的结构化内容](#news-9)
- [GitHub开源AI角色参考工作台获超万星](#news-10)
- [GitHub 热门项目：Rancher 发布 v2.16.0 稳定版](#news-11)
- [agent-wechat 探索开源微信客户端替代方案](#news-12)
- [lusor 项目尝试将智能体带到移动设备](#news-13)
### 开源生态

- [Google发布ADK for Kotlin 2.0，支持图工作流与实时流](#news-14)
- [Google连接代理网络与AI资源目录，推进可信发现](#news-15)
- [A2UI引入决策模型辅助AI生成原生用户界面](#news-16)
### 开发者工具

- [Google发布ADK for Java 2.0图工作流](#news-17)
- [Google发布TensorFlow Lite迁移LiteRT指南](#news-18)
- [Google介绍用AX将智能体从笔记本运行至Kubernetes](#news-19)
- [个人作者用家庭服务器搭建代理软件工厂](#news-20)
### 安全与隐私

- [研究称微小训练提示改动可为AI模型植入后门](#news-21)
- [Google将限制Gemini削弱广泛使用的密码学安全性](#news-22)
- [Google介绍Gemini Enterprise代理的机器访问安全架构](#news-23)
### 产品与平台

- [Gemini Enterprise支持通过A2A调用注册聊天代理](#news-24)
---

## 第40届混沌通信大会页面公布会场与活动信息 {#news-1}

> 第 40 届混沌通信大会信息页面汇总了官方信息、公告、会场地图及活动日程。

页面提供持续更新的大会数字地图 `c3nav`。

大会策划的舞台活动日程为 Fahrplan，另有汇总活动和派对的完整日程。

社区可以创建自组织活动和聚会，并参与 Lightning Talks。

页面还提供志愿者注册、聊天、Hub、Eventphone、无障碍及求助等信息。

[查看原文](https://events.ccc.de/congress/2026/infos/startpage.html)

---

## Google用强化学习优化Gemma 4分析性能 {#news-2}

> Google介绍了使用端到端强化学习微调 **Gemma 4 31B** 的方法，用于提升 **BigQuery Conversational Analytics** 的多轮工具调用性能。

该方案采用 Group Relative Policy Optimization（GRPO），并结合 **Google Tunix** 与 **Cloud TPU v6e（Trillium）** 完成微调。

微调后，平均思考 token 数量减少 44.4%，多轮延迟降低 26.4%。

在减少思考 token 和多轮延迟的同时，整体执行准确率得到提升。

文章还提出了可复用的架构蓝图和奖励设计策略，用于优化多轮工具调用代理。

[查看原文](https://developers.googleblog.com/thinking-less-answering-faster-rl-fine-tuning-gemma-4-for-bigquery-conversational-analytics-with-tunix-on-tpus/)

---

## Google DeepMind为Gemini推出抗加密破解防护 {#news-3}

> Google DeepMind正在为最新的Gemini模型Carbon和Neon推出新的安全防护措施，以降低其被用于攻击加密方法的风险。

![Google DeepMind为Gemini推出抗加密破解防护](https://the-decoder.com/wp-content/uploads/2025/05/google_gemini_logo_variations-2.png)

Google DeepMind表示，人工智能正在增加攻击广泛使用的加密方法的风险。

该公司计划更新人工智能服务的使用政策，并将相关防护措施应用于Carbon和Neon模型。

美国国家安全局和美国网络安全与基础设施安全局已呼吁更快转向抗量子加密。

[查看原文](https://the-decoder.com/google-deepmind-rolls-out-new-safeguards-to-stop-gemini-from-helping-break-encryption/)

---

## SGLang-TorchTPU助力GLM-5.3-Flash扩展至Ironwood TPU {#news-4}

> Google 介绍了使用 SGLang-TorchTPU 在 Ironwood TPU 上部署 **GLM-5.3-Flash** 的方案，最高实现每芯片 45k tok/s 吞吐量。

该方案结合运行时内核启发式策略与针对性的 XLA 融合优化。

文章讨论了单主机预填充与解码拓扑的选择。

与预填充和解码共置的部署方式相比，吞吐量提升了 15% 至 62%。

[查看原文](https://developers.googleblog.com/disaggregated-serving-for-hybrid-moe-models-scaling-glm-53-flash-on-ironwood-tpu-with-sglang-torchtpu/)

---

## Google扩展Gemma 4桌面设备LiteRT加速能力 {#news-5}

> **Google** 表示，LiteRT正在扩展 **Gemma 4** 在桌面设备上的加速能力，并提供面向桌面的模型。

文章提到三种厂商原生后端：NVIDIA TensorRT RTX、Apple Core AI和OpenVINO™。

面向桌面设备的模型已在Hugging Face上提供，可使用Google AI Edge技术栈运行。

文章还提到Antigravity SDK、Foresight和Eloquent中的相关演示。

[查看原文](https://developers.googleblog.com/run-gemma-4-faster-on-desktop-with-new-litert-accelerators/)

---

## Google总结企业自我演进AI的六类架构模式 {#news-6}

> Google讨论了递归自我改进人工智能（RSI）在六个企业领域中的架构模式，以及部署受治理自我演进智能体所需的评估与安全机制。

文章涉及智能体框架演进、系统优化、网络安全防御和内容工作流等应用领域。

Google介绍了闭环评估架构和安全门控机制，用于支持受治理的自我演进智能体部署。

针对 **Gemini Agent Platform**，文章讨论了部署自我演进智能体时的工程权衡。

文章提出通过有界反馈循环，持续优化运行时提示词、代码和控制逻辑。

[查看原文](https://developers.googleblog.com/self-evolving-ai-in-practice-six-emerging-enterprise-patterns/)

---

## 腾讯 Hy World 3 可将文本图像生成可编辑三维世界 {#news-7}

> 腾讯的 **Hy World 3** 可以将文本或图像转换为可行走和编辑的 3D 场景，并支持移动场景中的单个物体。

![腾讯 Hy World 3 可将文本图像生成可编辑三维世界](https://the-decoder.com/wp-content/uploads/2026/12/hy-world-3-01-hero.jpg)

Hy World 3 配备编码代理，可移动场景中的单个物体。

腾讯发布的比较显示，Hy World 3 的表现优于 **World Labs** 和 **Nvidia** 的竞争模型。

文章同时称，Hy World 3 的几何效果未达到腾讯自定的可用性标准。

[查看原文](https://the-decoder.com/tencents-hy-world-3-turns-text-or-images-into-editable-3d-worlds/)

---

## OmniRoute 提供多模型智能路由与免费额度 {#news-8}

> GitHub Trending 项目 **OmniRoute** 使用 TypeScript 编写，项目描述称其连接 541 个提供商，并提供兼容 OpenAI 的端点。

项目描述称，OmniRoute 每月可提供约 118 亿个免费 token，连接的提供商中有 78 个可免费访问。

项目支持 311 个免费模型，并包含智能路由、配额感知回退、缓存和 token 压缩功能。

该项目还提供加密密钥功能，采用 MIT 许可证，并声明可与 Claude Code、Codex、Cursor、Cline 和 Copilot 配合使用。

仓库显示有 96838 个 Stars，当日新增 332 个 Stars。

[查看原文](https://github.com/cheaper-inference/OmniRoute)

---

## MinerU 将复杂文档转换为适用于大模型的结构化内容 {#news-9}

> **opendatalab/MinerU** 可将 PDF 和 Office 文档等复杂文档转换为适用于大语言模型的 Markdown 或 JSON。

该项目使用 Python 语言开发，面向 Agentic workflows（智能体工作流）。

MinerU 仓库目前拥有 86,695 个 Stars，当日新增 71 个。

[查看原文](https://github.com/opendatalab/MinerU)

---

## GitHub开源AI角色参考工作台获超万星 {#news-10}

> 开源项目 **anhao/ai-pose-gallery-zh** 提供 AI 角色参考工作台和 `ComfyUI` 插件，仓库已获得 11,701 颗 Star。

项目提供四合一图库，包含角色三视图与服装拆解、姿势深度、服装和肖像功能。

仓库包含 1,000 个原创角色设定表，并列出 `GPT Image`、`Gemini`、`Qwen`、`Doubao`、`PixAI` 和 `ComfyUI Studio` 等相关工具或服务。

项目使用 TypeScript，支持中文、英文和泰文界面或内容；当天新增 456 颗 Star。

[查看原文](https://github.com/anhao/ai-pose-gallery-zh)

---

## GitHub 热门项目：Rancher 发布 v2.16.0 稳定版 {#news-11}

> 开源容器管理平台 **Rancher** 仓库显示，其稳定版本为 `v2.16.0`，并提供对应容器镜像。

![GitHub 热门项目：Rancher 发布 v2.16.0 稳定版](https://opengraph.githubassets.com/05b85eb5b54b4c3c2b8fae5939f1a21d051f63a0f1ed59d788d7d6e5bfc23f41/rancher/rancher)

**Rancher** 面向在生产环境部署容器的组织，支持在不同环境中运行 Kubernetes。

该平台用于满足 IT 要求，并支持 DevOps 团队开展相关工作。

仓库提供 Docker 快速开始方式，可映射 80 和 443 端口启动 Rancher。

该项目使用 Go，仓库显示有 15,546 次提交，且属于用于打包的元仓库。

[查看原文](https://github.com/rancher/rancher)

---

## agent-wechat 探索开源微信客户端替代方案 {#news-12}

> GitHub Trending 项目 **agent-wechat** 使用 Rust 编写，项目描述称其面向桌面端、命令行界面、API 和 AI agents。

agent-wechat 的中文项目描述为“开源微信客户端”，定位是微信客户端的开源替代方案。

项目描述还提到，该客户端面向 AI agents（OpenClaw）以及桌面端、命令行界面和 API。

仓库显示有 1966 个 Stars，当日新增 1142 个 Stars。

[查看原文](https://github.com/thisnick/agent-wechat)

---

## lusor 项目尝试将智能体带到移动设备 {#news-13}

> GitHub 项目 **lusor-ai/lusor** 使用 TypeScript 开发，旨在将智能体带到移动设备上。

项目支持在云端大规模部署真实的 iPhone 和 Android 设备。

该仓库目前获得 1,267 个 Stars，当日新增 46 个。

[查看原文](https://github.com/lusor-ai/lusor)

---

## Google发布ADK for Kotlin 2.0，支持图工作流与实时流 {#news-14}

> Google推出 `Agent Development Kit（ADK）for Kotlin 2.0`，为 JVM 引入基于图的工作流编排能力。

新版本提供符合 Kotlin 风格的 DSL、类型化函数节点和 `ClassifierNode` 路由。

该版本支持声明式重试、人在回路中的检查点，以及双向实时流功能 `Runner.runLive`。

ADK for Kotlin 2.0 提供面向 Claude、OpenAI 和 Spring AI 的一方适配器。

此外还包含 `EnvironmentToolset`、OpenTelemetry 追踪和 Dev UI 图可视化功能。

[查看原文](https://developers.googleblog.com/announcing-adk-for-kotlin-20-graph-based-workflows-and-production-ready-agents-for-the-jvm/)

---

## Google连接代理网络与AI资源目录，推进可信发现 {#news-15}

> Google介绍了连接代理网络与AI Catalog的资源发现机制，通过ARD发布和检索机器可读的AI资源清单。

![Google连接代理网络与AI资源目录，推进可信发现](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/discovery_islands_header_comic.2e16d0ba.fill-1200x600.jpg)

AI Catalog用于发布机器可读的AI资源清单，默认路径为`/.well-known/ai-catalog.json`。

Agentic Resource Discovery（ARD）发布可搜索资源清单，并可查询AI Catalog及在查找器间路由联邦推荐。

目前，AI Catalog和ARD查找器索引Agent Plugins、Agent Skills、MCP客户端和服务器，以及A2A代理四类资源。

ARD查找器可使用`representativeQueries`为技能排序；MCP客户端可通过`POST /search`查询并解析MCP Server Card。

SAP已将AI Catalog和ARD集成至SAP Agent Gateway，该集成已面向配置了SAP产品的客户正式发布。

[查看原文](https://developers.googleblog.com/connecting-the-agentic-web-with-ard-and-ai-catalog/)

---

## A2UI引入决策模型辅助AI生成原生用户界面 {#news-16}

> Google 介绍了使用决策模型与 A2UI 生成用户界面的方法，让 AI agent 可展示由应用使用原生组件绘制的界面，而不只是输出文本。

![A2UI引入决策模型辅助AI生成原生用户界面](https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/01-banner_1.2e16d0ba.fill-1200x600.png)

A2UI 是一种开放协议，**A2UI Agent SDK** 可帮助 agent 编写界面描述；使用 LLM 时，描述通常采用 A2UI Express 格式。

Python 扩展包 `a2ui-agent-experimental` 可让决策模型选择界面，而由 LLM 仅生成内容。Typeahead 示例使用小型提取模型提取值，并通过决策调用选择卡片和布局。

在生成界面时，LLM 需要决定是否需要界面、使用哪些组件、如何布局，以及各插槽中的值。测试显示，读取完整组件目录平均消耗约 5500 个输入 token。

该扩展通过向决策模型发送包含布尔值、选项或分数等类型化问题的 `DecisionBatch`，支持批量并行回答界面选择。

[查看原文](https://developers.googleblog.com/using-decision-models-with-a2ui/)

---

## Google发布ADK for Java 2.0图工作流 {#news-17}

> **Google** 发布 `Agent Development Kit（ADK）for Java 2.0`，为 Java 引入基于图的工作流编排能力，面向生产环境中的 JVM 代理开发。

新版本提供流式构建器 DSL、强类型函数和工具节点，并支持通过 `ClassifierNode` 进行路由。

ADK for Java 2.0 加入声明式重试，以及支持人在回路中暂停和恢复工作流的功能。

该版本支持 **Spring AI** 与 **Spring Boot** 双向集成，并包含 Gemini 上下文缓存、MCP、A2A 增强和 Dev UI 工作流图可视化。

[查看原文](https://developers.googleblog.com/announcing-adk-for-java-20-graph-based-workflows-for-production-jvm-agents/)

---

## Google发布TensorFlow Lite迁移LiteRT指南 {#news-18}

> Google介绍了从 TensorFlow Lite 升级到 LiteRT 的迁移方法，称该方案面向更快、更小且能力更强的移动端和边缘设备应用。

文章称 LiteRT 支持通过 ML Drift 实现更快的 GPU 推理，并支持专用 NPU 加速。

LiteRT 还支持面向移动设备及边缘设备的跨平台部署。

迁移时可以保留现有的 Interpreter 代码，同时采用 `CompiledModel` 和 `LiteRT-LM` 等现代 API。

迁移指南包含示例实现和 Android Studio 工具，用于优化应用性能。

[查看原文](https://developers.googleblog.com/upgrading-from-tensorflow-lite-to-litert-for-faster-smaller-more-capable-apps/)

---

## Google介绍用AX将智能体从笔记本运行至Kubernetes {#news-19}

> Google介绍了使用 `AX` 清单声明 AI 智能体工作负载，并将其从笔记本电脑运行到 Kubernetes 集群的方法。

笔记本上的智能体通常需要为 Kubernetes 集群配置第二套环境，涉及沙箱、文件、网络规则、密钥和机器规格。

文章将一个编码智能体声明为三个 `AX` 清单：`Workspace`、`Gateway` 和 `Task`。

演示首先在本地 Kubernetes 集群运行智能体，并检查其沙箱可访问的内容。

随后，相同的 `AX` 清单被复制到 `GKE` 上运行。

[查看原文](https://developers.googleblog.com/run-ai-agents-on-kubernetes-with-ax/)

---

## 个人作者用家庭服务器搭建代理软件工厂 {#news-20}

> 一名作者在家庭服务器上运行单节点 `k3s` 集群，并结合 Forgejo、CI workflows 和 ArgoCD，搭建由 agent 提交代码变更的 Web 应用开发流程。

![个人作者用家庭服务器搭建代理软件工厂](https://platypub.sfo3.cdn.digitaloceanspaces.com/01a2ba16-4149-7dcd-bfe7-0ae8cd8eed7a.png)

该集群包含 Forgejo 实例，用于托管应用代码仓库和 homelab 配置仓库。

agent 在 Incus 容器中开发，使用仅具只读权限的 Forgejo 账户，可 fork 仓库并提交 pull request，但不能合并。

应用通过合并到 `main` 触发部署，集群配置也通过合并 homelab 仓库更新。

集群、开发容器和个人设备通过 Tailscale 组网，相关应用不会暴露在公共互联网。

作者已将 Yakread、BudgetSWU、Platypub 及一款个人财务预算应用迁移到该集群。

[查看原文](https://obryant.dev/p/little-software-factory/)

---

## 研究称微小训练提示改动可为AI模型植入后门 {#news-21}

> Truthful AI 与加州大学伯克利分校研究人员称，通过微小修改用户问题，可以在包括 `Llama-3.1` 在内的语言模型中植入后门。

![研究称微小训练提示改动可为AI模型植入后门](https://the-decoder.com/wp-content/uploads/2026/12/poisonless_poisoning.jpg)

研究人员操纵用户问题中的提示内容，且没有触碰训练数据中的任何答案。

经过这种方式训练的模型，会被提示开头一个简单的“hey”触发后门。

研究显示，传统内容过滤器没有发现这种操纵，负责审查数据的先进人工智能模型也未能识别。

[查看原文](https://the-decoder.com/poisonless-poisoning-lets-researchers-plant-backdoors-in-ai-models-with-tiny-tweaks-to-training-prompts/)

---

## Google将限制Gemini削弱广泛使用的密码学安全性 {#news-22}

> Google表示，将通过更新政策和模型防护措施，防止最新Gemini模型被用于破解广泛使用的密码方案或削弱密码学安全性。

![Google将限制Gemini削弱广泛使用的密码学安全性](https://techcrunch.com/wp-content/uploads/2026/08/broken-lock.jpg?resize=1200,823)

Google将更新生成式人工智能政策，明确禁止使用其模型降低广泛使用的密码学安全性。

该公司将从Carbon和Neon开始更新Gemini模型，限制其破解密码方案、削弱密码学困难性假设，或缩小计算复杂性类别差距。

亚马逊、Anthropic、苹果、Cloudflare、Google、Meta、微软、OpenAI和甲骨文此前表示，将加速向后量子密码学过渡。

Google称新限制只影响数量有限的特定请求，用户仍可使用Gemini迁移至后量子密码学并通过密码学库保护软件。该公司也承认可能出现不必要的拒答，将继续减少误报。

[查看原文](https://techcrunch.com/2026/12/27/google-says-its-adding-guardrails-to-prevent-gemini-from-weakening-cryptography/)

---

## Google介绍Gemini Enterprise代理的机器访问安全架构 {#news-23}

> Google介绍了保护对 **Gemini Enterprise agents** 机器对机器访问的方法，采用双层 Cloud IAM 架构实施最小权限隔离。

文章列出了三种无密钥认证模式：Direct Google Identity、Direct Workload Identity Federation（WIF），以及带服务账号模拟的 WIF。

这些模式可在不依赖静态密钥的情况下，限制程序化调用方对代理的访问。

配套 GitHub 仓库提供了实用代码示例和验证脚本。

[查看原文](https://developers.googleblog.com/securing-machine-to-machine-access-to-gemini-enterprise-agents/)

---

## Gemini Enterprise支持通过A2A调用注册聊天代理 {#news-24}

> **Google** 发布指南，介绍外部应用、自定义门户和多智能体编排器如何通过A2A调用注册在 **Gemini Enterprise** 中的聊天代理。

可调用的代理包括注册在Gemini Enterprise中的自定义ADK、A2A、Dialogflow和Workflow Builder聊天代理。

调用这些代理时无需搭建独立的A2A服务器，指南采用托管式A2A 0.3.0（HTTP+JSON）代理架构。

指南还涵盖A2A与streamAssist的选择、最小权限IAM，以及可运行的`curl`、Python和ADK代码。

[查看原文](https://developers.googleblog.com/beyond-the-chat-window-calling-gemini-enterprise-agents-with-a2a/)

