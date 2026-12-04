// Bundled via Vite static imports -> hashed URLs in /assets.
import tokenArchitectureImg from '../assets/token-architecture-diagram.svg';
import miniMedallionImg from '../assets/mini-medallion-architecture.svg';
import daxyOverviewImg from '../assets/daxy-work-overview.svg';
import xauproImg from '../assets/projects/xaupro-dashboard.jpg';
import uiChecklistAppImg from '../assets/projects/ui-checklist-app.jpg';
import nexastoreImg from '../assets/projects/nexastore-india.jpg';
import oliCoffeeImg from '../assets/projects/oli-coffee.jpg';
import solaraFieldsImg from '../assets/projects/solara-fields.jpg';
import arborCrmImg from '../assets/projects/arbor-crm.jpg';
import captainAtTheHelmImg from '../assets/sketches/captain-at-the-helm.jpg';
import blueFlameImg from '../assets/sketches/blue-flame.jpg';
import studiesInContrastImg from '../assets/sketches/studies-in-contrast.jpg';
import portraitConstructionImg from '../assets/sketches/portrait-construction.jpg';
import watercolourSplashImg from '../assets/sketches/watercolour-splash.jpg';
import beckhamMarkIIIImg from '../assets/sketches/beckham-mark-iii.jpg';
import nadalRallyPanelImg from '../assets/sketches/nadal-rally-panel.jpg';

export const CAREER_START_YEAR = 2020;

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  impact: string;
  description: string;
  stack: string[];
  previewImage: string;
  liveUrl?: string;
}

export interface BlogPost {
  id: string;
  tag: string;
  projectType: 'Self-initiated';
  date: string;
  title: string;
  role: string;
  outcome: string;
  excerpt: string;
  image: string;
  accentColor: string;
  darkSurface?: boolean;
  liveUrl?: string;
  problem: string;
  designDecision: string;
  stack: string[];
  content: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  issuerOrEvent: string;
  date: string;
  category: 'Traditional Art' | 'Design System' | 'Methodology';
  credentialId?: string;
  image: string;
  span: string;
  accent: string;
  mediumLabel?: string;
  orientation?: 'landscape' | 'portrait';
  width?: number;
  height?: number;
  pinboardSlot?: 'top-1' | 'top-2' | 'top-3' | 'left-tall' | 'center-wide' | 'center-tall' | 'right-wide';
  tiltClass?: string;
}

export interface ToolsLedgerRow {
  area: string;
  items: string;
}

export const HERO_DATA = {
  name: 'Nikhil Arjun',
  shortSignature: 'Nikhil',
  locationTag: 'Mumbai, India',
  phone: '+91 9653328951',
  socials: {
    github: 'https://github.com/Nikhil-Arjun',
    linkedin: 'https://www.linkedin.com/in/nikhil-arjun/',
    instagram: 'https://instagram.com',
    email: 'nikhilarjun.design@gmail.com',
    resume: `${import.meta.env.BASE_URL}Nikhil_Arjun_Resume.pdf`,
  },
  quantProject: {
    label: 'quantitative trading tools',
    url: 'https://github.com/Nikhil-Arjun',
  },
};

export const TOOLS_LEDGER: ToolsLedgerRow[] = [
  {
    area: 'Front-End',
    items: 'React.js, Next.js, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, SCSS, GSAP, Vite',
  },
  {
    area: 'Design & UI',
    items: 'Figma, Design Systems, Design Tokens, Wireframing, Prototyping, Responsive Design, Accessibility',
  },
  {
    area: 'Testing & Workflow',
    items: 'Git, GitHub, Vercel, Netlify, Playwright, A/B Testing, AI-assisted development (Gemini, ChatGPT, Perplexity)',
  },
  {
    area: 'Backend, Infra & CMS',
    items: 'Python, Docker, Redis, REST APIs, WordPress, Elementor, WooCommerce, SQL, MySQL, PostgreSQL',
  },
];

