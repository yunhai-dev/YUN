import styled from "styled-components";

const sansType = "var(--font-sans-regular), sans-serif";
const serifType = "var(--font-serif), serif";

export const PageRoot = styled.div<{ $visible: boolean }>`
  min-height: 100vh;
  position: relative;
  z-index: 1000;
  opacity: 0;
  transition: opacity 0.5s cubic-bezier(0.65, 0.05, 0.36, 1);
  ${({ $visible }) => $visible && "opacity: 1;"}
`;

export const ContactsFooter = styled.footer`
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  height: 100vh;
  padding: 3rem 2rem 2rem;
  width: 100%;
  position: fixed;
  z-index: 9;
  top: 0;
  left: 0;

  @media (max-width: 1024px) {
    height: calc(var(--app-vh, 1vh) * 100);
  }

  @media (min-width: 1024px) {
    padding: 17.5rem 3.8rem 3rem;
  }
`;

export const HeadlineGroup = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
`;

export const Headline = styled.p`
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

export const MoreLinkColumn = styled.div`
  flex: 33.3333%;
  display: flex;
  gap: 5rem;
  order: 2;

  @media (min-width: 1024px) {
    order: 1;
  }
`;

export const MoreLink = styled.a`
  ${bottomLinkStyle}
`;

export const CenterColumn = styled.div`
  flex: 33.3333%;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-bottom: 2rem;

  @media (min-width: 1024px) {
    order: 2;
    margin-bottom: 0;
  }
`;

export const SocialColumn = styled.div`
  flex: 33.3333%;
  display: flex;
  justify-content: flex-end;
  gap: 3rem;
  margin-bottom: 2rem;

  @media (min-width: 1024px) {
    order: 3;
    gap: 5rem;
    margin-bottom: 0;
  }
`;

export const SocialLink = styled.a`
  ${bottomLinkStyle}
`;
