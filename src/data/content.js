export const projects = [
  {
    id: 'ticketingvilla',
    index: '01',
    title: 'TicketingVilla',
    kind: 'Paid contract · July 2026',
    summary:
      'Event ticketing platform, frontend owned end to end in about two weeks: Google authentication, role-based access, event creation and discovery, ticket purchasing and payments, QR-code ticket email delivery, organizer and admin dashboards, payout requests and an OTP admin workflow.',
    stack: ['React', 'Payments', 'QR tickets', 'Dashboards'],
    href: 'https://ticketingvilla.com/',
    shots: [
      { src: '/work/ticketingvilla-1.webp', caption: 'Discover events, create memories', alt: 'TicketingVilla homepage hero' },
      { src: '/work/ticketingvilla-2.webp', caption: 'How TicketingVilla works', alt: 'TicketingVilla how it works section' },
      { src: '/work/ticketingvilla-3.webp', caption: 'Live events to discover', alt: 'TicketingVilla discover events section' },
    ],
  },
  {
    id: 'bourse',
    index: '02',
    title: 'Bourse',
    kind: 'Web3 · Robinhood Chain',
    summary:
      'Ecosystem intelligence dashboard for Robinhood Chain with live mainnet data: network, token and address views, custom Uniswap v4 Swap event decoding, and a Foundry Heartbeat contract read from chain.',
    stack: ['Next.js', 'TypeScript', 'React Query', 'viem', 'Blockscout', 'Foundry'],
    href: 'https://bourse-mpc4.vercel.app/',
    repo: 'https://github.com/Dharkwhale/bourse',
    shots: [
      { src: '/work/bourse-1.webp', caption: 'Live network overview', alt: 'Bourse network overview with live mainnet data' },
      { src: '/work/bourse-2.webp', caption: 'Transactions, blocks and swaps', alt: 'Bourse latest transactions, blocks and swaps' },
      { src: '/work/bourse-3.webp', caption: 'Token views', alt: 'Bourse tokens section' },
    ],
  },
  {
    id: 'asapyou',
    index: '03',
    title: 'ASAPYOU',
    kind: 'Lead Frontend Developer · Jun 2025 – Feb 2026',
    summary:
      'Multi-tenant delivery platform. Led frontend development and API integration across Customer, Vendor and Rider interfaces, with Google Maps, TanStack Query and Axios.',
    stack: ['React', 'Google Maps', 'TanStack Query', 'Axios'],
    href: 'https://asap-you.vercel.app/',
    shots: [
      { src: '/work/asapyou-1.webp', caption: 'Skip the queue, shop in seconds', alt: 'ASAPYOU homepage hero' },
      { src: '/work/asapyou-2.webp', caption: 'From aisle to arrival', alt: 'ASAPYOU how it works section' },
      { src: '/work/asapyou-3.webp', caption: 'Partner stores, one tap away', alt: 'ASAPYOU partner stores section' },
    ],
  },
  {
    id: 'soundscape',
    index: '04',
    title: 'Soundscape',
    kind: 'The Incubator Collective · Jan 2025 – Present',
    summary:
      'Immersive sound-experience platform built with The Incubator Collective. Owns three sections, implements Figma designs with high visual fidelity, improves performance and writes automated tests.',
    stack: ['Next.js', 'Tailwind CSS', 'Base UI', 'Storybook', 'Framer Motion'],
    href: 'https://soundscape.wearetheincubator.com',
    shots: [
      { src: '/work/soundscape-1.webp', caption: 'An exhibition for music', alt: 'Soundscape homepage hero' },
      { src: '/work/soundscape-2.webp', caption: 'A curated listening installation', alt: 'Soundscape about section with listening session photos' },
      { src: '/work/soundscape-3.webp', caption: 'Limited edition, touring cities', alt: 'Soundscape limited edition touring section' },
    ],
  },
  {
    id: 'shoplamie',
    index: '05',
    title: 'ShopLamie Foods',
    kind: 'E-commerce website',
    summary:
      'Website for ShopLamie Foods, built for a close friend’s premium Nigerian chinchin brand: product story, flavours and a storefront feel that matches the craft of the product.',
    stack: ['Next.js', 'E-commerce', 'Brand storytelling'],
    href: 'https://shoplamiefoods.com/',
    shots: [
      { src: '/work/shoplamie-1.webp', caption: 'Crafted for good taste', alt: 'ShopLamie Foods homepage' },
      { src: '/work/shoplamie-2.webp', caption: 'Rooted in tradition', alt: 'ShopLamie Foods story section' },
      { src: '/work/shoplamie-3.webp', caption: 'Featured flavours', alt: 'ShopLamie Foods flavours section' },
    ],
  },
  {
    id: 'krateasy',
    index: '06',
    title: 'Krateasy Booking',
    kind: 'Paid contract · May – Jun 2026',
    summary:
      'Private sports-booking platform in testing: interactive calendar and scheduling, Stripe payments, and user, facility-owner and admin interfaces built with Storybook and Base UI.',
    stack: ['React', 'Stripe', 'Scheduling', 'Storybook', 'Base UI'],
    shots: [],
    note: 'Private platform · no public link',
  },
]

