import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

const STOPS = () => [
  { h: t('Jesus returns'), say: t('The return launches God’s renewed rule; it is the beginning, not the end.'), agree: t('Every view confesses Christ’s visible, bodily return.'), differ: t('Christ already reigns from his ascension (Acts 2:30-36); his coming completes the reign, it does not start it.'), r: ['Acts 1:11', '1 Corinthians 15:24-26'] },
  { h: t('A thousand-year reign on earth'), say: t('Christ rules for a thousand years: families, homes, vineyards, long lifespans, and nations gathering to worship (Isaiah 2; 65).'), agree: t('Isaiah’s pictures of peace, justice and nations streaming to the Lord are real promises.'), differ: t('The New Testament places Zion now: the church has come to Mount Zion (Hebrews 12:22), and the nations stream in through the gospel (Acts 15:15-17). Those raised “cannot die any more” (Luke 20:36).'), r: ['Isaiah 2:2-4', 'Revelation 20:4-6'] },
  { h: t('Satan released, a last uprising'), say: t('After the thousand years Satan is released for one last revolt.'), agree: t('Revelation 20:7-10 does describe a brief final rebellion and its defeat.'), differ: t('The rebellion closes the gospel age, not a future earthly reign; a revolt against Christ ruling visibly on earth is hard to explain.'), r: ['Revelation 20:7-10'] },
  { h: t('The great white throne'), say: t('The dead are judged after the thousand years.'), agree: t('There is one final judgement of all the dead before God.'), differ: t('Jesus speaks of one hour for the resurrection of both the good and the evil (John 5:28-29), not two a thousand years apart.'), r: ['Revelation 20:11-15', 'John 5:28-29'] },
  { h: t('A new heaven and a new earth'), say: t('God makes all things new and comes down to dwell with his people.'), agree: t('All agree: resurrected people, in resurrected bodies, with our risen Saviour; God comes down to dwell with us.'), differ: t('The new creation has already begun in Christ (2 Corinthians 5:17) and is completed at his return, rather than starting only after a millennium.'), r: ['Revelation 21:1-5', '2 Corinthians 5:17'] },
]

