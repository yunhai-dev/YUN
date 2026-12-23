"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  NoomoSiteMenu,
  siteMenuExploreItems,
  siteMenuPrimaryItems,
} from "@/components/noomo/NoomoSiteMenu";
import { avatarImage } from "@/lib/site";

export function ReadingHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const closeMenu = () => {
    setIsOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  const isPathActive = (href: string) => {
    const normalized = href.replace(/\/$/, "") || "/";
    return pathname === normalized || pathname.startsWith(`${normalized}/`);
  };
  const primaryActiveIndex = siteMenuPrimaryItems.findIndex((item) => isPathActive(item.href));
  const exploreActive = siteMenuExploreItems.some((item) => isPathActive(item.href));
  const menuActiveIndex =
    primaryActiveIndex >= 0 ? primaryActiveIndex : exploreActive ? siteMenuPrimaryItems.length : -1;

  return (
    <>
      <header className="reading-header">
        <div className="page-container relative z-2 flex items-center justify-between lg:items-start">
          <Link
            href="/"
            className="relative inline-flex items-center gap-[10px] transition-opacity duration-300 hover:opacity-80"
          >
            <img
              alt="云云亦海 Avatar"
              src={avatarImage}
              className="h-8 w-8 rounded-full border border-[#29345a]/15 object-cover"
            />
            <span className="noomo-menu-sans-18 font-medium tracking-tight text-[#29345a]">
              YunHai <span className="opacity-75">· 云云亦海</span>
            </span>
          </Link>

          <div className="relative z-2">
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="打开菜单"
              aria-haspopup="dialog"
              aria-expanded={isOpen}
              aria-controls="reading-site-menu"
              className="mobile-menu-button relative flex h-10 w-[92px] items-center justify-center rounded-full border border-[#29345a]/10 bg-white/70 backdrop-blur-2xl transition-all duration-500 ease-in-out hover:bg-white/90"
            >
              <div className="bb" />
              <p className="noomo-menu-sans-18 text-[#29345a]">Menu</p>
            </button>
          </div>
        </div>
      </header>

      <NoomoSiteMenu
        open={isOpen}
        onClose={closeMenu}
        activeIndex={menuActiveIndex}
        exploreActive={exploreActive}
        menuId="reading-site-menu"
      />
    </>
  );
}
