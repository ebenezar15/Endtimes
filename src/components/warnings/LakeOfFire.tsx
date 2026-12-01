import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

const Refs = ({ refs }: { refs: string[] }) => <p className="mt-1 text-xs font-semibold text-ink-soft">{refs.map(refLabel).join(' · ')}</p>

function Tabs({ tab, setTab }: { tab: string; setTab: (s: string) => void }) {
  const tabs: [string, string][] = [
    ['thrown', t('What is thrown in')],
    ['decoded', t('Revelation 21:8 decoded')],
    ['fire', t('Fire in Scripture')],
    ['readings', t('Three readings')],
    ['identity', t('Destination or identity?')],
  ]
  return (
    <div className="flex flex-wrap gap-1.5" role="tablist">
      {tabs.map(([k, l]) => (
        <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="chip cursor-pointer" style={tab === k ? { background: 'var(--rubric)', color: '#fff', borderColor: 'transparent' } : undefined}>
          {l}
        </button>
      ))}
    </div>
  )
}

/** The four things Revelation says are thrown into the lake, dropping in one after another. */
function Thrown() {
  const items = [
    { who: t('The beast and the false prophet'), why: t('The beast killed those who would not worship its image; the false prophet deceived the nations with signs.'), refs: ['Revelation 19:20', 'Revelation 13:13-15'] },
    { who: t('The devil'), why: t('The one Jesus called a murderer from the beginning and the father of lies.'), refs: ['Revelation 20:10', 'John 8:44'] },
    { who: t('Death and Hades'), why: t('Death itself, the last enemy, is destroyed: this is the second death.'), refs: ['Revelation 20:14', '1 Corinthians 15:26'] },
    { who: t('Anyone not found in the book of life'), why: t('John also sees people thrown in. Readers differ on what the fire does to them, but the verse does name them.'), refs: ['Revelation 20:15', 'Revelation 21:8'] },
  ]
  const reduce = useReducedMotion()
  const [n, setN] = useState(reduce ? items.length : 0)
  const [sel, setSel] = useState(0)
  useEffect(() => {
    if (n >= items.length) return
    const id = setTimeout(() => (setN((k) => k + 1), setSel(n)), 1300)
    return () => clearTimeout(id)
  }, [n, items.length])
  const colors = ['#b45309', '#b91c1c', '#6d28d9', '#475569']
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <svg viewBox="0 0 320 260" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={t('What Revelation says is thrown into the lake of fire')}>
        <defs>
          <radialGradient id="lake-g" cx="50%" cy="40%">
            <stop offset="0" stopColor="#fde047" />
            <stop offset="0.5" stopColor="#f97316" />
            <stop offset="1" stopColor="#991b1b" />
          </radialGradient>
        </defs>
        <motion.ellipse cx={160} cy={215} rx={140} ry={36} fill="url(#lake-g)" animate={reduce ? undefined : { ry: [36, 39, 36] }} transition={{ duration: 2.4, repeat: Infinity }} />
        {[60, 110, 160, 210, 260].map((x, i) => (
          <motion.path key={x} d={`M${x} 205 q-6 -18 0 -32 q6 14 0 32`} fill="#fdba74" opacity={0.8} animate={reduce ? undefined : { scaleY: [1, 1.35, 0.9, 1], opacity: [0.8, 0.5, 0.9, 0.8] }} transition={{ duration: 1.6 + i * 0.2, repeat: Infinity }} style={{ transformOrigin: `${x}px 205px` }} />
        ))}
        {items.map((_, i) => (
          <g key={`ghost${i}`}>
            <rect x={6 + i * 78} y={18} width={72} height={44} rx={8} fill="none" stroke={colors[i]} strokeDasharray="4 3" opacity={0.6} />
            {i < n && (
              <motion.text initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} x={42 + i * 78} y={46} textAnchor="middle" fontSize={16} fontWeight={900} fill={colors[i]}>
                {`${i + 1} ✓`}
              </motion.text>
            )}
            <text x={42 + i * 78} y={78} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--ink-soft)">
              {refLabel(['Revelation 19:20', 'Revelation 20:10', 'Revelation 20:14', 'Revelation 20:15'][i])}
            </text>
          </g>
        ))}
        {items.map((_, i) => (
          <motion.g key={i} initial={false} animate={i < n ? { y: 165, opacity: 0, scale: 0.5 } : { y: 0, opacity: 1, scale: 1 }} transition={{ duration: 1.1, ease: 'easeIn' }} style={{ transformOrigin: `${40 + i * 80}px 40px` }} onClick={() => setSel(i)}>
            <rect x={6 + i * 78} y={18} width={72} height={44} rx={8} fill={colors[i]} />
            <text x={42 + i * 78} y={44} textAnchor="middle" fontSize={18} fontWeight={900} fill="#fff">
              {i + 1}
            </text>
          </motion.g>
        ))}
        {n > 0 && n <= items.length && (
          <motion.ellipse key={n} cx={42 + (n - 1) * 78} cy={212} rx={10} ry={4} fill="none" stroke="#fde047" strokeWidth={2} initial={{ rx: 6, ry: 2, opacity: 1 }} animate={{ rx: 46, ry: 12, opacity: 0 }} transition={{ delay: 0.9, duration: 1 }} />
        )}
        <text x={160} y={256} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--rubric)">
          {t('The lake of fire: the second death')}
        </text>
      </svg>
      <div>
        <div className="flex flex-wrap gap-1.5">
          {items.map((it, i) => (
            <button key={i} type="button" onClick={() => setSel(i)} className="chip cursor-pointer" style={sel === i ? { background: colors[i], color: '#fff', borderColor: 'transparent' } : undefined}>
              {i + 1}. {it.who}
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={sel} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl border border-rule p-4" style={{ borderLeft: `5px solid ${colors[sel]}` }}>
            <h3 className="text-lg font-bold">{items[sel].who}</h3>
            <p className="mt-1">{items[sel].why}</p>
            <Refs refs={items[sel].refs} />
          </motion.div>
        </AnimatePresence>
        <button type="button" className="btn mt-3 py-1.5 text-sm" onClick={() => (setN(0), setSel(0))}>
          ↻ {t('Replay')}
        </button>
      </div>
      <p className="rounded-xl border border-rule p-3 text-sm md:col-span-2" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('A correction to a popular claim: Revelation does name people in the lake (20:15; 21:8). What the passage stresses is that the powers behind the evil, the beast, the false prophet, the devil, and death itself, go first and are finished for good.')}
      </p>
    </div>
  )
}

