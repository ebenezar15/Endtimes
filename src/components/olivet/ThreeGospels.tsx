import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

/** The Olivet Discourse in three Gospels, row by row. Key rows are marked. */
const ROWS = () => [
  { m: '24:1-2', k: '13:1-2', l: '21:5-6', h: t('Not one stone left upon another'), note: t('All three begin with the temple standing in front of them.') },
  { m: '24:3', k: '13:4', l: '21:7', h: t('When will these things happen?'), note: t('Mark and Luke record one question about “these things”: the temple’s fall. Matthew’s wording ties the coming and the end of the age to that same event.') },
  { m: '24:4-5', k: '13:5-6', l: '21:8', h: t('Many will come in my name'), note: t('False messiahs multiplied before AD 70; Josephus names several.') },
  { m: '24:6-7', k: '13:7-8', l: '21:9-10', h: t('Wars and rumours of wars'), note: t('Revolts and civil wars across the empire, the year of four emperors.') },
  { m: '24:7', k: '13:8', l: '21:11', h: t('Famines and earthquakes'), note: t('The famine under Claudius (Acts 11:28); earthquakes in Asia and Italy.') },
  { m: '24:9-10', k: '13:9-13', l: '21:12-17', h: t('Handed over, hated, killed'), note: t('Acts records councils, synagogues, governors and kings, as Jesus said.') },
  { m: '24:13', k: '13:13', l: '21:19', h: t('Endure to the end'), note: t('The end of the age they lived in, not the end of their lives only.') },
  { m: '24:15', k: '13:14', l: '21:20', h: t('The abomination of desolation = Jerusalem surrounded by armies'), note: t('Luke explains the sign for Gentile readers: armies surrounding the city. This is the key that unlocks the chapter.'), key: true },
  { m: '24:16', k: '13:14', l: '21:21', h: t('Those in Judea flee to the mountains'), note: t('A local, escapable event: believers fled to Pella.') },
  { m: '24:19', k: '13:17', l: '21:23', h: t('Woe to the pregnant and nursing'), note: t('Josephus records the horrors of the famine in the siege.') },
  { m: '24:21', k: '13:19', l: '21:23-24', h: t('Great tribulation, distress on the land'), note: t('Luke: wrath on this people, falling by the sword, led captive, Jerusalem trampled.') },
  { m: '24:29', k: '13:24-25', l: '21:25-26', h: t('Sun, moon and stars; powers shaken'), note: t('The prophets’ language for the fall of rulers (Isaiah 13:10; 34:4).') },
  { m: '24:30', k: '13:26', l: '21:27', h: t('The Son of Man coming on the clouds'), note: t('Daniel 7:13: the Son of Man comes to the Ancient of Days and receives the kingdom.') },
  { m: '24:32-33', k: '13:28-29', l: '21:29-31', h: t('The fig tree: summer is near'), note: t('Luke: the kingdom of God is near.') },
  { m: '24:34', k: '13:30', l: '21:32', h: t('This generation will not pass away until all these things happen'), note: t('All three Gospels carry the same time limit.'), key: true },
  { m: '24:35', k: '13:31', l: '21:33', h: t('Heaven and earth will pass; my words will not'), note: t('Spoken facing the temple, the house built like heaven and earth.') },
  { m: '24:42-44', k: '13:33-37', l: '21:34-36', h: t('Keep watch and be ready'), note: t('Luke: so that you may escape all these things.') },
]

