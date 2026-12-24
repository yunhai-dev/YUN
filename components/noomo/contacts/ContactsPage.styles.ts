import styled from "styled-components";

const sansType = "var(--font-sans-regular), sans-serif";
const serifType = "var(--font-serif), serif";
const sceneScrim = "#161322d9";

export const ContactsHero = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 3rem;
  min-height: calc(var(--app-vh, 1vh) * 100);
  padding: 3rem 2rem 2rem;
  background: linear-gradient(180deg, transparent 72%, ${sceneScrim});

  @media (min-width: 1024px) {
    padding: 17.5rem 3.8rem 3rem;
  }
`;

export const HeadlineGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Headline = styled.h1`
  margin-top: 1rem;
  color: #fff;
  text-align: center;
  font-family: ${sansType};
  font-size: 1.8rem;
  letter-spacing: -0.01em;
  line-height: 2rem;

  em {
    font-family: ${serifType};
    font-size: 1.8rem;
    font-style: italic;
    letter-spacing: -0.01em;
    line-height: 3rem;
  }

  @media (min-width: 1024px) {
    font-family: ${sansType};
    font-weight: 400;
    letter-spacing: 0;
    font-size: 3.2rem;
    line-height: 3.3rem;

    em {
      font-family: TheSeasons, serif;
      font-size: 3.2rem;
      font-style: italic;
      letter-spacing: -0.01em;
      line-height: 3rem;
    }
  }
`;

export const EmailLink = styled.a`
  color: #fff;
  margin-top: 3.2rem;
  font-family: ${sansType};
  font-weight: 400;
  letter-spacing: 0;
  line-height: 3rem;
  font-size: 2.6rem;

  @media (min-width: 1024px) {
    font-size: 6.6rem;
    letter-spacing: -0.03em;
    line-height: 6rem;
  }
`;

export const BottomRow = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2rem;
  align-items: flex-start;
  justify-content: space-between;

  @media (min-width: 1024px) {
    flex-direction: row;
    align-items: flex-end;
  }
`;

const bottomLinkStyle = `
  color: #fff;
  opacity: 0.61;
  font-family: ${sansType};
  font-size: 1.8rem;
  letter-spacing: -0.01em;
  line-height: 2rem;
`;

export const MoreLink = styled.a`
  ${bottomLinkStyle}
  display: inline-flex;
  align-items: center;
  gap: 0.8rem;
  order: 1;

  &:hover,
  &:focus-visible {
    opacity: 1;
  }

  @media (min-width: 1024px) {
    order: 0;
  }
`;

export const SocialColumn = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 3rem;

  @media (min-width: 1024px) {
    gap: 5rem;
  }
`;

export const SocialLink = styled.a`
  ${bottomLinkStyle}
`;

export const ContactDetails = styled.section`
  padding: clamp(7.2rem, 10vw, 12rem) 2rem clamp(9rem, 12vw, 14rem);
  color: #fff;
  background: ${sceneScrim};

  .contact-details-inner {
    max-width: 80rem;
    margin-inline: auto;
  }

  h2,
  h3 {
    font-family: ${serifType};
    font-weight: 400;
    line-height: 1.25;
  }

  h2 {
    font-size: clamp(2.8rem, 4vw, 4rem);
    margin-bottom: 2.8rem;
  }

  h3 {
    font-size: clamp(2.4rem, 3vw, 3.2rem);
    margin-top: clamp(4.8rem, 8vw, 8rem);
    margin-bottom: 2.4rem;
  }

  dl > div {
    display: grid;
    gap: 0.8rem 3.2rem;
    border-top: 1px solid #ffffff33;
    padding-block: 2rem;
  }

  dt {
    font-size: 1.8rem;
    line-height: 1.5;
  }

  dd {
    color: #d9d2e5;
    font-size: 1.6rem;
    line-height: 1.75;
  }

  .contact-wechat {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-start;
    gap: 1.6rem;
  }

  .contact-wechat p {
    flex: 1 1 20rem;
  }

  .contact-wechat img {
    width: 12.8rem;
    height: auto;
    padding: 0.6rem;
    border-radius: 0.8rem;
    background: white;
  }

  @media (min-width: 768px) {
    padding-inline: 5.4rem;

    .contact-info > div {
      grid-template-columns: 14rem 1fr;
    }
  }
`;