/** Each vice of Revelation 21:8, matched to the power in Revelation that embodied it. */
function Decoded() {
  const rows = [
    { v: t('The cowardly'), w: t('The opposite of the overcomer, who is told not to fear even to death.'), refs: ['Revelation 21:7', 'Revelation 2:10'] },
    { v: t('The unbelieving'), w: t('Those who would not trust the faithful witness, Jesus Christ.'), refs: ['Revelation 1:5', 'Revelation 2:13'] },
    { v: t('The abominable'), w: t('The harlot holds a cup full of abominations: “mother of abominations”.'), refs: ['Revelation 17:4-5'] },
    { v: t('Murderers'), w: t('The beast kills those who refuse its image; the harlot is drunk with the blood of the saints.'), refs: ['Revelation 13:15', 'Revelation 17:6', 'John 8:44'] },
    { v: t('The sexually immoral'), w: t('The kings of the earth committed fornication with the harlot.'), refs: ['Revelation 17:2', 'Revelation 18:3'] },
    { v: t('Sorcerers'), w: t('Babylon deceived the nations by her sorcery; the false prophet worked signs.'), refs: ['Revelation 18:23', 'Revelation 13:13-14'] },
    { v: t('Idolaters'), w: t('The whole earth worshipped the beast and its image.'), refs: ['Revelation 13:4, 8, 15'] },
    { v: t('All liars'), w: t('The false prophet deceived; the devil is the father of lies; some claimed to be Jews and lied.'), refs: ['Revelation 19:20', 'Revelation 3:9', 'John 8:44'] },
  ]
  return (
    <div>
      <p className="text-[0.98rem]">{t('Read the list of Revelation 21:8 against the rest of the book. Every item has already appeared as the mark of the beast, the false prophet, the harlot or the dragon. The list describes the character of the enemy, and of all who share it.')}</p>
      <div className="mt-4 space-y-2">
        {rows.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.12 }} className="grid items-center gap-2 sm:grid-cols-[10rem_2.5rem_minmax(0,1fr)]">
            <span className="rounded-lg px-3 py-2 font-bold text-white" style={{ background: 'var(--rubric)' }}>
              {r.v}
            </span>
            <svg viewBox="0 0 40 12" className="hidden h-3 w-full sm:block" aria-hidden>
              <motion.path d="M0 6 H34 M28 1 L36 6 L28 11" stroke="var(--rubric)" strokeWidth={2} fill="none" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3 + i * 0.12 }} />
            </svg>
            <div className="rounded-lg border border-rule px-3 py-2 text-[0.92rem]">
              {r.w}
              <span className="ml-2 text-xs font-semibold text-ink-soft">{r.refs.map(refLabel).join(' · ')}</span>
            </div>
          </motion.div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <p className="rounded-xl p-3 text-sm" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
          <b>{t('The overcomer')}: </b>
          {t('“He who overcomes will inherit all things; I will be his God and he will be my son.” The verse before the list is about sons, not about a place.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{refLabel('Revelation 21:7')}</span>
        </p>
        <p className="rounded-xl p-3 text-sm" style={{ background: 'color-mix(in srgb, var(--gold) 14%, transparent)' }}>
          <b>{t('The gates stay open')}: </b>
          {t('The same vices are “outside” the city, yet its gates are never shut, the leaves heal the nations, and the Spirit and the bride say “come”.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Revelation 22:15', 'Revelation 21:25', 'Revelation 22:2, 17'].map(refLabel).join(' · ')}</span>
        </p>
      </div>
    </div>
  )
}

