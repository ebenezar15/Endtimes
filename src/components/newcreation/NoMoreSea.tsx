import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

const Refs = ({ refs }: { refs: string[] }) => <p className="mt-1 text-xs font-semibold text-ink-soft">{refs.map(refLabel).join(' · ')}</p>

/**
 * “And there was no more sea”: the temple plan played step by step, from the bronze Sea and the courts to open
 * access to the Most Holy Place, with Hebrews 9 and the sea of glass alongside.
 */
export function NoMoreSea() {
  const steps = [
    { h: t('The old order'), x: t('Solomon’s temple had a huge bronze Sea in the court, standing on twelve oxen, for the priests to wash in before they served. Courts, washings, an altar and a veil kept the people at a distance.'), refs: ['1 Kings 7:23-26', '2 Chronicles 4:6', 'Exodus 30:18-21'] },
    { h: t('Washed before approaching'), x: t('No priest could come near without washing. The Sea stood for purification and separation: an order built on ceremonial cleansing.'), refs: ['Exodus 30:20', 'Hebrews 9:10'] },
    { h: t('Christ in the water'), x: t('Christ went down into the water to fulfil all righteousness. The reality the washings pointed to had arrived.'), refs: ['Matthew 3:15-17'] },
    { h: t('The sacrifice fulfilled, the veil torn'), x: t('At the cross the one sacrifice was offered and the veil was torn from top to bottom: a new and living way into the holiest.'), refs: ['Hebrews 10:10-20', 'Matthew 27:51'] },
    { h: t('The dividing wall down'), x: t('The wall that kept Gentiles in the outer court is broken down: both have access in one Spirit to the Father.'), refs: ['Ephesians 2:13-18'] },
    { h: t('No more sea'), x: t('John sees the new heaven and new earth, and there is no more sea. No more washing to become clean: he made him to be sin for us, that we might become the righteousness of God in him.'), refs: ['Revelation 21:1', '2 Corinthians 5:21', 'Hebrews 10:22'] },
    { h: t('All Most Holy Place'), x: t('The city is a cube like the inner room, God dwells with his people, and they see his face. The destination is not another outer court; it is access to the Most Holy Place.'), refs: ['Revelation 21:3, 16, 22', 'Revelation 22:4'] },
  ]
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [play, setPlay] = useState(!reduce)
  useEffect(() => {
    if (!play) return
    if (i >= steps.length - 1) return setPlay(false)
    const id = setTimeout(() => setI((n) => n + 1), 3000)
    return () => clearTimeout(id)
  }, [play, i, steps.length])
  const seaGone = i >= 5
  const veilTorn = i >= 3
  const wallDown = i >= 4
  const allHoly = i >= 6
  return (
    <div>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 360 240" className="mx-auto h-auto w-full max-w-[480px]" role="img" aria-label={t('The temple plan: court, Sea, altar, holy place and most holy place')}>
          {/* outer court wall */}
          <motion.rect x={10} y={20} width={340} height={200} rx={8} fill="color-mix(in srgb, var(--gold) 8%, transparent)" stroke="var(--gold)" strokeWidth={2} strokeDasharray={wallDown ? '4 8' : undefined} initial={false} animate={{ opacity: wallDown ? 0.35 : 1 }} />
          <motion.text x={22} y={38} fontSize={9} fontWeight={700} fill="var(--gold)" initial={false} animate={{ opacity: wallDown ? 0.3 : 1 }}>
            {t('The court')}
          </motion.text>
          {/* the bronze Sea on oxen */}
          <motion.g initial={false} animate={{ opacity: seaGone ? 0 : 1, scale: seaGone ? 0.3 : 1, y: seaGone ? 30 : 0 }} transition={{ duration: 1.2 }} style={{ transformOrigin: '80px 170px' }}>
            <ellipse cx={80} cy={160} rx={42} ry={12} fill="#38bdf8" opacity={0.8} />
            <path d="M38 160 q42 34 84 0" fill="color-mix(in srgb, #b45309 70%, var(--bg))" stroke="#b45309" strokeWidth={2} />
            {[52, 66, 80, 94, 108].map((x) => (
              <rect key={x} x={x - 3} y={186} width={6} height={12} rx={2} fill="#b45309" />
            ))}
            <text x={80} y={214} textAnchor="middle" fontSize={9} fontWeight={800} fill="#0284c7">
              {t('The bronze Sea')}
            </text>
          </motion.g>
          {i >= 2 && !seaGone && (
            <motion.ellipse cx={80} cy={160} rx={42} ry={12} fill="none" stroke="var(--gold)" strokeWidth={3} initial={{ opacity: 0 }} animate={{ opacity: [0, 1, 0.4] }} transition={{ duration: 1.6, repeat: Infinity }} />
          )}
          {seaGone && (
            <motion.text x={80} y={170} textAnchor="middle" fontSize={11} fontWeight={900} fill="var(--accent)" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.8 }}>
              {t('No more sea')}
            </motion.text>
          )}
          {/* altar */}
          <motion.g initial={false} animate={{ opacity: veilTorn ? 0.35 : 1 }}>
            <rect x={60} y={60} width={40} height={40} rx={3} fill="color-mix(in srgb, var(--rubric) 50%, var(--bg))" stroke="var(--rubric)" />
            <text x={80} y={112} textAnchor="middle" fontSize={8.5} fontWeight={700} fill="var(--rubric)">
              {t('Altar')}
            </text>
          </motion.g>
          {/* holy place and most holy place */}
          <motion.rect x={150} y={70} width={120} height={100} fill="color-mix(in srgb, var(--accent) 14%, transparent)" stroke="var(--accent)" strokeWidth={2} initial={false} animate={{ opacity: allHoly ? 0 : 1 }} />
          <text x={210} y={125} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--accent)" opacity={allHoly ? 0 : 1}>
            {t('Holy place')}
          </text>
          <motion.rect initial={false} animate={allHoly ? { x: 30, y: 30, width: 310, height: 180 } : { x: 270, y: 90, width: 60, height: 60 }} transition={{ duration: 1.4 }} fill="color-mix(in srgb, var(--gold) 40%, var(--bg))" stroke="var(--gold)" strokeWidth={2.5} rx={4} />
          <motion.text initial={false} animate={allHoly ? { x: 185, y: 120 } : { x: 300, y: 124 }} transition={{ duration: 1.4 }} textAnchor="middle" fontSize={allHoly ? 14 : 8} fontWeight={900} fill="var(--ink)">
            {allHoly ? t('God dwells with his people') : t('Most Holy')}
          </motion.text>
          {/* veil */}
          {!allHoly && (
            <g>
              <motion.line x1={270} x2={270} y1={90} y2={120} stroke="var(--rubric)" strokeWidth={5} initial={false} animate={{ y2: veilTorn ? 100 : 120 }} />
              <motion.line x1={270} x2={270} y1={150} y2={120} stroke="var(--rubric)" strokeWidth={5} initial={false} animate={{ y2: veilTorn ? 140 : 120 }} />
            </g>
          )}
          {/* the opening path to the throne */}
          {veilTorn && !allHoly && (
            <motion.path d="M30 210 C120 200 200 150 300 120" fill="none" stroke="var(--accent)" strokeWidth={3} strokeDasharray="6 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4 }} />
          )}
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
      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--accent)' }}>
          <b>{t('Hebrews 9 looks inward')}: </b>
          {t('The writer describes the holy place, the veil and the most holy place, and says the way into the holiest was not yet open while the first tent stood. The goal is not another court but entry behind the veil.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Hebrews 9:1-12', 'Hebrews 10:19-22'].map(refLabel).join(' · ')}</span>
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid #38bdf8' }}>
          <b>{t('The sea of glass')}: </b>
          {t('Before God’s throne John saw a sea of glass like crystal, the heavenly laver; the victors stand beside it singing. In the new creation even that is gone: no more sea.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Revelation 4:6', 'Revelation 15:2', 'Revelation 21:1'].map(refLabel).join(' · ')}</span>
        </p>
        <p className="rounded-xl border border-rule p-3 text-sm" style={{ borderTop: '4px solid var(--gold)' }}>
          <b>{t('Other readings of “no more sea”')}: </b>
          {t('Many read the sea as the restless source of evil, where the beast rose, or as what separated John on Patmos. These fit alongside the temple reading: all that troubled and separated is gone.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Revelation 13:1', 'Isaiah 57:20', 'Revelation 1:9'].map(refLabel).join(' · ')}</span>
        </p>
      </div>
      <div className="mt-4 rounded-2xl p-4" style={{ background: 'color-mix(in srgb, #b45309 10%, transparent)', border: '1px solid color-mix(in srgb, #b45309 40%, transparent)' }}>
        <p className="font-bold" style={{ color: '#b45309' }}>
          {t('The Sea by the numbers')}
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-[10rem_minmax(0,1fr)]">
          <svg viewBox="0 0 160 160" className="mx-auto h-auto w-40" role="img" aria-label={t('Twelve oxen, three facing each direction')}>
            <circle cx={80} cy={80} r={34} fill="#38bdf8" opacity={0.7} stroke="#b45309" strokeWidth={4} />
            {Array.from({ length: 12 }, (_, k) => {
              const a = (k / 12) * Math.PI * 2 + Math.PI / 12
              return <motion.rect key={k} x={80 + Math.cos(a) * 56 - 7} y={80 + Math.sin(a) * 56 - 5} width={14} height={10} rx={3} fill="#b45309" initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: k * 0.08 }} />
            })}
            {[t('N'), t('E'), t('S'), t('W')].map((d, k) => (
              <text key={d} x={80 + [0, 74, 0, -74][k]} y={80 + [-70, 4, 78, 4][k]} textAnchor="middle" fontSize={10} fontWeight={800} fill="var(--ink-soft)">
                {d}
              </text>
            ))}
          </svg>
          <ul className="space-y-1.5 text-sm">
            <li>{t('Ten cubits from brim to brim (about 4.5 metres), five cubits high, thirty cubits around.')} <span className="text-xs text-ink-soft">{refLabel('1 Kings 7:23')}</span></li>
            <li>{t('Set on twelve bronze oxen, three facing each direction, like the twelve tribes camped round the tabernacle.')} <span className="text-xs text-ink-soft">{['1 Kings 7:25', 'Numbers 2:2'].map(refLabel).join(' · ')}</span></li>
            <li>{t('It held two thousand baths (Chronicles gives three thousand), a vast reservoir for cleansing.')} <span className="text-xs text-ink-soft">{['1 Kings 7:26', '2 Chronicles 4:5'].map(refLabel).join(' · ')}</span></li>
            <li>{t('Ten smaller lavers on wheeled stands washed the offerings; the Sea was for the priests to wash in.')} <span className="text-xs text-ink-soft">{['1 Kings 7:38', '2 Chronicles 4:6'].map(refLabel).join(' · ')}</span></li>
          </ul>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink-soft">{t('A historical note: Solomon’s great Sea was broken up by the Babylonians; the temple of Jesus’ day had a large bronze laver for washing in its place.')} {refLabel('2 Kings 25:13')}</p>
    </div>
  )
}