export const experience = [
  {
    role: 'Frontend Developer',
    org: 'The Incubator Collective',
    period: 'Jan 2025 – Present',
    detail:
      'Building Soundscape, an immersive sound-experience platform with Next.js, Tailwind CSS, Base UI, Storybook and Framer Motion. Owns three sections, Figma fidelity, performance and automated tests.',
  },
  {
    role: 'Lead Frontend Developer',
    org: 'ASAPYOU',
    period: 'Jun 2025 – Feb 2026',
    detail:
      'Led frontend and API integration for a multi-tenant delivery platform across Customer, Vendor and Rider interfaces, with Google Maps, TanStack Query and Axios.',
  },
  {
    role: 'Frontend Developer',
    org: 'YOUFUNDIN',
    period: 'Feb 2024 – Dec 2024',
    detail: 'Frontend development for a funding platform.',
  },
  {
    role: 'Frontend Developer',
    org: 'RENAGER',
    period: 'Jun 2023 – Jan 2024',
    detail: 'Frontend development, building product interfaces with the core web stack.',
  },
  {
    role: 'Computer Engineering',
    org: 'The Federal Polytechnic Ilaro',
    period: '2012 – 2017',
    detail: 'Education.',
  },
]

export const capabilities = [
  'React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS',
  'TanStack Query', 'Redux Toolkit', 'REST APIs', 'Axios',
  'Jest', 'React Testing Library', 'Storybook', 'Base UI',
  'Figma to code', 'Framer Motion', 'Vercel', 'GitHub Actions', 'Git',
  'Solidity', 'Foundry', 'Hardhat', 'wagmi', 'viem', 'EVM', 'Solana',
]

export const hirePaths = [
  {
    title: 'Full-time Frontend',
    detail:
      'A frontend engineer who owns sections end to end, sweats visual fidelity, and writes tests. Currently building Soundscape at The Incubator Collective.',
    cv: '/cv/Salman_Sanusi_Frontend_Engineer_CV.pdf',
    label: 'Download full-time CV',
  },
  {
    title: 'Contract Frontend',
    detail:
      'Paid contract delivery like TicketingVilla, shipped end to end in about two weeks, and Krateasy Booking with Stripe payments and scheduling.',
    cv: '/cv/Salman_Sanusi_Contract_Frontend_Engineer_CV.pdf',
    label: 'Download contract CV',
  },
  {
    title: 'Web3 Frontend',
    detail:
      'Bourse on Robinhood Chain with live mainnet data and custom event decoding, plus SplitBlink, a 2-of-3 multisig wallet and a goal-based piggy bank.',
    cv: '/cv/Salman_Sanusi_Web3_Frontend_Engineer_CV.pdf',
    label: 'Download Web3 CV',
  },
]