/** Three columns, one discourse: rows reveal one by one; tap a row for its note. */
export function Synoptic() {
  const rows = ROWS()
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? rows.length : 0)
  const [sel, setSel] = useState(7)
  useEffect(() => {
    if (n >= rows.length) return
    const id = setTimeout(() => setN((k) => k + 1), 160)
    return () => clearTimeout(id)
  }, [n, rows.length])
  const r = rows[sel]
  const cols: [string, keyof (typeof rows)[number]][] = [
    [t('Matthew 24'), 'm'],
    [t('Mark 13'), 'k'],
    [t('Luke 21'), 'l'],
  ]
  return (
    <div className="leaf p-3 sm:p-5">
      <AnimatePresence mode="wait">
        <motion.div key={sel} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mb-3 rounded-xl border border-rule p-3" style={{ borderLeft: '5px solid var(--accent)', background: 'var(--bg-2, var(--bg))' }}>
          <p className="font-bold">{r.h}</p>
          <p className="mt-1 text-[0.95rem]">{r.note}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{[`Matthew ${r.m}`, `Mark ${r.k}`, `Luke ${r.l}`].map(refLabel).join(' · ')}</p>
        </motion.div>
      </AnimatePresence>
      <div className="grid grid-cols-3 gap-1.5 text-center sm:gap-3">
        {cols.map(([c]) => (
          <div key={c} className="rounded-lg py-2 text-sm font-black text-white sm:text-base" style={{ background: 'color-mix(in srgb, var(--ink) 80%, #0b1f3a)' }}>
            {c}
          </div>
        ))}
      </div>
      <div className="mt-2 space-y-1.5">
        {rows.map((x, i) => (
          <motion.button key={i} type="button" onClick={() => setSel(i)} initial={false} animate={{ opacity: i < n ? 1 : 0, y: i < n ? 0 : 8 }} className="relative grid w-full grid-cols-3 gap-1.5 rounded-lg p-1 text-center sm:gap-3" style={sel === i ? { outline: '2px solid var(--accent)' } : undefined}>
            {cols.map(([, k], c) => (
              <span key={c} className="rounded-md px-1 py-1.5 text-[0.72rem] leading-tight sm:text-sm" style={{ background: x.key ? 'color-mix(in srgb, var(--gold) 30%, transparent)' : 'color-mix(in srgb, var(--gold) 7%, transparent)' }}>
                <b className="block text-gold">{x[k] as string}</b>
                {c === 2 && x.key && i === 7 ? t('Jerusalem surrounded by armies') : c < 2 && i === 7 ? t('Abomination of desolation') : x.h}
              </span>
            ))}
            <span className="pointer-events-none absolute inset-y-0 left-1/3 flex -translate-x-1/2 items-center text-gold" aria-hidden>
              ↔
            </span>
            <span className="pointer-events-none absolute inset-y-0 left-2/3 flex -translate-x-1/2 items-center text-gold" aria-hidden>
              ↔
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  )
}

/** Luke 17 puts sayings from both “halves” of Matthew 24 on one day, in one order. */
export function OneDay() {
  const rows = [
    { l: '17:23', s: t('“Look, there!” or “Look, here!”'), before: '24:23' },
    { l: '17:24', s: t('Lightning across the sky'), before: '24:27' },
    { l: '17:26-27', s: t('As in the days of Noah'), after: '24:37-39' },
    { l: '17:31', s: t('Do not come down from the housetop'), before: '24:17' },
    { l: '17:34-35', s: t('One taken, the other left'), after: '24:40-41' },
    { l: '17:37', s: t('Where the corpse is, the vultures gather'), before: '24:28' },
  ]
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? rows.length : 0)
  useEffect(() => {
    if (n >= rows.length) return
    const id = setTimeout(() => setN((k) => k + 1), 700)
    return () => clearTimeout(id)
  }, [n, rows.length])
  return (
    <div className="leaf p-4 sm:p-6">
      <p className="text-[0.98rem]">{t('Many divide Matthew 24 at verse 36: AD 70 before it, the second coming after it. But Luke 17 puts sayings from both “halves” on one day, “the day when the Son of Man is revealed” (17:30), mixed in a single order.')}</p>
      <div className="mt-4 grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,0.8fr)] gap-2 text-center text-xs font-bold uppercase tracking-wider">
        <span className="text-gold">{t('Matthew 24 before verse 36')}</span>
        <span>{t('Luke 17, in order')}</span>
        <span className="text-accent">{t('Matthew 24 after verse 36')}</span>
      </div>
      <div className="mt-2 space-y-2">
        {rows.map((r, i) => (
          <div key={i} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.3fr)_minmax(0,0.8fr)] items-center gap-2">
            <motion.span initial={false} animate={{ opacity: i < n && r.before ? 1 : 0.15, x: i < n && r.before ? 0 : 20 }} className="rounded-lg border-2 py-2 text-center text-sm font-black" style={{ borderColor: r.before ? 'var(--gold)' : 'var(--rule)', background: r.before ? 'color-mix(in srgb, var(--gold) 14%, transparent)' : 'transparent' }}>
              {r.before ? `${r.before} ◀` : ''}
            </motion.span>
            <motion.span initial={false} animate={{ opacity: i < n ? 1 : 0.2, scale: i < n ? 1 : 0.95 }} className="rounded-lg border border-rule px-2 py-2 text-center text-sm">
              <b className="block text-gold">{r.l}</b>
              {r.s}
            </motion.span>
            <motion.span initial={false} animate={{ opacity: i < n && r.after ? 1 : 0.15, x: i < n && r.after ? 0 : -20 }} className="rounded-lg border-2 py-2 text-center text-sm font-black" style={{ borderColor: r.after ? 'var(--accent)' : 'var(--rule)', background: r.after ? 'color-mix(in srgb, var(--accent) 14%, transparent)' : 'transparent' }}>
              {r.after ? `▶ ${r.after}` : ''}
            </motion.span>
          </div>
        ))}
      </div>
      <p className="mt-4 text-center text-sm text-ink-soft">{t('Mark 13 and Luke 21 run straight from “this generation” into “that day”, with no break.')}</p>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: n >= rows.length ? 1 : 0 }} className="mt-3 text-center text-xl font-bold">
        {t('They did not know the hour. He gave them the generation.')}
      </motion.p>
      <p className="text-center text-xs font-semibold text-ink-soft">{['Matthew 24:34, 36', 'Mark 13:30, 32', 'Luke 21:32'].map(refLabel).join(' · ')}</p>
      <div className="mt-3 flex justify-center">
        <button type="button" className="btn py-1.5 text-sm" onClick={() => setN(0)}>
          ↻ {t('Replay')}
        </button>
      </div>
    </div>
  )
}

