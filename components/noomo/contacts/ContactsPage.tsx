"use client";

import { useEffect, useState } from "react";
import { noomoStore } from "@/lib/noomo/store";
import { useNoomoStore } from "@/hooks/use-noomo-store";
import {
  BottomRow,
  CenterColumn,
  ContactsFooter,
  EmailLink,
  Headline,
  HeadlineGroup,
  MoreLink,
  MoreLinkColumn,
  PageRoot,
  SocialColumn,
  SocialLink,
} from "./ContactsPage.styles";

export default function ContactsPage() {
  const state = useNoomoStore();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    noomoStore.setCurrentPage("contacts");
    noomoStore.setCursorHover(false);
    noomoStore.setContactTransition(1);
    noomoStore.setCursorTransition(1);
    noomoStore.setSectionColor("dark");
    const timer = window.setTimeout(() => setVisible(true), 0);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <PageRoot $visible={visible && !state.mobileMenuOpen}>
      <ContactsFooter>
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
          <MoreLinkColumn>
            <MoreLink
              onMouseEnter={() => noomoStore.setCursorHover(true)}
              onMouseLeave={() => noomoStore.setCursorHover(false)}
              href="/contact/"
            >
              更多联系方式 &amp; FAQ
            </MoreLink>
          </MoreLinkColumn>
          <CenterColumn>
            <div />
          </CenterColumn>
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
      </ContactsFooter>
    </PageRoot>
  );
}