/** The premillennial roadmap, stop by stop, with what all share and where this study differs. */
export function PremilRoadmap() {
  const stops = STOPS()
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  const [side, setSide] = useState<'say' | 'agree' | 'differ'>('say')
  useEffect(() => {
    if (!play) return
    if (i >= stops.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((k) => k + 1), 3000)
    return () => clearTimeout(id)
  }, [play, i, stops.length])
  const s = stops[i]
  const W = 640
  const px = (k: number) => 40 + (k / (stops.length - 1)) * (W - 80)
  return (
    <div className="leaf p-4 sm:p-6">
      <svg viewBox={`0 0 ${W} 120`} className="h-auto w-full" role="img" aria-label={t('The premillennial roadmap')}>
        <path d={`M20 70 C150 40 250 100 ${W / 2} 70 S ${W - 120} 40 ${W - 20} 70`} fill="none" stroke="var(--rule)" strokeWidth={14} strokeLinecap="round" />
        <motion.path d={`M20 70 C150 40 250 100 ${W / 2} 70 S ${W - 120} 40 ${W - 20} 70`} fill="none" stroke="var(--violet, #9b8cf0)" strokeWidth={6} strokeLinecap="round" strokeDasharray="10 8" initial={false} animate={{ pathLength: (i + 1) / stops.length }} transition={{ duration: 0.9 }} />
        {stops.map((x, k) => (
          <g key={k} onClick={() => (setPlay(false), setI(k))} style={{ cursor: 'pointer' }}>
            <circle cx={px(k)} cy={70} r={k === i ? 17 : 12} fill={k <= i ? 'var(--violet, #9b8cf0)' : 'var(--bg-2, var(--bg))'} stroke="var(--violet, #9b8cf0)" strokeWidth={3} />
            <text x={px(k)} y={75} textAnchor="middle" fontSize={12} fontWeight={900} fill={k <= i ? 'var(--bg)' : 'var(--ink-soft)'}>
              {k + 1}
            </text>
            <text x={k === 0 ? px(k) - 22 : k === stops.length - 1 ? px(k) + 22 : px(k)} y={k % 2 ? 108 : 30} textAnchor={k === 0 ? 'start' : k === stops.length - 1 ? 'end' : 'middle'} fontSize={10.5} fontWeight={700} fill="var(--ink)">
              {x.h}
            </text>
          </g>
        ))}
      </svg>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {(
          [
            ['say', t('What the view teaches'), 'var(--violet, #9b8cf0)'],
            ['agree', t('Where all agree'), 'var(--accent)'],
            ['differ', t('Where this study differs'), 'var(--gold)'],
          ] as const
        ).map(([k, l, c]) => (
          <button key={k} type="button" onClick={() => setSide(k)} className="chip cursor-pointer" style={side === k ? { background: c, color: 'var(--bg)', borderColor: 'transparent' } : undefined}>
            {l}
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.div key={`${i}${side}`} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-3 rounded-xl border border-rule p-4" style={{ borderLeft: `5px solid ${side === 'say' ? 'var(--violet, #9b8cf0)' : side === 'agree' ? 'var(--accent)' : 'var(--gold)'}` }}>
          <h3 className="text-lg font-bold">
            {i + 1}. {s.h}
          </h3>
          <p className="mt-1">{s[side]}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{s.r.map(refLabel).join(' · ')}</p>
        </motion.div>
      </AnimatePresence>
      <div className="mt-3 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary py-1.5 text-sm" onClick={() => (i >= stops.length - 1 ? (setI(0), setPlay(true)) : setPlay(!play))}>
          {play ? t('Pause') : i >= stops.length - 1 ? t('Replay') : t('Play')}
        </button>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <div className="rounded-xl p-4" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
          <p className="font-bold text-accent">{t('Common ground worth celebrating')}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-[0.95rem]">
            <li>{t('Heaven is real; believers who die are with Christ now.')} <span className="text-xs text-ink-soft">{refLabel('Philippians 1:23')}</span></li>
            <li>{t('Our final hope is resurrection, not escape: resurrected people on a renewed earth.')} <span className="text-xs text-ink-soft">{refLabel('Romans 8:19-23')}</span></li>
            <li>{t('The meek inherit the earth, and the saints reign with the Lamb.')} <span className="text-xs text-ink-soft">{['Matthew 5:5', 'Revelation 5:9-10'].map(refLabel).join(' · ')}</span></li>
            <li>{t('The Bible ends with God coming down to dwell with us, not with us going up.')} <span className="text-xs text-ink-soft">{refLabel('Revelation 21:2-3')}</span></li>
          </ul>
        </div>
        <div className="rounded-xl p-4" style={{ background: 'color-mix(in srgb, var(--gold) 12%, transparent)' }}>
          <p className="font-bold text-gold">{t('The real question')}</p>
          <p className="mt-2 text-[0.95rem]">{t('Not whether Christ will reign on a renewed earth, but when his reign begins. The apostles place the throne at the ascension, and the reign runs until the last enemy, death, is destroyed at his coming.')}</p>
          <p className="mt-1 text-xs font-semibold text-ink-soft">{['Acts 2:30-36', '1 Corinthians 15:24-28', 'Hebrews 10:12-13'].map(refLabel).join(' · ')}</p>
        </div>
      </div>
    </div>
  )
}

export const PREMIL_OBJECTIONS = () => [
  { id: 'zion-reign', q: t('Isaiah 2 and Micah 4 promise the Messiah reigning from Zion; that has not happened yet.'), a: t('The apostles say it has begun: the law goes out from Zion as the gospel spread from Jerusalem (Luke 24:47), the church has come to Mount Zion (Hebrews 12:22), and the nations are streaming in. The fullness grows as the stone fills the earth (Daniel 2:35).'), refs: ['Isaiah 2:2-4', 'Luke 24:47', 'Hebrews 12:22'] },
  { id: 'long-lives', q: t('Isaiah 65:20 shows long lives and death in the kingdom, so it must be a millennium before the eternal state.'), a: t('Isaiah 65 describes the new creation already begun under the new covenant, with death shrinking but not yet abolished; Revelation 21:4 shows its completion with no more death. The same chapter is quoted of the present age (Romans 10:20).'), refs: ['Isaiah 65:17-25', 'Revelation 21:4', 'Romans 10:20'] },
  { id: 'rev20-sequence', q: t('Revelation 20 follows chapter 19 in time, so the thousand years come after the return.'), a: t('Revelation often goes back to begin a new vision (12:1-6 returns to Christ’s birth). Chapter 20 opens with Satan bound, which Jesus did in his ministry (Matthew 12:29).'), refs: ['Revelation 12:1-6', 'Revelation 20:1-3', 'Matthew 12:29'] },
  { id: 'first-resurrection', q: t('“The first resurrection” must be bodily.'), a: t('John sees souls who live and reign; the first resurrection is sharing Christ’s risen life now (Ephesians 2:6; John 5:24-25). Jesus speaks of one hour for the bodily resurrection of all (John 5:28-29).'), refs: ['Revelation 20:4-6', 'John 5:24-29', 'Ephesians 2:6'] },
  { id: 'heaven-home', q: t('If heaven is not our final home, what happens when we die?'), a: t('Believers go to be with Christ at once (Philippians 1:23; 2 Corinthians 5:8). Our final hope is the resurrection of the body and the renewal of all things. On this, premillennialists and this study agree.'), refs: ['Philippians 1:23', '1 Corinthians 15:52'] },
  { id: 'beginning', q: t('Jesus’ coming is the beginning of the kingdom, not its end.'), a: t('Paul says that at his coming “then comes the end, when he hands over the kingdom to the Father” after reigning until every enemy is defeated. The coming completes the kingdom; it opens eternity.'), refs: ['1 Corinthians 15:23-28'] },
]
