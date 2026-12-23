"use client";

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { avatarImage, storageHost } from "@/lib/site";
import { useNoomoNavigation } from "@/hooks/use-noomo-navigation";
import { ContactScene } from "../ContactScene";

const practices = [
  {
    area: "数据工程",
    detail: "面向公开数据构建采集与处理流程，利用 JavaScript 和 WebSocket 对接数据源。",
  },
  {
    area: "后端架构",
    detail:
      "深耕 Python（Django / FastAPI）与分布式服务架构，覆盖 OAuth2 / OIDC 单点登录、Celery / Redis / Kafka 消息队列与容器化部署。",
  },
  {
    area: "前端交互",
    detail:
      "构建 React / Next.js 与 Vue 应用，结合 TypeScript、Tailwind CSS、Three.js 与 GSAP 打磨沉浸式视觉与交互。",
  },
  {
    area: "AI 应用",
    detail:
      "围绕 Claude、GPT、DeepSeek 构建 LLM 应用、RAG 知识检索、LangGraph / Dify 工作流与 MCP 服务。",
  },
];

const sceneScrim = "#161322d9";

const Hero = styled.section`
  min-height: calc(var(--app-vh, 1vh) * 100);
  display: grid;
  place-items: center;
  padding: 9rem 2rem 11rem;
  color: white;
  text-align: center;
  background: linear-gradient(180deg, #14102080, #14102050 65%, ${sceneScrim});
  text-shadow: 0 2px 20px #141020;

  @media (min-width: 1024px) {
    padding: 15rem 5.4rem 12rem;
  }

  h1 {
    font-family: var(--font-serif), serif;
    font-size: clamp(3rem, 6vw, 7.2rem);
    font-weight: 400;
    line-height: 1.2;
    text-wrap: balance;
  }

  h1 span {
    display: block;
  }
`;

const Intro = styled.div`
  display: grid;
  justify-items: center;
  gap: clamp(1.6rem, 3vw, 2.8rem);
  max-width: 80rem;

  img {
    width: clamp(6.4rem, 9vw, 9.6rem);
    height: auto;
    border: 1px solid #ffffff70;
    border-radius: 50%;
  }

  p {
    max-width: 44rem;
    color: #f3eefc;
    font-size: clamp(1.5rem, 2vw, 1.8rem);
    line-height: 1.7;
  }
`;

const Details = styled.div`
  color: white;
  background: ${sceneScrim};
  padding: 0 2rem clamp(9rem, 12vw, 14rem);

  > section,
  > footer {
    max-width: 80rem;
    margin-inline: auto;
    padding-block: clamp(3.6rem, 7vw, 7.2rem);
    text-align: center;
  }

  > * + *::before {
    content: "";
    display: block;
    width: 4.8rem;
    height: 1px;
    margin: 0 auto clamp(2.8rem, 5vw, 5.6rem);
    background: #ffffff4d;
  }

  h2 {
    font:
      400 clamp(2.6rem, 4vw, 4rem) / 1.25 var(--font-serif),
      serif;
    margin-bottom: clamp(1.8rem, 4vw, 3.2rem);
  }

  p,
  li,
  figcaption {
    color: #d9d2e5;
    font-size: 1.6rem;
    line-height: 1.75;
  }

  > section > p {
    max-width: 48rem;
    margin-inline: auto;
  }

  figure {
    margin: 2.8rem auto 0;
  }

  figure img {
    width: min(100%, 42rem);
    margin-inline: auto;
    height: auto;
  }

  figcaption {
    margin-top: 0.8rem;
    font-size: 1.4rem;
  }

  ul {
    list-style: disc;
    width: fit-content;
    max-width: 100%;
    margin: 2rem auto 0;
    padding-inline-start: 2rem;
    text-align: start;
  }

  a {
    color: white;
    font-size: 1.8rem;
    text-decoration: underline;
    text-underline-offset: 0.3em;
    display: inline-block;
    margin-top: 1rem;
  }
`;

const PracticeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(2.4rem, 4vw, 4rem);
  text-align: start;

  @media (max-width: 639px) {
    grid-template-columns: 1fr;
    max-width: 44rem;
    margin-inline: auto;
  }

  h3 {
    font:
      400 2.1rem / 1.5 var(--font-serif),
      serif;
    margin-bottom: 0.5rem;
  }
`;

export function AboutPage() {
  const { navigateWithTransition } = useNoomoNavigation();

  return (
    <ContactScene page="about">
      <Hero aria-labelledby="about-heading">
        <Intro>
          <Image src={avatarImage} alt="YunHai 头像" width={1236} height={1236} unoptimized />
          <p>关于我 · YunHai</p>
          <h1 id="about-heading">
            <span>用技术让生活更简单，</span>
            <span>让世界更美好。</span>
          </h1>
          <p>
            我是 YunHai（云云亦海），一名专注于全栈工程与 AI
            应用的独立开发者。喜欢从具体问题出发，拆解结构、构建工具并开源分享。
          </p>
        </Intro>
      </Hero>

      <Details>
        <section aria-labelledby="about-practices">
          <h2 id="about-practices">技术与实践</h2>
          <PracticeGrid>
            {practices.map(({ area, detail }) => (
              <div key={area}>
                <h3>{area}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </PracticeGrid>
        </section>

        <section aria-labelledby="about-roots">
          <h2 id="about-roots">故土 · 云南</h2>
          <p>
            云南，悬浮于云端的人间仙境：江岸边的龙泉涌出天水，玉龙雪山披着用纳西族东巴文字织就的霜甲，静静守望着这片土地。
          </p>
          <figure>
            <Image
              src={`${storageHost}/xuanwei.svg`}
              alt="宣威地图线稿"
              width={1920}
              height={1033}
              unoptimized
            />
            <figcaption>云南 · 宣威</figcaption>
          </figure>
        </section>

        <section aria-labelledby="about-principles">
          <h2 id="about-principles">探索与原则</h2>
          <p>
            希望这个网站能承载探索的旅程，为突如其来的灵感提供一个即时的落脚之所。技术应当服务于人，而非让生活更复杂。
          </p>
          <ul>
            <li>创新 — 持续探索新技术，保持好奇与热情</li>
            <li>开放 — 拥抱开源生态，分享可复用的方案</li>
            <li>求索 — 路漫漫其修远兮，吾将上下而求索</li>
          </ul>
        </section>

        <footer>
          <p>有想一起做的事？</p>
          <Link
            href="/contacts"
            onNavigate={(event) => {
              event.preventDefault();
              navigateWithTransition("/contacts");
            }}
          >
            联系我
          </Link>
        </footer>
      </Details>
    </ContactScene>
  );
}
