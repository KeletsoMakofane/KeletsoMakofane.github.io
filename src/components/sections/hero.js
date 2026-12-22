import React, { useState, useEffect } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import { navDelay, loaderDelay } from '@utils';
import { usePrefersReducedMotion } from '@hooks';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: center;
  min-height: 100vh;
  padding: calc(var(--nav-height) + 40px) 0 80px;
  text-align: center;

  .name {
    margin: 56px 0 0;
    font-family: var(--font-display);
    font-size: clamp(34px, 5.6vw, 60px);
    font-weight: 300;
    line-height: 1.2;
    letter-spacing: 0.03em;
    color: var(--ink);
  }

  .nw {
    white-space: nowrap;
  }

  .title-line {
    margin: 26px auto 0;
    max-width: none;
    color: var(--muted);
    font-size: clamp(15px, 1.5vw, 18px);
    letter-spacing: 0.02em;

    a {
      ${({ theme }) => theme.mixins.inlineLink};
      color: var(--muted);
    }
  }
`;

const StyledPortrait = styled.div`
  position: relative;
  width: clamp(190px, 24vw, 250px);
  aspect-ratio: 1;

  .photo {
    position: absolute;
    inset: 11%;
    border-radius: 50%;
    overflow: hidden;
    isolation: isolate;
  }

  .photo img {
    filter: grayscale(100%);
  }

  svg.ring {
    position: absolute;
    inset: -2%;
    width: 104%;
    height: 104%;
    overflow: visible;
    pointer-events: none;
  }
`;

// The portrait sits on the network: a hairline ring, the magenta node on the ring,
// and one line running out to a place (a hollow square).
const Portrait = () => (
  <StyledPortrait>
    <div className="photo">
      <StaticImage
        src="../../images/portrait.jpg"
        width={500}
        quality={92}
        formats={['AUTO', 'WEBP', 'AVIF']}
        alt="Keletso Makofane"
        loading="eager"
      />
    </div>
    <svg className="ring" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="88" fill="none" stroke="#17171a" strokeWidth="0.8" />
      <path d="M162 38 L228 22" stroke="#cfccc6" strokeWidth="1" />
      <rect x="228" y="16" width="12" height="12" fill="none" stroke="#17171a" strokeWidth="1.2" />
      <circle cx="162.2" cy="37.8" r="5.5" fill="#e6318a" />
    </svg>
  </StyledPortrait>
);

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => setIsMounted(true), navDelay);
    return () => clearTimeout(timeout);
  }, []);

  const one = <Portrait />;
  const two = (
    <h1 className="name">
      Keletso <span className="nw">Makofane, PhD<span className="node-dot" /></span>
    </h1>
  );
  const three = (
    <p className="title-line">
      <span className="nw">Social network epidemiologist</span> &middot;{' '}
      <span className="nw">
        Founder, <a href="https://controlf.consulting">Ctrl+F</a>
      </span>
    </p>
  );

  const items = [one, two, three];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${i + 1}50ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
