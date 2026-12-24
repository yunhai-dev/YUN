"use client";

import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { storageHost } from "@/lib/site";
import { noomoStore } from "@/lib/noomo/store";
import { ContactScene } from "../ContactScene";
import {
  BottomRow,
  ContactDetails,
  ContactsHero,
  EmailLink,
  Headline,
  HeadlineGroup,
  MoreLink,
  SocialColumn,
  SocialLink,
} from "./ContactsPage.styles";

const faqs = [
  {
    question: "如何联系 YunHai？",
    answer: "您可以通过邮件 yunhai@yhnotes.com 联系我，或通过 GitHub、Gitee 等平台与我取得联系。",
  },
  {
    question: "YunHai 提供哪些技术服务？",
    answer:
      "我提供全栈开发（Python/Django/FastAPI + React/Next.js）、AI 应用开发（LLM/Agent）、数据工程与技术咨询。",
  },
  {
    question: "回复时间一般是多久？",
    answer: "我通常在工作日 24 小时内回复邮件与咨询。紧急事项请在邮件主题中标注「URGENT」。",
  },
];

const faqSchema = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
}).replace(/</g, "\\u003c");

export default function ContactsPage() {
  return (
    <ContactScene page="contacts">
      <ContactsHero>
        <HeadlineGroup>
          <Headline>
            保持好奇，保持 <em>诚恳</em>，
            <br /> 一起探索并创造真正有用的东西
          </Headline>
          <EmailLink
            onMouseEnter={() => noomoStore.setCursorHover(true)}
            onMouseLeave={() => noomoStore.setCursorHover(false)}
            href="mailto:yunhai@yhnotes.com"
          >
            yunhai@yhnotes.com
          </EmailLink>
        </HeadlineGroup>

        <BottomRow>
          <MoreLink
            onMouseEnter={() => noomoStore.setCursorHover(true)}
            onMouseLeave={() => noomoStore.setCursorHover(false)}
            href="#contact-details"
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              )
                return;

              const scroll = noomoStore.getSnapshot().scroll;
              const hash = event.currentTarget.hash;
              const details = document.getElementById(hash.slice(1));
              if (!scroll || !details) return;

              event.preventDefault();
              if (window.location.hash !== hash) window.history.pushState(null, "", hash);
              scroll.scrollTo(hash);
              details.focus({ preventScroll: true });
            }}
          >
            更多联系方式与常见问题
            <ArrowDown size={16} aria-hidden="true" />
          </MoreLink>
          <SocialColumn>
            <SocialLink
              onMouseEnter={() => noomoStore.setCursorHover(true)}
              onMouseLeave={() => noomoStore.setCursorHover(false)}
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/yunhai-dev"
            >
              GitHub
            </SocialLink>
            <SocialLink
              onMouseEnter={() => noomoStore.setCursorHover(true)}
              onMouseLeave={() => noomoStore.setCursorHover(false)}
              target="_blank"
              rel="noopener noreferrer"
              href="https://gitee.com/yun2hai"
            >
              Gitee
            </SocialLink>
            <SocialLink
              onMouseEnter={() => noomoStore.setCursorHover(true)}
              onMouseLeave={() => noomoStore.setCursorHover(false)}
              href="/rss.xml"
            >
              RSS
            </SocialLink>
          </SocialColumn>
        </BottomRow>
      </ContactsHero>

      <ContactDetails id="contact-details" aria-labelledby="contact-details-heading" tabIndex={-1}>
        <div className="contact-details-inner">
          <h2 id="contact-details-heading">联系方式与协作</h2>
          <dl className="contact-info">
            <div>
              <dt>微信交流</dt>
              <dd className="contact-wechat">
                <p>欢迎扫码添加微信，请备注来意（技术咨询、项目合作或日常交流）。</p>
                <Image
                  src={`${storageHost}/contact-wechat.png`}
                  alt="联系 YunHai 的微信二维码"
                  width={400}
                  height={400}
                  unoptimized
                />
              </dd>
            </div>
            <div>
              <dt>协作范围</dt>
              <dd>
                全栈 Web 开发（Python / Django / FastAPI + React / Next.js）、AI 应用与 Agent
                工作流构建、数据工程与技术咨询。
              </dd>
            </div>
            <div>
              <dt>回复节奏</dt>
              <dd>
                工作日通常在 24 小时内回复邮件与咨询。如遇紧急事项，请在邮件主题中标注「URGENT」。
              </dd>
            </div>
          </dl>

          <h3>常见问题</h3>
          <dl>
            {faqs.map(({ question, answer }) => (
              <div key={question}>
                <dt>{question}</dt>
                <dd>{answer}</dd>
              </div>
            ))}
          </dl>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
        </div>
      </ContactDetails>
    </ContactScene>
  );
}
