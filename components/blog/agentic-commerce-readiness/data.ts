// Agentic Commerce Readiness Index Schweiz, measured on 7 December 2026 (article: content/blog/de-ch/agentic-commerce-readiness-index-schweiz.de-ch.mdx).
// Shop selection and revenue: Carpathia Top 50 B2C 2026. Scores per criterion; `s` is the total of 100.

export type CriterionKey = 'access' | 'ssr' | 'schema' | 'img' | 'home' | 'llms' | 'sitemap' | 'api'

export type RatedShop = {
  /** Domain */
  d: string
  /** Name */
  n: string
  /** Carpathia revenue rank */
  cr: number
  /** Estimated online revenue 2025, CHF million */
  rev: number
  /** Total index score of 100 */
  s: number
  /** Number of images in the Product schema */
  im: number
  /** Kind of agent interface, e.g. 'MCP' or 'UCP' */
  api_k: string
  note: string
} & Record<CriterionKey, number>

export type UnratedShop = { d: string; n: string; cr: number; rev: number; s: null; note: string }

export type Criterion = { k: CriterionKey; n: string; w: number; color: string; d: string }

export const ratedShops: RatedShop[] = [
  { d: "galaxus.ch", n: "Galaxus", cr: 1, rev: 2300, s: 95, access: 20, ssr: 15, schema: 20, img: 10, home: 10, llms: 10, sitemap: 5, api: 5, im: 4, api_k: "MCP", note: "" },
  { d: "mediamarkt.ch", n: "MediaMarkt", cr: 18, rev: 162, s: 95, access: 20, ssr: 15, schema: 20, img: 15, home: 10, llms: 10, sitemap: 5, api: 0, im: 9, api_k: "", note: "" },
  { d: "digitec.ch", n: "Digitec", cr: 3, rev: 1050, s: 90, access: 20, ssr: 15, schema: 20, img: 10, home: 10, llms: 10, sitemap: 5, api: 0, im: 4, api_k: "", note: "" },
  { d: "brack.ch", n: "Brack", cr: 7, rev: 581, s: 90, access: 20, ssr: 15, schema: 20, img: 15, home: 5, llms: 10, sitemap: 5, api: 0, im: 12, api_k: "", note: "" },
  { d: "ikea.com/ch", n: "IKEA", cr: 12, rev: 348, s: 90, access: 20, ssr: 15, schema: 20, img: 15, home: 10, llms: 0, sitemap: 5, api: 5, im: 7, api_k: "UCP", note: "" },
  { d: "ch.shein.com", n: "Shein", cr: 13, rev: 290, s: 87, access: 20, ssr: 15, schema: 17, img: 10, home: 10, llms: 10, sitemap: 5, api: 0, im: 4, api_k: "", note: "MerchantReturnPolicy erst nach JavaScript" },
  { d: "interdiscount.ch", n: "Interdiscount", cr: 14, rev: 252, s: 85, access: 20, ssr: 15, schema: 20, img: 15, home: 10, llms: 0, sitemap: 5, api: 0, im: 9, api_k: "", note: "" },
  { d: "aboutyou.ch", n: "About You", cr: 24, rev: 105, s: 85, access: 20, ssr: 15, schema: 20, img: 15, home: 10, llms: 0, sitemap: 5, api: 0, im: 8, api_k: "", note: "" },
  { d: "ifolor.ch", n: "ifolor", cr: 37, rev: 68, s: 85, access: 20, ssr: 15, schema: 20, img: 10, home: 5, llms: 10, sitemap: 5, api: 0, im: 5, api_k: "", note: "" },
  { d: "conrad.ch", n: "Conrad", cr: 33, rev: 78, s: 80, access: 20, ssr: 15, schema: 20, img: 10, home: 10, llms: 0, sitemap: 5, api: 0, im: 4, api_k: "", note: "" },
  { d: "laredoute.ch", n: "La Redoute", cr: 35, rev: 70, s: 80, access: 20, ssr: 15, schema: 20, img: 15, home: 5, llms: 0, sitemap: 5, api: 0, im: 60, api_k: "", note: "" },
  { d: "ideoon.ch", n: "ideoon", cr: 48, rev: 54, s: 80, access: 20, ssr: 15, schema: 20, img: 15, home: 5, llms: 0, sitemap: 5, api: 0, im: 8, api_k: "", note: "" },
  { d: "pfister.ch", n: "Pfister", cr: 49, rev: 52, s: 80, access: 20, ssr: 15, schema: 20, img: 15, home: 5, llms: 0, sitemap: 5, api: 0, im: 17, api_k: "", note: "" },
  { d: "douglas.ch", n: "Douglas", cr: 45, rev: 55, s: 79, access: 20, ssr: 15, schema: 17, img: 2, home: 10, llms: 10, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "hornbach.ch", n: "Hornbach", cr: 27, rev: 90, s: 77, access: 20, ssr: 15, schema: 20, img: 2, home: 10, llms: 0, sitemap: 5, api: 5, im: 1, api_k: "UCP", note: "UCP-Manifest unter /.well-known/ucp mit Katalog-Lookup (Version 2026-08-25)" },
  { d: "qoqa.ch", n: "QoQa", cr: 16, rev: 167, s: 74, access: 20, ssr: 15, schema: 12, img: 2, home: 10, llms: 10, sitemap: 5, api: 0, im: 1, api_k: "", note: "Startseite ohne Text im HTML, Angebotsseiten serverseitig; AggregateOffer ohne Währung" },
  { d: "apfelkiste.ch", n: "Apfelkiste", cr: 26, rev: 98, s: 74, access: 20, ssr: 15, schema: 17, img: 2, home: 5, llms: 10, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "exlibris.ch", n: "Ex Libris", cr: 21, rev: 115, s: 72, access: 20, ssr: 15, schema: 20, img: 2, home: 0, llms: 10, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "fust.ch", n: "Fust", cr: 24, rev: 105, s: 72, access: 20, ssr: 15, schema: 20, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "zooplus.ch", n: "zooplus", cr: 30, rev: 85, s: 72, access: 20, ssr: 15, schema: 20, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "Mit MemberProgram-Schema (Treueprogramm) maschinenlesbar" },
  { d: "jumbo.ch", n: "Jumbo", cr: 39, rev: 64, s: 72, access: 20, ssr: 15, schema: 20, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "Erster Aufruf mit HTTP 403 (Bot-Prüfung), danach geladen" },
  { d: "zalando.ch", n: "Zalando", cr: 2, rev: 1820, s: 70, access: 20, ssr: 15, schema: 20, img: 15, home: 0, llms: 0, sitemap: 0, api: 0, im: 7, api_k: "", note: "" },
  { d: "manor.ch", n: "Manor", cr: 27, rev: 90, s: 70, access: 20, ssr: 15, schema: 20, img: 5, home: 5, llms: 0, sitemap: 5, api: 0, im: 2, api_k: "", note: "" },
  { d: "hm.com/ch", n: "H&M", cr: 19, rev: 160, s: 69, access: 20, ssr: 15, schema: 17, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "decathlon.ch", n: "Decathlon", cr: 30, rev: 85, s: 69, access: 20, ssr: 15, schema: 17, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "ochsnersport.ch", n: "Ochsner Sport", cr: 34, rev: 75, s: 69, access: 20, ssr: 15, schema: 17, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "baby-walz.ch", n: "baby-walz", cr: 45, rev: 55, s: 69, access: 20, ssr: 15, schema: 17, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "notino.ch", n: "Notino", cr: 50, rev: 50, s: 67, access: 20, ssr: 15, schema: 20, img: 2, home: 5, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "apple.com/chde", n: "Apple", cr: 15, rev: 180, s: 64, access: 20, ssr: 15, schema: 17, img: 2, home: 5, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "conforama.ch", n: "Conforama", cr: 40, rev: 62, s: 64, access: 20, ssr: 15, schema: 17, img: 2, home: 5, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "orellfuessli.ch", n: "Orell Füssli", cr: 29, rev: 87, s: 62, access: 20, ssr: 15, schema: 20, img: 2, home: 0, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "lehner-versand.ch", n: "Lehner Versand", cr: 38, rev: 66, s: 62, access: 20, ssr: 15, schema: 20, img: 2, home: 0, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "ackermann.ch", n: "Ackermann", cr: 44, rev: 57, s: 61, access: 20, ssr: 15, schema: 11, img: 5, home: 10, llms: 0, sitemap: 0, api: 0, im: 2, api_k: "", note: "Product-Schema ohne Offer: Preis und Verfügbarkeit fehlen in den strukturierten Daten" },
  { d: "ottos.ch", n: "Otto's", cr: 21, rev: 115, s: 60, access: 20, ssr: 15, schema: 13, img: 2, home: 5, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "landi.ch", n: "Landi", cr: 41, rev: 60, s: 58, access: 20, ssr: 15, schema: 13, img: 5, home: 0, llms: 0, sitemap: 5, api: 0, im: 3, api_k: "", note: "Product-Schema ohne Verfügbarkeit und GTIN; keine Shop-Identität auf der Startseite" },
  { d: "nettoshop.ch", n: "Nettoshop", cr: 21, rev: 115, s: 57, access: 20, ssr: 0, schema: 20, img: 2, home: 10, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "Erster Aufruf mit HTTP 403 (Bot-Prüfung), danach geladen; Produktdaten als JSON-LD vorhanden, Seitentext erst nach JavaScript" },
  { d: "bonprix.ch", n: "bonprix", cr: 30, rev: 85, s: 57, access: 20, ssr: 15, schema: 17, img: 0, home: 0, llms: 0, sitemap: 5, api: 0, im: 0, api_k: "", note: "Produktdaten als Microdata statt JSON-LD; kein Produktbild im Markup, nur og:image" },
  { d: "globus.ch", n: "Globus", cr: 45, rev: 55, s: 55, access: 16, ssr: 15, schema: 17, img: 2, home: 0, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "Sperrt Trainings-Crawler, lässt Such- und Nutzer-Agenten zu" },
  { d: "nespresso.com/ch", n: "Nespresso", cr: 10, rev: 360, s: 49, access: 20, ssr: 8, schema: 10, img: 1, home: 5, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "" },
  { d: "aliexpress.com", n: "AliExpress", cr: 10, rev: 360, s: 45, access: 16, ssr: 8, schema: 8.5, img: 2.5, home: 5, llms: 0, sitemap: 5, api: 0, im: 3, api_k: "", note: "Trainings-Crawler (GPTBot, ClaudeBot, Google-Extended) gesperrt, Such- und Nutzer-Agenten erlaubt; Product-Schema erst nach JavaScript" },
  { d: "migros.ch", n: "Migros", cr: 9, rev: 362, s: 36, access: 20, ssr: 0, schema: 10, img: 1, home: 0, llms: 0, sitemap: 5, api: 0, im: 1, api_k: "", note: "Reine Client-App: ausgeliefertes HTML ohne Text; Product-Schema erst nach JavaScript" },
  { d: "temu.com/ch", n: "Temu", cr: 4, rev: 1000, s: 35, access: 20, ssr: 0, schema: 0, img: 0, home: 10, llms: 0, sitemap: 5, api: 0, im: 0, api_k: "", note: "Ausgeliefertes HTML ohne Inhalt (300 Zeichen); Produktseite leitet im Mess-Browser auf Login-Seite um" },
  { d: "ricardo.ch", n: "Ricardo", cr: 6, rev: 880, s: 35, access: 20, ssr: 0, schema: 0, img: 0, home: 10, llms: 0, sitemap: 5, api: 0, im: 0, api_k: "", note: "Artikelseite liefert HTTP 429 und Cloudflare-Challenge ('Nur einen Moment…')" },
  { d: "bestsecret.ch", n: "BestSecret", cr: 17, rev: 165, s: 20, access: 20, ssr: 0, schema: 0, img: 0, home: 0, llms: 0, sitemap: 0, api: 0, im: 0, api_k: "", note: "Members-only: Sortiment nur nach Login sichtbar, für Agenten geschlossen" },
]

