// Visual building blocks for the article "Agentic Commerce Readiness Index Schweiz" (used from MDX).
import type { ReactNode } from 'react'
import { averageScore, criteria, ratedShops, unratedShops } from './data'

export { default as ReadinessRanking } from './ReadinessRanking'

const total = ratedShops.length

/** Key figures below the introduction */
export function KeyFigures() {
  const figures: { value: ReactNode; label: string; tone?: 'good' | 'bad' }[] = [
    { value: <>{averageScore}<small className="ml-1 text-[0.45em] text-white/50">/ 100</small></>, label: `Durchschnitt der ${total} messbaren Shops, von 100 Punkten` },
    { value: <>{ratedShops.filter((s) => s.im <= 1).length}<small className="ml-1 text-[0.45em] text-white/50">/ {total}</small></>, label: 'zeigen Agenten höchstens ein Produktbild in den Produktdaten', tone: 'bad' },
    { value: <>{ratedShops.filter((s) => s.llms > 0).length}<small className="ml-1 text-[0.45em] text-white/50">/ {total}</small></>, label: 'haben eine llms.txt, die Agenten den Shop erklärt', tone: 'good' },
    { value: <>{ratedShops.filter((s) => s.api > 0).length}<small className="ml-1 text-[0.45em] text-white/50">/ {total}</small></>, label: 'bieten eine Agenten-Schnittstelle (MCP oder UCP)' },
  ]
  return (
    <dl className="my-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2">
      {figures.map((f) => (
        <div key={f.label} className="flex flex-col-reverse bg-surface/90 p-6">
          <dt className="mt-2.5 text-sm leading-snug text-white/70">{f.label}</dt>
          <dd className={`whitespace-nowrap font-serif text-4xl font-light leading-none ${f.tone === 'good' ? 'text-accent' : f.tone === 'bad' ? 'text-red-400' : 'text-white'}`}>
            {f.value}
          </dd>
        </div>
      ))}
    </dl>
  )
}

