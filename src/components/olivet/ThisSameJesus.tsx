import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { t } from '../../lib/i18n'
import { refLabel } from '../../lib/refLabel'
import { useReducedMotion } from '../../lib/theme'

/** Acts 1:11 read carefully: the Greek, what the post gets right, what it leaves out, and how both hold together. */
export function ThisSameJesus() {
  const reduce = useReducedMotion()
  const [open, setOpen] = useState<number | null>(0)
  const checks = [
    { c: t('“Same” is not a separate word in the Greek.'), v: 'yes', a: t('Correct. Acts 1:11 reads houtos ho Iēsous, “this Jesus”. English adds “same” for emphasis.'), r: ['Acts 1:11'] },
    { c: t('Paul uses the same words for who Jesus is.'), v: 'yes', a: t('Yes: “this Jesus whom I proclaim to you is the Christ.” The phrase stresses identity.'), r: ['Acts 17:3', 'Acts 2:32, 36'] },
    { c: t('We no longer know Christ according to the flesh.'), v: 'part', a: t('Paul means he no longer judges Christ by a human, worldly standard, as he once did as a persecutor. He does not deny Christ’s risen body.'), r: ['2 Corinthians 5:16', 'Luke 24:39'] },
    { c: t('Christ is in you: the same Jesus.'), v: 'yes', a: t('Yes, gloriously. Christ dwells in his people by the Spirit, and his life is being revealed in our bodies.'), r: ['2 Corinthians 13:5', 'Colossians 1:27', '2 Corinthians 4:10-11'] },
    { c: t('So the return is only Christ manifest in us.'), v: 'no', a: t('The angels add “will come in the same way as you saw him go” (hon tropon): visibly, bodily, in a cloud. Paul also waits for the Saviour “from heaven” who will transform our bodies.'), r: ['Acts 1:11', 'Philippians 3:20-21', '1 John 3:2'] },
  ]
  const look: Record<string, { s: string; c: string }> = { yes: { s: '✓', c: 'var(--accent)' }, part: { s: '~', c: 'var(--gold)' }, no: { s: '✕', c: 'var(--rubric)' } }
  return (
    <div className="leaf p-4 sm:p-6">
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-5 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <svg viewBox="0 0 300 200" className="mx-auto h-auto w-full max-w-[380px]" role="img" aria-label={t('Christ present in his people now, and appearing in glory')}>
          <defs>
            <radialGradient id="tsj-g">
              <stop offset="0" stopColor="var(--gold)" stopOpacity={0.7} />
              <stop offset="1" stopColor="var(--gold)" stopOpacity={0} />
            </radialGradient>
          </defs>
          {/* now: Christ in you */}
          <text x={75} y={20} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--accent)">
            {t('Now: Christ in you')}
          </text>
          <circle cx={75} cy={70} r={14} fill="var(--ink)" opacity={0.85} />
          <path d="M75 84 v50 M55 104 h40 M75 134 l-14 30 M75 134 l14 30" stroke="var(--ink)" strokeWidth={6} strokeLinecap="round" opacity={0.85} />
          <motion.circle cx={75} cy={106} r={14} fill="url(#tsj-g)" animate={reduce ? undefined : { r: [10, 22, 10] }} transition={{ duration: 2.4, repeat: Infinity }} />
          {/* then: appearing */}
          <text x={225} y={20} textAnchor="middle" fontSize={11} fontWeight={800} fill="var(--gold)">
            {t('Then: he appears')}
          </text>
          <motion.circle cx={225} cy={80} r={40} fill="url(#tsj-g)" animate={reduce ? undefined : { r: [34, 48, 34] }} transition={{ duration: 3, repeat: Infinity }} />
          {[[205, 120, 18], [235, 118, 22], [262, 124, 16]].map(([x, y, r], k) => (
            <circle key={k} cx={x} cy={y} r={r} fill="#f8fafc" opacity={0.75} />
          ))}
          <circle cx={225} cy={70} r={11} fill="var(--gold)" />
          <path d="M225 81 v34 M209 94 h32" stroke="var(--gold)" strokeWidth={5} strokeLinecap="round" />
          <motion.path d="M110 110 C150 90 170 90 190 100" fill="none" stroke="var(--accent)" strokeWidth={2.5} strokeDasharray="5 5" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4 }} />
          <text x={150} y={188} textAnchor="middle" fontSize={10} fill="var(--ink-soft)">
            {t('“When he appears, we shall be like him”')}
          </text>
        </svg>
        <div className="space-y-2">
          {checks.map((x, i) => (
            <button key={i} type="button" onClick={() => setOpen(open === i ? null : i)} className="block w-full rounded-xl border border-rule p-3 text-left" style={{ borderLeft: `5px solid ${look[x.v].c}` }}>
              <span className="flex items-start gap-2">
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full text-xs font-black" style={{ background: look[x.v].c, color: 'var(--bg)' }}>
                  {look[x.v].s}
                </span>
                <span className="font-semibold">{x.c}</span>
              </span>
              <AnimatePresence>
                {open === i && (
                  <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="block overflow-hidden pl-8">
                    <span className="mt-1 block text-[0.95rem]">{x.a}</span>
                    <span className="mt-1 block text-xs font-semibold text-ink-soft">{x.r.map(refLabel).join(' · ')}</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <p className="rounded-xl p-3 text-sm" style={{ background: 'color-mix(in srgb, var(--accent) 12%, transparent)' }}>
          <b>{t('What the post rightly stresses')}: </b>
          {t('Acts 1:11 is about who is coming: this Jesus, not another. And the hope of glory is Christ already in us, his life being made visible in our bodies now.')}
        </p>
        <p className="rounded-xl p-3 text-sm" style={{ background: 'color-mix(in srgb, var(--gold) 14%, transparent)' }}>
          <b>{t('What holds both together')}: </b>
          {t('The Jesus who is present in us by the Spirit is the risen Jesus who will appear. His indwelling is the firstfruits; his appearing brings the resurrection of our bodies. Partial preterists and the creeds keep both.')}
          <span className="mt-1 block text-xs font-semibold text-ink-soft">{['Romans 8:11, 23', 'Colossians 3:4', '1 Corinthians 15:23'].map(refLabel).join(' · ')}</span>
        </p>
      </div>
    </div>
  )
}
