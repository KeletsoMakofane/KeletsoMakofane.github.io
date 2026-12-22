module.exports = {
  email: 'keletso@controlf.consulting',

  // Graphite: link to Ctrl+F, Bluesky and LinkedIn, and nothing else.
  socialMedia: [
    {
      name: 'CtrlF',
      label: 'Ctrl+F',
      url: 'https://controlf.consulting',
    },
    {
      name: 'Bluesky',
      label: 'Bluesky',
      url: 'https://bsky.app/profile/keletso.bsky.social',
    },
    {
      name: 'Linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/keletsom',
    },
  ],

  navLinks: [
    {
      name: 'About',
      url: '/#about',
    },
    {
      name: 'Experience',
      url: '/#jobs',
    },
    {
      name: 'Work',
      url: '/#projects',
    },
    {
      name: 'Contact',
      url: '/#contact',
    },
  ],

  colors: {
    green: '#17171a',
    navy: '#f7f6f3',
    darkNavy: '#f7f6f3',
  },

  srConfig: (delay = 200, viewFactor = 0.25) => ({
    origin: 'bottom',
    distance: '20px',
    duration: 500,
    delay,
    rotate: { x: 0, y: 0, z: 0 },
    opacity: 0,
    scale: 1,
    easing: 'cubic-bezier(0.645, 0.045, 0.355, 1)',
    mobile: true,
    reset: false,
    useDelay: 'always',
    viewFactor,
    viewOffset: { top: 0, right: 0, bottom: 0, left: 0 },
  }),
};
