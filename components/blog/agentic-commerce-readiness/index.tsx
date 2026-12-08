// Visual building blocks for the article "Agentic Commerce Readiness Index" (used from MDX).
// Every component takes `lang` ('de' default, 'en') for its copy.
import type { ReactNode } from 'react'
import { averageScore, criteria, ratedShops, unratedShops } from './data'
import { copy, shopNote, type Lang } from './i18n'

export { default as ReadinessRanking } from './ReadinessRanking'

type Props = { lang?: Lang }

const total = ratedShops.length

const outOf = (value: number, of: number) => (
  <>
    {value}
    <small className="ml-1 text-[0.45em] text-white/50">/ {of}</small>
  </>
)

/** Key figures below the introduction */
export function KeyFigures({ lang = 'de' }: Props) {
  const t = copy[lang].figures
  const figures: { value: ReactNode; label: string; tone?: 'good' | 'bad' }[] = [
    { value: outOf(averageScore, 100), label: t.average(total) },
    { value: outOf(ratedShops.filter((s) => s.im <= 1).length, total), label: t.oneImage, tone: 'bad' },
    { value: outOf(ratedShops.filter((s) => s.llms > 0).length, total), label: t.llms, tone: 'good' },
    { value: outOf(ratedShops.filter((s) => s.api > 0).length, total), label: t.api },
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
export function UnratedShops({ lang = 'de' }: Props) {
  return (
    <div className="my-8 rounded-2xl border border-dashed border-white/15 px-6 py-5">
      <p className="mb-2.5 font-serif text-lg text-white">{copy[lang].unrated(unratedShops.length, total + unratedShops.length)}</p>
      <ul className="list-disc space-y-1 pl-5 text-sm text-white/70">
        {[...unratedShops].sort((a, b) => a.cr - b.cr).map((shop) => (
          <li key={shop.d}>
            <strong className="font-semibold text-white">{shop.n}</strong> (Carpathia #{shop.cr}): {shopNote(lang, shop)}
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Bar chart: how many shops show how many product images in their structured data */
export function ImageDistribution({ lang = 'de' }: Props) {
  const t = copy[lang]
  const bins: [(im: number) => boolean, string][] = [
    [(im) => im === 0, '#F87171'],
    [(im) => im === 1, '#F87171'],
    [(im) => im >= 2 && im <= 3, '#F5C76B'],
    [(im) => im >= 4 && im <= 5, '#F5C76B'],
    [(im) => im >= 6, '#7BE89F'],
  ]
  const counts = bins.map(([test]) => ratedShops.filter((s) => test(s.im)).length)
  const max = Math.max(...counts)
  return (
    <figure className="my-8">
      <dl className="grid gap-3">
        {bins.map(([, color], i) => (
          <div key={t.imageBins[i]} className="grid grid-cols-[6rem_minmax(0,1fr)_2.5rem] items-center gap-3 text-sm text-white/70">
            <dt>{t.imageBins[i]}</dt>
            <dd className="contents">
              <span className="block h-[22px] rounded-md" style={{ width: `${(counts[i] / max) * 100}%`, background: color }} aria-hidden="true" />
              <b className="text-right font-serif font-normal text-white">{counts[i]}</b>
            </dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-sm text-white/50">{t.imageCaption(total)}</figcaption>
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

/** Illustrations for hero shot, close-up, lifestyle and micro-rotation (same order as copy.imageTypes) */
const imageTypeArt: ReactNode[] = [
  <><ellipse cx="80" cy="80" rx="34" ry="5" fill="rgba(0,0,0,.5)" /><rect x="58" y="22" width="44" height="56" rx="8" fill="url(#ari-grad)" /></>,
  <><circle cx="80" cy="48" r="34" fill="url(#ari-grad)" opacity=".9" /><g stroke="#03020A" strokeOpacity=".35" strokeWidth="2"><path d="M54 36h52M50 48h60M54 60h52" /></g><circle cx="80" cy="48" r="34" fill="none" stroke="#fff" strokeOpacity=".5" /></>,
  <><rect x="1" y="62" width="158" height="33" fill="rgba(124,58,237,.18)" /><rect x="18" y="30" width="34" height="34" rx="4" fill="rgba(255,255,255,.08)" /><rect x="104" y="18" width="40" height="44" rx="4" fill="rgba(255,255,255,.06)" /><rect x="66" y="40" width="30" height="34" rx="6" fill="url(#ari-grad)" /></>,
  <><g fill="url(#ari-grad)"><rect x="22" y="30" width="24" height="40" rx="5" opacity=".45" /><rect x="56" y="28" width="30" height="44" rx="6" opacity=".7" /><rect x="96" y="26" width="38" height="48" rx="7" /></g><path d="M30 82q50 12 100 0" fill="none" stroke="#7BE89F" strokeWidth="1.5" /><path d="M126 78l5 4-6 3" fill="none" stroke="#7BE89F" strokeWidth="1.5" /></>,
]

/** The four image types Google recommends, as small illustrated cards */
export function ImageTypes({ lang = 'de' }: Props) {
  return (
    <ul className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {copy[lang].imageTypes.map((type, i) => (
        <li key={type.title} className="rounded-2xl border border-white/[0.08] bg-surface p-5">
          <svg viewBox="0 0 160 96" className="mb-3 block h-24 w-full" aria-hidden="true">
            {i === 0 && gradientDefs}
            {frame}
            {imageTypeArt[i]}
          </svg>
          <p className="mb-1.5 font-serif text-lg text-white">{type.title}</p>
          <p className="text-sm leading-relaxed text-white/70">{type.text}</p>
        </li>
      ))}
    </ul>
  )
}

/** The eight scoring criteria with their weights */
export function Criteria({ lang = 'de' }: Props) {
  const t = copy[lang]
  return (
    <ul className="my-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {criteria.map((c) => (
        <li key={c.k} className="rounded-2xl border border-white/[0.08] bg-surface p-5">
          <span className="block h-1.5 w-7 rounded-full" style={{ background: c.color }} aria-hidden="true" />
          <p className="mb-2 mt-3 flex justify-between gap-3 font-serif text-lg text-white">
            {t.criteria[c.k].n}
            <span className="whitespace-nowrap pt-1 font-sans text-[13px] text-accent">{c.w} {t.points}</span>
          </p>
          <p className="text-sm leading-relaxed text-white/70">{t.criteria[c.k].d}</p>
        </li>
      ))}
    </ul>
  )
}
