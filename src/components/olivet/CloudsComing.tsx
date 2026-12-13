import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

const JUDGEMENT = () => [
  { k: t('God rides a swift cloud against Egypt'), v: t('The idols of Egypt tremble; Assyria’s armies carried out the judgement. No one saw the Lord physically.'), r: 'Isaiah 19:1' },
  { k: t('He made darkness his canopy'), v: t('David describes his rescue from Saul as God coming down on thick clouds with fire and hail.'), r: 'Psalm 18:9-14' },
  { k: t('Clouds are the dust of his feet'), v: t('Nahum announces Nineveh’s fall: the Lord’s way is in the whirlwind and the storm.'), r: 'Nahum 1:3' },
  { k: t('A day of clouds, the time of the nations'), v: t('Ezekiel’s day of the Lord on Egypt, fulfilled by Babylon’s armies.'), r: 'Ezekiel 30:3' },
  { k: t('A day of clouds and thick darkness'), v: t('Joel and Zephaniah use the same words for invading armies coming on Judah.'), r: 'Joel 2:2; Zephaniah 1:15' },
]

const GLORY = () => [
  { k: t('The pillar of cloud'), v: t('God’s presence led Israel out of Egypt.'), r: 'Exodus 13:21' },
  { k: t('The glory filled the tabernacle'), v: t('The cloud covered the tent, and Moses could not enter.'), r: 'Exodus 40:34-35' },
  { k: t('The cloud filled the temple'), v: t('At Solomon’s dedication the priests could not stand to minister.'), r: '1 Kings 8:10-11' },
  { k: t('With the clouds of heaven'), v: t('The Son of Man comes to the Ancient of Days and receives an everlasting kingdom.'), r: 'Daniel 7:13-14' },
  { k: t('A bright cloud overshadowed them'), v: t('At the transfiguration the Father speaks from the cloud.'), r: 'Matthew 17:5' },
  { k: t('A cloud received him'), v: t('At the ascension the glory-cloud takes him into heaven itself.'), r: 'Acts 1:9' },
]

const WITNESSES = () => [
  { who: t('John Owen'), yrs: '1616-1683', v: t('In a sermon on 2 Peter 3, Owen applied the coming of the Son of Man in a cloud with power and great glory to the destruction of Jerusalem, and read the passing heavens and earth as the old Jewish church and state.'), src: t('Works, vol. 9, “Providential Changes, an Argument for Universal Holiness”') },
  { who: t('Matthew Henry'), yrs: '1662-1714', v: t('On Matthew 24 and Luke 21, Henry wrote that the destruction of Jerusalem showed such divine power and justice that it is called a coming of Christ, in power and great glory, though not visibly.'), src: t('An Exposition of the Old and New Testament, vol. 5') },
  { who: t('Thomas Newton'), yrs: '1704-1782', v: t('On Matthew 24:30 the bishop wrote that the fall of Jerusalem displayed Christ’s power and glory as fully as if he had come visibly.'), src: t('Dissertations on the Prophecies (1754), on Matthew 24') },
]

