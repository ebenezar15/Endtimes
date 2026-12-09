import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'

/** Matthew 21:43: the kingdom taken and given to a nation bearing its fruit. Which nation? */
export function WhichNation() {
  const [given, setGiven] = useState(false)
  const [pick, setPick] = useState<number | null>(null)
  const cands = [
    { k: t('Old covenant Israel as a nation'), ok: false, why: t('Jesus is speaking to its leaders: the kingdom is taken from them. Yet believing Jews are the first members of the new nation.'), r: ['Matthew 21:43-45', 'Acts 2:41'] },
    { k: t('The Roman Empire or Byzantium'), ok: false, why: t('Rome was the beast that persecuted the saints; Christian empires later were nations with Christians in them, not the kingdom itself.'), r: ['Revelation 13:7'] },
    { k: t('Russia, America or any modern state'), ok: false, why: t('No earthly state is the holy nation. Christ’s kingdom is not from this world in its source or methods.'), r: ['John 18:36'] },
    { k: t('The church from every nation'), ok: true, why: t('Peter calls believers, Jew and Gentile, “a chosen race, a royal priesthood, a holy nation”, bearing fruit through the Spirit.'), r: ['1 Peter 2:9-10', 'Revelation 5:9-10', 'Galatians 5:22-23'] },
  ]
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 320 210" className="mx-auto h-auto w-full max-w-[420px]" role="img" aria-label={t('The kingdom taken and given to a nation bearing its fruit')}>
          {/* vineyard */}
          <rect x={10} y={30} width={120} height={140} rx={10} fill="color-mix(in srgb, #16a34a 14%, transparent)" stroke="#16a34a" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2].map((c) => (
              <g key={`${r}${c}`}>
                <line x1={32 + c * 36} y1={60 + r * 40} x2={32 + c * 36} y2={86 + r * 40} stroke="#15803d" strokeWidth={3} />
                <motion.circle cx={38 + c * 36} cy={66 + r * 40} r={5} fill="#7c3aed" initial={false} animate={{ opacity: given ? 0.25 : 0.9 }} />
              </g>
            )),
          )}
          <text x={70} y={22} textAnchor="middle" fontSize={10} fontWeight={800} fill="#15803d">
            {t('The vineyard')}
          </text>
          {/* the kingdom (crown) moving */}
          <motion.g initial={false} animate={{ x: given ? 175 : 0, y: given ? 10 : 0 }} transition={{ type: 'spring', stiffness: 50, damping: 12 }}>
            <path d="M50 120 l8 -18 l12 12 l12 -12 l8 18 Z" fill="var(--gold)" stroke="var(--gold)" />
          </motion.g>
          {given && <motion.path d="M120 100 C170 60 200 60 240 90" fill="none" stroke="var(--gold)" strokeWidth={2.5} strokeDasharray="5 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} />}
          {/* the fruit-bearing nation: people from many places */}
          <rect x={190} y={60} width={120} height={110} rx={10} fill="color-mix(in srgb, var(--accent) 14%, transparent)" stroke="var(--accent)" />
          {Array.from({ length: 10 }, (_, k) => (
            <motion.circle key={k} cx={208 + (k % 5) * 22} cy={150 - Math.floor(k / 5) * 22} r={6} fill={['#f97316', '#0ea5e9', '#a855f7', '#22c55e', '#eab308'][k % 5]} initial={false} animate={{ opacity: given ? 1 : 0.2, scale: given ? 1 : 0.6 }} transition={{ delay: given ? 0.6 + k * 0.06 : 0 }} />
          ))}
          <text x={250} y={52} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--accent)">
            {t('A nation bearing fruit')}
          </text>
        </svg>
        <div>
          <p className="text-[0.98rem]">{t('After the parable of the tenants, who killed the owner’s son, Jesus told the leaders: the kingdom of God will be taken from you and given to a nation producing its fruit.')}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{['Matthew 21:33-45'].map(refLabel).join(' · ')}</p>
          <button type="button" className="btn btn-primary mt-3 py-1.5 text-sm" onClick={() => setGiven(!given)}>
            {given ? t('Show the vineyard again') : t('Take the kingdom and give it')}
          </button>
          <p className="mt-4 text-sm font-bold">{t('Which nation? Tap to test each answer.')}</p>
          <div className="mt-2 space-y-1.5">
            {cands.map((c, i) => (
              <button key={i} type="button" onClick={() => setPick(i)} className="flex w-full items-center gap-2 rounded-xl border border-rule p-2.5 text-left text-sm font-semibold" style={pick === i ? { borderColor: c.ok ? 'var(--accent)' : 'var(--rubric)' } : undefined}>
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-black" style={{ background: pick === i ? (c.ok ? 'var(--accent)' : 'var(--rubric)') : 'var(--rule)', color: 'var(--bg)' }}>
                  {pick === i ? (c.ok ? '✓' : '✕') : '?'}
                </span>
                {c.k}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            {pick !== null && (
              <motion.p key={pick} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-2 rounded-xl p-3 text-[0.95rem]" style={{ background: `color-mix(in srgb, ${cands[pick].ok ? 'var(--accent)' : 'var(--rubric)'} 12%, transparent)` }}>
                {cands[pick].why} <span className="block text-xs font-semibold text-ink-soft">{cands[pick].r.map(refLabel).join(' · ')}</span>
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--accent)' }}>
          <b>{t('Discipling the nations, not ruling them by force')}: </b>
          {t('The postmillennial hope is that the gospel will fill the earth and transform nations by the Spirit, through preaching, baptism and teaching: “not by might, nor by power, but by my Spirit”.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Matthew 28:18-20', 'Zechariah 4:6', '2 Corinthians 10:3-5'].map(refLabel).join(' · ')}</span>
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--gold)' }}>
          <b>{t('Why this matters today')}: </b>
          {t('Christian nationalism ties the kingdom to one country and its power. Scripture ties it to a people from every tribe and tongue, citizens of heaven who seek the good of the city where they live.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Philippians 3:20', 'Jeremiah 29:7', 'Revelation 7:9'].map(refLabel).join(' · ')}</span>
        </p>
      </div>
    </div>
  )
}

export const NATION_OBJECTIONS = () => [
  { id: 'postmil-nationalism', q: t('Isn’t postmillennialism just Christian nationalism?'), a: t('No. Postmillennialism expects the gospel to win the nations by the Spirit, through the church’s witness. It identifies the kingdom with no single state and seeks no rule by coercion. Christians in many countries hold it.'), refs: ['Matthew 13:31-33', 'John 18:36'] },
  { id: 'replacement', q: t('Isn’t Matthew 21:43 “replacement theology”?'), a: t('Jesus spoke to the leaders, not to every Jewish person. The new nation began with Jewish believers and includes Gentiles grafted into the same olive tree. Nothing is said against Jewish people.'), refs: ['Romans 11:17-24', 'Acts 2:41'] },
  { id: 'nations-govts', q: t('Doesn’t “disciple the nations” mean Christian governments?'), a: t('Jesus commands baptising and teaching people from the nations. As disciples multiply, families, cultures and laws are influenced, but the means is the gospel, not the sword.'), refs: ['Matthew 28:19-20', 'Romans 13:1-7'] },
  { id: 'israel-nation', q: t('Isn’t modern Israel the nation God will restore?'), a: t('The New Testament’s holy nation is the church of Jew and Gentile. Jewish people are welcome in it by faith, and many postmillennialists expect a great turning of Jewish people to Christ.'), refs: ['1 Peter 2:9', 'Romans 11:23-26'] },
]