export const unratedShops: UnratedShop[] = [
  { d: "amazon.de", n: "Amazon.de", cr: 5, rev: 950, s: null, note: "Seite im Mess-Browser aus Sicherheitsgründen gesperrt" },
  { d: "coop.ch", n: "Coop", cr: 8, rev: 375, s: null, note: "HTTP 403 auch für den Mess-Browser (Bot-Schutz), leere Seite" },
  { d: "amazon.fr", n: "Amazon.fr", cr: 20, rev: 118, s: null, note: "Seite im Mess-Browser aus Sicherheitsgründen gesperrt" },
  { d: "deindeal.ch", n: "DeinDeal", cr: 35, rev: 70, s: null, note: "Shop pausiert: Startseite kündigt «DeinDeal 2.0» ab 1. März 2027 an" },
  { d: "ch.iqos.com", n: "IQOS", cr: 41, rev: 60, s: null, note: "Altersverifikation vor dem Shop (Tabak- und Nikotinprodukte); gesetzlich bedingt, deshalb nicht bewertet" },
  { d: "amazon.it", n: "Amazon.it", cr: 43, rev: 58, s: null, note: "Seite im Mess-Browser aus Sicherheitsgründen gesperrt" },
]

export const criteria: Criterion[] = [
  { k: 'access', n: 'KI-Agenten-Zugang', w: 20, color: '#7BE89F', d: 'robots.txt erlaubt Such- und Nutzer-Agenten (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot je 4 Punkte) und Trainings-Crawler (GPTBot, ClaudeBot, Google-Extended, zusammen 4).' },
  { k: 'ssr', n: 'Lesbar ohne JavaScript', w: 15, color: '#4FD3A6', d: 'Die Produktseite liefert im rohen HTML mindestens 2000 Zeichen Text (15 Punkte) oder 500 bis 2000 (8). Challenge, Login-Wall oder leeres HTML zählen als 0.' },
  { k: 'schema', n: 'Produktdaten', w: 20, color: '#2BB7A9', d: 'Product (8), Offer mit Preis und Währung (5), Verfügbarkeit (4), GTIN oder MPN (3) als Schema.org-Daten. Nur nach JavaScript sichtbar: halbe Punkte.' },
  { k: 'img', n: 'Produktbilder', w: 15, color: '#F5C76B', d: 'Bilder im Product-Schema: 6 und mehr (Hero plus 5 weitere, wie Google empfiehlt) 15 Punkte, 4 bis 5 ergeben 10, 2 bis 3 ergeben 5, ein Bild 2.' },
  { k: 'home', n: 'Shop-Identität', w: 10, color: '#0E9CB0', d: 'Startseite mit Organization- oder OnlineStore-Schema (5) und WebSite- oder SearchAction-Schema (5).' },
  { k: 'llms', n: 'llms.txt', w: 10, color: '#3F7FD0', d: 'Eine Textdatei unter /llms.txt, die Agenten Sortiment, Bedingungen und Struktur des Shops erklärt.' },
  { k: 'sitemap', n: 'Sitemap', w: 5, color: '#6D6AE0', d: 'Sitemap in der robots.txt angegeben oder unter /sitemap.xml erreichbar.' },
  { k: 'api', n: 'Agenten-Schnittstelle', w: 5, color: '#A78BFA', d: 'Öffentliche Schnittstelle für Agenten: MCP-Server oder UCP-Manifest unter /.well-known/ucp.' },
]

/** Score from which a shop counts as ready for shopping agents */
export const READY_SCORE = 80

/** Index position; shops with the same score share a position (ties broken by Carpathia rank for ordering) */
export const rankedShops: (RatedShop & { pos: number })[] = (() => {
  const sorted = [...ratedShops].sort((a, b) => b.s - a.s || a.cr - b.cr)
  const result: (RatedShop & { pos: number })[] = []
  sorted.forEach((shop, i) => {
    const pos = i > 0 && sorted[i - 1].s === shop.s ? result[i - 1].pos : i + 1
    result.push({ ...shop, pos })
  })
  return result
})()

export const averageScore = Math.round(ratedShops.reduce((sum, shop) => sum + shop.s, 0) / ratedShops.length)