/** How Scripture uses fire, brimstone and “for ever”. */
function Fire() {
  const cards = [
    { k: t('Fire and brimstone on Sodom'), v: t('The pattern for judgement by fire. Jude says Sodom suffers “eternal fire”, yet the fire is not still burning: the judgement was final.'), refs: ['Genesis 19:24', 'Jude 7'] },
    { k: t('Edom’s smoke goes up for ever'), v: t('Isaiah says Edom’s land will burn night and day and its smoke rise for ever. Revelation borrows the words. The language means a judgement that is total and lasting.'), refs: ['Isaiah 34:9-10', 'Revelation 14:11', 'Revelation 19:3'] },
    { k: t('Fire and brimstone on Gog'), v: t('God judges Gog with fire and brimstone; Revelation 20:9 echoes it.'), refs: ['Ezekiel 38:22', 'Revelation 20:8-9'] },
    { k: t('Our God is a consuming fire'), v: t('God himself is the fire: he consumes what cannot stand, so that what cannot be shaken remains.'), refs: ['Deuteronomy 4:24', 'Hebrews 12:27-29'] },
    { k: t('The refiner’s fire'), v: t('Fire also purifies: the Lord sits as a refiner and purifies the sons of Levi.'), refs: ['Malachi 3:2-3', '1 Peter 1:7'] },
    { k: t('Fire tests every work'), v: t('Each one’s work is tested by fire; what is burned is lost, yet the person is saved, as through fire.'), refs: ['1 Corinthians 3:13-15'] },
    { k: t('Gehenna'), v: t('Jesus’ word for the burning valley outside Jerusalem, the place of the judgement Jeremiah foretold. See the Gehenna map above.'), refs: ['Jeremiah 7:31-34', 'Mark 9:43-48'] },
    { k: t('Tormented: basanizō'), v: t('The Greek word comes from basanos, a touchstone for testing gold, and came to mean torture. Readers weigh both senses.'), refs: ['Revelation 14:10', 'Revelation 20:10'] },
  ]
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((c, i) => (
        <motion.button key={i} type="button" onClick={() => setOpen(open === i ? null : i)} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="leaf glow-card p-4 text-left" style={{ borderTop: '4px solid var(--rubric)' }}>
          <motion.span animate={{ scale: [1, 1.15, 1] }} transition={{ duration: 2, repeat: Infinity, delay: i * 0.25 }} className="inline-block text-xl" aria-hidden>
            🔥
          </motion.span>
          <span className="mt-1 block font-bold">{c.k}</span>
          <AnimatePresence>
            {open === i && (
              <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="block overflow-hidden">
                <span className="mt-1 block text-[0.92rem]">{c.v}</span>
                <span className="mt-1 block text-xs font-semibold text-ink-soft">{c.refs.map(refLabel).join(' · ')}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      ))}
    </div>
  )
}

/** Three readings Christians have held, set out fairly. */
function Readings() {
  const rs = [
    { k: t('Eternal conscious punishment'), color: '#b91c1c', v: t('The lost suffer consciously for ever. The majority view in church history, held by Augustine, Aquinas, the Reformers and most evangelicals.'), plus: t('“For ever and ever” and “no rest day or night” read most naturally as unending.'), minus: t('Much of the language is borrowed from judgements on cities that ended, such as Sodom and Edom.'), refs: ['Matthew 25:46', 'Revelation 14:11'] },
    { k: t('Conditional immortality'), color: '#b45309', v: t('The lost are finally destroyed: the second death is death, not life in torment. Held by some early writers and, tentatively, by John Stott.'), plus: t('Scripture often says the wicked perish, are destroyed and burned up.'), minus: t('Revelation 20:10 speaks of torment day and night for ever.'), refs: ['Matthew 10:28', '2 Thessalonians 1:9', 'Malachi 4:1-3'] },
    { k: t('Purifying, restorative fire'), color: '#0f766e', v: t('God’s fire consumes evil in order to restore. Held in the early church by Origen and Gregory of Nyssa, and by some today.'), plus: t('God is a consuming fire who refines; the gates stay open and the nations are healed.'), minus: t('Councils from the 500s condemned a universal restoration; critics say it weakens Scripture’s warnings.'), refs: ['Malachi 3:2-3', 'Revelation 21:25', '1 Corinthians 15:28'] },
  ]
  return (
    <div>
      <div className="grid gap-3 md:grid-cols-3">
        {rs.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="leaf p-4" style={{ borderTop: `5px solid ${r.color}` }}>
            <p className="text-lg font-bold" style={{ color: r.color }}>
              {r.k}
            </p>
            <p className="mt-1 text-[0.95rem]">{r.v}</p>
            <p className="mt-2 rounded-lg p-2 text-sm" style={{ background: 'color-mix(in srgb, var(--accent) 10%, transparent)' }}>
              <b>{t('Strength')}: </b>
              {r.plus}
            </p>
            <p className="mt-2 rounded-lg p-2 text-sm" style={{ background: 'color-mix(in srgb, var(--rubric) 10%, transparent)' }}>
              <b>{t('Difficulty')}: </b>
              {r.minus}
            </p>
            <Refs refs={r.refs} />
          </motion.div>
        ))}
      </div>
      <p className="mt-4 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('All three affirm a real final judgement by a holy God. This study does not settle the question; it asks that the images be read as Revelation uses them.')}
      </p>
    </div>
  )
}