/** Luke 17 in its own order on the left, Matthew 24 in order on the right; the lines cross the verse-36 divide both ways. */
export function CrossingLines() {
  const luke = [
    { v: '17:23', s: t('“Look, there!” or “Look, here!”') },
    { v: '17:24', s: t('As the lightning flashes') },
    { v: '17:25', s: t('Rejected by this generation') },
    { v: '17:26', s: t('As in the days of Noah') },
    { v: '17:27', s: t('Eating, drinking, marrying') },
    { v: '17:31', s: t('One on the housetop') },
    { v: '17:34', s: t('One taken, the other left') },
    { v: '17:35', s: t('Two women grinding') },
    { v: '17:37', s: t('Where the corpse is, the vultures') },
  ]
  const matt = ['24:17', '24:23', '24:27', '24:28', '24:34', '24:37', '24:38', '24:40', '24:41']
  const links = [1, 2, 4, 5, 6, 0, 7, 8, 3] // index in matt for each Luke row
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? luke.length : 0)
  useEffect(() => {
    if (n >= luke.length) return
    const id = setTimeout(() => setN((k) => k + 1), 650)
    return () => clearTimeout(id)
  }, [n, luke.length])
  const rowH = 34
  const top = 30
  const y = (k: number) => top + k * rowH + rowH / 2
  const divide = top + 5 * rowH // between 24:34 (index 4) and 24:37 (index 5)
  const L = 250
  const R = 470
  const LC = 90
  const RC = 262
  return (
    <div className="leaf mt-4 p-4 sm:p-6">
      <p className="font-bold">{t('Is there a divide at Matthew 24:36? The lines cross it both ways.')}</p>
      <div className="mt-3 hidden sm:block">
        <svg viewBox="0 0 560 352" className="h-auto w-full min-w-[520px]" role="img" aria-label={t('Luke 17 mapped onto Matthew 24')}>
          <text x={8} y={18} fontSize={12} fontWeight={800} fill="var(--ink)">
            {t('Luke 17, in order')}
          </text>
          <text x={552} y={18} textAnchor="end" fontSize={12} fontWeight={800} fill="var(--ink)">
            {t('Matthew 24, in order')}
          </text>
          {luke.map((r, k) => (
            <g key={k}>
              <rect x={4} y={top + k * rowH + 3} width={L - 8} height={rowH - 6} rx={6} fill={k % 2 ? 'color-mix(in srgb, var(--gold) 6%, transparent)' : 'color-mix(in srgb, var(--gold) 12%, transparent)'} />
              <text x={12} y={y(k) + 4} fontSize={10.5} fill="var(--ink)">
                <tspan fontWeight={800} fill="var(--gold)">
                  {r.v}
                </tspan>{' '}
                {r.s}
              </text>
            </g>
          ))}
          {matt.map((m, k) => (
            <g key={m}>
              <rect x={R} y={top + k * rowH + 3} width={84} height={rowH - 6} rx={6} fill={k < 5 ? 'color-mix(in srgb, var(--gold) 16%, transparent)' : 'color-mix(in srgb, var(--accent) 16%, transparent)'} stroke={k < 5 ? 'var(--gold)' : 'var(--accent)'} />
              <text x={R + 42} y={y(k) + 4} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)">
                {m}
              </text>
            </g>
          ))}
          <line x1={R - 20} x2={556} y1={divide} y2={divide} stroke="var(--rubric)" strokeWidth={3} />
          <text x={R - 24} y={divide + 4} textAnchor="end" fontSize={10} fontWeight={800} fill="var(--rubric)">
            {t('24:36 ?')}
          </text>
          <defs>
            <marker id="cl-a" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)" />
            </marker>
          </defs>
          {links.map((to, k) => {
            const crosses = (y(k) < divide) !== (y(to) < divide)
            return (
              <motion.path
                key={k}
                d={`M${L} ${y(k)} C${L + 90} ${y(k)} ${R - 90} ${y(to)} ${R - 4} ${y(to)}`}
                fill="none"
                stroke={crosses ? 'var(--rubric)' : 'var(--ink)'}
                strokeWidth={crosses ? 2.5 : 1.8}
                markerEnd="url(#cl-a)"
                initial={false}
                animate={{ pathLength: k < n ? 1 : 0, opacity: k < n ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
            )
          })}
        </svg>
      </div>
      <div className="mt-3 sm:hidden">
        <svg viewBox="0 0 330 352" className="h-auto w-full" role="img" aria-label={t('Luke 17 mapped onto Matthew 24')}>
          <text x={8} y={18} fontSize={12} fontWeight={800} fill="var(--ink)">
            {t('Luke 17')}
          </text>
          <text x={326} y={18} textAnchor="end" fontSize={12} fontWeight={800} fill="var(--ink)">
            {t('Matthew 24')}
          </text>
          {luke.map((r, k) => (
            <g key={k}>
              <rect x={4} y={top + k * rowH + 3} width={LC - 8} height={rowH - 6} rx={6} fill={k % 2 ? 'color-mix(in srgb, var(--gold) 6%, transparent)' : 'color-mix(in srgb, var(--gold) 12%, transparent)'} />
              <text x={12} y={y(k) + 4} fontSize={10.5} fill="var(--ink)">
                <tspan fontWeight={800} fill="var(--gold)">
                  {r.v}
                </tspan>
              </text>
            </g>
          ))}
          {matt.map((m, k) => (
            <g key={m}>
              <rect x={RC} y={top + k * rowH + 3} width={60} height={rowH - 6} rx={6} fill={k < 5 ? 'color-mix(in srgb, var(--gold) 16%, transparent)' : 'color-mix(in srgb, var(--accent) 16%, transparent)'} stroke={k < 5 ? 'var(--gold)' : 'var(--accent)'} />
              <text x={RC + 30} y={y(k) + 4} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)">
                {m}
              </text>
            </g>
          ))}
          <line x1={RC - 16} x2={326} y1={divide} y2={divide} stroke="var(--rubric)" strokeWidth={3} />
          <text x={RC - 18} y={divide + 4} textAnchor="end" fontSize={10} fontWeight={800} fill="var(--rubric)">
            {t('24:36 ?')}
          </text>
          <defs>
            <marker id="cl-b" viewBox="0 0 10 10" refX={8} refY={5} markerWidth={6} markerHeight={6} orient="auto">
              <path d="M0 0 L10 5 L0 10 Z" fill="var(--ink)" />
            </marker>
          </defs>
          {links.map((to, k) => {
            const crosses = (y(k) < divide) !== (y(to) < divide)
            return (
              <motion.path
                key={k}
                d={`M${LC} ${y(k)} C${LC + 70} ${y(k)} ${RC - 70} ${y(to)} ${RC - 4} ${y(to)}`}
                fill="none"
                stroke={crosses ? 'var(--rubric)' : 'var(--ink)'}
                strokeWidth={crosses ? 2.5 : 1.8}
                markerEnd="url(#cl-b)"
                initial={false}
                animate={{ pathLength: k < n ? 1 : 0, opacity: k < n ? 1 : 0 }}
                transition={{ duration: 0.6 }}
              />
            )
          })}
        </svg>
        <ul className="mt-2 grid grid-cols-1 gap-1 text-xs">
          {luke.map((r) => (
            <li key={r.v}>
              <b className="text-gold">{r.v}</b> {r.s}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-3 grid gap-3 md:grid-cols-2">
        <p className="rounded-xl p-3 text-sm" style={{ background: 'color-mix(in srgb, var(--rubric) 10%, transparent)' }}>
          <b>{t('What the lines show')}: </b>
          {t('Luke’s single account of “the day the Son of Man is revealed” draws from both sides of Matthew’s verse 36, in a different order. If Matthew 24 changed subject at verse 36, Luke has blended two events separated by thousands of years.')}
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
          {t('Fair note: Luke 17:25 speaks of the Son of Man being rejected by this generation, which links to Matthew 24:34 by its key phrase rather than its exact wording. Some think Luke 17 was spoken on another occasion; even so, Jesus used the same sayings for one day.')}
        </p>
      </div>
      <div className="mt-3 flex justify-center">
        <button type="button" className="btn py-1.5 text-sm" onClick={() => setN(0)}>
          ↻ {t('Replay')}
        </button>
      </div>
    </div>
  )
}

/** The Day of Atonement pattern: the high priest went in with a cloud and came out again. */
export function HighPriest() {
  const steps = [
    { h: t('The pattern: the Day of Atonement'), x: t('Once a year the high priest took blood and incense and went behind the veil into the Most Holy Place.'), r: ['Leviticus 16:2, 12-15'] },
    { h: t('He entered the cloud'), x: t('The cloud of incense covered the mercy seat; he disappeared from the people’s sight as their representative.'), r: ['Leviticus 16:13'] },
    { h: t('The people waited'), x: t('Outside, the people waited for him to come out; his return meant the sacrifice was accepted.'), r: ['Luke 1:10, 21', 'Sirach 50:5-7'] },
    { h: t('The true high priest'), x: t('Jesus offered himself once for all; by his own blood he entered the holy place.'), r: ['Hebrews 9:11-12'] },
    { h: t('He ascended into a cloud'), x: t('A cloud received him out of their sight: he entered heaven itself, the true Most Holy Place.'), r: ['Acts 1:9', 'Hebrews 9:24'] },
    { h: t('A cloud of witnesses'), x: t('We are surrounded by so great a cloud of witnesses, the faithful of all ages, as we run.'), r: ['Hebrews 12:1, 22-24'] },
    { h: t('He appears a second time'), x: t('As the high priest came out to the waiting people, Christ will appear a second time, not to deal with sin, but to save those who wait for him.'), r: ['Hebrews 9:28'] },
    { h: t('Glorified in his saints'), x: t('He comes with his holy ones, to be glorified in his saints and marvelled at among all who believe.'), r: ['Jude 14-15', '2 Thessalonians 1:10'] },
  ]
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= steps.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((k) => k + 1), 2800)
    return () => clearTimeout(id)
  }, [play, i, steps.length])
  const inside = i === 1 || i === 2 || i === 4 || i === 5
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 320 220" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={steps[i].h}>
          <rect x={170} y={30} width={130} height={150} rx={6} fill="color-mix(in srgb, var(--gold) 16%, transparent)" stroke="var(--gold)" strokeWidth={2} />
          <text x={235} y={22} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--gold)">
            {i >= 4 ? t('Heaven itself') : t('Most Holy Place')}
          </text>
          <line x1={170} x2={170} y1={30} y2={180} stroke="var(--rubric)" strokeWidth={5} />
          {/* cloud */}
          <motion.g initial={false} animate={{ opacity: inside ? 1 : i >= 6 ? 0.25 : 0.4, scale: i === 5 ? 1.25 : 1 }} style={{ transformOrigin: '235px 105px' }}>
            {[[215, 95, 26], [250, 92, 30], [235, 118, 30], [205, 118, 20], [268, 118, 20]].map(([x, y, r], k) => (
              <circle key={k} cx={x} cy={y} r={r} fill="#e5e7eb" opacity={0.75} />
            ))}
          </motion.g>
          {/* the priest / Christ */}
          <motion.g initial={false} animate={{ x: inside ? 105 : i >= 6 ? -20 : 0, opacity: inside ? 0.25 : 1 }} transition={{ duration: 1.2 }}>
            <circle cx={120} cy={88} r={10} fill={i >= 3 ? 'var(--gold)' : 'var(--accent)'} />
            <path d="M120 98 v44 M106 112 h28 M120 142 l-10 24 M120 142 l10 24" stroke={i >= 3 ? 'var(--gold)' : 'var(--accent)'} strokeWidth={5} strokeLinecap="round" />
          </motion.g>
          {/* waiting people */}
          {[20, 40, 60, 80].map((x, k) => (
            <motion.g key={k} initial={false} animate={{ y: i >= 6 ? -4 : 0 }} transition={{ repeat: i >= 6 ? Infinity : 0, repeatType: 'reverse', duration: 0.6, delay: k * 0.1 }}>
              <circle cx={x} cy={150} r={6} fill="var(--ink-soft)" />
              <path d={`M${x} 156 v20`} stroke="var(--ink-soft)" strokeWidth={4} strokeLinecap="round" />
            </motion.g>
          ))}
          {i >= 7 &&
            [30, 50, 70, 90, 110, 130].map((x, k) => (
              <motion.circle key={k} cx={x} cy={190} r={5} fill="var(--gold)" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: k * 0.1 }} />
            ))}
          <text x={50} y={210} textAnchor="middle" fontSize={9} fill="var(--ink-soft)">
            {t('The people wait')}
          </text>
        </svg>
        <div>
          <div className="flex gap-1" aria-hidden>
            {steps.map((_, k) => (
              <button key={k} type="button" onClick={() => (setPlay(false), setI(k))} className="h-2 flex-1 rounded-full" style={{ background: k <= i ? 'var(--gold)' : 'var(--rule)' }} />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-3">
              <p className="text-xs font-bold uppercase tracking-widest text-gold">{t('Step {n} of {m}', { n: i + 1, m: steps.length })}</p>
              <h3 className="text-xl font-bold">{steps[i].h}</h3>
              <p className="mt-1">{steps[i].x}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">{steps[i].r.map(refLabel).join(' · ')}</p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" className="btn py-1.5 text-sm" disabled={i === 0} onClick={() => (setPlay(false), setI(i - 1))}>
              ← {t('Back')}
            </button>
            <button type="button" className="btn btn-primary py-1.5 text-sm" onClick={() => (i >= steps.length - 1 ? (setI(0), setPlay(true)) : setPlay(!play))}>
              {play ? t('Pause') : i >= steps.length - 1 ? t('Replay') : t('Play')}
            </button>
            <button type="button" className="btn py-1.5 text-sm" disabled={i >= steps.length - 1} onClick={() => (setPlay(false), setI(i + 1))}>
              {t('Next')} →
            </button>
          </div>
        </div>
      </div>
      <div className="mt-5 grid gap-2 sm:grid-cols-3">
        {[
          [t('Old covenant: one cloud'), t('God’s presence in one sanctuary, behind the veil.')],
          [t('The ascension: received in the cloud'), t('The true high priest entered heaven itself.')],
          [t('Fulfilment: the clouds of his people'), t('God’s presence fills a living temple of saints.')],
        ].map(([a, b], k) => (
          <motion.div key={k} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.2 }} className="rounded-xl p-3 text-sm" style={{ background: `color-mix(in srgb, ${['var(--gold)', 'var(--accent)', 'var(--violet, var(--accent))'][k]} 14%, transparent)` }}>
            <b className="block">
              {k + 1}. {a}
            </b>
            {b}
          </motion.div>
        ))}
      </div>
      <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('Handle with care: some read the “second appearing” wholly as Christ revealed in his people in AD 70. The angels promised that “this same Jesus” will come in the same way as he went (Acts 1:11), so partial preterists and the creeds keep a future, bodily appearing; his glory in his saints now is a foretaste of it.')}
      </p>
    </div>
  )
}

