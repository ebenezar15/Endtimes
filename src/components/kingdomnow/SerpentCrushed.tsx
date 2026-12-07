import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

const Refs = ({ refs }: { refs: string[] }) => <p className="mt-1 text-xs font-semibold text-ink-soft">{refs.map(refLabel).join(' · ')}</p>

function Tabs({ tab, setTab }: { tab: string; setTab: (s: string) => void }) {
  const tabs: [string, string][] = [
    ['promise', t('The promise unfolds')],
    ['seeds', t('Two seeds')],
    ['check', t('Checking the claims')],
    ['today', t('The adversary today')],
    ['face', t('Flowchart: facing the enemy')],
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

/** Genesis 3:15 traced to its fulfilment; the serpent is struck step by step. */
function PromiseUnfolds() {
  const steps = [
    { y: t('Eden'), h: t('The first gospel'), x: t('God puts enmity between the serpent and the woman, and between their seeds. Her seed will crush the serpent’s head; the serpent will strike his heel.'), refs: ['Genesis 3:15'], hit: 0 },
    { y: t('Abraham to David'), h: t('The seed narrows'), x: t('The promised seed runs through Abraham and David to one Seed, who is Christ.'), refs: ['Genesis 22:18', 'Galatians 3:16'], hit: 0 },
    { y: t('AD 30'), h: t('The heel struck, the head crushed'), x: t('At the cross the serpent struck Christ’s heel, but through death he destroyed the one who had the power of death, disarmed the powers and cast out the ruler of this world.'), refs: ['Hebrews 2:14', 'Colossians 2:15', 'John 12:31', '1 John 3:8'], hit: 1 },
    { y: t('c. AD 57'), h: t('“Soon, under your feet”'), x: t('Paul tells the Roman believers that the God of peace will soon crush Satan under their feet: the victory of the Seed applied through his people.'), refs: ['Romans 16:20', 'Luke 10:18-19'], hit: 2 },
    { y: t('AD 70'), h: t('The persecuting order falls'), x: t('Many partial preterists read the fall of Jerusalem as that soon crushing: the leaders who killed the prophets and persecuted the church were judged in that generation, and the old order passed.'), refs: ['Matthew 23:33-36', '1 Thessalonians 2:14-16', 'Revelation 12:9-11'], hit: 3 },
    { y: t('At the end'), h: t('The final blow'), x: t('The devil is thrown into the lake of fire, and the last enemy, death, is destroyed.'), refs: ['Revelation 20:10', '1 Corinthians 15:26'], hit: 4 },
  ]
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= steps.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((n) => n + 1), 2700)
    return () => clearTimeout(id)
  }, [play, i, steps.length])
  const hit = steps[i].hit
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 320 220" className="mx-auto h-auto w-full max-w-[430px]" role="img" aria-label={t('The serpent’s head crushed under a heel')}>
        <rect x={0} y={170} width={320} height={50} rx={10} fill="color-mix(in srgb, var(--gold) 12%, transparent)" />
        {/* serpent body, flattening as it is struck */}
        <motion.path
          initial={false}
          animate={{ d: hit >= 1 ? 'M40 175 C80 172 110 178 150 174 C190 170 220 178 250 175' : 'M40 175 C70 120 110 210 150 150 C190 100 220 190 250 140' }}
          transition={{ duration: 1 }}
          fill="none"
          stroke="#16a34a"
          strokeWidth={14}
          strokeLinecap="round"
          opacity={hit >= 4 ? 0.25 : 0.9}
        />
        <motion.g initial={false} animate={{ y: hit >= 1 ? 30 : 0, opacity: hit >= 4 ? 0.2 : 1 }} transition={{ duration: 1 }}>
          <ellipse cx={262} cy={140} rx={20} ry={13} fill="#15803d" />
          <circle cx={268} cy={136} r={2.5} fill="#fde047" />
          <path d="M282 142 l12 -3 M282 142 l12 4" stroke="var(--rubric)" strokeWidth={2} />
        </motion.g>
        {/* the heel coming down */}
        <motion.g initial={false} animate={{ y: hit >= 1 ? 0 : -110 }} transition={{ type: 'spring', stiffness: 60, damping: 12 }}>
          <path d="M238 60 h44 v72 q0 18 -22 18 h-30 q-14 0 -14 -12 v-8 q0 -10 14 -10 h8 Z" fill="color-mix(in srgb, var(--accent) 70%, var(--bg))" stroke="var(--accent)" strokeWidth={2} />
          {hit >= 1 && <motion.circle cx={212} cy={150} r={5} fill="var(--rubric)" initial={{ scale: 0 }} animate={{ scale: [0, 1.4, 1] }} transition={{ delay: 0.6 }} />}
        </motion.g>
        {hit >= 1 && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}>
            {[0, 1, 2, 3, 4, 5].map((k) => {
              const a = (k / 6) * Math.PI - Math.PI
              return <line key={k} x1={262 + Math.cos(a) * 30} y1={170 + Math.sin(a) * 26} x2={262 + Math.cos(a) * 44} y2={170 + Math.sin(a) * 38} stroke="var(--gold)" strokeWidth={3} strokeLinecap="round" />
            })}
          </motion.g>
        )}
        <text x={20} y={30} fontSize={11} fontWeight={800} fill="var(--rubric)">
          {steps[i].y}
        </text>
        <text x={20} y={46} fontSize={10} fill="var(--ink-soft)">
          {[t('promised'), t('promised'), t('decisive blow'), t('applied through his people'), t('outworked in history'), t('final')][i]}
        </text>
      </svg>
      <div>
        <div className="flex gap-1" aria-hidden>
          {steps.map((_, k) => (
            <button key={k} type="button" onClick={() => (setPlay(false), setI(k))} className="h-2 flex-1 rounded-full" style={{ background: k <= i ? 'var(--accent)' : 'var(--rule)' }} />
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="mt-3">
            <p className="text-xs font-bold uppercase tracking-widest text-accent">{steps[i].y}</p>
            <h3 className="text-xl font-bold">{steps[i].h}</h3>
            <p className="mt-1">{steps[i].x}</p>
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
      </div>
    </div>
  )
}

/** The two lines of Genesis 3:15 traced through Scripture: by conduct and allegiance, never by race. */
function Seeds() {
  const woman = [
    { k: t('Abel, righteous'), r: '1 John 3:12' },
    { k: t('The Seed: Christ'), r: 'Galatians 3:16' },
    { k: t('All who belong to Christ'), r: 'Galatians 3:29' },
    { k: t('Children of God, known by love'), r: '1 John 3:10' },
  ]
  const serpent = [
    { k: t('Cain, “of the evil one”'), r: '1 John 3:12' },
    { k: t('“Brood of vipers”'), r: 'Matthew 3:7; 12:34; 23:33' },
    { k: t('“Of your father the devil”: murder and lies'), r: 'John 8:44' },
    { k: t('Known by hatred and sin'), r: '1 John 3:8-10' },
  ]
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] gap-y-2">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-accent">{t('Seed of the woman')}</p>
        <span />
        <p className="text-center text-xs font-bold uppercase tracking-widest text-rubric">{t('Seed of the serpent')}</p>
        {woman.map((w, k) => (
          <div key={k} className="contents">
            <motion.div initial={{ opacity: 0, x: -14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.15 }} className="rounded-xl border-2 p-2.5 text-sm font-semibold" style={{ borderColor: 'var(--accent)', background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}>
              {w.k}
              <span className="block text-[0.7rem] text-ink-soft">{w.r.split('; ').map(refLabel).join(' · ')}</span>
            </motion.div>
            <motion.span initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.3 + k * 0.15 }} className="flex items-center justify-center text-lg font-black text-gold" aria-hidden>
              ⚔
            </motion.span>
            <motion.div initial={{ opacity: 0, x: 14 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: k * 0.15 }} className="rounded-xl border-2 p-2.5 text-sm font-semibold" style={{ borderColor: 'var(--rubric)', background: 'color-mix(in srgb, var(--rubric) 10%, transparent)' }}>
              {serpent[k].k}
              <span className="block text-[0.7rem] text-ink-soft">{serpent[k].r.split('; ').map(refLabel).join(' · ')}</span>
            </motion.div>
          </div>
        ))}
      </div>
      <p className="mt-4 rounded-xl border border-rule p-3 text-sm" style={{ borderLeft: '4px solid var(--rubric)' }}>
        <b>{t('Handle with care')}: </b>
        {t('“Seed of the serpent” in Scripture describes conduct and allegiance: murder, lies and opposing God. It is never about biology or race. The so-called “serpent seed” teaching, that some people descend physically from the serpent, is a heresy that has been used to stir hatred of Jewish people. Jesus, his mother and the apostles were Jews, and many priests came to faith.')}
        <span className="mt-1 block text-xs font-semibold text-ink-soft">{['John 4:22', 'Acts 6:7', 'Romans 9:1-5'].map(refLabel).join(' · ')}</span>
      </p>
    </div>
  )
}