/** Two gospels compared: a destination threatened, or an identity revealed. */
function Identity() {
  const [flip, setFlip] = useState(false)
  const pairs = [
    { a: t('“If you die tonight, where will you go?”'), b: t('“Whose life will you show when you wake up tomorrow?”') },
    { a: t('Fear of hell is used to produce faith'), b: t('Faith works through love'), r: 'Galatians 5:6' },
    { a: t('The threat of punishment drives repentance'), b: t('God’s kindness leads us to repentance'), r: 'Romans 2:4' },
    { a: t('Repent, so that you can be forgiven'), b: t('While we were still sinners, Christ died for us: repent, because his love has already acted'), r: 'Romans 5:8' },
    { a: t('Believers waiting to escape the earth'), b: t('A kingdom of priests, reigning on the earth'), r: 'Revelation 5:9-10' },
  ]
  return (
    <div>
      <div className="flex justify-center">
        <button type="button" onClick={() => setFlip(!flip)} className="btn btn-primary">
          {flip ? t('Show the destination gospel') : t('Show the identity gospel')}
        </button>
      </div>
      <div className="mt-4 space-y-2">
        {pairs.map((p, i) => (
          <div key={i} className="relative h-auto [perspective:900px]">
            <motion.div initial={false} animate={{ rotateX: flip ? 180 : 0 }} transition={{ duration: 0.6, delay: i * 0.08 }} className="grid [transform-style:preserve-3d]">
              <div className="col-start-1 row-start-1 flex items-center gap-3 rounded-xl border border-rule p-3 [backface-visibility:hidden]" style={{ background: 'color-mix(in srgb, var(--rubric) 10%, transparent)' }}>
                <span className="text-lg" aria-hidden>
                  ✕
                </span>
                <span className="font-semibold">{p.a}</span>
              </div>
              <div className="col-start-1 row-start-1 flex items-center gap-3 rounded-xl border border-rule p-3 [backface-visibility:hidden] [transform:rotateX(180deg)]" style={{ background: 'color-mix(in srgb, var(--accent) 14%, transparent)' }}>
                <span className="text-lg" aria-hidden>
                  ✓
                </span>
                <span className="font-semibold">
                  {p.b} {p.r && <span className="ml-1 text-xs font-semibold text-ink-soft">{refLabel(p.r)}</span>}
                </span>
              </div>
            </motion.div>
          </div>
        ))}
      </div>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="mt-4 rounded-2xl p-4 text-center text-lg font-bold" style={{ background: 'color-mix(in srgb, var(--gold) 16%, transparent)' }}>
        {t('The blood that washed away our sins made us kings and priests. The gospel is first who Christ is and who he has made us.')}
      </motion.p>
      <p className="mt-1 text-center text-xs font-semibold text-ink-soft">{['Revelation 1:5-6', 'Revelation 21:7', 'Romans 8:19'].map(refLabel).join(' · ')}</p>
      <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('Balance: the apostles still warned of a coming judgement and called everyone to repent and believe (Acts 17:30-31; John 3:36). The point is the order: love revealed first, and repentance as the response to it.')}
      </p>
    </div>
  )
}

/**
 * The lake of fire in Revelation: what is thrown in, the list of 21:8 read against the book, how Scripture uses fire,
 * three readings held by Christians, and the gospel of identity rather than destination.
 */
export function LakeOfFire() {
  const [tab, setTab] = useState('thrown')
  return (
    <div className="leaf p-4 sm:p-6">
      <Tabs tab={tab} setTab={setTab} />
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
          {tab === 'thrown' ? <Thrown /> : tab === 'decoded' ? <Decoded /> : tab === 'fire' ? <Fire /> : tab === 'readings' ? <Readings /> : <Identity />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
