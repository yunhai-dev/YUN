import Link from "next/link";
import styled, { css } from "styled-components";

const buttonCss = css`
  position: relative;
  background: rgba(255, 255, 255, 0.25);
  cursor: pointer;
  padding: 0 0.5rem 0 1.5rem;
  display: inline-flex;
  height: 4.6rem;
  width: fit-content;
  overflow: hidden;
  border-radius: 9999px;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-family: var(--font-sans-regular), sans-serif;
  font-size: 1.8rem;
  letter-spacing: -0.01em;
  line-height: 2rem;

  span {
    font-family: TheSeasons, serif;
    font-style: italic;
  }

  .gradient-1 {
    background:
      linear-gradient(0deg, #ffffff05, #ffffff05),
      radial-gradient(27.8% 27.8% at 12.89% 16.15%, #eabdf61a 0, #eabdf600),
      radial-gradient(24.84% 24.84% at 80.75% 88.98%, #eabdf633 0, #eabdf600);
  }

  .gradient-2 {
    -webkit-backdrop-filter: blur(6px);
    backdrop-filter: blur(6px);
    background:
      linear-gradient(0deg, #ffffff05, #ffffff05),
      radial-gradient(27.8% 27.8% at 12.89% 16.15%, #eabdf633 0, #eabdf600),
      radial-gradient(24.84% 24.84% at 80.75% 88.98%, #eabdf633 0, #eabdf600);
  }

  .bb {
    border-radius: 50%;
    height: 100%;
    left: 0;
    position: absolute;
    top: 0;
    width: 100%;
    z-index: 10;
    --border-width: 1px;
    --radius: 100px;
    padding: 0.1rem;

    &::before {
      background: linear-gradient(90deg, #fff 0, transparent 35%, #fff 65%, transparent);
    }

    &::after,
    &::before {
      border-radius: var(--radius);
      content: "";
      inset: 0;
      -webkit-mask:
        linear-gradient(#fff 0 0) content-box,
        linear-gradient(#fff 0 0);
      -webkit-mask-composite: xor;
      mask-composite: exclude;
      padding: var(--border-width);
      position: absolute;
      transition: 0.4s ease-in-out;
    }

    &::after {
      background: linear-gradient(270deg, #fff 0, transparent 35%, #fff 65%, transparent);
      opacity: 0;
    }
  }

  &:hover .bb::before {
    opacity: 0;
  }

  &:hover .bb::after {
    opacity: 1;
  }
`;

export const CaseButtonAnchor = styled.a`
  ${buttonCss}
`;

export const CaseButtonLink = styled(Link)`
  ${buttonCss}
`;
