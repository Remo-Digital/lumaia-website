// UI copy for the Agentic Commerce Readiness Index components, German and English.
import type { CriterionKey } from './data'

export type Lang = 'de' | 'en'

type Copy = {
  numberLocale: string
  decimal: string
  criteria: Record<CriterionKey, { n: string; d: string }>
  legend: string
  search: string
  sort: string
  sortScore: string
  sortRevenue: string
  sortImages: string
  ranking: string
  noResult: string
  ofPoints: (score: number) => string
  of: string
  revenue: (rev: string) => string
  notes: {
    noContent: string
    llms: string
    api: (kind: string) => string
    images: (count: number) => string
  }
  unrated: (count: number, total: number) => string
  points: string
  figures: { average: (total: number) => string; oneImage: string; llms: string; api: string }
  imageBins: [string, string, string, string, string]
  imageCaption: (total: number) => string
  imageTypes: { title: string; text: string }[]
  /** Shop notes by domain (English only; German notes live in data.ts) */
  shopNotes?: Record<string, string>
}

export const copy: Record<Lang, Copy> = {
  de: {
    numberLocale: 'de-CH',
    decimal: ',',
    criteria: {
      access: { n: 'KI-Agenten-Zugang', d: 'robots.txt erlaubt Such- und Nutzer-Agenten (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot je 4 Punkte) und Trainings-Crawler (GPTBot, ClaudeBot, Google-Extended, zusammen 4).' },
      ssr: { n: 'Lesbar ohne JavaScript', d: 'Die Produktseite liefert im rohen HTML mindestens 2000 Zeichen Text (15 Punkte) oder 500 bis 2000 (8). Challenge, Login-Wall oder leeres HTML zählen als 0.' },
      schema: { n: 'Produktdaten', d: 'Product (8), Offer mit Preis und Währung (5), Verfügbarkeit (4), GTIN oder MPN (3) als Schema.org-Daten. Nur nach JavaScript sichtbar: halbe Punkte.' },
      img: { n: 'Produktbilder', d: 'Bilder im Product-Schema: 6 und mehr (Hero plus 5 weitere, wie Google empfiehlt) 15 Punkte, 4 bis 5 ergeben 10, 2 bis 3 ergeben 5, ein Bild 2.' },
      home: { n: 'Shop-Identität', d: 'Startseite mit Organization- oder OnlineStore-Schema (5) und WebSite- oder SearchAction-Schema (5).' },
      llms: { n: 'llms.txt', d: 'Eine Textdatei unter /llms.txt, die Agenten Sortiment, Bedingungen und Struktur des Shops erklärt.' },
      sitemap: { n: 'Sitemap', d: 'Sitemap in der robots.txt angegeben oder unter /sitemap.xml erreichbar.' },
      api: { n: 'Agenten-Schnittstelle', d: 'Öffentliche Schnittstelle für Agenten: MCP-Server oder UCP-Manifest unter /.well-known/ucp.' },
    },
    legend: 'Legende der Prüfpunkte',
    search: 'Shop suchen',
    sort: 'Sortierung',
    sortScore: 'Nach Index-Punkten',
    sortRevenue: 'Nach Carpathia-Umsatzrang',
    sortImages: 'Nach Produktbildern',
    ranking: 'Ranking',
    noResult: 'Kein Shop gefunden.',
    ofPoints: (score) => `${score} von 100 Punkten`,
    of: 'von',
    revenue: (rev) => `CHF ${rev} Mio.`,
    notes: {
      noContent: 'Kaum Inhalt im ausgelieferten HTML',
      llms: 'llms.txt vorhanden',
      api: (kind) => `${kind}-Schnittstelle für Agenten`,
      images: (count) => `${count} ${count === 1 ? 'Produktbild' : 'Produktbilder'} in den strukturierten Daten`,
    },
    unrated: (count, total) => `Nicht bewertet (${count} von ${total})`,
    points: 'Punkte',
    figures: {
      average: (total) => `Durchschnitt der ${total} messbaren Shops, von 100 Punkten`,
      oneImage: 'zeigen Agenten höchstens ein Produktbild in den Produktdaten',
      llms: 'haben eine llms.txt, die Agenten den Shop erklärt',
      api: 'bieten eine Agenten-Schnittstelle (MCP oder UCP)',
    },
    imageBins: ['0 Bilder', '1 Bild', '2–3 Bilder', '4–5 Bilder', '6 und mehr'],
    imageCaption: (total) => `Anzahl Bilder im Product-Schema der gemessenen Produktseite, ${total} Shops`,
    imageTypes: [
      { title: 'Hero-Shot', text: 'Das ganze Produkt auf hellem, neutralem Grund, füllt 75 bis 90 Prozent des Bildes.' },
      { title: 'Close-Up', text: 'Material, Textur, Nähte, Anschlüsse oder Lieferumfang im Detail.' },
      { title: 'Lifestyle', text: 'Das Produkt im Einsatz oder im Raum, damit Agenten den Kontext verstehen.' },
      { title: 'Micro-Rotation', text: 'Mehrere Blickwinkel in kleinen Schritten, etwa seitlich, Dreiviertel und hinten.' },
    ],
  },
  en: {
    numberLocale: 'en-US',
    decimal: '.',
    criteria: {
      access: { n: 'AI agent access', d: 'robots.txt allows search and user agents (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot, 4 points each) and training crawlers (GPTBot, ClaudeBot, Google-Extended, 4 together).' },
      ssr: { n: 'Readable without JavaScript', d: 'The raw HTML of the product page contains at least 2,000 characters of text (15 points) or 500 to 2,000 (8). A challenge, login wall or empty HTML counts as 0.' },
      schema: { n: 'Product data', d: 'Product (8), Offer with price and currency (5), availability (4), GTIN or MPN (3) as Schema.org data. Visible only after JavaScript: half points.' },
      img: { n: 'Product images', d: 'Images in the Product schema: 6 or more (hero plus 5 more, as Google recommends) 15 points, 4 to 5 give 10, 2 to 3 give 5, one image 2.' },
      home: { n: 'Shop identity', d: 'Homepage with Organization or OnlineStore schema (5) and WebSite or SearchAction schema (5).' },
      llms: { n: 'llms.txt', d: 'A text file at /llms.txt that explains the range, terms and structure of the shop to agents.' },
      sitemap: { n: 'Sitemap', d: 'Sitemap listed in robots.txt or available at /sitemap.xml.' },
      api: { n: 'Agent interface', d: 'Public interface for agents: an MCP server or a UCP manifest at /.well-known/ucp.' },
    },
    legend: 'Legend of the criteria',
    search: 'Search shop',
    sort: 'Sort order',
    sortScore: 'By index score',
    sortRevenue: 'By Carpathia revenue rank',
    sortImages: 'By product images',
    ranking: 'Ranking',
    noResult: 'No shop found.',
    ofPoints: (score) => `${score} of 100 points`,
    of: 'of',
    revenue: (rev) => `CHF ${rev}m`,
    notes: {
      noContent: 'Hardly any content in the delivered HTML',
      llms: 'llms.txt available',
      api: (kind) => `${kind} interface for agents`,
      images: (count) => `${count} product ${count === 1 ? 'image' : 'images'} in the structured data`,
    },
    unrated: (count, total) => `Not rated (${count} of ${total})`,
    points: 'points',
    figures: {
      average: (total) => `average of the ${total} measurable shops, out of 100 points`,
      oneImage: 'show agents at most one product image in their product data',
      llms: 'have an llms.txt that explains the shop to agents',
      api: 'offer an agent interface (MCP or UCP)',
    },
    imageBins: ['0 images', '1 image', '2–3 images', '4–5 images', '6 or more'],
    imageCaption: (total) => `Number of images in the Product schema of the measured product page, ${total} shops`,
    imageTypes: [
      { title: 'Hero shot', text: 'The whole product on a light, neutral background, filling 75 to 90 percent of the image.' },
      { title: 'Close-up', text: 'Material, texture, seams, connectors or what is in the box, in detail.' },
      { title: 'Lifestyle', text: 'The product in use or in a room, so agents understand the context.' },
      { title: 'Micro-rotation', text: 'Several angles in small steps, for example side, three-quarter and back.' },
    ],
    shopNotes: {
      'ch.shein.com': 'MerchantReturnPolicy only after JavaScript',
      'hornbach.ch': 'UCP manifest at /.well-known/ucp with catalog lookup (version 2026-08-25)',
      'qoqa.ch': 'Homepage without text in the HTML, offer pages rendered on the server; AggregateOffer without currency',
      'zooplus.ch': 'Loyalty programme machine-readable through MemberProgram schema',
      'jumbo.ch': 'First request returned HTTP 403 (bot check), loaded afterwards',
      'ackermann.ch': 'Product schema without Offer: price and availability are missing from the structured data',
      'landi.ch': 'Product schema without availability and GTIN; no shop identity on the homepage',
      'nettoshop.ch': 'First request returned HTTP 403 (bot check), loaded afterwards; product data available as JSON-LD, page text only after JavaScript',
      'bonprix.ch': 'Product data as Microdata instead of JSON-LD; no product image in the markup, only og:image',
      'globus.ch': 'Blocks training crawlers, allows search and user agents',
      'aliexpress.com': 'Training crawlers (GPTBot, ClaudeBot, Google-Extended) blocked, search and user agents allowed; Product schema only after JavaScript',
      'migros.ch': 'Pure client-side app: delivered HTML without text; Product schema only after JavaScript',
      'temu.com/ch': 'Delivered HTML without content (300 characters); product page redirects to a login page in the measurement browser',
      'ricardo.ch': "Item page returns HTTP 429 and a Cloudflare challenge ('Just a moment…')",
      'bestsecret.ch': 'Members only: the range is visible only after login, closed to agents',
      'amazon.de': 'Site blocked in the measurement browser for security reasons',
      'coop.ch': 'HTTP 403 even for the measurement browser (bot protection), empty page',
      'amazon.fr': 'Site blocked in the measurement browser for security reasons',
      'deindeal.ch': 'Shop paused: the homepage announces "DeinDeal 2.0" from 1 March 2027',
      'ch.iqos.com': 'Age verification before the shop (tobacco and nicotine products); required by law, therefore not rated',
      'amazon.it': 'Site blocked in the measurement browser for security reasons',
    },
  },
}

/** Shop note in the given language */
export const shopNote = (lang: Lang, shop: { d: string; note: string }) =>
  lang === 'en' ? copy.en.shopNotes?.[shop.d] ?? '' : shop.note

/** Number with one decimal at most, e.g. 8.5 → '8,5' (de) or '8.5' (en) */
export const formatScore = (lang: Lang, value: number) => String(Math.round(value * 10) / 10).replace('.', copy[lang].decimal)
