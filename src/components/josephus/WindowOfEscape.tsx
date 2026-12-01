import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

/** Map coordinates (viewBox 400×300): Jerusalem, Pella, Caesarea, Galilee, Beth-horon, and exits. */
const JER = { x: 190, y: 210 }
const PELLA = { x: 285, y: 120 }

type Step = { y: string; h: string; x: string; note?: string; refs: string[]; src: string; armies: 'around' | 'retreat' | 'galilee' | 'near' | 'none' | 'wall'; flee: boolean }

const STEPS = (): Step[] => [
  { y: t('AD 66, autumn'), h: t('Cestius Gallus surrounds the city'), x: t('The sacrifices for Caesar stop and war begins. Cestius, governor of Syria, marches on Jerusalem, breaks into the suburbs and attacks the temple wall.'), refs: ['Luke 21:20'], src: t('Josephus, Jewish War 2.17.2; 2.19.4-6'), armies: 'around', flee: false },
  { y: t('AD 66, November'), h: t('A sudden retreat'), x: t('For reasons even Josephus could not explain, Cestius withdraws. The rebels pursue him through the pass of Beth-horon and capture his siege engines. Many feel safe: “peace and safety”.'), note: t('Josephus says the city could have been taken that day.'), refs: ['1 Thessalonians 5:3'], src: t('Josephus, Jewish War 2.19.7-9'), armies: 'retreat', flee: false },
  { y: t('AD 66-68'), h: t('The window opens: flee to the mountains'), x: t('The surrounded city is suddenly open. Believers who remembered the warning leave Judea. Eusebius records that the Jerusalem church, warned by a revelation, moved to Pella beyond the Jordan before the war. Others went to Asia and Egypt.'), note: t('Eusebius says “before the war”; the exact year is debated.'), refs: ['Luke 21:20-22', 'Matthew 24:15-20'], src: t('Eusebius, Church History 3.5.3'), armies: 'none', flee: true },
  { y: t('AD 67'), h: t('Vespasian takes Galilee'), x: t('Nero sends Vespasian with three legions. He subdues Galilee first, where Josephus himself surrenders at Jotapata.'), refs: ['Luke 19:43-44'], src: t('Josephus, Jewish War 3.1-8'), armies: 'galilee', flee: true },
  { y: t('AD 68'), h: t('Vespasian closes in, then stops'), x: t('He takes the countryside and towns round Jerusalem, but when Nero dies in June 68 he halts the campaign. A year of four emperors follows, and Vespasian is proclaimed emperor.'), note: t('Vespasian did not besiege Jerusalem itself; the city had a second reprieve.'), refs: ['Revelation 17:10'], src: t('Josephus, Jewish War 4.9.2'), armies: 'near', flee: true },
  { y: t('AD 70'), h: t('Titus: no way out'), x: t('At Passover Titus surrounds the city. He builds a wall round it, as Jesus said, and the window is shut. Factions fight inside; famine follows; the temple burns in August.'), note: t('Josephus gives 1.1 million dead, a number most historians think too high.'), refs: ['Luke 19:43-44', 'Matthew 24:21'], src: t('Josephus, Jewish War 5.12.1-2; 6.9.3'), armies: 'wall', flee: true },
]

/**
 * How believers could flee a city “surrounded by armies”: Cestius' siege and sudden retreat, the flight to Pella,
 * Vespasian's halt, and Titus' wall in AD 70, played on a map step by step.
 */
