import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { timelineEvents } from '@/data/snapshot'

const typeConfig = {
  bull:    { color: '#00D4AA', bg: 'rgba(0,212,170,0.08)',   border: 'rgba(0,212,170,0.2)',   dot: '🟢', label: '강세' },
  bear:    { color: '#FF4757', bg: 'rgba(255,71,87,0.08)',   border: 'rgba(255,71,87,0.2)',   dot: '🔴', label: '약세' },
  neutral: { color: '#FFBE0B', bg: 'rgba(255,190,11,0.08)', border: 'rgba(255,190,11,0.2)', dot: '🟡', label: '중립' },
}

export default memo(function EventTimeline() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.2 }}
      className="rounded-2xl p-6 border border-white/5"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs text-white/40 uppercase tracking-widest font-medium">이벤트 타임라인</h2>
        <div className="flex gap-3 text-xs">
          {(['bull', 'bear', 'neutral'] as const).map(t => (
            <span key={t} className="flex items-center gap-1" style={{ color: typeConfig[t].color }}>
              {typeConfig[t].dot} {typeConfig[t].label}
            </span>
          ))}
        </div>
      </div>

      {/* Timeline track */}
      <div className="relative overflow-x-auto pb-2">
        <div className="relative flex items-start gap-0" style={{ minWidth: `${timelineEvents.length * 120}px` }}>
          {/* Connecting line */}
          <div className="absolute top-5 left-0 right-0 h-px bg-white/10" />

          {timelineEvents.map((ev: typeof timelineEvents[number], i: number) => {
            const cfg = typeConfig[ev.type]
            const isActive = active === i

            return (
              <div key={i} className="flex flex-col items-center" style={{ width: 120 }}>
                {/* Dot + label */}
                <motion.button
                  onClick={() => setActive(isActive ? null : i)}
                  whileHover={{ scale: 1.1 }}
                  className="relative flex flex-col items-center focus:outline-none"
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-lg z-10 border-2 transition-all"
                    style={{
                      background: isActive ? cfg.bg : 'rgba(10,10,15,0.8)',
                      borderColor: isActive ? cfg.color : 'rgba(255,255,255,0.1)',
                      backdropFilter: 'blur(8px)',
                    }}
                  >
                    {cfg.dot}
                  </div>
                </motion.button>

                <span className="text-xs font-mono text-white/40 mt-1 text-center leading-tight" style={{ wordBreak: 'keep-all' }}>
                  {ev.date.replace('2026-', '')}
                </span>
                <span className="text-xs text-center mt-0.5 leading-tight px-1" style={{ color: cfg.color, wordBreak: 'keep-all', fontSize: '0.65rem' }}>
                  {ev.label}
                </span>

                {/* Popover */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.9 }}
                      className="absolute top-14 z-20 w-48 rounded-xl p-3 text-xs shadow-2xl border"
                      style={{
                        background: 'rgba(10,10,15,0.97)',
                        borderColor: cfg.border,
                        left: i < timelineEvents.length - 2 ? '50%' : 'auto',
                        right: i >= timelineEvents.length - 2 ? '0' : 'auto',
                        transform: i < timelineEvents.length - 2 ? 'translateX(-50%)' : 'none',
                        wordBreak: 'keep-all',
                      }}
                    >
                      <div className="font-semibold mb-1" style={{ color: cfg.color }}>{ev.label}</div>
                      <div className="text-white/50 leading-relaxed">{ev.detail}</div>
                      <div className="text-white/20 mt-1 font-mono">{ev.date}</div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </motion.div>
  )
})