// Kept for standalone exports if referenced elsewhere
export const STATS_LINES: { text: string; blockColor: string; cursorColor: string }[] = [];
export const KEY_METRICS: {
  id: string;
  label: string;
  startValue: number;
  endValue: number;
  decimals: number;
  suffix: string;
  accent: string;
  description: string;
}[] = [];
export const TECH_ARSENAL: { name: string; domain: string; level: string }[] = [];

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'exp-01',
    index: '01',
    role: 'Full Stack Web Developer / WordPress Developer',
    organization: 'DAXY – The Digital Taxi Pvt Ltd.',
    period: 'Apr 2024 — Jul 2024',
    location: 'Mumbai, India',
    impact:
      'Created Figma wireframes and brand boards, built Shahi Riwayat with GSAP animations, implemented WooCommerce on Adikara.org, ran A/B tests, and executed production QA on vidcare.in.',
    description:
      'Shipped client web projects from Figma wireframes and sitemaps through custom HTML/CSS/JavaScript/GSAP builds, WordPress & WooCommerce development, cPanel domain/SSL setup, and end-to-end QA.',
    stack: ['Figma', 'HTML5 & CSS3', 'JavaScript', 'GSAP', 'WordPress', 'WooCommerce'],
    previewImage: daxyOverviewImg,
    liveUrl: 'https://shahiriwayat.com/',
  },
  {
    id: 'exp-02',
    index: '02',
    role: 'B.Sc. in Information Technology',
    organization: 'University of Mumbai',
    period: 'CGPA: 8.37',
    location: 'Mumbai, India',
    impact:
      'Completed Bachelor of Science in Information Technology with an 8.37 CGPA covering Computer Networks, Operating Systems, Algorithms, and Object-Oriented Programming.',
    description:
      'Paired core computer science coursework with hands-on Figma Variables, three-tier design tokens, and accessible React component architecture.',
    stack: ['Algorithms', 'Operating Systems', 'Computer Networks', 'OOP', 'Design Systems'],
    previewImage: tokenArchitectureImg,
    liveUrl: '#field-notes',
  },
  {
    id: 'exp-03',
    index: '03',
    role: 'Illustration & Visual Foundations',
    organization: 'Analog Sketchbook to Web',
    period: `${CAREER_START_YEAR} — Present`,
    location: 'Mumbai, India',
    impact:
      'Practiced ink portraiture, watercolour washes, and head-construction studies while building editorial web interfaces.',
    description:
      'Training the eye on paper first shaped how I judge hierarchy, line weight, negative space, and visual contrast on screen.',
    stack: ['India Ink', 'Watercolour', 'Graphite', 'Editorial Layout', 'Typography'],
    previewImage: watercolourSplashImg,
    liveUrl: '#gallery',
  },
];