export function WindowOfEscape() {
  const steps = STEPS()
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= steps.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((n) => n + 1), 3800)
    return () => clearTimeout(id)
  }, [play, i, steps.length])
  const s = steps[i]
  const ring = (r: number) => Array.from({ length: 14 }, (_, k) => ({ x: JER.x + Math.cos((k / 14) * Math.PI * 2) * r, y: JER.y + Math.sin((k / 14) * Math.PI * 2) * r * 0.75 }))
  const army =
    s.armies === 'around' ? ring(34) : s.armies === 'retreat' ? ring(34).map((_, k) => ({ x: 60 + (k % 4) * 10, y: 190 + Math.floor(k / 4) * 10 })) : s.armies === 'galilee' ? ring(34).map((_, k) => ({ x: 150 + (k % 5) * 14, y: 40 + Math.floor(k / 5) * 12 })) : s.armies === 'near' ? ring(70) : s.armies === 'wall' ? ring(30) : ring(34).map((_, k) => ({ x: 20 + (k % 4) * 8, y: 120 + Math.floor(k / 4) * 8 }))
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={t('Map of the sieges of Jerusalem and the flight to Pella')}>
          <rect width={400} height={300} rx={14} fill="color-mix(in srgb, var(--gold) 9%, transparent)" />
          <path d="M0 0 H40 C30 90 50 180 30 300 H0 Z" fill="color-mix(in srgb, var(--accent) 22%, transparent)" />
          <text x={8} y={20} fontSize={9} fill="var(--accent)" fontWeight={700}>
            {t('Mediterranean')}
          </text>
          <path d="M262 10 C255 70 266 130 258 180 C252 230 262 270 255 300" stroke="var(--accent)" strokeWidth={4} fill="none" opacity={0.7} />
          <ellipse cx={258} cy={45} rx={10} ry={16} fill="var(--accent)" opacity={0.5} />
          <ellipse cx={252} cy={262} rx={12} ry={34} fill="var(--accent)" opacity={0.4} />
          <text x={268} y={208} fontSize={9} fill="var(--accent)">
            {t('Jordan')}
          </text>
          <text x={175} y={30} fontSize={10} fontWeight={700} fill="var(--ink-soft)">
            {t('Galilee')}
          </text>
          <circle cx={60} cy={95} r={4} fill="var(--ink-soft)" />
          <text x={68} y={98} fontSize={9} fill="var(--ink-soft)">
            {t('Caesarea')}
          </text>
          <text x={110} y={198} fontSize={9} fill="var(--ink-soft)">
            {t('Beth-horon')}
          </text>
          {/* mountains east of Jerusalem */}
          {[0, 1, 2].map((k) => (
            <path key={k} d={`M${210 + k * 14} 175 l7 -12 l7 12 Z`} fill="var(--ink-soft)" opacity={0.35} />
          ))}
          <circle cx={JER.x} cy={JER.y} r={13} fill="var(--rubric)" />
          <text x={JER.x} y={JER.y + 30} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)">
            {t('Jerusalem')}
          </text>
          <circle cx={PELLA.x} cy={PELLA.y} r={9} fill="var(--accent)" />
          <text x={PELLA.x + 14} y={PELLA.y + 4} fontSize={11} fontWeight={800} fill="var(--ink)">
            {t('Pella')}
          </text>
          {s.armies === 'wall' && <motion.ellipse cx={JER.x} cy={JER.y} rx={24} ry={19} fill="none" stroke="var(--rubric)" strokeWidth={3} strokeDasharray="4 3" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6 }} />}
          {army.map((p, k) => (
            <motion.circle key={k} r={4} fill="#7f1d1d" stroke="#fca5a5" strokeWidth={1} initial={false} animate={{ cx: p.x, cy: p.y }} transition={{ duration: 1.4, delay: k * 0.03 }} />
          ))}
          {s.flee && (
            <g>
              <motion.path d={`M${JER.x + 6} ${JER.y - 8} C230 180 260 150 ${PELLA.x - 8} ${PELLA.y + 6}`} stroke="var(--accent)" strokeWidth={3} fill="none" strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.6 }} />
              <motion.path d={`M${JER.x - 10} ${JER.y - 4} C150 150 120 80 90 30`} stroke="var(--accent)" strokeWidth={2} fill="none" strokeDasharray="3 5" opacity={0.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.4 }} />
              <motion.path d={`M${JER.x - 8} ${JER.y + 8} C140 250 90 270 40 285`} stroke="var(--accent)" strokeWidth={2} fill="none" strokeDasharray="3 5" opacity={0.7} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.8, delay: 0.6 }} />
              <text x={70} y={24} fontSize={9} fill="var(--accent)" fontWeight={700}>
                {t('to Asia')}
              </text>
              <text x={30} y={278} fontSize={9} fill="var(--accent)" fontWeight={700}>
                {t('to Egypt')}
              </text>
            </g>
          )}
          <text x={392} y={292} textAnchor="end" fontSize={11} fontWeight={800} fill="var(--rubric)">
            {s.y}
          </text>
        </svg>
        <div>
          <div className="flex gap-1" aria-hidden>
            {steps.map((_, k) => (
              <button key={k} type="button" onClick={() => (setPlay(false), setI(k))} className="h-2 flex-1 rounded-full" style={{ background: k <= i ? 'var(--rubric)' : 'var(--rule)' }} />
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-3">
              <p className="text-xs font-bold uppercase tracking-widest text-rubric">{s.y}</p>
              <h3 className="text-xl font-bold">{s.h}</h3>
              <p className="mt-1 text-[0.98rem]">{s.x}</p>
              {s.note && <p className="mt-2 rounded-lg p-2 text-sm" style={{ background: 'color-mix(in srgb, var(--gold) 14%, transparent)' }}>{s.note}</p>}
              <p className="mt-2 text-xs font-semibold text-ink-soft">
                {s.refs.map(refLabel).join(' · ')} · {s.src}
              </p>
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
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--accent)' }}>
          <b>{t('Like Noah and Lot')}: </b>
          {t('God gave a window of escape before the judgement, and those who watched were not taken by surprise.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Luke 17:26-32', '2 Peter 2:5-9'].map(refLabel).join(' · ')}</span>
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--gold)' }}>
          <b>{t('Judgement begins with God’s house')}: </b>
          {t('Peter wrote in the mid-60s that the time had come for judgement to begin, and urged believers to stand firm while some went back to the old covenant.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['1 Peter 4:17', 'Hebrews 10:35-39'].map(refLabel).join(' · ')}</span>
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--rubric)' }}>
          <b>{t('Were any believers lost?')}: </b>
          {t('Christian tradition held that the church escaped, and no ancient source records Christians dying in the siege. Eusebius does not give numbers; “not one was lost” is an inference from his account.')}
        </p>
      </div>
    </div>
  )
}
