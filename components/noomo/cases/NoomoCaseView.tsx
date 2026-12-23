"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import styled from "styled-components";
import gsap from "gsap";
import { noomoStore } from "@/lib/noomo/store";
import { useNoomoStore } from "@/hooks/use-noomo-store";
import { useNoomoNavigation } from "@/hooks/use-noomo-navigation";
import { useCaseVideoStream } from "@/hooks/use-case-video-stream";
import { useCaseScrollFrost } from "@/hooks/use-case-scroll-frost";
import { ViewCaseButton } from "./ViewCaseButton";
import type { CaseStudyData } from "./cases-data";

const CaseRoot = styled.div<{ $visible: boolean }>`
  min-height: 100vh;
  position: relative;
  z-index: 1000;
  opacity: 0;
  transition: opacity 0.5s cubic-bezier(0.65, 0.05, 0.36, 1);
  ${({ $visible }) => $visible && "opacity: 1;"}

  @media (max-width: 1024px) {
    min-height: calc(var(--app-vh, 1vh) * 100);
  }
`;

const Vignette = styled.div`
  position: fixed;
  top: 40vh;
  height: 60vh;
  width: 100%;
  left: 0;
  pointer-events: none;
  transition-timing-function: ease-in-out;
  background: linear-gradient(180deg, transparent, #000);

  @media (min-width: 1024px) {
    top: 70vh;
    height: 40vh;
  }
`;

