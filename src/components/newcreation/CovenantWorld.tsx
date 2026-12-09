import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

function Tabs({ tab, setTab }: { tab: string; setTab: (s: string) => void }) {
  const tabs: [string, string][] = [
    ['five', t('Five witnesses')],
    ['swap', t('Old world, new world')],
    ['isaiah', t('Isaiah 65-66')],
    ['peter', t('Peter and the elements')],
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

function Cards({ items }: { items: { k: string; v: string; r: string[] }[] }) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => (
        <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.12 }} className="leaf p-4" style={{ borderTop: '4px solid var(--gold)' }}>
          <p className="flex items-center gap-2 font-bold">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-black" style={{ background: 'var(--gold)', color: 'var(--bg)' }}>
              {i + 1}
            </span>
            {c.k}
          </p>
          <p className="mt-2 text-[0.95rem]">{c.v}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{c.r.map(refLabel).join(' · ')}</p>
        </motion.div>
      ))}
    </div>
  )
}

function Five() {
  return (
    <Cards
      items={[
        { k: t('Isaiah defines it'), v: t('God planted the heavens and laid the foundations of the earth when he said to Zion, “You are my people”: the covenant made a world.'), r: ['Isaiah 51:15-16'] },
        { k: t('Heaven and earth as witnesses'), v: t('Moses and the prophets call heaven and earth to witness the covenant and its breaking: God’s covenant people under oath.'), r: ['Deuteronomy 30:19', 'Deuteronomy 31:28', 'Isaiah 1:2'] },
        { k: t('Revelation: the first passes away'), v: t('John sees the first heaven and earth pass away, in a book about things that must soon take place.'), r: ['Revelation 21:1', 'Revelation 1:1'] },
        { k: t('Isaiah promises a new one'), v: t('New heavens and a new earth, where the former things are not remembered, and which remain before God: a covenant creation.'), r: ['Isaiah 65:17', 'Isaiah 66:22'] },
        { k: t('Jesus uses the same frame'), v: t('He quotes Isaiah 66:24 (“their worm does not die”) of judgement, and speaks of two ages: “this age” and “that age”.'), r: ['Mark 9:48', 'Luke 20:34-35'] },
      ]}
    />
  )
}

function Swap() {
  const reduce = useReducedMotion()
  const [after, setAfter] = useState(reduce)
  useEffect(() => {
    if (reduce) return
    const id = setInterval(() => setAfter((a) => !a), 3600)
    return () => clearInterval(id)
  }, [reduce])
  const oldW = [t('Shadows and ordinances'), t('Animal sacrifices'), t('Temple rituals'), t('Israel under the law'), t('Earthly Jerusalem'), t('This age, passing away')]
  const newW = [t('Reality and substance'), t('One sacrifice for all time'), t('Hearts transformed'), t('The church, one new people'), t('The heavenly Jerusalem'), t('The age to come, remaining')]
  return (
    <div>
      <div className="grid items-stretch gap-3 md:grid-cols-[minmax(0,1fr)_9rem_minmax(0,1fr)]">
        <motion.div initial={false} animate={{ opacity: after ? 0.4 : 1, scale: after ? 0.97 : 1 }} className="rounded-2xl p-4" style={{ background: 'color-mix(in srgb, var(--rubric) 14%, transparent)', border: '2px solid var(--rubric)' }}>
          <p className="font-bold text-rubric">{t('The old covenant world')}</p>
          <ul className="mt-2 space-y-1 text-sm">
            {oldW.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-semibold text-ink-soft">{['Hebrews 8:13', '1 Corinthians 7:31', 'Matthew 24:34'].map(refLabel).join(' · ')}</p>
        </motion.div>
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ repeat: reduce ? 0 : Infinity, duration: 2 }} className="text-3xl" aria-hidden>
            ✝
          </motion.span>
          <span className="rounded-lg px-2 py-1 text-xs font-black text-white" style={{ background: 'var(--rubric)' }}>
            {t('AD 70')}
          </span>
          <motion.span animate={{ x: after ? 8 : -8 }} transition={{ duration: 0.8 }} className="text-2xl text-gold" aria-hidden>
            →
          </motion.span>
          <span className="text-xs text-ink-soft">{t('The first covenant world ends; the new begins.')}</span>
        </div>
        <motion.div initial={false} animate={{ opacity: after ? 1 : 0.45, scale: after ? 1.02 : 0.97 }} className="rounded-2xl p-4" style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)', border: '2px solid var(--accent)' }}>
          <p className="font-bold text-accent">{t('The new covenant world')}</p>
          <ul className="mt-2 space-y-1 text-sm">
            {newW.map((x) => (
              <li key={x}>• {x}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs font-semibold text-ink-soft">{['Isaiah 65:17-19', 'Hebrews 12:22-24', '2 Peter 3:13'].map(refLabel).join(' · ')}</p>
        </motion.div>
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-sm font-semibold">
        {[
          [t('Isaiah saw it'), 'Isaiah 65:17'],
          [t('Jesus began it'), 'Matthew 16:18'],
          [t('The Spirit established it'), 'Acts 2:1-4'],
          [t('The old order shaken away in AD 70'), 'Hebrews 12:26-28'],
          [t('The consummation is ahead'), 'Romans 8:23'],
        ].map(([a, r], k, all) => (
          <span key={k} className="flex items-center gap-2">
            <motion.span initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.15 }} className="rounded-xl border border-rule px-3 py-2 text-center">
              {a}
              <span className="block text-[0.7rem] text-ink-soft">{refLabel(r)}</span>
            </motion.span>
            {k < all.length - 1 && <span className="text-gold">→</span>}
          </span>
        ))}
      </div>
      <p className="mt-3 text-center font-bold">{t('You do not wait to enter it. You wait for its fullness: the redemption of your body.')}</p>
    </div>
  )
}