/** Coming on the clouds: judgement language from the prophets, and glory-cloud language of God's presence. */
export function CloudsComing() {
  const [tab, setTab] = useState<'judgement' | 'glory' | 'history'>('judgement')
  const reduce = useReducedMotion()
  const items = tab === 'judgement' ? JUDGEMENT() : GLORY()
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="flex flex-wrap gap-1.5" role="tablist">
        {(
          [
            ['judgement', t('Clouds of judgement')],
            ['glory', t('Clouds of glory')],
            ['history', t('Witnesses from church history')],
          ] as const
        ).map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={tab === k} onClick={() => setTab(k)} className="chip cursor-pointer" style={tab === k ? { background: k === 'judgement' ? 'var(--rubric)' : k === 'glory' ? 'var(--gold)' : 'var(--accent)', color: 'var(--bg)', borderColor: 'transparent' } : undefined}>
            {l}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mt-4">
          {tab !== 'history' ? (
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
              <svg viewBox="0 0 300 200" className="mx-auto h-auto w-full max-w-[380px]" role="img" aria-label={tab === 'judgement' ? t('Storm clouds and armies on the move') : t('A shining cloud of glory')}>
                {tab === 'judgement' ? (
                  <>
                    <rect width={300} height={200} rx={12} fill="color-mix(in srgb, var(--rubric) 8%, transparent)" />
                    {[[90, 60, 40], [140, 50, 46], [190, 62, 38], [120, 78, 34], [170, 80, 30]].map(([x, y, r], k) => (
                      <motion.circle key={k} cx={x} cy={y} r={r} fill="#64748b" opacity={0.7} animate={reduce ? undefined : { x: [0, 8, 0] }} transition={{ duration: 4 + k, repeat: Infinity }} />
                    ))}
                    {[0, 1, 2].map((k) => (
                      <motion.path key={k} d={`M${120 + k * 30} 100 l-10 22 h12 l-8 24`} stroke="#fde047" strokeWidth={3} fill="none" animate={reduce ? undefined : { opacity: [0, 1, 0] }} transition={{ duration: 1.2, repeat: Infinity, delay: k * 0.5, repeatDelay: 1.5 }} />
                    ))}
                    <rect x={0} y={170} width={300} height={30} fill="color-mix(in srgb, var(--gold) 14%, transparent)" />
                    {Array.from({ length: 8 }, (_, k) => (
                      <motion.g key={k} animate={reduce ? undefined : { x: [0, 60] }} transition={{ duration: 5, repeat: Infinity, ease: 'linear', delay: k * 0.3 }}>
                        <rect x={10 + k * 20} y={160} width={14} height={8} rx={2} fill="var(--rubric)" />
                        <circle cx={14 + k * 20} cy={170} r={3} fill="var(--ink-soft)" />
                        <circle cx={22 + k * 20} cy={170} r={3} fill="var(--ink-soft)" />
                        <circle cx={18 + k * 20} cy={155} r={10} fill="#a8a29e" opacity={0.35} />
                      </motion.g>
                    ))}
                    <text x={150} y={194} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--rubric)">
                      {t('Armies raise clouds of dust')}
                    </text>
                  </>
                ) : (
                  <>
                    <defs>
                      <radialGradient id="cc-glory">
                        <stop offset="0" stopColor="#fff7d6" />
                        <stop offset="0.6" stopColor="var(--gold)" stopOpacity={0.6} />
                        <stop offset="1" stopColor="var(--gold)" stopOpacity={0} />
                      </radialGradient>
                    </defs>
                    <motion.circle cx={150} cy={95} r={90} fill="url(#cc-glory)" animate={reduce ? undefined : { r: [80, 95, 80] }} transition={{ duration: 4, repeat: Infinity }} />
                    {[[120, 95, 34], [160, 85, 40], [195, 100, 30], [140, 112, 30], [180, 115, 26]].map(([x, y, r], k) => (
                      <circle key={k} cx={x} cy={y} r={r} fill="#fefce8" opacity={0.85} />
                    ))}
                    {Array.from({ length: 10 }, (_, k) => {
                      const a = (k / 10) * Math.PI * 2
                      return <motion.line key={k} x1={155} y1={100} x2={155 + Math.cos(a) * 95} y2={100 + Math.sin(a) * 85} stroke="var(--gold)" strokeOpacity={0.5} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: k * 0.08 }} />
                    })}
                    <text x={150} y={192} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--gold)">
                      {t('The cloud of his presence')}
                    </text>
                  </>
                )}
              </svg>
              <div className="space-y-2">
                {items.map((c, i) => (
                  <motion.div key={i} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="rounded-xl border border-rule p-3" style={{ borderLeft: `4px solid ${tab === 'judgement' ? 'var(--rubric)' : 'var(--gold)'}` }}>
                    <p className="font-bold">{c.k}</p>
                    <p className="text-[0.92rem]">{c.v}</p>
                    <p className="text-xs font-semibold text-ink-soft">{c.r.split('; ').map(refLabel).join(' · ')}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          ) : (
            <div>
              <div className="grid gap-3 md:grid-cols-3">
                {WITNESSES().map((w, i) => (
                  <motion.div key={i} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.15 }} className="leaf p-4" style={{ borderTop: '4px solid var(--accent)' }}>
                    <p className="text-lg font-bold">{w.who}</p>
                    <p className="text-xs font-bold text-accent">{w.yrs}</p>
                    <p className="mt-2 text-[0.95rem]">{w.v}</p>
                    <p className="mt-2 text-xs italic text-ink-soft">{w.src}</p>
                  </motion.div>
                ))}
              </div>
              <p className="mt-3 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
                {t('All three also believed in Christ’s future, bodily return and the final judgement. They saw AD 70 as a real coming of Christ in judgement, not the only one. Their words are summarised here; read the sources for the exact wording.')}
              </p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
      <div className="mt-5 rounded-2xl p-4 text-center" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
        <p className="text-lg font-bold">{t('Judgement and glory together')}</p>
        <p className="mt-1 text-[0.95rem]">{t('In AD 70 he came in judgement on Jerusalem, and he came “with power and great glory”: the cloud of his presence no longer above one mercy seat, but filling his people.')}</p>
        <p className="mt-1 text-xs font-semibold text-ink-soft">{['Matthew 24:30', 'Matthew 26:64', '2 Thessalonians 1:10'].map(refLabel).join(' · ')}</p>
      </div>
    </div>
  )
}
