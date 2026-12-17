import type { EliasBook, EliasProps } from '@/components/ui/elias-author-hero'

export type ProjectCategory = 'Backend & Systems' | 'Full-Stack' | 'Web Apps'

export interface PipelineStage {
  step: string
  title: string
  detail: string
  snippet: string
}

export interface PortfolioProject extends EliasBook {
  id: string
  number: string
  year: string
  category: ProjectCategory
  role: string
  summary: string
  skills: string[]
  architectureNotes: string[]
  highlights: string[]
  repoUrl: string
  liveUrl?: string
  pipeline?: PipelineStage[]
  pipelineSubtitle?: string
}

export interface SkillGroup {
  number: string
  area: string
  focus: string
  items: string[]
}

export const PORTFOLIO_EMAIL = 'vishalbisht2005@gmail.com'
export const GITHUB_PROFILE_URL = 'https://github.com/Vishal-Bishtt'

export const HERO_BOOKS: NonNullable<EliasProps['books']> = [
  {
    label: 'Full-Stack App',
    title: 'Quarter',
    coverLines: ['Quarter'],
    topics: ['React 19', 'Express 4', 'Supabase'],
    art: 'concierge',
    specCode: 'SPEC 01 // FULL-STACK',
    stackTag: 'TS / PG',
    coverTheme: 'dark',
    pattern: 'dots',
    colors: { cover: '#1C1C1E', type: '#F6F4F0', spine: '#131315', spineType: '#F6F4F0', accent: '#FF4829' },
    chapter: 'Project overview',
    chapterTitle: 'Local weekend concierge',
    text: 'Conversational local weekend concierge built with React 19, TypeScript, Express 4, Supabase Postgres with RLS, Google OAuth, sliding-window rate limiting, and server-side Groq inference for planning Saturday–Sunday itineraries.'
  },
  {
    label: 'Systems Project',
    title: 'Syncra',
    coverLines: ['Syncra'],
    topics: ['Java 21', 'Raw Sockets', 'AES-256-GCM'],
    art: 'p2p',
    specCode: 'SPEC 02 // P2P SYSTEMS',
    stackTag: 'JAVA / TCP',
    coverTheme: 'light',
    pattern: 'grid',
    colors: { cover: '#F8F6F1', type: '#171412', spine: '#1C1C1E', spineType: '#F6F4F0', accent: '#FF4829' },
    chapter: 'Project overview',
    chapterTitle: 'Offline encrypted LAN P2P',
    text: '100% offline peer-to-peer encrypted LAN chat and file transfer system in Java 21 using raw UDP/TCP sockets, X25519 ECDH + HKDF-SHA256, AES-256-GCM framing, 64 KB chunked SHA-256 transfers, and JavaFX 21.'
  },
  {
    label: 'Backend Platform',
    title: 'HackCheck',
    coverLines: ['HackCheck'],
    topics: ['Java 21', 'Spring Boot', 'PostgreSQL'],
    art: 'pipeline',
    specCode: 'SPEC 03 // BACKEND',
    stackTag: 'JAVA / SPRING',
    coverTheme: 'dark',
    pattern: 'grid',
    colors: { cover: '#1C1C1E', type: '#F6F4F0', spine: '#131315', spineType: '#F6F4F0', accent: '#FF4829' },
    chapter: 'Project overview',
    chapterTitle: 'Verifying project originality',
    text: 'Hackathon project verification platform that maintains a PostgreSQL registry of winning projects and runs Java source analysis, tokenization, k-grams, and Winnowing fingerprints with planned JPlag deeper comparison.'
  },
  {
    label: 'Web Storefront',
    title: 'UrbanFit',
    coverLines: ['UrbanFit'],
    topics: ['HTML5', 'CSS3', 'JavaScript'],
    art: 'storefront',
    specCode: 'SPEC 04 // STOREFRONT',
    stackTag: 'HTML / JS',
    coverTheme: 'light',
    pattern: 'dots',
    colors: { cover: '#F8F6F1', type: '#171412', spine: '#1C1C1E', spineType: '#F6F4F0', accent: '#FF4829' },
    chapter: 'Project overview',
    chapterTitle: 'Responsive hoodie storefront',
    text: 'Responsive hoodie e-commerce website featuring a full-screen background video hero, expandable search bar, IntersectionObserver scroll animations, and an interactive slide-out cart with live quantity and total calculations.'
  }
]

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    ...HERO_BOOKS[0],
    id: 'quarter',
    number: '01',
    year: '2026',
    category: 'Full-Stack',
    role: 'Full-Stack Architecture, Auth & API Proxy',
    summary:
      'Conversational local weekend concierge for discovering neighborhood dining, parks, and markets and assembling Saturday–Sunday itineraries by live GPS location, group size, and Rupee budget tiers.',
    skills: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Vite 8',
      'Express 4',
      'Supabase Postgres (RLS)',
      'Supabase Auth (Google OAuth PKCE)',
      'Groq API',
      'Sliding-Window Rate Limiting',
      'Vercel Serverless',
      'Motion & GSAP'
    ],
    architectureNotes: [
      'Separates the browser workspace from a shared Express 4 API (running locally via Vite middleware and deployed on Vercel Serverless via /api/*) so Groq inference credentials stay strictly server-side.',
      'Verifies Supabase Auth Bearer tokens on every request and enforces sliding-window rate limits—10 concierge turns per hour per verified user plus auth-attempt throttling.',
      'Persists each user’s weekend brief, up to 40 pinned itinerary stops across Morning/Afternoon/Evening slots, and the last 5 chat sessions in Supabase Postgres protected by owner-only Row Level Security.'
    ],
    highlights: [
      'Google OAuth (PKCE) & Email/Password auth with verification gate',
      'Server-side Groq Chat Completions proxy with live model picker',
      'Weekend Brief (GPS or presets, group size, ₹–₹₹₹₹ tiers) & route builder',
      'Responsive 1/2/3-pane workspace with Light & Dark editorial themes'
    ],
    repoUrl: 'https://github.com/Vishal-Bishtt/quarter',
    liveUrl: 'https://quarter-rho.vercel.app'
  },
  {
    ...HERO_BOOKS[1],
    id: 'syncra',
    number: '02',
    year: '2026',
    category: 'Backend & Systems',
    role: 'Protocol Design, Cryptography & Desktop Systems',
    summary:
      '100% offline peer-to-peer encrypted LAN chat and chunked file transfer system built from scratch in Java 21 with raw sockets, JCA cryptography, and JavaFX 21—zero central server required.',
    skills: [
      'Java 21 (LTS)',
      'Maven',
      'Raw UDP & TCP Sockets',
      'Custom Binary Framing',
      'X25519 ECDH',
      'HKDF-SHA256',
      'AES-256-GCM (AAD)',
      'Streaming SHA-256',
      'JavaFX 21 & AtlantaFX',
      'JUnit 5'
    ],
    architectureNotes: [
      'Enforces a strict one-way modular architecture: pure protocol and crypto layers have zero socket or UI imports, decoupled from JavaFX via an internal EventBus and thread-safe AppState.',
      'Discovers LAN peers automatically using directed IPv4 subnet UDP broadcasts (port 45454) with 3 s HELLO beacons, 10 s timeout sweeps, graceful BYE packets, and Connect-by-IP fallback.',
      'Frames every TCP message (port 45455) with a 16-byte big-endian header bound as AES-256-GCM Associated Authenticated Data after an ephemeral X25519 ECDH + RFC 5869 HKDF-SHA256 handshake and 6-digit SAS verification.'
    ],
    highlights: [
      'Zero external crypto or networking libraries—pure JCA & raw Java sockets',
      'Directional AES-256-GCM session keys with forward secrecy & SAS MITM check',
      '64 KB chunked file streaming with ArrayBlockingQueue(64) backpressure & atomic SHA-256 commit',
      'Comprehensive JUnit 5 unit and loopback encrypted transport integration tests'
    ],
    repoUrl: 'https://github.com/Vishal-Bishtt/Syncra',
    pipelineSubtitle: 'Offline P2P Encrypted Protocol',
    pipeline: [
      {
        step: '01',
        title: 'UDP LAN Discovery',
        detail:
          'Resolves active IPv4 NICs and broadcasts SYNC HELLO beacons every 3 seconds on UDP 45454 with 10-second timeout sweeps and graceful BYE shutdown.',
        snippet: 'UDP :45454  ->  HELLO(uuid, displayName, tcpPort=45455)'
      },
      {
        step: '02',
        title: 'X25519 + HKDF-SHA256',
        detail:
          'Performs an ephemeral X25519 ECDH exchange over TCP and derives directional 256-bit keys plus a 6-digit SAS fingerprint for visual MITM verification.',
        snippet: 'HKDF-SHA256(sharedSecret)  ->  { key_A2B, key_B2A, sas6Digit }'
      },
      {
        step: '03',
        title: '16-Byte TCP Framing',
        detail:
          'Encodes every packet with a fixed 16-byte big-endian header (Magic, Version, Type, Flags, SeqNo, Length <= 128 KB) to eliminate TCP stream boundary ambiguity.',
        snippet: '0x53 0x59 | ver | type | flags | seqNo(4B) | payloadLen(4B)'
      },
      {
        step: '04',
        title: 'AES-256-GCM + AAD',
        detail:
          'Encrypts chat and file payloads with AES-256-GCM using directional counters while binding the 16-byte frame header as Associated Authenticated Data.',
        snippet: 'AES/GCM/NoPadding(key, iv, aad=header16B)  ->  ciphertext + tag16B'
      },
      {
        step: '05',
        title: '64 KB SHA-256 Transfer',
        detail:
          'Streams files in 64 KB chunks through a bounded ArrayBlockingQueue(64) into .syncra.part staging, committing atomically only on exact SHA-256 match.',
        snippet: 'chunk(64KB) -> .syncra.part -> sha256 == expected ? rename() : delete()'
      }
    ]
  },
  {
    ...HERO_BOOKS[2],
    id: 'hackcheck',
    number: '03',
    year: '2026',
    category: 'Backend & Systems',
    role: 'Backend Architecture & Ingestion Engine',
    summary:
      'Hackathon project verification platform that indexes winning repositories into PostgreSQL and detects structurally reused submissions via Java source analysis, k-grams, and Winnowing fingerprints.',
    skills: [
      'Java 21',
      'Spring Boot',
      'PostgreSQL',
      'Java Source Analysis',
      'Tokenization',
      'k-Gram Shingling',
      'Winnowing Fingerprints',
      'Inverted Indexing',
      'JPlag (Planned Stage-2)'
    ],
    architectureNotes: [
      'Maintains a normalized registry of verified winning hackathon repositories with file-level provenance metadata in PostgreSQL.',
      'Parses Java source files into structural token streams to stay resilient against variable renaming, formatting changes, and comment edits.',
      'Generates sliding k-gram hashes and selects minimum-hash Winnowing fingerprints for fast candidate retrieval before deeper JPlag comparison.'
    ],
    highlights: [
      'Java 21 & Spring Boot modular backend service architecture',
      'Deterministic k-gram + Winnowing inverted fingerprint index',
      'PostgreSQL relational schema for submission & candidate lookup',
      'Planned Stage-2 JPlag deeper structural comparison pipeline'
    ],
    repoUrl: 'https://github.com/Vishal-Bishtt/hackcheck',
    pipelineSubtitle: 'Originality Verification Engine',
    pipeline: [
      {
        step: '01',
        title: 'Winning Registry',
        detail:
          'Ingests verified hackathon winners, deduplicates source trees, and stores repository snapshots and provenance metadata in PostgreSQL.',
        snippet: 'repo_registry(id, event_slug, repo_url, commit_sha, indexed_at)'
      },
      {
        step: '02',
        title: 'Java Tokenization',
        detail:
          'Normalizes Java source files by stripping comments/whitespace and mapping identifiers into canonical structural token sequences.',
        snippet: 'CLASS ID LBRACE PUBLIC STATIC VOID ID LPAREN TYPE ID RPAREN ...'
      },
      {
        step: '03',
        title: 'k-Gram Shingling',
        detail:
          'Slides a fixed-length window of k structural tokens across each normalized file and computes rolling hashes.',
        snippet: 'k=7  ->  hash(tokens[i .. i+6])  ->  [0x4f9a, 0x11c2, 0x8b04, ...]'
      },
      {
        step: '04',
        title: 'Winnowing Fingerprints',
        detail:
          'Selects minimum hashes within each window w to guarantee match detection above threshold while keeping the fingerprint index compact.',
        snippet: 'window(w=4)  ->  fingerprint_index(hash_val, file_id, token_offset)'
      },
      {
        step: '05',
        title: 'JPlag Deep Stage',
        detail:
          'Ranks top candidate matches from the Winnowing inverted index and queues high-overlap pairs for deeper JPlag comparison.',
        snippet: 'candidate_overlap >= 0.35  ->  enqueue(JPlagComparisonJob)'
      }
    ]
  },
  {
    ...HERO_BOOKS[3],
    id: 'urbanfit',
    number: '04',
    year: '2025',
    category: 'Web Apps',
    role: 'Frontend Development & Storefront UI',
    summary:
      'Responsive hoodie e-commerce storefront featuring a full-screen background video hero, expandable search bar, scroll-triggered reveals, and a functional slide-out shopping cart.',
    skills: [
      'HTML5',
      'CSS3',
      'Flexbox & CSS Grid',
      'Vanilla JavaScript (ES6)',
      'DOM Manipulation',
      'IntersectionObserver API',
      'Responsive Web Design'
    ],
    architectureNotes: [
      'Structured as a lightweight zero-framework storefront using semantic HTML5, custom Poppins typography, and responsive CSS3 Flexbox & Grid layouts across desktop and mobile viewports.',
      'Manages shopping cart state in a JavaScript Map to preserve insertion order while synchronizing per-product +/- quantity controls, navbar badge counts, and live cart totals.',
      'Uses the IntersectionObserver API for scroll-reveal transitions alongside an expandable top-bar search input and slide-over mobile navigation drawer.'
    ],
    highlights: [
      'Full-screen MP4/WebM background video hero with responsive framing',
      'Interactive slide-out cart sidebar (add, increment, decrement, remove, live total)',
      'Expandable search bar with outside-click dismissal & mobile menu drawer',
      'Zero external JS frameworks—pure ES6 DOM manipulation and CSS3'
    ],
    repoUrl: 'https://github.com/Vishal-Bishtt/UrbanFit'
  }
]

