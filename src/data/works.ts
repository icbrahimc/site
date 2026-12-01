// Set `icon` to a square mark under /public/icons to tag an org on the home
// page. Wordmark SVGs don't work here — they're illegible at 22px — so an org
// without a square mark leaves `icon` null and falls back to an initial.
export const experience = [
  {
    org: 'Audioshake',
    link: 'https://www.audioshake.ai/',
    page: '/audioshake',
    icon: '/icons/audioshake-icon.png',
    roles: [
      {
        role: 'Software Engineer',
        period: 'Present',
        description: 'Helping separate sound for humans and machines.',
        projects: [
          {
            text: 'Audioshake API',
            subitems: [{ text: 'v1' }, { text: 'v2' }],
            gallery: 'API & docs',
            videos: [
              { src: '/media/self-serve-api.png', label: 'Self-serve API dashboard' },
              { src: '/media/audioshake-api-docs.png', label: 'API reference' },
              { src: '/media/dev-portal-new.png', label: 'Developer portal (new)' },
              { src: '/media/dev-portal-old.png', label: 'Developer portal (old)' },
            ],
          },
          {
            text: 'Embeddable separation model widget',
            gallery: 'Widget',
            videos: [
              { src: '/media/widget/widget-clean.png', label: 'Widget' },
              { src: '/media/widget/widget-select.png', label: 'Stem selection' },
              { src: '/media/widget/widget-download.png', label: 'Download' },
            ],
            subitems: [
              {
                text: 'Lyrics widget',
                videos: [{ src: '/media/lyrics-widget-demo.png', label: 'Lyrics widget' }],
              },
            ],
          },
          {
            text: 'Python library and CLI',
            link: 'https://pypi.org/project/audioshake/',
          },
          'Content blocking service (Monk)',
          'Internal admin dashboard for sales team',
          {
            text: 'Audioshake Live (Deprecated)',
            videos: [{ src: '/media/live-site-demo.png', label: 'Live' }],
          },
          {
            text: 'Audioshake Indie',
            videos: [
              { src: '/media/indie-site-demo.png', label: 'Indie' },
              { src: '/media/indie-project-demo.png', label: 'Indie — project view' },
            ],
          },
        ],
      },
    ],
  },
  {
    org: 'YouTube Music',
    link: null,
    icon: '/icons/youtube-music-icon.png',
    page: '/youtube-music',
    roles: [
      {
        role: 'Software Engineer',
        period: 'Aug 2018 - May 2021',
        description: 'Software engineer on YouTube Music search and voice.',
        projects: [
          {
            text: 'Music search entity cards',
            videos: [{ src: '/media/music-search-cards.png', label: 'Music search cards' }],
          },
          {
            text: 'Entity search suggest',
            gallery: 'Entity search suggest',
            videos: [
              { src: '/media/search-suggest.png', label: 'Entity suggestions in search' },
              { src: '/media/search-suggest-demo.gif', label: 'Search suggest demo' },
            ],
          },
          {
            text: 'Last 10 interacted entities',
            videos: [{ src: '/media/last-10-search-demo.gif', label: 'Last 10 search entities' }],
          },
          {
            text: 'Music library (saved and liked entities) search',
            videos: [{ src: '/media/library-search-demo.gif', label: 'Library search' }],
          },
          'Voice search (speech to text)',
          'Search bar redesign',
        ],
      },
    ],
  },
];

export const personalProjects = [
  {
    org: "Shea'd",
    link: null,
    icon: '/icons/shead-logo.png',
    page: '/shead',
    roles: [
      {
        role: 'Lead',
        period: 'Mar 2019 – Mar 2021',
        description: 'iOS app helping people find Black-owned businesses in the Bay Area.',
        projects: [
          {
            text: 'iOS app for Black businesses in the Bay Area',
            gallery: 'App',
            videos: [
              { src: '/media/shea%27d/shead.png', label: 'Home feed' },
              { src: '/media/shea%27d/home.png', label: 'Home, full scroll' },
              { src: '/media/shea%27d/home.v.1.png', label: 'Home v1, with the COVID-19 masthead' },
            ],
          },
          {
            text: 'Chrome extension for Black-owned products on the internet',
            gallery: 'Extension',
            videos: [
              { src: '/media/shea%27d/shea-ext.png', label: 'Extension panel — filters and product detail' },
              { src: '/media/shea%27d/shea-popup-ext.png', label: 'Product badge on a SHEIN listing' },
              { src: '/media/shea%27d/shea-ext-men.png', label: 'Panel open over a Walmart search' },
            ],
          },
        ],
        // Facts about the work rather than things built — rendered under their
        // own heading, not as contributions.
        details: [
          {
            text: 'Won the Black Ambition Prize',
            link: 'https://blackambitionprize.com/prize_winners/shead/',
          },
          {
            text: 'Featured on ABC7 News (2020)',
            link: 'https://abc7news.com/post/new-app-helps-promote-black-owned-businesses-in-bay-area/6254793/',
          },
        ],
      },
    ],
  },
  {
    org: 'Push',
    link: null,
    icon: '/icons/push-playlists.png',
    roles: [
      {
        role: 'Push Playlists — Music Blog',
        period: 'Sep 2018 – Sep 2019',
        description:
          'Music blog. Curated 50–70 playlists from different influencers.'
      },
      {
        role: 'Push Music — Developer / Founding Member',
        period: 'Jan 2016 – Jan 2018',
        description:
          'Real-time collaborative playlist app built with Swift, Firebase, AVFoundation, and Parse.',
        projects: [
          'Real-time collaborative playlist app built with Swift, Firebase, AVFoundation, and Parse',
        ],
        link: null,
      },
    ],
  },
];

export const internships = [
  {
    org: 'Looklive',
    link: null,
    icon: '/icons/looklive.png',
    page: '/looklive',
    // A single still of the app rather than a gallery — rendered as a plain
    // image, not a carousel.
    image: { src: '/media/looklive/looklive.png', label: 'Looklive iOS app' },
    roles: [
      {
        role: 'Junior iOS Developer',
        period: 'Jan 2017 – Jan 2018',
        description:
          'Built login, integrated Swift 3, and improved UI across onboarding, product, and discovery.',
        projects: [
          'Login',
          'Swift 3 integration',
          'UI improvements across onboarding, product, and discovery',
        ],
      },
    ],
  },
  {
    org: 'YouTube Music',
    link: null,
    icon: '/icons/youtube-music-icon.png',
    roles: [
      {
        role: 'Software Engineering Intern',
        period: 'May 2017 – Aug 2017',
        description: 'iOS developer (front-end) on YouTube Music.',
        projects: [
          'iPad watch view redesign',
          'iPad maintenance and bug fixes',
          'Fixed bugs across tooltips, onboarding, orientation animations, and iPad latency',
          'iPad 1:1 design with iPhone design',
        ],
      },
    ],
  },
  {
    org: 'Google Cloud',
    link: null,
    icon: '/icons/google-icon.png',
    roles: [
      {
        role: 'Software Engineering Practicum Intern',
        period: 'May 2016 – Aug 2016',
        description:
          'Parallelized Google Cloud Container Builder, cutting dashboard RPC load time from 56s to 6s.',
        projects: [
          'Parallel build steps in Google Cloud Container Builder (Argo)',
        ],
      },
    ],
  },
  {
    org: 'Google Ads',
    link: null,
    icon: '/icons/google-icon.png',
    roles: [
      {
        role: 'Software Engineering Practicum Intern',
        period: 'May 2015 – Aug 2015',
        projects: [
          'Migration dashboard for Google Ads'
        ],
      },
    ],
  },
];
