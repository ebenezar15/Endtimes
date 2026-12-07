import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

/** Step through a list automatically, with play, pause and replay. */
function useStepper(len: number, ms: number) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(reduce ? len - 1 : 0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= len - 1) return setPlay(false)
    const id = setTimeout(() => setI((n) => n + 1), ms)
    return () => clearTimeout(id)
  }, [play, i, len, ms])
  const toggle = () => (i >= len - 1 ? (setI(0), setPlay(true)) : setPlay(!play))
  return { i, setI: (n: number) => (setPlay(false), setI(n)), play, toggle }
}

function PlayBtn({ play, done, onClick }: { play: boolean; done: boolean; onClick: () => void }) {
  return (
    <button type="button" className="btn btn-primary py-1.5 text-sm" onClick={onClick}>
      {play ? t('Pause') : done ? t('Replay') : t('Play')}
    </button>
  )
}

/** Flowchart: the old reign (sin to bondage) and the new reign (Christ to freedom), each link breaking the old one. */
export function Flowchart() {
  const old = [
    { k: t('Sin'), r: 'Romans 5:12' },
    { k: t('Death'), r: 'Romans 6:23' },
    { k: t('The fear of death'), r: 'Hebrews 2:15' },
    { k: t('Lifelong slavery'), r: 'Hebrews 2:15' },
  ]
  const now = [
    { k: t('Christ shares our flesh and blood'), r: 'Hebrews 2:14', breaks: -1 },
    { k: t('The cross: he died to sin once for all'), r: 'Romans 6:10', breaks: 0 },
    { k: t('The resurrection: death no longer masters him'), r: 'Romans 6:9', breaks: 1 },
    { k: t('The devil’s power over death destroyed'), r: 'Hebrews 2:14', breaks: 2 },
    { k: t('Set free from slavery'), r: 'Hebrews 2:15', breaks: 3 },
    { k: t('They overcame, and did not love their lives to the death'), r: 'Revelation 12:11', breaks: -1 },
    { k: t('Death, the last enemy, destroyed'), r: '1 Corinthians 15:26, 54', breaks: -1 },
  ]
  const { i, setI, play, toggle } = useStepper(now.length, 1700)
  const broken = (k: number) => now.slice(0, i + 1).some((n) => n.breaks === k)
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-rubric">{t('The old reign')}</p>
          <div className="flex flex-col items-stretch">
            {old.map((o, k) => (
              <div key={k} className="flex flex-col items-center">
                <motion.div initial={false} animate={{ opacity: broken(k) ? 0.35 : 1, scale: broken(k) ? 0.95 : 1 }} className="relative w-full rounded-xl border-2 px-3 py-2.5 text-center font-bold" style={{ borderColor: 'var(--rubric)', background: 'color-mix(in srgb, var(--rubric) 12%, transparent)' }}>
                  {o.k}
                  <span className="block text-[0.7rem] font-semibold text-ink-soft">{refLabel(o.r)}</span>
                  {broken(k) && (
                    <motion.svg viewBox="0 0 100 40" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                      <motion.path d="M4 36 L96 4" stroke="var(--accent)" strokeWidth={4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.5 }} />
                    </motion.svg>
                  )}
                </motion.div>
                {k < old.length - 1 && (
                  <span className="py-0.5 text-lg text-rubric" aria-hidden>
                    ↓
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-widest text-accent">{t('The new reign')}</p>
          <div className="flex flex-col">
            {now.map((n, k) => (
              <div key={k} className="flex flex-col items-center">
                <motion.button type="button" onClick={() => setI(k)} initial={false} animate={{ opacity: k <= i ? 1 : 0.18, x: k <= i ? 0 : 16 }} transition={{ duration: 0.5 }} className="w-full rounded-xl border-2 px-3 py-2 text-left" style={{ borderColor: 'var(--accent)', background: k === i ? 'color-mix(in srgb, var(--accent) 22%, transparent)' : 'color-mix(in srgb, var(--accent) 8%, transparent)' }}>
                  <span className="mr-2 inline-flex size-6 items-center justify-center rounded-full text-xs font-black" style={{ background: 'var(--accent)', color: 'var(--accent-ink)' }}>
                    {k + 1}
                  </span>
                  <span className="font-semibold">{n.k}</span>
                  {n.breaks >= 0 && k <= i && <span className="ml-2 text-xs font-bold text-rubric">{t('breaks: {x}', { x: old[n.breaks].k })}</span>}
                  <span className="block pl-8 text-[0.7rem] font-semibold text-ink-soft">{refLabel(n.r)}</span>
                </motion.button>
                {k < now.length - 1 && (
                  <motion.span initial={false} animate={{ opacity: k < i ? 1 : 0.2 }} className="py-0.5 text-lg text-accent" aria-hidden>
                    ↓
                  </motion.span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex justify-center">
        <PlayBtn play={play} done={i >= now.length - 1} onClick={toggle} />
      </div>
    </div>
  )
}

/** Romans 5: the reign of death through Adam, and the “much more” reign of life through Christ, on a balance. */
export function TwoReigns() {
  const [side, setSide] = useState<'adam' | 'christ'>('adam')
  const christ = side === 'christ'
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <svg viewBox="-6 0 332 240" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={t('Two reigns on a balance')}>
        <polygon points="150,200 170,200 160,120" fill="var(--ink-soft)" opacity={0.6} />
        <motion.g initial={false} animate={{ rotate: christ ? -10 : 10 }} transition={{ type: 'spring', stiffness: 50, damping: 9 }} style={{ transformOrigin: '160px 120px' }}>
          <line x1={30} y1={120} x2={290} y2={120} stroke="var(--ink-soft)" strokeWidth={5} strokeLinecap="round" />
          <line x1={50} y1={120} x2={50} y2={150} stroke="var(--ink-soft)" strokeWidth={2} />
          <line x1={270} y1={120} x2={270} y2={150} stroke="var(--ink-soft)" strokeWidth={2} />
          <rect x={0} y={150} width={100} height={44} rx={8} fill="color-mix(in srgb, var(--rubric) 28%, var(--bg))" stroke="var(--rubric)" strokeWidth={2} />
          <text x={50} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)">
            {t('Adam')}
          </text>
          <text x={50} y={184} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
            {t('death reigned')}
          </text>
          <rect x={220} y={150} width={100} height={44} rx={8} fill="color-mix(in srgb, var(--accent) 28%, var(--bg))" stroke="var(--accent)" strokeWidth={2} />
          <text x={270} y={168} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)">
            {t('Christ')}
          </text>
          <text x={270} y={184} textAnchor="middle" fontSize={8} fill="var(--ink-soft)">
            {t('reign in life')}
          </text>
        </motion.g>
        <AnimatePresence>
          {christ && (
            <motion.text x={160} y={40} textAnchor="middle" fontSize={20} fontWeight={900} fill="var(--gold)" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}>
              {t('“Much more”')}
            </motion.text>
          )}
        </AnimatePresence>
      </svg>
      <div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setSide('adam')} className="chip cursor-pointer" style={!christ ? { background: 'var(--rubric)', color: '#fff', borderColor: 'transparent' } : undefined}>
            {t('In Adam')}
          </button>
          <button type="button" onClick={() => setSide('christ')} className="chip cursor-pointer" style={christ ? { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'transparent' } : undefined}>
            {t('In Christ')}
          </button>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={side} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3">
            {christ ? (
              <>
                <h3 className="text-xl font-bold text-accent">{t('Grace reigns, and we reign in life')}</h3>
                <p className="mt-1">{t('Much more will those who receive the abundance of grace reign in life through Jesus Christ. Grace reigns through righteousness to eternal life. In Christ all will be made alive.')}</p>
                <p className="mt-1 text-xs font-semibold text-ink-soft">{['Romans 5:17, 21', '1 Corinthians 15:22, 45'].map(refLabel).join(' · ')}</p>
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold text-rubric">{t('Sin reigned in death')}</h3>
                <p className="mt-1">{t('Through one man sin entered the world, and death through sin, and death reigned. Death is pictured as a king over humanity.')}</p>
                <p className="mt-1 text-xs font-semibold text-ink-soft">{['Romans 5:12, 14, 21'].map(refLabel).join(' · ')}</p>
              </>
            )}
          </motion.div>
        </AnimatePresence>
        <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
          {t('The overcomers of Revelation are this “reign in life” made visible: kings and priests who reign on the earth.')} <span className="font-semibold">{['Revelation 1:6', 'Revelation 5:10'].map(refLabel).join(' · ')}</span>
        </p>
      </div>
    </div>
  )
}

/** Death's story from Eden to the new creation, on a line a marker travels along. */
export function DeathStory() {
  const st = [
    { h: t('A warning'), x: t('In the day you eat of it you shall surely die.'), r: 'Genesis 2:17' },
    { h: t('Death enters'), x: t('Through one man sin entered the world, and death through sin.'), r: 'Romans 5:12' },
    { h: t('Death reigns'), x: t('Death reigned from Adam to Moses; all were held by fear of it.'), r: 'Romans 5:14' },
    { h: t('Christ tastes death for everyone'), x: t('By the grace of God he tasted death for everyone.'), r: 'Hebrews 2:9' },
    { h: t('Death abolished, life brought to light'), x: t('Christ abolished death and brought life and immortality to light through the gospel.'), r: '2 Timothy 1:10' },
    { h: t('The keys of death and Hades'), x: t('The risen Christ holds the keys: death no longer has the last word.'), r: 'Revelation 1:18' },
    { h: t('Swallowed up in victory'), x: t('At the last trumpet the dead are raised and death is swallowed up.'), r: '1 Corinthians 15:52-54' },
    { h: t('No more death'), x: t('Death and Hades are thrown into the lake; God wipes away every tear.'), r: 'Revelation 20:14; 21:4' },
  ]
  const { i, setI, play, toggle } = useStepper(st.length, 2200)
  const W = 640
  const px = (k: number) => 30 + (k / (st.length - 1)) * (W - 60)
  return (
    <div>
      <svg viewBox={`0 0 ${W} 110`} className="h-auto w-full" role="img" aria-label={t('The story of death, from Eden to the new creation')}>
        <defs>
          <linearGradient id="ds-g" gradientUnits="userSpaceOnUse" x1="30" x2="610" y1="0" y2="0">
            <stop offset="0" stopColor="#ef7a64" />
            <stop offset="0.45" stopColor="#94a3b8" />
            <stop offset="1" stopColor="#5cc8b8" />
          </linearGradient>
        </defs>
        <line x1={30} x2={W - 30} y1={55} y2={55} stroke="url(#ds-g)" strokeWidth={6} strokeLinecap="round" />
        <motion.line x1={px(3)} x2={px(3)} y1={20} y2={90} stroke="var(--gold)" strokeWidth={2} strokeDasharray="4 4" />
        <text x={px(3)} y={14} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--gold)">
          {t('The cross')}
        </text>
        {st.map((_, k) => (
          <g key={k} onClick={() => setI(k)} style={{ cursor: 'pointer' }}>
            <circle cx={px(k)} cy={55} r={k === i ? 13 : 9} fill={k <= i ? (k < 3 ? 'var(--rubric)' : 'var(--accent)') : 'var(--bg-2, var(--bg))'} stroke={k < 3 ? 'var(--rubric)' : 'var(--accent)'} strokeWidth={2.5} />
            <text x={px(k)} y={59} textAnchor="middle" fontSize={10} fontWeight={900} fill={k <= i ? 'var(--bg)' : 'var(--ink-soft)'}>
              {k + 1}
            </text>
          </g>
        ))}
        <motion.g initial={false} animate={{ x: px(i) - px(0) }} transition={{ type: 'spring', stiffness: 70, damping: 15 }}>
          <path d={`M${px(0) - 7} 88 l7 -12 l7 12 Z`} fill="var(--gold)" />
        </motion.g>
      </svg>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 rounded-xl border border-rule p-4" style={{ borderLeft: `5px solid ${i < 3 ? 'var(--rubric)' : 'var(--accent)'}` }}>
          <h3 className="text-lg font-bold">
            {i + 1}. {st[i].h}
          </h3>
          <p className="mt-1">{st[i].x}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{st[i].r.split('; ').map(refLabel).join(' · ')}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex justify-center">
        <PlayBtn play={play} done={i >= st.length - 1} onClick={toggle} />
      </div>
    </div>
  )
}

/** Who conquers in Revelation? Every use of “overcome” (nikaō) moves the rope. */
export function WhoConquers() {
  const st = [
    { h: t('The Lamb has conquered'), x: t('The Lion of Judah has conquered: the slain Lamb opens the scroll.'), r: 'Revelation 5:5-6', pull: 2 },
    { h: t('A rider goes out conquering'), x: t('The white horse goes out conquering and to conquer.'), r: 'Revelation 6:2', pull: 1 },
    { h: t('The beast “conquers” the saints'), x: t('The beast makes war on the saints and overcomes them: they are killed.'), r: 'Revelation 11:7; 13:7', pull: -2 },
    { h: t('Yet they conquered the dragon'), x: t('By the blood of the Lamb and the word of their testimony, loving not their lives to the death. Their death was their victory.'), r: 'Revelation 12:11', pull: 3 },
    { h: t('Victors over the beast'), x: t('They stand by the sea of glass, having conquered the beast and its image, singing the song of Moses and the Lamb.'), r: 'Revelation 15:2-3', pull: 2 },
    { h: t('The Lamb will conquer them'), x: t('They make war on the Lamb, and the Lamb conquers them, for he is Lord of lords.'), r: 'Revelation 17:14', pull: 2 },
    { h: t('The overcomer inherits all things'), x: t('The one who overcomes inherits all things: I will be his God and he will be my son.'), r: 'Revelation 21:7', pull: 2 },
  ]
  const { i, setI, play, toggle } = useStepper(st.length, 2400)
  const pos = st.slice(0, i + 1).reduce((a, s) => a + s.pull, 0)
  const max = st.reduce((a, s) => a + Math.max(0, s.pull), 0)
  const shift = Math.max(-1, Math.min(1, pos / max)) * 70
  return (
    <div>
      <svg viewBox="-80 0 560 130" className="mx-auto h-auto w-full max-w-[760px]" role="img" aria-label={t('A tug of war between the Lamb and the dragon')}>
        <line x1={200} x2={200} y1={20} y2={110} stroke="var(--ink-soft)" strokeDasharray="4 4" />
        <text x={-72} y={20} fontSize={12} fontWeight={800} fill="var(--rubric)">
          {t('The dragon and the beast')}
        </text>
        <text x={472} y={20} textAnchor="end" fontSize={12} fontWeight={800} fill="var(--accent)">
          {t('The Lamb and his people')}
        </text>
        <motion.g initial={false} animate={{ x: shift }} transition={{ type: 'spring', stiffness: 40, damping: 10 }}>
          <path d="M60 70 C120 64 280 76 340 70" stroke="var(--gold)" strokeWidth={6} fill="none" />
          <rect x={194} y={60} width={12} height={22} rx={3} fill="var(--gold)" />
          <circle cx={45} cy={70} r={18} fill="var(--rubric)" />
          <text x={45} y={75} textAnchor="middle" fontSize={14} fontWeight={900} fill="#fff">
            🐉
          </text>
          <circle cx={355} cy={70} r={18} fill="var(--accent)" />
          <text x={355} y={75} textAnchor="middle" fontSize={14} fontWeight={900} fill="var(--accent-ink)">
            🐑
          </text>
        </motion.g>
      </svg>
      <div className="mt-2 flex gap-1" aria-hidden>
        {st.map((s, k) => (
          <button key={k} type="button" onClick={() => setI(k)} className="h-2 flex-1 rounded-full" style={{ background: k <= i ? (s.pull < 0 ? 'var(--rubric)' : 'var(--accent)') : 'var(--rule)' }} />
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={i} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl border border-rule p-4" style={{ borderLeft: `5px solid ${st[i].pull < 0 ? 'var(--rubric)' : 'var(--accent)'}` }}>
          <h3 className="text-lg font-bold">{st[i].h}</h3>
          <p className="mt-1">{st[i].x}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{st[i].r.split('; ').map(refLabel).join(' · ')}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-ink-soft">{t('The Greek nikaō, “to conquer, overcome”, runs through the whole book. The beast’s “victory” is the saints’ death; their death is the Lamb’s victory.')}</p>
        <PlayBtn play={play} done={i >= st.length - 1} onClick={toggle} />
      </div>
    </div>
  )
}
