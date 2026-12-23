import { Marked, Renderer } from "marked";
import hljs from "highlight.js/lib/common";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import nginx from "highlight.js/lib/languages/nginx";
import protobuf from "highlight.js/lib/languages/protobuf";
import { alertBlock } from "@/lib/marked-extensions";
import { terminalPlayerExtension } from "@/lib/terminal-player-extension";

// The full highlight.js build ships 190+ grammars (~310KB gzip in the editor page).
// `common` covers the languages used across the content; these three are extra.
hljs.registerLanguage("dockerfile", dockerfile);
hljs.registerLanguage("nginx", nginx);
hljs.registerLanguage("protobuf", protobuf);

const LANGUAGE_ALIASES: Record<string, string> = {
  mysql: "sql",
  conf: "ini",
  vue: "xml",
  redis: "plaintext",
  sshconfig: "plaintext",
};

const resolveLanguage = (name?: string): string => {
  const normalized = (name ?? "").trim().toLowerCase();
  return LANGUAGE_ALIASES[normalized] ?? normalized;
};

export interface TableOfContents {
  id: string;
  title: string;
  level: number;
  number?: string;
}

// 定义 SVG 图标（与页面 lucide Copy / Check 图标保持一致）
const copySvg = `<svg class="copy-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`;
const checkSvg = `<svg class="copy-check" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`;

const htmlEscapeMap: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string): string =>
  value.replace(/[&<>"']/g, (char) => htmlEscapeMap[char]);

const cssColorPattern =
  /^(?:#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{4}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})|(?:rgb|hsl)a?\(\s*[-+]?\d+(?:\.\d+)?%?(?:\s*,\s*|\s+)[-+]?\d+(?:\.\d+)?%?(?:\s*,\s*|\s+)[-+]?\d+(?:\.\d+)?%?(?:(?:\s*,\s*|\s*\/\s*)[-+]?\d+(?:\.\d+)?%?)?\s*\))$/i;

const renderColorCode = (text: string): string | null => {
  const color = text.trim();

  if (!cssColorPattern.test(color)) {
    return null;
  }

  return `<code class="markdown-color-code"><span aria-hidden="true" style="background-color: ${color};"></span>${escapeHtml(text)}</code>`;
};

export async function markdownToHtml(
  markdown: string,
  options: { headingOffset?: number } = {},
): Promise<{ content: string; headings: TableOfContents[] }> {
  const headingOffset = options.headingOffset ?? 0;
  const headings: TableOfContents[] = [];
  const idCount: Record<string, number> = {};
  let mermaidIdCounter = 0;

  // 生成唯一的标题 ID
  const generateHeadingId = (text: string): string => {
    let id = text
      .toLowerCase()
      .replace(/[^\u4e00-\u9fa5a-zA-Z0-9\s-]/g, "")
      .replace(/\s+/g, "-");

    id = `toc-${id}`;

    if (idCount[id] !== undefined) {
      idCount[id] += 1;
      id = `${id}-${idCount[id]}`;
    } else {
      idCount[id] = 0;
    }

    return id;
  };

  const renderer: Partial<Renderer> = {
    // 处理代码块
    code({ text, lang }) {
      const [langName, filename] = lang === undefined ? ["", ""] : (lang as string).split(" ");
      if (langName === "mermaid") {
        // 使用递增计数器
        const uniqueId = `mermaid-${mermaidIdCounter++}`;
        return `<div class="mermaid" id="${uniqueId}" style="white-space: break-spaces">${text}</div>`;
      }
      const language = resolveLanguage(langName);
      const validLang = language && hljs.getLanguage(language) ? language : "plaintext";
      const highlighted = hljs.highlight(text, { language: validLang }).value;
      const macAction =
        '<div class="size-[12px] bg-red-600 rounded-full"></div> <div class="size-[12px] bg-yellow-600 rounded-full"></div> <div class="size-[12px] bg-green-600 rounded-full"></div>';
      const header = `<div class="flex justify-between items-center code-header"><div class="filename flex items-center gap-1">${macAction}${filename ? filename : ""}</div><div class="flex items-center gap-2"><div class="langname">${langName}</div><button type="button" class="copy-btn" data-code="${encodeURIComponent(text)}" title="复制代码" aria-label="复制代码">${copySvg}${checkSvg}</button></div></div>`;

      return `<pre>${header}<code class="hljs ${validLang}">${highlighted}</code></pre>`;
    },

    // 处理行内代码
    codespan({ text }) {
      const colorCode = renderColorCode(text);

      if (colorCode) {
        return colorCode;
      }

      const highlighted = hljs.highlight(text, { language: "bash" }).value;
      return `<code style="white-space: pre-wrap; word-break: break-all;">${highlighted}</code>`;
    },

    // 处理标题
    heading({ tokens, depth }) {
      const text = this.parser!.parseInline(tokens);
      const customIdMatch = text.match(/\s*\{#([A-Za-z0-9_-]+)}$/);
      const title = customIdMatch ? text.slice(0, customIdMatch.index) : text;
      const id = customIdMatch ? customIdMatch[1] : generateHeadingId(title);
      const level = Math.min(6, depth + headingOffset);
      headings.push({ id, title: title.replace(/<[^>]*>/g, ""), level });
      return `<h${level} id="${id}">${title}</h${level}>\n`;
    },

    // 处理段落
    paragraph({ tokens }) {
      const text = this.parser!.parseInline(tokens);
      return `<p class="whitespace-pre-wrap">${text}</p>\n`;
    },

    // 处理图片
    image({ href, title, text }) {
      return `<img src="${href}" alt="${text}" title="${title ?? ""}" class="mk-img bg-card border border-border p-1" loading="lazy" decoding="async" />`;
    },

    // 处理表格
    table(token) {
      const headerCells = token.header
        .map((cell) => {
          const align = cell.align ? ` style="text-align:${cell.align}"` : "";
          const content = this.parser!.parseInline(cell.tokens);
          return `<th data-slot="table-head" class="h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground"${align}>${content}</th>`;
        })
        .join("\n");

      const bodyRows = token.rows
        .map((row) => {
          const cells = row
            .map((cell) => {
              const align = cell.align ? ` style="text-align:${cell.align}"` : "";
              const content = this.parser!.parseInline(cell.tokens);
              return `<td data-slot="table-cell" class="p-2 align-middle whitespace-normal"${align}>${content}</td>`;
            })
            .join("\n");
          return `<tr data-slot="table-row" class="border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">\n${cells}\n</tr>`;
        })
        .join("\n");

      return `<div data-slot="table-container" class="not-prose relative my-6 w-full overflow-x-auto rounded-lg border border-border bg-card">\n<table data-slot="table" class="w-full caption-bottom text-sm">\n<thead data-slot="table-header" class="[&_tr]:border-b">\n<tr data-slot="table-row" class="border-b border-border transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">\n${headerCells}\n</tr>\n</thead>\n<tbody data-slot="table-body" class="[&_tr:last-child]:border-0">\n${bodyRows}\n</tbody>\n</table>\n</div>\n`;
    },

    // 处理链接
    link({ href, title, tokens }) {
      const text = this.parser!.parseInline(tokens);
      return `<a href="${href}" title="${title ?? ""}" class="text-blue-500 hover:underline dark:text-blue-400">${text}</a>`;
    },
  };

  const marked = new Marked();
  marked.use({ renderer });
  marked.use({ extensions: [alertBlock, terminalPlayerExtension] });

  const content = await marked.parse(markdown);

  return { content, headings };
}