function Isaiah() {
  return (
    <Cards
      items={[
        { k: t('When the covenant collapses'), v: t('The prophets describe a covenant breaking down as heaven and earth falling apart.'), r: ['Isaiah 24:19-20', 'Jeremiah 4:23-28'] },
        { k: t('The world of the Spirit'), v: t('Isaiah 65 describes new creation life, and believers already live in it.'), r: ['2 Corinthians 5:17', 'Hebrews 12:22-24'] },
        { k: t('Still the present age'), v: t('Isaiah 66 still has “all flesh” coming to worship from new moon to new moon: not yet the final state.'), r: ['Isaiah 66:23'] },
        { k: t('Death shrinking, not yet gone'), v: t('Someone dying at a hundred counted young: covenant language for long, blessed life, with death not yet abolished.'), r: ['Isaiah 65:20'] },
        { k: t('Life now, fullness later'), v: t('The believer has already passed from death to life; Revelation shows the consummation with no more death.'), r: ['John 5:24', 'Revelation 21:4'] },
      ]}
    />
  )
}

function Peter() {
  const steps = [
    { k: t('Peter’s word: stoicheia'), v: t('The “elements” will melt with fervent heat; the present heavens and earth are kept for fire.'), r: ['2 Peter 3:7, 10'] },
    { k: t('Paul uses the same word'), v: t('Stoicheia: the elementary principles of the old order, under which Israel was held in bondage, weak and beggarly.'), r: ['Galatians 4:3, 9', 'Colossians 2:8, 20'] },
    { k: t('Hebrews uses it too'), v: t('The first principles (stoicheia) of the oracles of God: the old covenant basics, ready to vanish.'), r: ['Hebrews 5:12', 'Hebrews 8:13'] },
    { k: t('Peter says “soon”'), v: t('The end of all things is at hand; hasten the coming of the day of God.'), r: ['1 Peter 4:7', '2 Peter 3:12'] },
    { k: t('Peter quotes the prophets'), v: t('“Remember the words spoken by the holy prophets”: according to his promise we look for new heavens and a new earth, Isaiah’s promise.'), r: ['2 Peter 3:2, 13', 'Isaiah 65:17'] },
  ]
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? steps.length : 0)
  useEffect(() => {
    if (n >= steps.length) return
    const id = setTimeout(() => setN((k) => k + 1), 900)
    return () => clearTimeout(id)
  }, [n, steps.length])
  return (
    <div>
      <div className="flex flex-col items-center">
        {steps.map((s, i) => (
          <div key={i} className="flex w-full max-w-xl flex-col items-center">
            <motion.div initial={false} animate={{ opacity: i < n ? 1 : 0.15, y: i < n ? 0 : 10 }} className="w-full rounded-xl border-2 p-3" style={{ borderColor: i === 0 ? 'var(--rubric)' : 'var(--gold)', background: 'color-mix(in srgb, var(--gold) 8%, transparent)' }}>
              <p className="font-bold">
                {i + 1}. {s.k}
              </p>
              <p className="mt-1 text-[0.95rem]">{s.v}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">{s.r.map(refLabel).join(' · ')}</p>
            </motion.div>
            {i < steps.length - 1 && (
              <motion.span initial={false} animate={{ opacity: i < n - 1 ? 1 : 0.2 }} className="py-1 text-xl text-gold" aria-hidden>
                ↓
              </motion.span>
            )}
          </div>
        ))}
      </div>
      <motion.p initial={false} animate={{ opacity: n >= steps.length ? 1 : 0 }} className="mt-3 text-center text-lg font-bold">
        {t('On this reading Peter speaks of the old covenant order burning, not the planet.')}
      </motion.p>
      <div className="mt-2 flex justify-center">
        <button type="button" className="btn py-1.5 text-sm" onClick={() => setN(0)}>
          ↻ {t('Replay')}
        </button>
      </div>
      <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('Handle with care: many read 2 Peter 3 as the final renewal of the cosmos, since Peter compares it with the flood that covered the physical world (3:6). Partial preterists differ here; some see AD 70, others the end. All agree a new creation is promised in which righteousness dwells.')}
      </p>
    </div>
  )
}