export const OLIVET_OBJECTIONS = () => [
  { id: 'genea-race', q: t('“This generation” means the Jewish race, which will not die out.'), a: t('Matthew uses “this generation” for Jesus’ contemporaries every time (11:16; 12:41-45; 23:36). Jesus had just said the blood of the prophets would come “on this generation” (23:36). Nothing in 24:34 signals a change.'), refs: ['Matthew 23:36', 'Matthew 24:34'] },
  { id: 'generation-that-sees', q: t('It means the generation that sees the signs, whenever that is.'), a: t('Jesus spoke to “you”: when you see these things, you know he is near. The audience who saw were his hearers. Mark and Luke keep the same “you”.'), refs: ['Matthew 24:33-34', 'Luke 21:28-32'] },
  { id: 'verse-36-switch', q: t('Verse 36 switches to the far future second coming.'), a: t('Luke 17 puts sayings from both sides of verse 36 on one day, and Mark and Luke run straight on with no break. “That day and hour” no one knew; “this generation” they did. Many partial preterists still see a transition at verse 36; this study notes both readings.'), refs: ['Luke 17:22-37', 'Mark 13:30-33'] },
  { id: 'clouds-visible', q: t('Coming on the clouds must mean a visible, bodily coming.'), a: t('In the prophets God “rides a swift cloud” to judge Egypt (Isaiah 19:1); no one saw him physically. Daniel 7:13 shows the Son of Man coming to the Ancient of Days. Jesus told the high priest he would see it (26:64).'), refs: ['Isaiah 19:1', 'Daniel 7:13-14', 'Matthew 26:64'] },
  { id: 'third-temple', q: t('The abomination needs a future third temple.'), a: t('Jesus spoke of the temple in front of them. Luke explains the sign: Jerusalem surrounded by armies. No New Testament text promises a third temple.'), refs: ['Luke 21:20', 'Matthew 24:1-2, 15'] },
  { id: 'luke-different', q: t('Luke 21 is about AD 70, but Matthew 24 is about the end.'), a: t('The parallel chart shows the same discourse, in the same order, with the same time limit, in all three Gospels.'), refs: ['Matthew 24:34', 'Luke 21:32'] },
  { id: 'cosmic-literal', q: t('The sun, moon and stars must be literal.'), a: t('The prophets used these words for the fall of Babylon, Egypt and Edom, which happened in history while the sky stayed in place.'), refs: ['Isaiah 13:10', 'Ezekiel 32:7-8', 'Isaiah 34:4'] },
  { id: 'one-taken', q: t('“One taken, the other left” is the rapture.'), a: t('In the days of Noah the flood “took them all away”: those taken were swept away in judgement, and those left were spared. Luke adds where they are taken: where the vultures gather.'), refs: ['Matthew 24:39-41', 'Luke 17:37'] },
  { id: 'high-priest', q: t('If the second appearing is past, there is no future return.'), a: t('Partial preterists hold both: Christ came in judgement on that generation, and he will return bodily “in the same way” he went, to raise the dead and judge. The two are not the same event.'), refs: ['Acts 1:11', '1 Corinthians 15:23'] },
]
