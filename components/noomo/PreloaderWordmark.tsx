"use client";

import type { Ref } from "react";
import styled, { css, keyframes } from "styled-components";

const draw = keyframes`
  from { stroke-dashoffset: 18em; }
  to { stroke-dashoffset: 0; }
`;

const fill = keyframes`
  from { fill: transparent; }
  to { fill: #fff; }
`;

const WordmarkRoot = styled.div`
  position: relative;
  width: 100%;
  height: 100dvh;
  font-family: var(--font-noto-serif-sc), "Songti SC", "Noto Serif SC", serif;
  font-size: clamp(8rem, 44vw, 28rem);
  line-height: 0.95;
  letter-spacing: 0.02em;
  color: #fff;
  user-select: none;
`;

const Svg = styled.svg`
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  color: #fff;
`;

const wordBase = css`
  fill: transparent;
  stroke: #fff;
  stroke-width: 3;
  stroke-linejoin: round;
  stroke-dasharray: 18em;
  stroke-dashoffset: 18em;
  animation:
    ${draw} 2200ms linear 0ms both,
    ${fill} 600ms cubic-bezier(0.22, 1, 0.36, 1) 2300ms both;

  @media (prefers-reduced-motion: reduce) {
    animation-delay: 0ms, 0ms !important;
  }
`;

const Word = styled.text<{ $static?: boolean; $delay?: boolean }>`
  ${({ $static }) =>
    $static
      ? css`
          fill: #fff;
          stroke: none;
          animation: none;
        `
      : wordBase}
  ${({ $delay }) =>
    $delay &&
    css`
      animation-delay: 250ms, 2550ms;
    `}
`;

interface PreloaderWordmarkProps {
  still?: boolean;
  lineRef?: Ref<SVGGElement>;
}

export function PreloaderWordmark({ still = false, lineRef }: PreloaderWordmarkProps) {
  return (
    <WordmarkRoot aria-label="YUN / HAI">
      <Svg role="img" aria-label="YUN / HAI" preserveAspectRatio="none">
        {still ? (
          <line
            x1="70%"
            y1="0%"
            x2="30%"
            y2="100%"
            stroke="currentColor"
            strokeWidth="6"
            vectorEffect="non-scaling-stroke"
          />
        ) : (
          <g
            ref={lineRef}
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray="1 1"
            strokeDashoffset="1"
          >
            <line
              x1="50%"
              y1="50%"
              x2="70%"
              y2="0%"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="50%"
              y1="50%"
              x2="30%"
              y2="100%"
              pathLength={1}
              vectorEffect="non-scaling-stroke"
            />
          </g>
        )}
        <Word x="1.5%" y="25%" dominantBaseline="middle" $static={still} aria-hidden="true">
          YUN
        </Word>
        <Word
          x="98.5%"
          y="75%"
          textAnchor="end"
          dominantBaseline="middle"
          $static={still}
          $delay={!still}
          aria-hidden="true"
        >
          HAI
        </Word>
      </Svg>
    </WordmarkRoot>
  );
}