export const NoomoCaseView: React.FC<{ data: CaseStudyData }> = ({ data }) => {
  const state = useNoomoStore();
  const { navigateWithTransition } = useNoomoNavigation();
  const vignetteRef = useRef<HTMLDivElement | null>(null);
  const ready = useCaseVideoStream(data);

  useCaseScrollFrost(ready, vignetteRef);

  useEffect(() => {
    noomoStore.setContactTransition(0);
    noomoStore.setIceTransition(1);
    noomoStore.setVideoTransition(1);
    noomoStore.setCursorTransition(1);
    noomoStore.setCurrentPage("cases");
    noomoStore.setSectionColor("dark");
    noomoStore.setCursorTextState(false);
    noomoStore.setCursorText("");
    noomoStore.setCursorHoverCase(false, "");
    noomoStore.getSnapshot().scroll?.scrollTo(0, false);
  }, [data]);

  const handleNextOrBack = (e: React.MouseEvent, targetPath: string) => {
    e.preventDefault();
    if (noomoStore.getSnapshot().transitionActive) return;

    if (targetPath.startsWith("/cases/")) {
      noomoStore.getSnapshot().scroll?.paused(true);
      const obj = { iceValue: noomoStore.getSnapshot().iceTransition };
      gsap.to(obj, {
        iceValue: 1,
        duration: 0.7,
        ease: "power2.inOut",
        onUpdate: () => noomoStore.setIceTransition(obj.iceValue),
        onComplete: () => {
          navigateWithTransition(targetPath);
          noomoStore.getSnapshot().scroll?.paused(false);
        },
      });
    } else {
      navigateWithTransition(targetPath);
    }
  };

  return (
    <CaseRoot $visible={ready && !state.mobileMenuOpen}>
      {/* Hero section */}
      <div className="min-h-[100svh] relative z-3">
        <div className="wrapper xs:px-20 lg:px-108 min-h-[100svh] xs:pb-25 lg:pb-90 flex items-end">
          <div className="flex justify-between w-full items-center relative">
            <div>
              <h1
                className="xs:text-sans-44 lg:text-sans-66 text-white"
                dangerouslySetInnerHTML={{ __html: data.hero.title }}
              />
              <div className="cases-text-line xs:my-15 lg:my-30" />
              <div className="flex">
                {data.hero.tags.map((tag) => (
                  <span
                    key={tag}
                    className="xs:text-sans-16 lg:text-sans-18 text-white flex xs:mr-16 lg:mr-25"
                  >
                    <img alt="star" className="w-10 mr-4" src="/noomo/images/svg/tagsStar.svg" />
                    <span dangerouslySetInnerHTML={{ __html: tag }} />
                  </span>
                ))}
              </div>
              {data.hero.caseLink && data.hero.buttonText && (
                <div className="xs:block mt-20 lg:hidden">
                  <ViewCaseButton
                    link={data.hero.caseLink}
                    text={data.hero.buttonText}
                    external={data.hero.external}
                  />
                </div>
              )}
            </div>
            {data.hero.caseLink && data.hero.buttonText && (
              <div className="xs:hidden lg:block">
                <ViewCaseButton
                  link={data.hero.caseLink}
                  text={data.hero.buttonText}
                  external={data.hero.external}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Narrative text section */}
      <div className="cases-text min-h-screen">
        <div className="wrapper lg:flex-row xs:flex-col lg:px-0 xs:px-20 lg:gap-100 lg:pl-170 lg:pr-245 xs:pt-30 lg:pt-190 lg:pb-176 flex justify-center">
          <div>
            <h2
              className="leading-46 xs:text-sans-38 lg:text-sans-50 max-w-457 xs:mb-40 lg:mb-0 text-white"
              dangerouslySetInnerHTML={{ __html: data.body.title }}
            />
          </div>
          <div
            className="xs:text-sans-18 lg:text-sans-26 leading-30 max-w-465 text-white desc"
            dangerouslySetInnerHTML={{ __html: data.body.texts }}
          />
        </div>
      </div>

      {/* Next / Prev section */}
      <div className="next-prev-cases">
        <div className="wrapper lg:items-end xs:pb-25 xs:gap-15 lg:gap-0 lg:pb-150 xs:mt-30 lg:mt-0 flex xs:px-20 lg:px-178 lg:justify-between">
          <div
            className="flex xs:hidden md:block"
            onMouseEnter={() => noomoStore.setCursorHover(true)}
            onMouseLeave={() => noomoStore.setCursorHover(false)}
          >
            <Link href="/" onClick={(e) => handleNextOrBack(e, "/")} className="flex nav-button">
              <div className="mobile-prev overflow-hidden xs:w-48 xs:h-48 lg:h-59 lg:w-59 relative flex items-center bg-white/11 rounded-full backdrop-blur-xs justify-center cursor-pointer">
                <div className="gradient gradient-1 absolute w-full h-full top-0 left-0 z-1" />
                <div className="gradient gradient-2 absolute w-full h-full top-0 left-0 z-2" />
                <div className="bb lg:hidden xs:block" />
                <img
                  alt="circle"
                  src="/noomo/images/svg/soundBorder.svg"
                  className="lg:block xs:hidden border-circle scale-104 absolute z-3 w-57 h-57 top-1 left-1 transition-all duration-600"
                />
                <img alt="arrow" className="rotate-180" src="/noomo/images/svg/backArrowNew.svg" />
              </div>
              <div className="ml-28 relative lg:block xs:hidden">
                <p className="text-sans-18 text-white mb-8">Back to</p>
                <p className="text-sans-38 text-white">返回云海全景</p>
                <div className="cases-text-line cases-text-line-prev half w-0 absolute transition-all duration-500 -left-120 -bottom-10" />
              </div>
            </Link>
          </div>

          <div className="flex">
            <Link
              href={data.next.link}
              onClick={(e) => handleNextOrBack(e, data.next.link)}
              onMouseEnter={() => noomoStore.setCursorHover(true)}
              onMouseLeave={() => noomoStore.setCursorHover(false)}
              className="flex nav-button"
            >
              <div className="mr-28 relative lg:block xs:hidden">
                <p className="text-sans-18 text-right text-white mb-8">Next Project</p>
                <p
                  className="text-sans-38 text-white"
                  dangerouslySetInnerHTML={{ __html: data.next.title }}
                />
                <div className="cases-text-line cases-text-line-next half w-0 absolute transition-all duration-500 -right-50 -bottom-10" />
              </div>
              <div className="mobile-next overflow-hidden xs:h-48 lg:h-59 bg-white/11 rounded-full backdrop-blur-xs xs:w-152 lg:w-59 relative flex items-center justify-center cursor-pointer">
                <div className="gradient gradient-1 absolute w-full h-full top-0 left-0 z-1" />
                <div className="gradient gradient-2 absolute w-full h-full top-0 left-0 z-2" />
                <div className="bb lg:hidden xs:block" />
                <img
                  alt="circle"
                  src="/noomo/images/svg/soundBorder.svg"
                  className="lg:block xs:hidden border-circle scale-104 absolute z-3 w-57 h-57 top-1 left-1 transition-all duration-600"
                />
                <p className="text-sans-18 xs:block lg:hidden text-white mr-9">Next Project</p>
                <img alt="arrow" src="/noomo/images/svg/backArrowNew.svg" />
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom vignette */}
      <Vignette ref={vignetteRef} />
    </CaseRoot>
  );
};
