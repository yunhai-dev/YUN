import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Serif_SC } from "next/font/google";
import StyledComponentsRegistry from "@/lib/registry";
import { ReadingRouteTransition } from "@/components/ReadingRouteTransition";
import { avatarImage, baseUrl, siteName } from "@/lib/site";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  display: "swap",
  weight: "100 900",
  variable: "--font-inter",
  fallback: ["Arial", "sans-serif"],
});

const notoSerifSC = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-noto-serif-sc",
  display: "swap",
});

const description = `${siteName} - 全栈开发者 YunHai 的个人网站，专注于 AI 应用开发、Python、React/Next.js 技术分享与项目实践。`;

export const metadata: Metadata = {
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    siteName,
    "YunHai",
    "云海",
    "全栈开发",
    "AI应用开发",
    "Python",
    "Next.js",
    "React",
    "技术博客",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(baseUrl),
  openGraph: {
    title: siteName,
    description,
    url: baseUrl,
    siteName,
    images: [avatarImage],
    locale: "zh_CN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteName,
    description,
    images: [avatarImage],
  },
  icons: {
    icon: avatarImage,
    apple: avatarImage,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-CN"
      suppressHydrationWarning
      className={`${inter.variable} ${notoSerifSC.variable} light h-full antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=window.location.pathname;if(p==='/'||p==='/cases'||p.indexOf('/cases/')===0||p==='/contacts'||p==='/contacts/'||p==='/about'||p==='/about/'){document.documentElement.classList.add('noomo-active');var vh=((window.visualViewport&&window.visualViewport.height)||window.innerHeight)*0.01;document.documentElement.style.setProperty('--app-vh',vh+'px');}}catch(e){}})();`,
          }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${siteName} RSS`}
          href="/rss.xml"
        />
      </head>
      <body className={`${inter.className} min-h-full`}>
        <StyledComponentsRegistry>
          <ReadingRouteTransition>{children}</ReadingRouteTransition>
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