/** Heaven and earth as covenant language: five witnesses, the two worlds, Isaiah 65-66 and Peter's elements. */
export function CovenantWorld() {
  const [tab, setTab] = useState('five')
  return (
    <div className="leaf p-4 sm:p-6">
      <Tabs tab={tab} setTab={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
          {tab === 'five' ? <Five /> : tab === 'swap' ? <Swap /> : tab === 'isaiah' ? <Isaiah /> : <Peter />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export const COVENANT_OBJECTIONS = () => [
  { id: 'peter-flood', q: t('2 Peter 3 compares the coming fire with Noah’s flood, which covered the physical world.'), a: t('The flood ended a world of people (“the world that then was”) while the planet remained. Peter’s point is a judgement ending an order of people, as in Noah’s day.'), refs: ['2 Peter 3:6', 'Genesis 6:13'] },
  { id: 'isa66-remain', q: t('Isaiah 66:22 says the new heavens and earth “remain”, so they must be the eternal state.'), a: t('They remain because the new covenant never passes away, unlike the first (Hebrews 8:13; 12:27-28). That fits a covenant world as well as a cosmos.'), refs: ['Isaiah 66:22', 'Hebrews 12:27-28'] },
  { id: 'romans8', q: t('Romans 8 says creation itself will be set free; that is physical.'), a: t('Yes. This study also expects the renewal of creation and the redemption of our bodies at Christ’s return. The covenantal reading explains Isaiah 65 and Revelation 21 without denying Romans 8.'), refs: ['Romans 8:19-23'] },
  { id: 'genesis1', q: t('“Heaven and earth” in Genesis 1 means the cosmos, so it must here too.'), a: t('Words take meaning from context. Moses himself calls heaven and earth as witnesses to a covenant, and Isaiah speaks of God planting heavens when he formed Israel.'), refs: ['Deuteronomy 32:1', 'Isaiah 51:16'] },
  { id: 'no-more-death', q: t('If the new creation has come, why do people still die?'), a: t('The new creation has begun and grows to fullness. Death, the last enemy, is destroyed at the resurrection (1 Corinthians 15:26); Revelation 21:4 shows that completion.'), refs: ['1 Corinthians 15:26', 'Revelation 21:4'] },
]
