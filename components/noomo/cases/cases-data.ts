export interface CaseStudyData {
  slug: string;
  image: string;
  accentGradient: [string, string];
  hero: {
    title: string;
    tags: string[];
    caseLink?: string;
    buttonText?: string;
    external?: boolean;
  };
  body: {
    title: string;
    texts: string;
  };
  next: {
    title: string;
    link: string;
  };
}

export const NOOMO_CASES: Record<string, CaseStudyData> = {
  clouisle: {
    slug: "clouisle",
    image: "https://rustfs-endpoint.yhnotes.com/content/admin-panel.webp",
    accentGradient: ["#0b1635", "#1b2d68"],
    hero: {
      title: 'Clou<span class="text-serif-66">is</span>le',
      tags: ["Team Agent", "RAG 知识库", "可视化工作流"],
      caseLink: "https://clouisle.asia",
      buttonText: "访问站点",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">把</span> 可视化工作流、团队知识库与个人 Agent，收进一套可自托管的协作底座。',
      texts: `
        <p>Clouisle 是一个开源的 Team Agent 协作平台，面向团队协作场景，将可视化工作流编排、生产级 Agent Harness、团队知识库与记忆，以及每位成员专属的 Personal Agent 整合在同一套可自托管的系统里。</p>
        <p>工作流画布提供 19 种节点，支持嵌套子工作流与 Agent 节点、人工审批（Human-in-the-Loop）与持久化运行状态；知识库基于 Qdrant 向量检索与 PostgreSQL BM25 全文检索做混合 RAG，并支持重排与 Retrieval Lab 的 A/B 检索评测。</p>
        <p>后端基于 Python 3.13 与 FastAPI 构建，配合 Celery、Redis 与 Qdrant；同时提供多租户、RBAC、SSO、审计日志与 23 家模型供应商适配，支持 Docker Compose 与 Helm 私有化部署。</p>
      `,
    },
    next: {
      title: "D0 Tools",
      link: "/cases/d0-tools",
    },
  },
  "d0-tools": {
    slug: "d0-tools",
    image: "https://rustfs-endpoint.yhnotes.com/content/data-label.webp",
    accentGradient: ["#10182b", "#273b69"],
    hero: {
      title: 'D0 <span class="text-serif-66">To</span>ols',
      tags: ["数据标注", "PySide6 桌面端", "AI 辅助"],
      caseLink: "https://github.com/yunhai-dev/D0-Tools",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">把</span> 多边形标注、轮廓编辑与 AI 辅助，装进一个顺手的 PySide6 桌面工具。',
      texts: `
        <p>D0 Tools 是一个基于 PySide6 的桌面数据标注工具，把文件管理、标注画布与插件系统放进同一个窗口，围绕图像数据集的日常标注流程展开。</p>
        <p>内置的图像标注器支持矩形、轮廓、线与点等多种标注模式，提供辅助标尺、共边、涂抹增删、图层顺序、缩放平移以及一套键盘快捷键，并提供 AI 辅助标注入口（依赖中已集成 Ultralytics 与 PyTorch）。</p>
        <p>工具采用插件式组织（标注画布插件与插件栏），方便按类别扩展标注模式与流程；项目以 GPL-3.0 协议开源。</p>
      `,
    },
    next: {
      title: "Crawlsy",
      link: "/cases/crawlsy",
    },
  },
  crawlsy: {
    slug: "crawlsy",
    image: "https://rustfs-endpoint.yhnotes.com/content/carwlsy.png",
    accentGradient: ["#081326", "#16325c"],
    hero: {
      title: 'Crawl<span class="text-serif-66">sy</span>',
      tags: ["分布式爬虫", "任务调度", "Django"],
      caseLink: "https://github.com/yunhai-dev/crawlsy",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">把</span> 多节点爬虫的调度、监控与告警，收拢进一个统一的分布式管理平台。',
      texts: `
        <p>Crawlsy 是一个分布式爬虫管理平台，主节点基于 Django 构建，通过 gRPC 与工作节点通信；任务的定时调度由 Celery Beat 负责，经 Redis 分发到工作节点执行，采集数据直接写入 MongoDB，任务状态则回写到 MySQL。</p>
        <p>平台内置在线 IDE 与文件管理，可以在 Web 端直接编辑、上传和下载爬虫代码；同时提供任务调度与日志、系统与节点监控，并通过 Redis 心跳自动发现节点、检测离线状态。</p>
        <p>用户与权限系统采用基于 JWT 的双令牌认证（访问令牌 + 刷新令牌），支持用户、角色与权限管理，以及多指标告警规则、告警记录与飞书 Webhook 通知。</p>
      `,
    },
    next: {
      title: "Yundownload",
      link: "/cases/yundownload",
    },
  },
  yundownload: {
    slug: "yundownload",
    image: "/atelier/featured-work.webp",
    accentGradient: ["#0a1428", "#1f355e"],
    hero: {
      title: 'Yun<span class="text-serif-66">down</span>load',
      tags: ["Python 下载库", "多协议支持", "断点续传"],
      caseLink: "https://github.com/yunhai-dev/yundownload",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">用</span> 一个轻量的 Python 下载器，把流式、分片与断点续传变成几行代码。',
      texts: `
        <p>yundownload 是一个基于 httpx 的 Python 文件下载库，支持 HTTP(S)、FTP、SFTP 与 M3U8 视频下载；会根据文件大小与服务端能力在流式下载和分片下载之间切换，并动态调整并发数。</p>
        <p>它支持断点续传（需服务器支持 Range）、异常自动重试，以及超时、分块大小等参数配置；还可以指定请求方法、代理、请求头、Cookie 与证书校验。既可以通过 Downloader / Resources 提交异步下载任务，也提供命令行模式与完整的类型注释。</p>
        <p>项目要求 Python 3.10+，以 MIT 协议开源并发布在 PyPI，同时配套了文档站点。</p>
      `,
    },
    next: {
      title: "Naive for Qt",
      link: "/cases/naive-for-qt",
    },
  },
  "naive-for-qt": {
    slug: "naive-for-qt",
    image: "/atelier/hero.webp",
    accentGradient: ["#0c152d", "#243a6e"],
    hero: {
      title: 'Naive <span class="text-serif-66">for</span> Qt',
      tags: ["PySide6", "UI 组件库", "Python GUI"],
      caseLink: "https://github.com/yunhai-dev/naive-for-qt",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">把</span> Naive UI 的组件设计，带到 PySide6 的桌面应用里。',
      texts: `
        <p>naive-for-qt 是一个使用 Python 与 PySide6 编写的 UI 组件库，灵感来自 Vue 社区的 Naive UI，希望为 Python GUI 开发提供更方便、统一且易于扩展的界面组件。</p>
        <p>目前提供 Button、Input、Checkbox、Select、Table、Upload、Card、Window 等近二十种常用控件；通过 dist 目录下的 wheel 包即可本地安装，要求 Python 3.8+ 与 PySide6。</p>
        <p>项目以 GPL-3.0 协议开源。</p>
      `,
    },
    next: {
      title: "Job Hive",
      link: "/cases/job-hive",
    },
  },
  "job-hive": {
    slug: "job-hive",
    image: "/atelier/note-0.webp",
    accentGradient: ["#091326", "#1e3259"],
    hero: {
      title: 'Job <span class="text-serif-66">Hi</span>ve',
      tags: ["分布式任务", "Redis 队列", "Python"],
      caseLink: "https://github.com/yunhai-dev/job_hive",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title: '<span class="text-serif-50">用</span> Redis 搭一个极简却够用的分布式任务队列。',
      texts: `
        <p>Job Hive 是一个基于 Redis 实现的轻量级分布式任务队列，提供任务推送、执行与生命周期管理，目标是在多进程与多机环境里保持任务分发足够简单。</p>
        <p>通过 HiveWork 与 RedisQueue，可以用上下文管理器组织任务的提交与消费：@work.delay_task() 用于注册任务函数，work.push() 提交任务，work.work(result_ttl=...) 进入工作循环并设置结果保留时间；Group 任务组则优化了大量任务批量提交的性能。</p>
        <p>项目要求 Python 3.10+，以 MIT 协议开源并发布在 PyPI；0.1.3 版本曾加入的 Kafka 支持因局限性在 0.1.8 版本移除。</p>
      `,
    },
    next: {
      title: "Yun Chat",
      link: "/cases/yun-chat",
    },
  },
  "yun-chat": {
    slug: "yun-chat",
    image: "/atelier/closing.webp",
    accentGradient: ["#0b1633", "#293e7a"],
    hero: {
      title: 'Yun <span class="text-serif-66">Ch</span>at',
      tags: ["Tauri 桌面端", "多模型对话", "流式响应"],
      caseLink: "https://github.com/yunhai-dev/YunChat",
      buttonText: "查看源码",
      external: true,
    },
    body: {
      title:
        '<span class="text-serif-50">用</span> Rust 与 TypeScript 构建一个多模型 AI 聊天桌面应用。',
      texts: `
        <p>YunChat 是一个基于 Tauri 构建的跨平台 AI 聊天应用，前端采用 React 与 TypeScript，后端由 Rust 驱动，支持在同一个界面里接入 OpenAI、Anthropic、Google 等 AI 服务提供商。</p>
        <p>可以为模型自定义温度、最大 Token 数、Top P、频率惩罚与存在惩罚等参数；对话响应以流式方式实时返回，并通过本地存储持久化保存与加载完整的聊天会话及配置。</p>
        <p>界面使用 Tailwind CSS 与 Markdown / 代码高亮渲染，项目以开源仓库形式发布在 GitHub，目前仍在持续完善中。</p>
      `,
    },
    next: {
      title: "Clouisle",
      link: "/cases/clouisle",
    },
  },
};

export const NOOMO_CASE_SLUGS = Object.keys(NOOMO_CASES);