/** Each claim in the post, checked against the text. */
function Check() {
  const rows = [
    { c: t('Paul said the adversary would soon be crushed under their feet.'), v: 'yes', a: t('Yes. “The God of peace will soon crush Satan under your feet.”'), refs: ['Romans 16:20'] },
    { c: t('The religious leaders were called a “brood of vipers”.'), v: 'yes', a: t('Yes, by John the Baptist and by Jesus, who also said they would bear the blood of the prophets in that generation.'), refs: ['Matthew 3:7', 'Matthew 23:33-36'] },
    { c: t('Jesus called the temple “the synagogue of the adversary”.'), v: 'no', a: t('No. “Synagogue of Satan” is said by the risen Christ about local opponents of the churches in Smyrna and Philadelphia. Jesus called the temple “my Father’s house”, then a den of robbers, then “your house, left desolate”.'), refs: ['Revelation 2:9', 'Revelation 3:9', 'Matthew 21:13', 'Matthew 23:38'] },
    { c: t('The leaders were the “serpent seed”.'), v: 'part', a: t('Only as spiritual language: “you are of your father the devil” describes their deeds. Never as physical descent.'), refs: ['John 8:44', '1 John 3:10-12'] },
    { c: t('The temple system was the pinnacle of the adversarial system.'), v: 'part', a: t('The persecution of the early church was centred on Jerusalem’s leadership, and Revelation’s harlot is drunk with the saints’ blood. But the temple itself was God’s house, which Jesus cleansed and wept over.'), refs: ['Acts 4:1-3', '1 Thessalonians 2:14-16', 'Luke 19:41-44'] },
    { c: t('Genesis 3:15 was fulfilled the moment the temple fell.'), v: 'part', a: t('The New Testament places the decisive crushing at the cross. AD 70 can be read as the “soon” crushing under the church’s feet that Romans 16:20 promised, and the final blow comes in Revelation 20:10.'), refs: ['Hebrews 2:14', 'Colossians 2:15', 'Romans 16:20', 'Revelation 20:10'] },
  ]
  const look: Record<string, { s: string; c: string; l: string }> = {
    yes: { s: '✓', c: 'var(--accent)', l: t('Supported') },
    part: { s: '~', c: 'var(--gold)', l: t('Partly; needs care') },
    no: { s: '✕', c: 'var(--rubric)', l: t('Not in the text') },
  }
  const [open, setOpen] = useState<number | null>(2)
  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <motion.button key={i} type="button" onClick={() => setOpen(open === i ? null : i)} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }} className="block w-full rounded-xl border border-rule p-3 text-left" style={{ borderLeft: `5px solid ${look[r.v].c}` }}>
          <span className="flex items-start gap-3">
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + i * 0.08, type: 'spring' }} className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-sm font-black" style={{ background: look[r.v].c, color: 'var(--bg)' }}>
              {look[r.v].s}
            </motion.span>
            <span className="min-w-0">
              <span className="block font-semibold">{r.c}</span>
              <span className="block text-xs font-bold" style={{ color: look[r.v].c }}>
                {look[r.v].l}
              </span>
              <AnimatePresence>
                {open === i && (
                  <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="block overflow-hidden">
                    <span className="mt-1 block text-[0.95rem]">{r.a}</span>
                    <span className="mt-1 block text-xs font-semibold text-ink-soft">{r.refs.map(refLabel).join(' · ')}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </span>
        </motion.button>
      ))}
    </div>
  )
}

