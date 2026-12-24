"use client";

import Link from "next/link";
import { useReadingRouteTransition } from "@/components/ReadingRouteTransition";

const quickLinks = [
  { href: "/blog/", label: "博客" },
  { href: "/daily", label: "科技早报" },
  { href: "/docs/", label: "文档" },
  { href: "/tools/", label: "工具" },
  { href: "/media/", label: "音乐" },
  { href: "/about", label: "关于" },
  { href: "/contacts", label: "联系" },
];

export function ReadingFooter() {
  const transitionTo = useReadingRouteTransition();

  return (
    <footer className="reading-footer">
      <div className="page-container">
        <div className="mb-8 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-base font-semibold tracking-tight text-foreground">
              YunHai · 云云亦海
            </p>
            <p className="mt-1 text-xs text-muted-foreground">发现具体问题 · 拆解构建 · 开源分享</p>
          </div>

          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onNavigate={(event) => {
                  if (transitionTo(link.href)) event.preventDefault();
                }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 text-xs sm:flex-row sm:items-center">
          <p>
            © YunHai ·{" "}
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en"
            >
              CC BY-NC-SA 4.0
            </a>
          </p>
          <div className="flex items-center gap-5">
            <a target="_blank" rel="noopener noreferrer" href="https://github.com/yunhai-dev">
              GitHub
            </a>
            <a target="_blank" rel="noopener noreferrer" href="https://gitee.com/yun2hai">
              Gitee
            </a>
            <a href="/rss.xml">RSS</a>
            <a target="_blank" rel="noopener noreferrer" href="https://status.yhnotes.com/">
              服务状态
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