/** Shops that could not be measured, with the reason */
export function UnratedShops() {
  return (
    <div className="my-8 rounded-2xl border border-dashed border-white/15 px-6 py-5">
      <p className="mb-2.5 font-serif text-lg text-white">Nicht bewertet ({unratedShops.length} von {total + unratedShops.length})</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-white/70">
        {[...unratedShops].sort((a, b) => a.cr - b.cr).map((shop) => (
          <li key={shop.d}>
            <strong className="font-semibold text-white">{shop.n}</strong> (Carpathia #{shop.cr}): {shop.note}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Bar chart: how many shops show how many product images in their structured data */
export function ImageDistribution() {
  const bins: [string, (im: number) => boolean, string][] = [
    ['0 Bilder', (im) => im === 0, '#F87171'],
    ['1 Bild', (im) => im === 1, '#F87171'],
    ['2–3 Bilder', (im) => im >= 2 && im <= 3, '#F5C76B'],
    ['4–5 Bilder', (im) => im >= 4 && im <= 5, '#F5C76B'],
    ['6 und mehr', (im) => im >= 6, '#7BE89F'],
  ]
  const counts = bins.map(([, test]) => ratedShops.filter((s) => test(s.im)).length)
  const max = Math.max(...counts)
  return (
    <figure className="my-8">
      <dl className="grid gap-3">
        {bins.map(([label, , color], i) => (
          <div key={label} className="grid grid-cols-[6rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-sm text-white/70">
            <dt>{label}</dt>
            <dd className="contents">
              <span className="block h-[22px] rounded-md" style={{ width: `${(counts[i] / max) * 100}%`, background: color }} aria-hidden="true" />
              <b className="text-right font-serif font-normal text-white">{counts[i]}</b>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-sm text-white/50">Anzahl Bilder im Product-Schema der gemessenen Produktseite, {total} Shops</figcaption>
    </figure>
  )
}

const gradientDefs = (
  <defs>
    <linearGradient id="ari-grad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#7BE89F" />
      <stop offset="1" stopColor="#0E9CB0" />
    </linearGradient>
  </defs>
)

const frame = <rect x="1" y="1" width="158" height="94" rx="10" fill="#0b0920" stroke="rgba(255,255,255,.1)" />

/** The four image types Google recommends, as small illustrated cards */
export function ImageTypes() {
  const types: { title: string; text: string; art: ReactNode }[] = [
    {
      title: 'Hero-Shot',
      text: 'Das ganze Produkt auf hellem, neutralem Grund, füllt 75 bis 90 Prozent des Bildes.',
      art: <><ellipse cx="80" cy="80" rx="34" ry="5" fill="rgba(0,0,0,.5)" /><rect x="58" y="22" width="44" height="56" rx="8" fill="url(#ari-grad)" /></>,
    },
    {
      title: 'Close-Up',
      text: 'Material, Textur, Nähte, Anschlüsse oder Lieferumfang im Detail.',
      art: <><circle cx="80" cy="48" r="34" fill="url(#ari-grad)" opacity=".9" /><g stroke="#03020A" strokeOpacity=".35" strokeWidth="2"><path d="M54 36h52M50 48h60M54 60h52" /></g><circle cx="80" cy="48" r="34" fill="none" stroke="#fff" strokeOpacity=".5" /></>,
    },
    {
      title: 'Lifestyle',
      text: 'Das Produkt im Einsatz oder im Raum, damit Agenten den Kontext verstehen.',
      art: <><rect x="1" y="62" width="158" height="33" fill="rgba(124,58,237,.18)" /><rect x="18" y="30" width="34" height="34" rx="4" fill="rgba(255,255,255,.08)" /><rect x="104" y="18" width="40" height="44" rx="4" fill="rgba(255,255,255,.06)" /><rect x="66" y="40" width="30" height="34" rx="6" fill="url(#ari-grad)" /></>,
    },
    {
      title: 'Micro-Rotation',
      text: 'Mehrere Blickwinkel in kleinen Schritten, etwa seitlich, Dreiviertel und hinten.',
      art: <><g fill="url(#ari-grad)"><rect x="22" y="30" width="24" height="40" rx="5" opacity=".45" /><rect x="56" y="28" width="30" height="44" rx="6" opacity=".7" /><rect x="96" y="26" width="38" height="48" rx="7" /></g><path d="M30 82q50 12 100 0" fill="none" stroke="#7BE89F" strokeWidth="1.5" /><path d="M126 78l5 4-6 3" fill="none" stroke="#7BE89F" strokeWidth="1.5" /></>,
    },
  ]
  return (
    <ul className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {types.map((t, i) => (
        <li key={t.title} className="rounded-2xl border border-white/[0.08] bg-surface p-5">
          <svg viewBox="0 0 160 96" className="mb-3 block h-24 w-full" aria-hidden="true">
            {i === 0 && gradientDefs}
            {frame}
            {t.art}
          </svg>
          <p className="mb-1.5 font-serif text-lg text-white">{t.title}</p>
          <p className="text-sm leading-relaxed text-white/70">{t.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** The eight scoring criteria with their weights */
export function Criteria() {
  return (
    <ul className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {criteria.map((c) => (
        <li key={c.k} className="rounded-2xl border border-white/[0.08] bg-surface p-5">
          <span className="block h-1.5 w-7 rounded-full" style={{ background: c.color }} aria-hidden="true" />
          <p className="mb-2 mt-3 flex justify-between gap-3 font-serif text-lg text-white">
            {c.n}
            <span className="whitespace-nowrap pt-1 font-sans text-[13px] text-accent">{c.w} Punkte</span>
          </p>
          <p className="text-sm leading-relaxed text-white/70">{c.d}</p>
        </li>
      ))}
    </ul>
  )
}