/** Each feature of the old temple system matched to what Revelation 21-22 puts in its place. */
export function TempleToCity() {
  const rows = [
    { o: t('A temple called heaven and earth'), n: t('A new heaven and a new earth'), r: ['Psalm 78:69', 'Revelation 21:1'] },
    { o: t('The bronze Sea for washing'), n: t('No more sea: righteousness given'), r: ['2 Chronicles 4:6', 'Revelation 21:1'] },
    { o: t('A building made with hands'), n: t('No temple: God and the Lamb are its temple'), r: ['Hebrews 9:24', 'Revelation 21:22'] },
    { o: t('A cube-shaped inner room'), n: t('A cube-shaped city'), r: ['1 Kings 6:20', 'Revelation 21:16'] },
    { o: t('Gates kept, courts closed to Gentiles'), n: t('Gates never shut; the nations walk in its light'), r: ['Ephesians 2:14', 'Revelation 21:24-25'] },
    { o: t('A lampstand in the holy place'), n: t('No need of sun or lamp: God is its light'), r: ['Exodus 25:31-37', 'Revelation 21:23; 22:5'] },
    { o: t('One priest, once a year, behind the veil'), n: t('All his servants see his face'), r: ['Hebrews 9:7', 'Revelation 22:3-4'] },
    { o: t('Cherubim guard the way to the tree of life'), n: t('The tree of life open, its leaves healing the nations'), r: ['Genesis 3:24', 'Revelation 22:2'] },
    { o: t('High priest’s plate: “Holy to the LORD”'), n: t('His name on their foreheads'), r: ['Exodus 28:36-38', 'Revelation 22:4'] },
  ]
  return (
    <div>
      <p className="text-[0.98rem]">{t('Read Revelation 21-22 beside the tabernacle and the temple, and nearly every feature returns, transformed. The new heaven and earth is described as a new temple-city, where all God’s people stand in the Most Holy Place.')}</p>
      <div className="mt-4 space-y-2">
        <div className="hidden grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)] text-xs font-bold uppercase tracking-widest sm:grid">
          <span className="text-gold">{t('The old temple order')}</span>
          <span />
          <span className="text-accent">{t('The new Jerusalem')}</span>
        </div>
        {rows.map((r, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="grid items-center gap-2 sm:grid-cols-[minmax(0,1fr)_2.5rem_minmax(0,1fr)]">
            <span className="rounded-xl border-2 px-3 py-2 text-sm font-semibold" style={{ borderColor: 'var(--gold)', background: 'color-mix(in srgb, var(--gold) 10%, transparent)' }}>
              {r.o}
              <span className="block text-[0.7rem] text-ink-soft">{refLabel(r.r[0])}</span>
            </span>
            <motion.span initial={{ x: -6, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2 + i * 0.07 }} className="text-center text-xl text-accent" aria-hidden>
              →
            </motion.span>
            <span className="rounded-xl border-2 px-3 py-2 text-sm font-semibold" style={{ borderColor: 'var(--accent)', background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
              {r.n}
              <span className="block text-[0.7rem] text-ink-soft">{r.r[1].split('; ').map(refLabel).join(' · ')}</span>
            </span>
          </motion.div>
        ))}
      </div>
      <p className="mt-4 rounded-xl border border-rule p-3 text-sm text-ink-soft" style={{ borderLeft: '4px solid var(--gold)' }}>
        {t('On this covenantal reading, “new heaven and new earth” names the new covenant order, a temple made of people, already come in Christ. Many who hold it still expect the renewal of the physical creation at Christ’s return, when creation itself is set free.')} <span className="font-semibold">{['Romans 8:19-23', '2 Peter 3:13'].map(refLabel).join(' · ')}</span>
      </p>
    </div>
  )
}
