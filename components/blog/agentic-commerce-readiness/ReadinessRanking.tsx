'use client'

import { useId, useMemo, useState } from 'react'
import { criteria, rankedShops, READY_SCORE, type RatedShop } from './data'
import { copy, formatScore, shopNote, type Lang } from './i18n'

type Sort = 'score' | 'revenue' | 'images'

/** Fallback note when a shop has no individual note */
function autoNote(lang: Lang, shop: RatedShop) {
  const t = copy[lang].notes
  const parts: string[] = []
  if (shop.ssr === 0) parts.push(t.noContent)
  if (shop.llms) parts.push(t.llms)
  if (shop.api) parts.push(t.api(shop.api_k))
  parts.push(t.images(shop.im))
  return `${parts.join('. ')}.`
}

/** Interactive ranking of the Agentic Commerce Readiness Index: search, sort and expandable score details */
export default function ReadinessRanking({ lang = 'de' }: { lang?: Lang }) {
  const t = copy[lang]
  const fmt = (value: number) => formatScore(lang, value)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<Sort>('score')
  const [open, setOpen] = useState<Set<string>>(() => new Set())
  const baseId = useId()

  const shops = useMemo(() => {
    const q = query.trim().toLowerCase()
    const filtered = rankedShops.filter((shop) => !q || shop.n.toLowerCase().includes(q) || shop.d.includes(q))
    return filtered.sort((a, b) =>
      sort === 'revenue' ? a.cr - b.cr : sort === 'images' ? b.im - a.im || b.s - a.s : b.s - a.s || a.cr - b.cr,
    )
  }, [query, sort])

  const toggle = (domain: string) =>
    setOpen((prev) => {
      const next = new Set(prev)
      if (next.has(domain)) next.delete(domain)
      else next.add(domain)
      return next
    })

  const control =
    'min-h-11 rounded-xl border border-white/10 bg-surface px-4 text-base text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

  return (
    <div className="my-8">
      <ul className="mb-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-white/70" aria-label={t.legend}>
        {criteria.map((c) => (
          <li key={c.k} className="flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-[3px]" style={{ background: c.color }} aria-hidden="true" />
            {t.criteria[c.k].n}
          </li>
        ))}
      </ul>

      <div className="mb-4 flex flex-wrap gap-3">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.search}
          aria-label={t.search}
          className={`${control} flex-[1_1_14rem] placeholder:text-white/40`}
        />
        <select value={sort} onChange={(e) => setSort(e.target.value as Sort)} aria-label={t.sort} className={control}>
          <option value="score">{t.sortScore}</option>
          <option value="revenue">{t.sortRevenue}</option>
          <option value="images">{t.sortImages}</option>
        </select>
      </div>

      {shops.length ? (
        <ol className="grid gap-2" aria-label={t.ranking}>
          {shops.map((shop) => {
            const isOpen = open.has(shop.d)
            const detailId = `${baseId}-${shop.d.replace(/[^a-z0-9]/g, '-')}`
            const ready = shop.s >= READY_SCORE
            return (
              <li key={shop.d} className="rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.025] to-white/[0.01]">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={detailId}
                  onClick={() => toggle(shop.d)}
                  className="grid w-full grid-cols-[1.75rem_minmax(0,1fr)_3rem] items-center gap-x-3 gap-y-3 rounded-2xl px-4 py-3 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:grid-cols-[2rem_minmax(0,11rem)_minmax(0,1fr)_3.5rem] sm:gap-x-4"
                >
                  <span className="col-start-1 row-start-1 font-serif text-lg font-light text-white/50">{shop.pos}</span>
                  <span className="col-start-2 row-start-1">
                    <strong className="block font-semibold text-white">
                      {shop.n}
                      {shop.api_k && shop.api > 0 && (
                        <span className="ml-2 inline-block rounded-full bg-gradient-to-br from-accent to-accent-dark px-2 py-px align-[2px] text-[11px] font-medium text-ink">
                          {shop.api_k}
                        </span>
                      )}
                    </strong>
                    <span className="block text-[13px] text-white/50">
                      {shop.d} · Carpathia #{shop.cr} · {t.revenue(shop.rev.toLocaleString(t.numberLocale))}
                    </span>
                  </span>
                  <span
                    role="img"
                    aria-label={t.ofPoints(shop.s)}
                    className="col-span-3 col-start-1 row-start-2 flex h-3 gap-0.5 overflow-hidden rounded-full bg-white/5 sm:col-span-1 sm:col-start-3 sm:row-start-1"
                  >
                    {criteria.map((c) =>
                      shop[c.k] > 0 ? (
                        <i key={c.k} className="block h-full" style={{ width: `${shop[c.k]}%`, background: c.color }} title={`${t.criteria[c.k].n}: ${fmt(shop[c.k])} ${t.of} ${c.w}`} />
                      ) : null,
                    )}
                  </span>
                  <span className={`col-start-3 row-start-1 text-right font-serif text-2xl font-light sm:col-start-4 ${ready ? 'text-accent' : 'text-white'}`}>
                    {shop.s}
                  </span>
                </button>
                <div id={detailId} hidden={!isOpen} className="px-4 pb-4 text-sm text-white/70 sm:pl-[4.25rem]">
                  <dl className="mb-3 grid grid-cols-[repeat(auto-fit,minmax(11rem,1fr))] gap-2">
                    {criteria.map((c) => (
                      <div key={c.k} className="flex justify-between gap-2.5 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2">
                        <dt>{t.criteria[c.k].n}</dt>
                        <dd className={`whitespace-nowrap font-medium ${shop[c.k] === 0 ? 'text-red-400' : 'text-white'}`}>
                          {fmt(shop[c.k])} / {c.w}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p>{shopNote(lang, shop) || autoNote(lang, shop)}</p>
                </div>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="text-sm text-white/50">{t.noResult}</p>
      )}
    </div>
  )
}