/** What a crushed head means for how we see the adversary now: cards that turn over. */
function Today() {
  const cards = [
    { k: t('Defeated, not dominant'), v: t('He disarmed the rulers and authorities and triumphed over them at the cross.'), r: ['Colossians 2:15'] },
    { k: t('Under your feet'), v: t('Authority to tread on serpents and scorpions, and over all the power of the enemy.'), r: ['Luke 10:19', 'Romans 16:20'] },
    { k: t('Resist, and he flees'), v: t('Submit to God; resist the devil and he will flee from you.'), r: ['James 4:7'] },
    { k: t('No accuser left'), v: t('Who will bring a charge against God’s elect? The accuser has been thrown down.'), r: ['Romans 8:33-34', 'Revelation 12:10'] },
    { k: t('Stand in his armour'), v: t('Not afraid, but standing firm in the strength of the Lord.'), r: ['Ephesians 6:10-13'] },
    { k: t('Still awake'), v: t('Be sober and watchful: a defeated enemy can still deceive the careless.'), r: ['1 Peter 5:8-9', '2 Corinthians 2:11'] },
  ]
  const [flip, setFlip] = useState<Set<number>>(new Set())
  const toggle = (i: number) => setFlip((s) => (s.has(i) ? new Set([...s].filter((x) => x !== i)) : new Set([...s, i])))
  return (
    <div>
      <p className="text-[0.98rem]">{t('If the serpent’s head was crushed, the adversary is a defeated enemy: real, but no longer the ruler. Tap each card.')}</p>
      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-3">
        {cards.map((c, i) => (
          <button key={i} type="button" onClick={() => toggle(i)} className="relative h-36 [perspective:900px]">
            <motion.span initial={false} animate={{ rotateY: flip.has(i) ? 180 : 0 }} transition={{ duration: 0.6 }} className="absolute inset-0 block [transform-style:preserve-3d]">
              <span className="absolute inset-0 flex flex-col items-center justify-center gap-1 rounded-xl p-3 text-center [backface-visibility:hidden]" style={{ background: i === 5 ? 'var(--gold)' : 'var(--accent)', color: 'var(--accent-ink)' }}>
                <span className="text-xl font-black">{i + 1}</span>
                <span className="font-bold leading-snug">{c.k}</span>
              </span>
              <span className="absolute inset-0 flex flex-col items-center justify-center rounded-xl border border-rule p-3 text-center text-sm [backface-visibility:hidden] [transform:rotateY(180deg)]" style={{ background: 'var(--bg-2, var(--bg))' }}>
                <span>{c.v}</span>
                <span className="mt-1 text-[0.7rem] font-semibold text-ink-soft">{c.r.map(refLabel).join(' · ')}</span>
              </span>
            </motion.span>
          </button>
        ))}
      </div>
    </div>
  )
}

