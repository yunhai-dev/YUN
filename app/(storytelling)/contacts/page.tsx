import ContactsPage from "@/components/noomo/contacts/ContactsPage";
import type { Metadata } from "next";
import { avatarImage, baseUrl, siteName } from "@/lib/site";

const title = "3D 联系页 - YunHai";
const description = "通过邮件、微信、GitHub 或 Gitee 联系 YunHai，了解协作范围与常见问题。";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${baseUrl}/contacts` },
  openGraph: {
    type: "website",
    title,
    description,
    url: `${baseUrl}/contacts`,
    siteName,
    locale: "zh_CN",
    images: [avatarImage],
  },
  twitter: { card: "summary", title, description, images: [avatarImage] },
};

export default function ContactsRoute() {
  return <ContactsPage />;
}