export const ENGINEERING_PRINCIPLES = [
  {
    number: '01',
    title: 'Fundamentals before hype',
    body: 'Strong data modeling, raw protocol literacy, and predictable failure modes outlast every framework cycle.'
  },
  {
    number: '02',
    title: 'Readable, testable architecture',
    body: 'Clear layer boundaries—from decoupled EventBus & JUnit 5 suites in Java to server-verified APIs in TypeScript—keep systems calm under change.'
  },
  {
    number: '03',
    title: 'Learning by shipping',
    body: 'Every project—from encrypted P2P sockets and Winnowing code fingerprinting to full-stack web apps—sharpens real engineering judgement.'
  }
]

export const SKILL_GROUPS: SkillGroup[] = [
  {
    number: '01',
    area: 'Backend & Systems',
    focus: 'JVM services, raw networking, binary protocols, and server APIs',
    items: [
      'Java 21 (LTS)',
      'Spring Boot',
      'Node.js',
      'Express 4',
      'Raw UDP & TCP Sockets',
      'Custom Binary Framing',
      'REST & Serverless APIs',
      'Sliding-Window Rate Limiting'
    ]
  },
  {
    number: '02',
    area: 'Databases, Auth & Security',
    focus: 'Relational modeling, RLS policies, OAuth, and applied cryptography',
    items: [
      'PostgreSQL',
      'Supabase Postgres (RLS)',
      'Supabase Auth (Google OAuth PKCE)',
      'X25519 ECDH',
      'HKDF-SHA256',
      'AES-256-GCM (AAD)',
      'SHA-256 Integrity Verification'
    ]
  },
  {
    number: '03',
    area: 'Frontend & Desktop UI',
    focus: 'Typed React applications, responsive CSS, and JavaFX desktop interfaces',
    items: [
      'React 19',
      'TypeScript',
      'Tailwind CSS v4',
      'Vite 8',
      'JavaFX 21 & AtlantaFX',
      'HTML5 & CSS3 (Flexbox & Grid)',
      'Vanilla JavaScript (ES6)',
      'Motion & GSAP'
    ]
  },
  {
    number: '04',
    area: 'Algorithms, Testing & Tooling',
    focus: 'Code analysis, concurrency control, automated testing, and deployment',
    items: [
      'Winnowing & k-Gram Fingerprinting',
      'Java Source Tokenization',
      'Concurrency & Backpressure',
      'JUnit 5',
      'Maven',
      'Groq API Integration',
      'Git, GitHub & Vercel'
    ]
  }
]

export const HERO_LETTER: NonNullable<EliasProps['letter']> = {
  eyebrow: 'Notes from my developer journey',
  greeting: 'A note to my future self,',
  stamp: 'Keep building',
  postmark: 'In progress',
  seal: 'V',
  sealing: 'Saved for the next build',
  messages: [
    'Build strong backend fundamentals before moving to the next technology.',
    'Write code that is understandable, testable and maintainable.',
    'Keep learning Java, Spring Boot, databases and system design by building real projects.',
    'Turn every project into an opportunity to improve engineering judgement.'
  ],
  counter: 'Note'
}

export const HERO_SOCIALS: NonNullable<EliasProps['socialLinks']> = [
  { label: 'GitHub', href: GITHUB_PROFILE_URL },
  { label: 'LinkedIn', href: 'https://www.linkedin.com' },
  { label: 'Email', href: `mailto:${PORTFOLIO_EMAIL}` }
]
