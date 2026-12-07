import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'
import { DeathStory, Flowchart, TwoReigns, WhoConquers } from './OvercomersMore'

const Refs = ({ refs }: { refs: string[] }) => <p className="mt-1 text-xs font-semibold text-ink-soft">{refs.map(refLabel).join(' · ')}</p>

function Tabs({ tab, setTab }: { tab: string; setTab: (s: string) => void }) {
  const tabs: [string, string][] = [
    ['chains', t('Two enemies, two chains')],
    ['flow', t('Flowchart: two reigns')],
    ['adam', t('In Adam, in Christ')],
    ['story', t('Death’s story')],
    ['keys', t('How they overcame')],
    ['war', t('Who conquers?')],
    ['promises', t('Promises to the overcomer')],
    ['paths', t('Escape, or overcome?')],
  ]
  return (
    <div className="flex flex-wrap gap-1.5" role="tablist">
      {tabs.map(([k, l]) => (
        <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="chip cursor-pointer" style={tab === k ? { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'transparent' } : undefined}>
          {l}
        </button>
      ))}
    </div>
  )
}

/** A person bound by two chains, sin and death; the cross breaks one and the resurrection the other. */
function Chains() {
  const steps = [
    { h: t('Bound by fear'), x: t('All their lifetime people were held in slavery by the fear of death.'), refs: ['Hebrews 2:15'] },
    { h: t('Sin is the sting'), x: t('The wages of sin is death, and the sting of death is sin. The first enemy gives the last its power.'), refs: ['Romans 6:23', '1 Corinthians 15:56'] },
    { h: t('The cross breaks sin'), x: t('He died to sin once for all; sin will have no dominion over you.'), refs: ['Romans 6:10, 14', 'Colossians 2:14-15'] },
    { h: t('The resurrection breaks death'), x: t('Through death he destroyed the one who had the power of death, the devil. Christ, raised from the dead, will never die again.'), refs: ['Hebrews 2:14', 'Romans 6:9', '2 Timothy 1:10'] },
    { h: t('Free from fear'), x: t('Released from slavery, his people no longer live under the fear of death. The last enemy, death itself, is swallowed up at the resurrection.'), refs: ['Hebrews 2:15', '1 Corinthians 15:26, 54'] },
  ]
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= steps.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((n) => n + 1), 2800)
    return () => clearTimeout(id)
  }, [play, i, steps.length])
  const sinBroken = i >= 2
  const deathBroken = i >= 3
  const free = i >= 4
  const links = (y0: number, color: string, broken: boolean, dir: 1 | -1) =>
    Array.from({ length: 5 }, (_, k) => (
      <motion.ellipse
        key={k}
        cx={160 + dir * (30 + k * 18)}
        cy={y0}
        rx={9}
        ry={6}
        fill="none"
        stroke={color}
        strokeWidth={4}
        initial={false}
        animate={broken ? { x: dir * (30 + k * 14), y: 40 + k * 10, rotate: dir * (40 + k * 20), opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
        transition={{ duration: 1.1, delay: k * 0.06 }}
      />
    ))
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 320 260" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={steps[i].h}>
        <defs>
          <radialGradient id="ov-light">
            <stop offset="0" stopColor="var(--gold)" stopOpacity={0.7} />
            <stop offset="1" stopColor="var(--gold)" stopOpacity={0} />
          </radialGradient>
        </defs>
        <motion.circle cx={160} cy={110} r={110} fill="url(#ov-light)" initial={false} animate={{ opacity: free ? 1 : 0, scale: free ? 1 : 0.4 }} transition={{ duration: 1.2 }} />
        {/* the cross and the empty tomb, lighting up in turn */}
        <motion.g initial={false} animate={{ opacity: sinBroken ? 1 : 0.2 }}>
          <path d="M40 40 v50 M26 54 h28" stroke="var(--rubric)" strokeWidth={6} strokeLinecap="round" />
          <text x={40} y={108} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--rubric)">
            {t('The cross')}
          </text>
        </motion.g>
        <motion.g initial={false} animate={{ opacity: deathBroken ? 1 : 0.2 }}>
          <path d="M262 92 a18 18 0 0 1 36 0 v6 h-36 Z" fill="none" stroke="var(--accent)" strokeWidth={4} />
          <circle cx={302} cy={88} r={8} fill="var(--accent)" opacity={0.6} />
          <text x={280} y={116} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--accent)">
            {t('The empty tomb')}
          </text>
        </motion.g>
        {/* the person */}
        <motion.g initial={false} animate={{ y: free ? -18 : 0 }} transition={{ duration: 1, type: 'spring' }}>
          <circle cx={160} cy={86} r={16} fill="var(--ink)" opacity={0.85} />
          <path d="M160 102 v56 M160 118 l-26 18 M160 118 l26 18 M160 158 l-18 34 M160 158 l18 34" stroke="var(--ink)" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          {free && (
            <motion.path d="M134 136 l-14 -40 M186 136 l14 -40" stroke="var(--gold)" strokeWidth={5} strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.4 }} />
          )}
        </motion.g>
        {links(136, 'var(--rubric)', sinBroken, -1)}
        {links(176, 'var(--ink-soft)', deathBroken, 1)}
        <motion.text x={60} y={160} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--rubric)" initial={false} animate={{ opacity: sinBroken ? 0.25 : 1 }}>
          {t('Sin')}
        </motion.text>
        <motion.text x={262} y={200} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink-soft)" initial={false} animate={{ opacity: deathBroken ? 0.25 : 1 }}>
          {t('Death')}
        </motion.text>
        <motion.text x={160} y={240} textAnchor="middle" fontSize={13} fontWeight={900} initial={false} animate={{ fill: free ? 'var(--gold)' : 'var(--ink-soft)' }}>
          {free ? t('Free from the fear of death') : t('Held by the fear of death')}
        </motion.text>
      </svg>
      <div>
        <div className="flex gap-1" aria-hidden>
          {steps.map((_, k) => (
            <button key={k} type="button" onClick={() => (setPlay(false), setI(k))} className="h-2 flex-1 rounded-full" style={{ background: k <= i ? 'var(--accent)' : 'var(--rule)' }} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-3">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">{t('Step {n} of {m}', { n: i + 1, m: steps.length })}</p>
            <h3 className="text-xl font-bold">{steps[i].h}</h3>
            <p className="mt-1 text-[0.98rem]">{steps[i].x}</p>
            <Refs refs={steps[i].refs} />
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
        <div className="mt-4 grid grid-cols-2 gap-2 text-center text-sm">
          <div className="rounded-xl p-2.5" style={{ background: 'color-mix(in srgb, var(--rubric) 12%, transparent)' }}>
            <b className="block text-rubric">{t('The first enemy: sin')}</b>
            {t('Dealt with at the cross')}
          </div>
          <div className="rounded-xl p-2.5" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
            <b className="block text-accent">{t('The last enemy: death')}</b>
            {t('Defeated in the resurrection')}
          </div>
        </div>
      </div>
    </div>
  )
}

/** Revelation 12:11: three ways they overcame, orbiting the Lamb's victory. */
function Keys() {
  const keys = [
    { k: t('The blood of the Lamb'), v: t('Their confidence was not their record but his sacrifice: the accuser had nothing left to say.'), refs: ['Revelation 12:10-11', 'Revelation 1:5', 'Romans 8:33-34'], color: 'var(--rubric)' },
    { k: t('The word of their testimony'), v: t('They kept bearing witness to Jesus, as the faithful witness himself did before Pilate.'), refs: ['Revelation 1:9', 'Revelation 6:9', '1 Timothy 6:13'], color: 'var(--gold)' },
    { k: t('They did not love their lives to the death'), v: t('Death could no longer frighten them. The proof of their victory was that the fear of death had lost its hold.'), refs: ['Revelation 2:10', 'Revelation 12:11', 'Philippians 1:21'], color: 'var(--accent)' },
  ]
  const reduce = useReducedMotion()
  const [sel, setSel] = useState(0)
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 300 300" className="mx-auto h-auto w-full max-w-[380px]" role="img" aria-label={t('Three ways they overcame')}>
        <circle cx={150} cy={150} r={100} fill="none" stroke="var(--rule)" strokeDasharray="4 6" />
        <motion.g animate={reduce ? undefined : { rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: '150px 150px' }}>
          {keys.map((k, i) => {
            const a = (i / 3) * Math.PI * 2 - Math.PI / 2
            const x = 150 + Math.cos(a) * 100
            const y = 150 + Math.sin(a) * 100
            return (
              <g key={i} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
                <circle cx={x} cy={y} r={sel === i ? 30 : 24} fill={k.color} opacity={sel === i ? 1 : 0.65} />
                <motion.text x={x} y={y + 6} textAnchor="middle" fontSize={18} fontWeight={900} fill="var(--bg)" animate={reduce ? undefined : { rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }} style={{ transformOrigin: `${x}px ${y}px` }}>
                  {i + 1}
                </motion.text>
              </g>
            )
          })}
        </motion.g>
        <circle cx={150} cy={150} r={44} fill="color-mix(in srgb, var(--gold) 25%, var(--bg))" stroke="var(--gold)" strokeWidth={2} />
        <path d="M132 146 l6 -16 l12 10 l12 -10 l6 16 Z" fill="var(--gold)" />
        <text x={150} y={168} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--ink)">
          {t('The Lamb’s victory')}
        </text>
      </svg>
      <div>
        <p className="text-[0.98rem]">{t('Revelation 12 shows the dragon thrown down after the Lamb’s victory, and then his people overcoming him on earth in three ways.')}</p>
        <div className="mt-3 space-y-2">
          {keys.map((k, i) => (
            <button key={i} type="button" onClick={() => setSel(i)} className="block w-full rounded-xl border border-rule p-3 text-left" style={sel === i ? { borderColor: k.color, background: `color-mix(in srgb, ${k.color} 12%, transparent)` } : undefined}>
              <span className="font-bold" style={{ color: k.color }}>
                {i + 1}. {k.k}
              </span>
              {sel === i && (
                <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-1 block">
                  {k.v}
                  <span className="mt-1 block text-xs font-semibold text-ink-soft">{k.refs.map(refLabel).join(' · ')}</span>
                </motion.span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/** The seven promises of Revelation 2-3 and the last in 21:7, as cards that turn over. */
function Promises() {
  const ps = [
    { c: t('Ephesus'), p: t('To eat from the tree of life'), r: 'Revelation 2:7' },
    { c: t('Smyrna'), p: t('Not hurt by the second death'), r: 'Revelation 2:11' },
    { c: t('Pergamum'), p: t('Hidden manna and a white stone with a new name'), r: 'Revelation 2:17' },
    { c: t('Thyatira'), p: t('Authority over the nations, and the morning star'), r: 'Revelation 2:26-28' },
    { c: t('Sardis'), p: t('White garments; a name never blotted out'), r: 'Revelation 3:5' },
    { c: t('Philadelphia'), p: t('A pillar in God’s temple, bearing his name'), r: 'Revelation 3:12' },
    { c: t('Laodicea'), p: t('To sit with Christ on his throne'), r: 'Revelation 3:21' },
    { c: t('The new creation'), p: t('To inherit all things, as God’s son'), r: 'Revelation 21:7' },
  ]
  const [open, setOpen] = useState<Set<number>>(new Set())
  const toggle = (i: number) => setOpen((s) => (s.has(i) ? new Set([...s].filter((x) => x !== i)) : new Set([...s, i])))
  return (
    <div>
      <p className="text-[0.98rem]">{t('Every letter to the churches ends with a promise “to the one who overcomes”. The book is written to make overcomers. Tap each church.')}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {ps.map((x, i) => (
          <button key={i} type="button" onClick={() => toggle(i)} className="relative h-28 [perspective:800px]">
            <motion.span initial={false} animate={{ rotateY: open.has(i) ? 180 : 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 block [transform-style:preserve-3d]">
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-xl p-2 text-center [backface-visibility:hidden]" style={{ background: i === 7 ? 'var(--gold)' : 'var(--accent)', color: 'var(--accent-ink)' }}>
                <span className="text-2xl font-black">{i < 7 ? i + 1 : '★'}</span>
                <span className="text-sm font-bold">{x.c}</span>
              </span>
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-rule p-2 text-center text-sm [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: 'var(--bg-2, var(--bg))' }}>
                <span className="font-semibold leading-snug">{x.p}</span>
                <span className="mt-1 text-[0.7rem] font-semibold text-ink-soft">{refLabel(x.r)}</span>
              </span>
            </motion.span>
          </button>
        ))}
      </div>
    </div>
  )
}

/** Two expectations drawn as lines: the enemy's power rising until rescue, or falling under the Lamb's victory. */
function Paths() {
  const [k, setK] = useState<'escape' | 'overcome'>('overcome')
  const esc = k === 'escape'
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div>
        <div className="flex flex-wrap gap-1.5">
          <button type="button" onClick={() => setK('escape')} className="chip cursor-pointer" style={esc ? { background: 'var(--rubric)', color: '#fff', borderColor: 'transparent' } : undefined}>
            {t('Waiting to escape')}
          </button>
          <button type="button" onClick={() => setK('overcome')} className="chip cursor-pointer" style={!esc ? { background: 'var(--accent)', color: 'var(--accent-ink)', borderColor: 'transparent' } : undefined}>
            {t('Overcoming now')}
          </button>
        </div>
        <svg viewBox="0 0 320 200" className="mt-3 h-auto w-full" role="img" aria-label={esc ? t('The enemy’s power rising until the church is removed') : t('The enemy’s power falling as the Lamb’s victory spreads')}>
          <line x1={30} y1={170} x2={310} y2={170} stroke="var(--rule)" />
          <line x1={30} y1={20} x2={30} y2={170} stroke="var(--rule)" />
          <text x={34} y={18} fontSize={9} fill="var(--ink-soft)">
            {t('Power over God’s people')}
          </text>
          <text x={306} y={30} textAnchor="end" fontSize={9} fill="var(--ink-soft)">
            {t('Time')} →
          </text>
          <motion.path key={k} d={esc ? 'M30 150 C120 140 200 100 260 30' : 'M30 40 C90 60 150 120 300 160'} fill="none" stroke={esc ? 'var(--rubric)' : 'var(--accent)'} strokeWidth={4} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4 }} />
          {esc ? (
            <motion.g initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
              <path d="M270 40 l14 -22 M284 18 l-8 2 M284 18 l1 8" stroke="var(--ink-soft)" strokeWidth={2} fill="none" />
              <text x={262} y={60} textAnchor="end" fontSize={10} fontWeight={700} fill="var(--rubric)">
                {t('Church removed')}
              </text>
            </motion.g>
          ) : (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.3 }}>
              <path d="M36 48 l8 -14 l8 14 Z" fill="var(--gold)" />
              <text x={58} y={46} fontSize={10} fontWeight={700} fill="var(--accent)">
                {t('The cross and resurrection')}
              </text>
              <text x={300} y={190} textAnchor="end" fontSize={10} fontWeight={700} fill="var(--accent)">
                {t('Death, the last enemy, destroyed')}
              </text>
            </motion.g>
          )}
        </svg>
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={k} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="self-center">
          {esc ? (
            <>
              <h3 className="text-xl font-bold text-rubric">{t('Waiting to escape')}</h3>
              <p className="mt-1">{t('Much end-times teaching expects the enemy’s power to grow until Jesus comes to take his church away. The church’s task becomes holding on until it is rescued.')}</p>
            </>
          ) : (
            <>
              <h3 className="text-xl font-bold text-accent">{t('Overcoming now')}</h3>
              <p className="mt-1">{t('Revelation shows a people in whom the Lamb’s victory becomes so real that the enemy loses his power to rule them. The strong man is bound; the gates of Hades do not prevail; God crushes Satan under his people’s feet.')}</p>
              <Refs refs={['Matthew 12:29', 'Matthew 16:18', 'Romans 16:20', 'Revelation 12:11']} />
            </>
          )}
          <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
            {t('Believers still die. What is broken now is death’s dominion and its fear; death itself is swallowed up at the resurrection, and it is Christ, not the church, who destroys it.')}
          </p>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

/**
 * Overcoming sin and death: the chains of Hebrews 2:14-15 broken by the cross and the resurrection, the three keys of
 * Revelation 12:11, the promises to the overcomer, and two expectations of the age compared.
 */
export function Overcomers() {
  const [tab, setTab] = useState('chains')
  return (
    <div className="leaf p-4 sm:p-6">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="mb-4 grid gap-2 sm:grid-cols-3">
        {[
          [t('Sin'), t('destroyed on the cross'), 'var(--rubric)', 'Romans 6:10'],
          [t('Death'), t('destroyed in the resurrection'), 'var(--ink-soft)', '1 Corinthians 15:26'],
          [t('His people'), t('overcome through the Lamb'), 'var(--accent)', 'Revelation 12:11'],
        ].map(([a, b, c, r], k) => (
          <motion.div key={k} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.15 * k }} className="rounded-xl p-3 text-center" style={{ background: `color-mix(in srgb, ${c} 14%, transparent)`, borderTop: `4px solid ${c}` }}>
            <b className="block text-lg" style={{ color: c }}>
              {a}
            </b>
            <span className="block text-sm">{b}</span>
            <span className="block text-[0.7rem] font-semibold text-ink-soft">{refLabel(r)}</span>
          </motion.div>
        ))}
      </motion.div>
      <Tabs tab={tab} setTab={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
          {tab === 'chains' ? <Chains /> : tab === 'flow' ? <Flowchart /> : tab === 'adam' ? <TwoReigns /> : tab === 'story' ? <DeathStory /> : tab === 'keys' ? <Keys /> : tab === 'war' ? <WhoConquers /> : tab === 'promises' ? <Promises /> : <Paths />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