export const FEATURED_BLOGS: BlogPost[] = [
  {
    id: 'arbor-crm',
    tag: 'B2B SaaS',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'Arbor CRM: Calm Sales & Pipeline Platform',
    role: 'Design & React build',
    outcome: 'Interactive 5-view workspace · zero-signup live preview',
    excerpt:
      'SaaS flagship with an embedded interactive workspace showing unified customer timelines, automated routing, and Cmd+K search.',
    image: arborCrmImg,
    accentColor: '#d9a441',
    liveUrl: 'https://arbor-mu-six.vercel.app/',
    problem:
      'Traditional CRMs bury small teams under noisy tables and force prospects to book a demo before seeing how the software feels.',
    designDecision:
      'Built an interactive workspace preview directly inside the product page with a Cmd+K command bar, clean timelines, and CSV portability.',
    stack: ['React', 'Embedded UI', 'Cmd+K Palette', 'Tailwind CSS', 'Vercel'],
    content: [
      'Interactive embedded preview spanning Dashboard, Pipeline, Contacts, Automations, and Analytics.',
      'Account timelines paired with automated follow-up routing and clear pipeline summaries.',
      'Keyboard-driven Cmd+K navigation and CSV import/export in a restrained palette.',
    ],
  },
  {
    id: 'solara-fields',
    tag: 'Climate Tech',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'Solara Fields: Agrivoltaic Scenario Modeler',
    role: 'Design & React build',
    outcome: 'Real-time dual-yield & MWh recalculation for live pitches',
    excerpt:
      'Interactive pitch calculator modeling crop yield retention (103.1%), solar output (17,868 MWh), and water savings live.',
    image: solaraFieldsImg,
    accentColor: '#d9a441',
    liveUrl: 'https://solara-fields.vercel.app/',
    problem:
      'Agrivoltaic pitches stall when landowners ask what changes with different panel density and presenters are stuck in offline spreadsheets.',
    designDecision:
      'Placed adjustable project inputs right beside modeled dual-yield metrics in a crisp daylight palette built for live walkthroughs.',
    stack: ['React', 'Scenario Modeling', 'Interactive Inputs', 'Tailwind CSS', 'Vercel'],
    content: [
      'Side-by-side input controls and live output metrics so scenarios adjust smoothly during meetings.',
      'Quantifies crop yield retention, annual MWh solar generation, and irrigation water savings clearly.',
      'Clean daylight hierarchy designed for non-technical landowners and investors.',
    ],
  },
  {
    id: 'oli-coffee',
    tag: 'Hospitality',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'Oli Coffee: Konkan Roastery & Cafe',
    role: 'Design & React build',
    outcome: 'Bilingual EN/MR entry with instant skip + estate provenance menu',
    excerpt:
      'Editorial site for a Kolhapur specialty cafe pairing Ratnagiri Estate provenance with a bilingual welcome and curated menu.',
    image: oliCoffeeImg,
    accentColor: '#d9a441',
    liveUrl: 'https://oli-coffee.vercel.app/',
    problem:
      'Neighborhood cafes often settle for generic ordering templates that hide coffee origin stories and regional identity.',
    designDecision:
      'Combined a fast bilingual English and Marathi welcome screen (with instant skip) with warm serif typography and estate traceability cards.',
    stack: ['React', 'Editorial Typography', 'Framer Motion', 'Responsive UI', 'Vercel'],
    content: [
      'Bilingual welcome overlay with instant skip leading cleanly into the main Kolhapur storefront.',
      'Ratnagiri Estate micro-lot storytelling highlighting Western Ghats shade-grown coffee.',
      'Curated Konkan menu featuring Kokum Citrus Cold Brew, Alphonso Mango Shake, and Hot Kokum Ginger Kadha.',
    ],
  },
  {
    id: 'nexastore-india',
    tag: 'E-Commerce',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'NexaStore India: Precision Tech Storefront',
    role: 'Design & Next.js build',
    outcome: '12-SKU catalog · Ctrl+K search, slide-out bag & order tracking',
    excerpt:
      'Responsive India hardware storefront for audio, desk, and GaN power gear with instant search, INR pricing, GST billing cues, and admin tools.',
    image: nexastoreImg,
    accentColor: '#d9a441',
    liveUrl: 'https://nexastore-india.vercel.app/',
    problem:
      'Consumer hardware stores in India often bury key specs, GST invoice details, and shipping terms under cluttered promo banners and sluggish navigation.',
    designDecision:
      'Paired a warm archival-light editorial catalog with spec-first product cards, Ctrl+K quick search, a slide-out bag drawer, and dedicated order tracking.',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Ctrl+K Search', 'Vercel'],
    content: [
      'Curated 12-product catalog spanning Audio, Desk, Power, Wearables, and Everyday Carry with INR pricing and spec summaries.',
      'Keyboard-accessible Ctrl+K search, slide-out Your Bag drawer, NEXA10 checkout code cues, and self-serve Track Order flow.',
      'Localized for India with Bengaluru dispatch messaging, BIS certification specs, COD thresholds, B2B GST invoice clarity, and store admin tooling.',
    ],
  },
  {
    id: 'mini-medallion',
    tag: 'Quant & AI Systems',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'Mini-Medallion: Algorithmic Gold Trading System',
    role: 'Solo architecture & React dashboard',
    outcome: '7-model XAU/USD ensemble · Docker telemetry stack · 341 passing tests',
    excerpt:
      'Solo-built XAU/USD trading system using a 7-model ensemble on 1-minute data, Docker telemetry stack, and a React monitoring dashboard.',
    image: miniMedallionImg,
    accentColor: '#d9a441',
    darkSurface: true,
    liveUrl: 'https://github.com/Nikhil-Arjun',
    problem:
      'Multi-model time-series trading pipelines quickly become opaque and memory-heavy without unified experiment tracking, fast tick storage, and operational observability.',
    designDecision:
      'Containerized QuestDB, Redis, MLflow, Prometheus, and Grafana behind a React monitoring dashboard, backed by 341 automated tests and prediction-log diagnostics.',
    stack: ['Python', 'React', 'Docker', 'QuestDB', 'Redis', 'MLflow', 'Prometheus', 'Grafana'],
    content: [
      'Solo-built an XAU/USD trading system using a 7-model ensemble (Wavelet, HMM, LSTM, TFT, Genetic Algorithm, XGBoost, stacking) trained on 1-minute historical data, with a React dashboard to monitor it.',
      'Containerized the stack with Docker (QuestDB, Redis, MLflow, Prometheus, Grafana) for data storage, caching, experiment tracking, and monitoring.',
      'Maintained 341 passing automated tests, fixed bugs through prediction-log analysis, and optimized RAM usage for large-scale model training.',
    ],
  },
  {
    id: 'ui-checklist',
    tag: 'Design Tool',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'The 101-Point UI Checklist',
    role: 'Design & React build',
    outcome: '101 tri-state audit checks · client-side save & report export',
    excerpt:
      'Interactive visual QA review suite covering typography, layout, color, imagery, and UI tactics with client-side persistence.',
    image: uiChecklistAppImg,
    accentColor: '#d9a441',
    liveUrl: 'https://ui-checklist-woad.vercel.app/',
    problem:
      'Static design QA lists get skipped during fast handoffs because reviewers cannot track progress or record screen notes.',
    designDecision:
      'Organized 101 review criteria across 8 sidebar categories with rapid tri-state grading, inline notes, search, and report export.',
    stack: ['React', 'TypeScript', 'LocalStorage', 'Report Export', 'Vercel'],
    content: [
      '101 practical checks grouped into Start, Typography, Layout, Color, Style, Imagery, Elements, and Tactics.',
      'Tri-state grading (Yes, Partial, Needs work, N/A) paired with reviewer notes and live completion tracking.',
      'Automatic LocalStorage save state and exportable review summaries for engineering handoff.',
    ],
  },
  {
    id: 'xaupro-terminal',
    tag: 'Fintech',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'XAUPro: Gold Trading & Signal Workspace',
    role: 'Design & React build',
    outcome: '1M–4H candlestick terminal + simulated paper risk ledger',
    excerpt:
      'Dark paper-trading terminal combining multi-timeframe XAU/USD views, macro intelligence filters, and risk tracking.',
    image: xauproImg,
    accentColor: '#d9a441',
    darkSurface: true,
    liveUrl: 'https://inv-pro-sable.vercel.app/',
    problem:
      'Retail gold traders bounce between disconnected chart windows, news streams, and spreadsheets, making simulated execution hard to verify.',
    designDecision:
      'Consolidated 1M to 4H simulated tick feeds, macro sentiment filters, paper sizing, and execution logs inside a calm dark layout.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'TradingView UI', 'Vercel'],
    content: [
      'Multi-timeframe simulated XAU/USD workspace covering 1M, 5M, 15M, 1H, and 4H intervals.',
      'Macro news intelligence view with impact and asset filters alongside paper position risk tracking.',
      'Dedicated views for Signals, Paper Trades, Journal, Performance, Risk Alerts, and Execution Logs.',
    ],
  },
  {
    id: 'my-design-system',
    tag: 'Design Systems',
    projectType: 'Self-initiated',
    date: '2026',
    title: 'Three-Tier Token Architecture & Variant Matrix',
    role: 'Systems architecture',
    outcome: '16 SearchBar + 36 Danger Button states · zero hardcoded hex',
    excerpt:
      'Figma Auto-Layout and React component architecture mapping primitive, semantic, and component tokens across 52 UI states.',
    image: tokenArchitectureImg,
    accentColor: '#d9a441',
    darkSurface: true,
    liveUrl: 'https://github.com/Nikhil-Arjun',
    problem:
      'Hardcoded hex values and ad-hoc component states cause quiet visual drift between design files and shipped React builds.',
    designDecision:
      'Enforced a strict Primitives to Semantic to Component token graph across 16 SearchBar states and 36 destructive button variants.',
    stack: ['Figma Variables', 'Token Studio', 'React 19', 'Storybook', 'Tailwind v4'],
    content: [
      'Three-tier token pipeline isolating raw palette values from semantic UI roles and component overrides.',
      '16-variant SearchBar covering filter chips, validation errors, focus rings, and keyboard shortcuts.',
      '36-variant Danger Button matrix handling destructive confirmation flows and accessible states.',
    ],
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'sketch-01',
    title: 'Captain at the Helm',
    subtitle:
      'Fineliner cross-hatching study of Jack Sparrow at the ship wheel alongside ink figure sketches of Cristiano Ronaldo and Iron Man.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2022',
    category: 'Traditional Art',
    mediumLabel: 'INK',
    orientation: 'landscape',
    width: 1024,
    height: 461,
    pinboardSlot: 'top-1',
    tiltClass: 'lg:-rotate-[2deg]',
    credentialId: 'ART-SKETCH-01',
    image: captainAtTheHelmImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-02',
    title: 'Blue Flame',
    subtitle:
      'Colour-pencil and marker aura silhouettes of Goku, Vegito, and Vegeta paired with an ink split-face study of Itachi and Naruto.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2022',
    category: 'Traditional Art',
    mediumLabel: 'COLOUR',
    orientation: 'landscape',
    width: 1024,
    height: 461,
    pinboardSlot: 'top-2',
    tiltClass: 'lg:rotate-[1.6deg]',
    credentialId: 'ART-SKETCH-02',
    image: blueFlameImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-03',
    title: 'Studies in Contrast',
    subtitle:
      'Side-by-side tonal experiment contrasting soft graphite portrait shading against pure high-contrast India ink blocking.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2021',
    category: 'Traditional Art',
    mediumLabel: 'GRAPHITE / INK',
    orientation: 'landscape',
    width: 1024,
    height: 461,
    pinboardSlot: 'top-3',
    tiltClass: 'lg:-rotate-[1.5deg]',
    credentialId: 'ART-SKETCH-03',
    image: studiesInContrastImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-04',
    title: 'Portrait Construction',
    subtitle:
      'Head-construction study mapping facial planes, brow proportions, and structural contour lines in graphite.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2023',
    category: 'Traditional Art',
    mediumLabel: 'GRAPHITE',
    orientation: 'portrait',
    width: 461,
    height: 1024,
    pinboardSlot: 'left-tall',
    tiltClass: 'lg:-rotate-[1.4deg]',
    credentialId: 'ART-SKETCH-04',
    image: portraitConstructionImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-05',
    title: 'Watercolour Splash',
    subtitle:
      'Watercolour splatter portraits of Messi and Nadal laid beside fine-ink character and split-silhouette drawings.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2023',
    category: 'Traditional Art',
    mediumLabel: 'MIXED MEDIA',
    orientation: 'landscape',
    width: 1024,
    height: 461,
    pinboardSlot: 'center-wide',
    tiltClass: 'lg:-rotate-[0.8deg]',
    credentialId: 'ART-SKETCH-05',
    image: watercolourSplashImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-06',
    title: 'Beckham / Mark III',
    subtitle:
      'Pure black stencil contrast on the left paired with technical 0.05mm pen cross-hatching on the right.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2022',
    category: 'Traditional Art',
    mediumLabel: 'STENCIL',
    orientation: 'landscape',
    width: 1024,
    height: 461,
    pinboardSlot: 'right-wide',
    tiltClass: 'lg:rotate-[1.8deg]',
    credentialId: 'ART-SKETCH-06',
    image: beckhamMarkIIIImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
  {
    id: 'sketch-07',
    title: 'Rally — Nadal Mid-Roar',
    subtitle:
      'Stacked studio table spread combining a watercolour tennis celebration, a dense manga panel, and a signed ink stencil.',
    issuerOrEvent: 'Analog Sketchbook',
    date: '2023',
    category: 'Traditional Art',
    mediumLabel: 'WATERCOLOUR / INK',
    orientation: 'portrait',
    width: 461,
    height: 1024,
    pinboardSlot: 'center-tall',
    tiltClass: 'lg:rotate-[1.2deg]',
    credentialId: 'ART-SKETCH-07',
    image: nadalRallyPanelImg,
    span: 'md:col-span-4',
    accent: '#d9a441',
  },
];
