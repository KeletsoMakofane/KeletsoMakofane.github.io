import { css } from 'styled-components';

// Graphite: warm white ground, ink type, hairline greys, one magenta dot.
// The template's old variable names are kept so every component picks up the new palette.
const variables = css`
  :root {
    --ground: #f7f6f3;
    --soft: #efede9;
    --ink: #17171a;
    --muted: #76757a;
    --hairline: #e2dfda;
    --hairline-strong: #d9d6d0;
    --accent: #e6318a;

    --dark-navy: var(--ink);
    --navy: var(--ground);
    --light-navy: var(--soft);
    --lightest-navy: var(--hairline);
    --navy-shadow: rgba(23, 23, 26, 0.08);
    --dark-slate: #8a898e;
    --slate: #2c2c30;
    --light-slate: var(--muted);
    --lightest-slate: var(--ink);
    --white: var(--ink);
    --green: var(--ink);
    --green-tint: rgba(23, 23, 26, 0.04);

    --font-display: 'Montserrat', 'Helvetica Neue', Arial, sans-serif;
    --font-sans: 'Inter', 'Helvetica Neue', Arial, -apple-system, system-ui, sans-serif;
    --font-mono: var(--font-sans);

    --fz-xxs: 12px;
    --fz-xs: 13px;
    --fz-sm: 14px;
    --fz-md: 16px;
    --fz-lg: 17px;
    --fz-xl: 18px;
    --fz-xxl: 22px;
    --fz-heading: 34px;

    --border-radius: 10px;
    --nav-height: 96px;
    --nav-scroll-height: 72px;

    --tab-height: 44px;
    --tab-width: 140px;

    --easing: cubic-bezier(0.645, 0.045, 0.355, 1);
    --transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);

    --hamburger-width: 28px;

    --ham-before: top 0.1s ease-in 0.25s, opacity 0.1s ease-in;
    --ham-before-active: top 0.1s ease-out, opacity 0.1s ease-out 0.12s;
    --ham-after: bottom 0.1s ease-in 0.25s, transform 0.22s cubic-bezier(0.55, 0.055, 0.675, 0.19);
    --ham-after-active: bottom 0.1s ease-out,
      transform 0.22s cubic-bezier(0.215, 0.61, 0.355, 1) 0.12s;
  }
`;

export default variables;
