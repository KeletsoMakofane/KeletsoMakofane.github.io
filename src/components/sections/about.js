import React, { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { srConfig } from '@config';
import sr from '@utils/sr';
import { usePrefersReducedMotion } from '@hooks';

const StyledAboutSection = styled.section`
  max-width: 1000px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 80px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  p {
    color: var(--slate);
  }

  .edu-label {
    margin-top: 40px;
    color: var(--muted);
    font-size: var(--fz-sm);
    letter-spacing: 0.04em;
  }

  ul.skills-list {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    grid-gap: 0;
    padding: 0;
    margin: 12px 0 0 0;
    overflow: hidden;
    list-style: none;
    border-top: 1px solid var(--hairline);

    li {
      position: relative;
      padding: 14px 0 14px 26px;
      font-size: var(--fz-md);
      line-height: 1.6;
      border-bottom: 1px solid var(--hairline);

      &:before {
        content: '';
        position: absolute;
        left: 2px;
        top: 23px;
        width: 7px;
        height: 7px;
        border: 1px solid var(--ink);
      }
    }
  }
`;
const StyledArt = styled.div`
  position: relative;
  max-width: 340px;
  padding-top: 8px;

  @media (max-width: 768px) {
    margin: 60px auto 0;
    width: 80%;
  }

  svg {
    width: 100%;
    height: auto;
    overflow: visible;
  }

  .caption {
    margin-top: 18px;
    color: var(--muted);
    font-size: var(--fz-xs);
    line-height: 1.6;
  }
`;

// A precise person-place network: filled circles are people, hollow squares are places.
const NetworkArt = () => (
  <StyledArt aria-hidden="true">
    <svg viewBox="0 0 320 380" fill="none">
      <g stroke="#d9d6d0" strokeWidth="1" fill="none">
        <path d="M60 70 L150 50 M60 70 L130 150 M150 50 L240 90 M130 150 L240 90 M130 150 L90 240 M130 150 L210 230 M240 90 L280 170 M210 230 L280 170 M90 240 L150 320 M210 230 L150 320 M210 230 L270 300 M40 170 L130 150 M40 170 L90 240" />
      </g>
      <g stroke="#17171a" strokeWidth="1.3" fill="none">
        <rect x="143" y="43" width="14" height="14" />
        <rect x="123" y="143" width="14" height="14" />
        <rect x="203" y="223" width="14" height="14" />
        <rect x="143" y="313" width="14" height="14" />
      </g>
      <g fill="#17171a">
        <circle cx="60" cy="70" r="6" />
        <circle cx="240" cy="90" r="6" />
        <circle cx="40" cy="170" r="5" />
        <circle cx="280" cy="170" r="5" />
        <circle cx="90" cy="240" r="6" />
        <circle cx="270" cy="300" r="5" />
      </g>
    </svg>
    <p className="caption">People are circles, places are squares.</p>
  </StyledArt>
);

const About = () => {
  const revealContainer = useRef(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    sr.reveal(revealContainer.current, srConfig());
  }, []);

  const skills = ['PhD in Social Network Epidemiology, Harvard University, United States', 'BBusSci in Actuarial Science, University of Cape Town, South Africa', 'MPH in Biostatistics, Columbia University, United States'];

  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Keletso Makofane, PhD, is an activist, public health practitioner, and social network
              epidemiologist. His research focuses on the development and adaptation of methods in
              biostatistics and causal inference for use in population health studies. He conducts
              community-led research on HIV, mpox, and sexually transmitted infections.
            </p>

            <p>
              Dr. Makofane has published in academic journals such as The New England Journal of
              Medicine, The Lancet, and The Journal of the International AIDS Society. His work appears
              in publications such as The New York Times, The Washington Post, Wired, MSNBC, CBS News,
              Time Magazine, Out Magazine, Teen Vogue, Science, Scientific American, MIT Technology
              Review, National Public Radio, and STAT.
            </p>

            <p>
              He is the founder of <a href="https://controlf.consulting">Ctrl+F</a> and was Principal
              Investigator of RESPND-MI, an anonymous, online survey that collected information on the
              social and spatial networks connecting queer and trans people in New York City. He served
              on the International AIDS Society-Lancet Commission on the Future of HIV Response and
              Global Health, and was a member of the World Health Organization Strategic and Technical
              Advisory Committee on HIV, Sexually Transmitted Infections, and Viral Hepatitis
              (2017&ndash;2025), which advises the Director-General of the World Health Organization.
            </p>

            <p className="edu-label">Education</p>
            
          </div>

          <ul className="skills-list">
            {skills && skills.map((skill, i) => <li key={i}>{skill}</li>)}
          </ul>
        </StyledText>

        <NetworkArt />
      </div>
    </StyledAboutSection>
  );
};

export default About;
