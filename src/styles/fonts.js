import { css } from 'styled-components';

import MontserratWoff2 from '@fonts/Montserrat/Montserrat-latin.woff2';
import InterWoff2 from '@fonts/Inter/Inter-latin.woff2';

// Graphite identity: Montserrat (light) for the name and titles, Inter for text.
// Both are variable fonts from Google Fonts (SIL Open Font License), latin subset.
const Fonts = css`
  @font-face {
    font-family: 'Montserrat';
    src: url(${MontserratWoff2}) format('woff2');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }

  @font-face {
    font-family: 'Inter';
    src: url(${InterWoff2}) format('woff2');
    font-weight: 100 900;
    font-style: normal;
    font-display: swap;
  }
`;

export default Fonts;