/** A decision flowchart: what is the attack, and how does the Lamb's victory answer it? */
function Face() {
  const nodes = [
    { q: t('Is it accusation, guilt over sin already forgiven?'), a: t('Answer with the blood of the Lamb: there is no condemnation.'), r: ['Revelation 12:10-11', 'Romans 8:1'] },
    { q: t('Is it temptation?'), a: t('Resist, in the strength of the Spirit: sin has no dominion over you.'), r: ['James 4:7', 'Romans 6:14', '1 Corinthians 10:13'] },
    { q: t('Is it deception, a lie about God or about you?'), a: t('Answer with the word of truth and your testimony.'), r: ['John 8:31-32', 'Revelation 12:11', 'Ephesians 6:17'] },
    { q: t('Is it fear, of death, loss or the future?'), a: t('He freed those held by the fear of death; perfect love casts out fear.'), r: ['Hebrews 2:15', '1 John 4:18'] },
    { q: t('Is it persecution or opposition?'), a: t('Stand firm and do not love your life to the death; the God of peace crushes Satan under your feet.'), r: ['Revelation 2:10', 'Romans 16:20'] },
  ]
  const [i, setI] = useState(0)
  const [ans, setAns] = useState<boolean | null>(null)
  const n = nodes[i]
  const next = () => (setI((i + 1) % nodes.length), setAns(null))
  return (
    <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_14rem]">
      <div>
        <AnimatePresence mode="wait">
          <motion.div key={`${i}${ans}`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-3">
            <div className="mx-auto max-w-md rounded-2xl border-2 p-4 text-center font-bold" style={{ borderColor: 'var(--gold)', background: 'color-mix(in srgb, var(--gold) 12%, transparent)' }}>
              <span className="block text-xs uppercase tracking-widest text-gold">{t('Question {n}', { n: i + 1 })}</span>
              {n.q}
            </div>
            {ans === null ? (
              <div className="flex justify-center gap-3">
                <button type="button" className="btn btn-primary" onClick={() => setAns(true)}>
                  {t('Yes')}
                </button>
                <button type="button" className="btn" onClick={next}>
                  {t('No, next question')} →
                </button>
              </div>
            ) : (
              <>
                <div className="flex justify-center text-2xl text-accent" aria-hidden>
                  ↓
                </div>
                <div className="mx-auto max-w-md rounded-2xl border-2 p-4 text-center" style={{ borderColor: 'var(--accent)', background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
                  <span className="block font-semibold">{n.a}</span>
                  <span className="mt-1 block text-xs font-semibold text-ink-soft">{n.r.map(refLabel).join(' · ')}</span>
                </div>
                <div className="flex justify-center">
                  <button type="button" className="btn" onClick={next}>
                    {t('Next question')} →
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
      <ol className="space-y-1.5 text-sm">
        {nodes.map((x, k) => (
          <li key={k}>
            <button type="button" onClick={() => (setI(k), setAns(null))} className="w-full rounded-lg border border-rule p-2 text-left" style={k === i ? { borderColor: 'var(--gold)' } : undefined}>
              {k + 1}. {x.q}
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

/**
 * Genesis 3:15 to Romans 16:20: the promise traced to the cross, AD 70 and the end; the two seeds; the post's claims
 * checked; and what a crushed head means for how we face the adversary now.
 */
export function SerpentCrushed() {
  const [tab, setTab] = useState('promise')
  return (
    <div className="leaf p-4 sm:p-6">
      <Tabs tab={tab} setTab={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
          {tab === 'promise' ? <PromiseUnfolds /> : tab === 'seeds' ? <Seeds /> : tab === 'check' ? <Check /> : tab === 'today' ? <Today /> : <Face />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
