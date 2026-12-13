import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

/** The case that the two witnesses are the testimony of the Law and the Prophets, step by step. */
export function TwoWitnesses() {
  const steps = [
    { h: t('Two witnesses make a case stand'), x: t('The law’s own rule: every matter is established by two or three witnesses.'), r: ['Deuteronomy 19:15', 'Matthew 18:16'], icon: '⚖' },
    { h: t('Two tablets of testimony'), x: t('At Sinai God gave Moses the two tablets of the testimony: the covenant as a legal document.'), r: ['Exodus 31:18', 'Exodus 32:15'], icon: '📜' },
    { h: t('Two olive trees, two lampstands'), x: t('John calls them the two olive trees and two lampstands of Zechariah 4: priestly, Spirit-filled witness. In Revelation lampstands are churches.'), r: ['Revelation 11:4', 'Zechariah 4:2-14', 'Revelation 1:20'], icon: '🕎' },
    { h: t('Powers of Moses and Elijah'), x: t('They shut the sky like Elijah and turn water to blood like Moses: the Law and the Prophets, who stood with Jesus on the mountain.'), r: ['Revelation 11:6', '1 Kings 17:1', 'Exodus 7:19-20', 'Matthew 17:3'], icon: '⛰' },
    { h: t('Killed in the city where their Lord was crucified'), x: t('Their bodies lie in the great city, spiritually Sodom and Egypt, where also their Lord was crucified: Jerusalem, the city that killed the prophets.'), r: ['Revelation 11:8', 'Matthew 23:37', 'Luke 13:33'], icon: '✝' },
    { h: t('Raised and taken up'), x: t('After three and a half days they stand up and ascend in a cloud while their enemies watch: the testimony vindicated.'), r: ['Revelation 11:11-12'], icon: '☁' },
    { h: t('The city falls'), x: t('A great earthquake strikes the city, and the seventh trumpet announces that the kingdom of the world has become the kingdom of our Lord.'), r: ['Revelation 11:13-15'], icon: '🏛' },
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
  const s = steps[i]
  const raised = i >= 5
  const dead = i === 4
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <svg viewBox="0 0 300 220" className="mx-auto h-auto w-full max-w-[400px]" role="img" aria-label={t('Two witnesses: two tablets, two olive trees, two lampstands')}>
          <rect x={0} y={190} width={300} height={30} fill="color-mix(in srgb, var(--gold) 12%, transparent)" />
          {[0, 1].map((k) => {
            const x = 95 + k * 110
            return (
              <motion.g key={k} initial={false} animate={{ y: raised ? -70 : 0, rotate: dead ? (k ? 80 : -80) : 0, opacity: raised ? 0.9 : 1 }} transition={{ duration: 1.1 }} style={{ transformOrigin: `${x}px 185px` }}>
                {/* tablet */}
                <motion.rect x={x - 22} y={90} width={44} height={56} rx={18} fill="color-mix(in srgb, var(--gold) 30%, var(--bg))" stroke="var(--gold)" strokeWidth={2} initial={false} animate={{ opacity: i >= 1 ? 1 : 0.25 }} />
                {[0, 1, 2, 3].map((l) => (
                  <line key={l} x1={x - 12} x2={x + 12} y1={108 + l * 9} y2={108 + l * 9} stroke="var(--gold)" strokeWidth={2} opacity={i >= 1 ? 0.8 : 0.2} />
                ))}
                {/* lampstand flame */}
                <motion.path d={`M${x} 76 q-6 8 0 14 q6 -6 0 -14`} fill="#f59e0b" initial={false} animate={{ opacity: i >= 2 ? 1 : 0, scale: i >= 2 ? [1, 1.2, 1] : 1 }} transition={{ duration: 1.4, repeat: i >= 2 && !reduce ? Infinity : 0 }} style={{ transformOrigin: `${x}px 85px` }} />
                <line x1={x} x2={x} y1={146} y2={185} stroke="var(--gold)" strokeWidth={4} />
                <text x={x} y={206} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--ink)" opacity={i >= 3 ? 1 : 0}>
                  {k ? t('Prophets') : t('Law')}
                </text>
              </motion.g>
            )
          })}
          {raised && (
            <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
              {[[110, 40, 26], [150, 32, 30], [190, 40, 26]].map(([x, y, r], k) => (
                <circle key={k} cx={x} cy={y} r={r} fill="#f8fafc" opacity={0.7} />
              ))}
            </motion.g>
          )}
          <text x={10} y={20} fontSize={22}>
            {s.icon}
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
              <h3 className="text-xl font-bold">{s.h}</h3>
              <p className="mt-1">{s.x}</p>
              <p className="mt-1 text-xs font-semibold text-ink-soft">{s.r.map(refLabel).join(' · ')}</p>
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
      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[560px] border-separate border-spacing-y-1 text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-widest text-ink-soft">
              <th className="px-2">{t('Reading')}</th>
              <th className="px-2">{t('Who the witnesses are')}</th>
              <th className="px-2">{t('Strength')}</th>
              <th className="px-2">{t('Difficulty')}</th>
            </tr>
          </thead>
          <tbody>
            {[
              [t('Testimony of the Law and the Prophets'), t('The covenant’s legal and prophetic witness, opposed and vindicated in Jerusalem'), t('Fits two witnesses as legal testimony, Moses and Elijah, and the city where the Lord was crucified'), t('Bodies, death and resurrection are personal images'), 'var(--accent)'],
              [t('The church’s witness'), t('The witnessing church, Spirit-filled lampstands'), t('Revelation 1:20 makes lampstands churches'), t('Why exactly two'), 'var(--gold)'],
              [t('Two apostles or leaders before AD 70'), t('Often Peter and Paul, or James and John'), t('Real martyrs in the first century'), t('They did not die in Jerusalem together'), 'var(--violet, var(--accent))'],
              [t('Two future prophets'), t('Moses and Elijah, or Enoch and Elijah, in a rebuilt Jerusalem'), t('Reads the details literally'), t('Ignores the time words of chapter 1 and needs a future temple'), 'var(--rubric)'],
            ].map(([a, b, c, d, col], k) => (
              <motion.tr key={k} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: k * 0.12 }}>
                <td className="rounded-l-lg px-2 py-2 font-bold" style={{ borderLeft: `4px solid ${col}`, background: 'color-mix(in srgb, var(--gold) 6%, transparent)' }}>
                  {a}
                </td>
                <td className="px-2 py-2" style={{ background: 'color-mix(in srgb, var(--gold) 6%, transparent)' }}>
                  {b}
                </td>
                <td className="px-2 py-2" style={{ background: 'color-mix(in srgb, var(--gold) 6%, transparent)' }}>
                  {c}
                </td>
                <td className="rounded-r-lg px-2 py-2" style={{ background: 'color-mix(in srgb, var(--gold) 6%, transparent)' }}>
                  {d}
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 rounded-xl p-3 text-center font-bold" style={{ background: 'color-mix(in srgb, var(--gold) 14%, transparent)' }}>
        {t('You are not waiting for two men to arrive. The testimony was given, opposed in the city that killed the prophets, and vindicated. You live on the other side of it, in the Christ it pointed to.')}
      </p>
      <p className="mt-1 text-center text-xs font-semibold text-ink-soft">{['Revelation 1:1', 'Luke 24:27, 44', 'Hebrews 1:1-2'].map(refLabel).join(' · ')}</p>
    </div>
  )
}
