export const CATEGORIES = ['AI', 'Security', 'Crypto', 'Networking', 'Web'] as const;

export type Category = (typeof CATEGORIES)[number];
export type FilterId = 'All' | Category;

export interface Project {
  slug: string;
  title: string;
  categories: Category[];
  stack: string[];
  summary: string;
  description: string;
  liveUrl: string;
  sourceUrl: string;
  thumbnail: string;
  created: string;
}

export const FILTERS: FilterId[] = ['All', 'AI', 'Security', 'Crypto', 'Networking', 'Web'];

export const projects: Project[] = [
  {
    slug: 'solana-tx-reconciler',
    title: 'Solana Transaction Reconciler',
    categories: ['Crypto', 'Web'],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'axe-core', 'Solana JSON-RPC'],
    summary: 'Read-only Solana mainnet transaction reconciler: paste a signature and optional expected balance changes to inspect exact per-account SOL and SPL token deltas, network fees, conservation checks, shareable links and JSON export.',
    description:
      'The app reads finalised Solana mainnet transactions directly from a keyless public RPC (PublicNode, with fallback to the mainnet-beta endpoint) and computes per-account SOL deltas in lamports and SPL token deltas in raw token units using BigInt so decimal checks never drift. For every transaction it separates the fee payer network fee from transfer amounts, checks that the sum of SOL deltas plus the fee equals zero, handles newly created or closed token accounts, and reports on-chain errors on failed transactions. Optional expected balance changes can be added per account and asset to flag exact matches or mismatches with exact differences, encoded into a shareable URL and exported as a JSON report. There is no wallet connection, no signing and no private key, and it is informational rather than financial advice. 28 Vitest tests run against four real saved mainnet transactions and a multi-token swap, axe-core passes in 5 app states in jsdom, and a separate axe run on the deployed site found no violations in 9 states including a 375 px screen.',
    liveUrl: 'https://solana-tx-reconciler.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/solana-tx-reconciler',
    thumbnail: 'solana-tx-reconciler.webp',
    created: '2026-12',
  },
  {
    slug: 'cyber-essentials-readiness',
    title: 'Cyber Essentials Readiness Checker',
    categories: ['Security'],
    stack: ['React', 'TypeScript', 'Vite', 'GOV.UK Frontend', 'Vitest', 'axe-core'],
    summary: 'Answer 32 questions on the five NCSC Cyber Essentials controls and get a gap report ordered by priority, in plain English, with the quoted requirement and a fix for each gap, downloadable as Markdown.',
    description:
      'The questions are based on the NCSC document Cyber Essentials: Requirements for IT Infrastructure v3.3, linked from the NCSC Cyber Essentials overview. Each question rewords one requirement in plain English, and the requirement itself is quoted from the document and shown with each gap, so nothing is invented. Each question is answered Yes, Partly, No, Not sure or Not applicable; Yes scores 1, Partly half, and Not applicable is left out. Gaps are ordered by priority: high for a must requirement answered No, medium for a must answered Partly or Not sure or a recommended measure answered No, and low for the rest. The report can be downloaded, copied or viewed as Markdown. Everything runs in the browser, with no server and no requests to other sites, and answers are saved only in the browser. 45 Vitest tests cover the scoring, priorities, export and interface, axe-core passes in 4 app states in jsdom, and a separate axe run on the deployed site found no violations in 10 states. It is a self-check, not an official assessment.',
    liveUrl: 'https://cyber-essentials-readiness.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/cyber-essentials-readiness',
    thumbnail: 'cyber-essentials-readiness.webp',
    created: '2026-12',
  },
  {
    slug: 'email-spoofing-checker',
    title: 'Email Spoofing Checker',
    categories: ['Security', 'Networking'],
    stack: ['React', 'TypeScript', 'Vite', 'GOV.UK Frontend', 'Vitest', 'axe-core', 'Cloudflare DNS-over-HTTPS'],
    summary: 'Check whether a domain is protected against email spoofing: reads its SPF, DMARC and DKIM records from DNS, validates them and gives a score with plain-English fixes based on NCSC anti-spoofing guidance.',
    description:
      'The app reads TXT records for SPF (at the domain), DMARC (at _dmarc) and, when a selector is given, DKIM (at selector._domainkey) through Cloudflare DNS-over-HTTPS, which needs no key and allows cross-origin requests from the browser, plus MX records to spot domains that do not receive mail. SPF is checked for a single valid record, syntax, the all qualifier and the 10 DNS lookup limit, counted by following include and redirect; DMARC for p, sp, pct, rua, adkim and aspf; DKIM for a published key, its type, a revoked key and the estimated key size. Points per record are scaled to 100 and turned into a letter from A to F, with findings labelled Good, Needs attention, Problem or Information and fixes written in plain English. DNS errors show an error with Try again instead of a result built from missing data. 162 Vitest tests run against real saved Cloudflare answers, axe-core passes in 8 app states in jsdom, and a separate axe run on the deployed site found no violations in 14 states. It is an independent project, not an NCSC service.',
    liveUrl: 'https://email-spoofing-checker.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/email-spoofing-checker',
    thumbnail: 'email-spoofing-checker.webp',
    created: '2026-12',
  },
  {
    slug: 'uk-isp-network-explorer',
    title: 'UK ISP Network Explorer',
    categories: ['Networking', 'Web'],
    stack: ['React', 'TypeScript', 'Vite', 'GOV.UK Frontend', 'Vitest', 'axe-core', 'RIPEstat Data API'],
    summary: 'How BT, Virgin Media, Sky and Vodafone UK connect to the internet: announced IPv4 and IPv6 prefixes, BGP visibility across RIPE RIS peers and neighbouring networks, live from the RIPEstat Data API, with a comparison view and a plain-English guide to ASNs and BGP.',
    description:
      'The app calls four RIPEstat data calls straight from the browser (as-overview, routing-status, announced-prefixes and asn-neighbours) after checking that the API allows cross-origin requests, so it needs no server. Each AS number was verified against RIPEstat before being added. Every figure is what the API returned, labelled with its data time, and nothing is hardcoded. Each section loads on its own with a timeout and cancellation. If RIPEstat fails, that section falls back to a saved copy of real data with a clear "Saved copy" label, the date and the reason, and a Try again button re-asks only for what is not live. A comparison table sets the four providers side by side, and an explainer covers autonomous systems, prefixes, BGP, visibility and upstream and downstream neighbours in plain English. 106 Vitest tests run against real saved RIPEstat answers, axe-core passes in 12 app states, and a separate axe run on the deployed site found no violations in 16 states, including simulated outages and a 375 px screen.',
    liveUrl: 'https://uk-isp-network-explorer.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/uk-isp-network-explorer',
    thumbnail: 'uk-isp-network-explorer.webp',
    created: '2026-12',
  },
  {
    slug: 'uk-working-days',
    title: 'UK Working Days Counter',
    categories: ['Web'],
    stack: ['React', 'TypeScript', 'Vite', 'GOV.UK Frontend', 'Vitest', 'axe-core', 'GOV.UK Bank Holidays API'],
    summary: 'Count the working days between two dates, or find the date a number of working days after a start date, leaving out weekends and the bank holidays of England and Wales, Scotland or Northern Ireland, with the excluded holidays listed.',
    description:
      'The app reads the official GOV.UK bank holidays data straight from the browser and falls back to a bundled copy, with a visible "data as of" note and a retry button, if GOV.UK is slow, unreachable or sends something unexpected. Dates are plain integers converted with civil-date arithmetic and never a JavaScript Date, so the viewer\'s time zone cannot move an answer by a day, and a test runs the same cases in seven time zones. Both ends of a range can be counted or left out, substitute holidays such as Boxing Day on Monday 28 December 2026 are handled, and dates outside the data show a clear warning instead of a silently wrong number. The interface follows GOV.UK Design System patterns (date input, radios with conditional reveal, error summary, summary list) with WCAG 2.1 AA as the goal. 173 Vitest tests cover the date logic, validation, failure handling and the interface, axe-core passes in 13 app states, and a separate axe run on the deployed page found no violations in 16 states. It is an independent project, not a GOV.UK service.',
    liveUrl: 'https://uk-working-days-five.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/uk-working-days',
    thumbnail: 'uk-working-days.webp',
    created: '2026-12',
  },
  {
    slug: 'uk-wildlife-records',
    title: 'UK Wildlife Records',
    categories: ['Web'],
    stack: ['React', 'TypeScript', 'Vite', 'Leaflet', 'Vitest', 'axe-core', 'GBIF API'],
    summary: 'Search any species by common or scientific name and see where it has been recorded in the UK, on an accessible map and list, with the date, dataset, record type and licence of every record.',
    description:
      'The app reads the keyless GBIF API straight from the browser. A search runs a common-name lookup, a scientific-name match and a full-text search of UK records together, then ranks every candidate by its number of UK records in one faceted request, so "robin" finds the European Robin and "hedgehog" the West European Hedgehog. Records (country GB, with coordinates, 100 per request, up to 500) appear on a Leaflet map with OpenStreetMap tiles, or in a list view that is a full alternative to the map, each with its date, dataset, type of record and licence, and a link to the record on gbif.org. The page says clearly that a record is not proof the species is there today. Every request has a timeout and is cancelled when it is replaced, so loading, empty, error and retry states are explicit, and a failed "load more" keeps the records already shown. 83 Vitest tests run against mocked GBIF responses, axe-core passes in 12 app states, and a separate axe run on the deployed page found no violations in 12 states.',
    liveUrl: 'https://uk-wildlife-records.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/uk-wildlife-records',
    thumbnail: 'uk-wildlife-records.webp',
    created: '2026-12',
  },
  {
    slug: 'uk-flood-alerts',
    title: 'UK Flood Alerts',
    categories: ['Web'],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'axe-core', 'Environment Agency API'],
    summary: 'Live flood warnings for England with their severity, plus river-level stations whose latest reading is compared with the station\'s typical range, with clear states for slow, failing or offline data.',
    description:
      'The dashboard reads the keyless Environment Agency flood-monitoring API straight from the browser and lists every current flood warning and alert for England. Severity is shown as text, an icon shape and a colour, never colour alone, and warnings can be filtered by severity, searched by area or county, or used to find river-level stations nearby. For a station it compares the latest reading with the typical range published by the API and draws the last 24 hours. Every request uses AbortController with a timeout, so loading, empty, error and timeout states are explicit, a failed refresh keeps the previous data on screen, and suspended stations, stale readings and missing typical ranges are shown clearly instead of crashing. 95 Vitest tests run against mocked fetch with real saved API responses, axe-core passes in 13 app states, and a separate axe run on the deployed page found no violations in 11 states. It is not an official warning service and links to GOV.UK check for flooding.',
    liveUrl: 'https://uk-flood-alerts.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/uk-flood-alerts',
    thumbnail: 'uk-flood-alerts.webp',
    created: '2026-12',
  },
  {
    slug: 'pq-readiness-scanner',
    title: 'PQ Readiness Scanner',
    categories: ['Security', 'AI'],
    stack: ['React', 'TypeScript', 'Vite', 'Vitest', 'Gemini'],
    summary: 'Paste code or a public GitHub repo and find RSA, ECDSA, ECDH, P-256, secp256k1, Ed25519, X25519, DH, MD5 and SHA-1, each with a post-quantum replacement and a migration plan.',
    description:
      'Deterministic rules scan pasted code, or a public GitHub repository listed with the anonymous GitHub API and read in the browser, for quantum-vulnerable and weak cryptography in JavaScript, Python, Go, Java, Rust, shell, nginx, OpenSSL and Terraform. Comments are ignored. Each finding shows the file, the line, the algorithm, a risk level that ranks key exchange above signatures, and a replacement: ML-KEM, ML-DSA, SLH-DSA, hybrid X25519 plus ML-KEM, or SHA-256 and up. A short Why now section cites NIST FIPS 203, 204 and 205, NIST IR 8547 and the NSA CNSA 2.0 FAQ. The page always shows a rules-only migration plan. Free Gemini can reorder it from a serverless function, but it only sees rule names, file paths, line numbers and levels, never the code, and its answer is checked against the findings. It is an inventory to review, not an audit.',
    liveUrl: 'https://pq-readiness-scanner.vercel.app',
    sourceUrl: 'https://github.com/ottonielmorais2008-rgb/pq-readiness-scanner',
    thumbnail: 'pq-readiness-scanner.webp',
    created: '2026-12',
  },


];

export const ALL_WORK_URL =
  'https://github.com/ottonielmorais2008-rgb?tab=repositories';

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
