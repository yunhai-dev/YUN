"use client";

import { noomoStore } from "@/lib/noomo/store";
import { CaseButtonAnchor, CaseButtonLink } from "./ViewCaseButton.styles";

interface ViewCaseButtonProps {
  link: string;
  text: string;
  external?: boolean;
}

export function ViewCaseButton({ link, text, external = true }: ViewCaseButtonProps) {
  const content = (
    <>
      <div className="gradient gradient-1 absolute w-full h-full top-0 left-0 z-1" />
      <div className="gradient gradient-2 absolute w-full h-full top-0 left-0 z-2" />
      <img
        className="inline-block mr-10 relative z-5"
        alt="star"
        src="/noomo/images/svg/newStar.svg"
      />
      <div className="relative z-5 translate-y-2">
        <span className="inline-block -translate-x-2">View</span> {text}
      </div>
      <div className="bb" />
    </>
  );

  const hoverProps = {
    onMouseEnter: () => noomoStore.setCursorHover(true),
    onMouseLeave: () => noomoStore.setCursorHover(false),
  };

  if (!external) {
    return (
      <CaseButtonLink href={link} {...hoverProps}>
        {content}
      </CaseButtonLink>
    );
  }

  return (
    <CaseButtonAnchor target="_blank" rel="noopener noreferrer" href={link} {...hoverProps}>
      {content}
    </CaseButtonAnchor>
  );
}
