import { memo, useEffect } from 'react'
import { motion, useSpring, useTransform } from 'framer-motion'
import { useScenarioStore } from '@/store/scenarioStore'

const MIN_LIQ = 4800
const MAX_LIQ = 6500

function getLiquidityLabel(value: number): { label: string; color: string } {
  if (value < 5200) return { label: '유동성 수축', color: '#FF4757' }
  if (value < 5800) return { label: '중립 구간', color: '#FFBE0B' }
  return { label: '유동성 확장', color: '#00D4AA' }
}

export default memo(function LiquidityGauge() {
  const netLiq = useScenarioStore(s => s.derived.netLiquidity)
  const { label, color } = getLiquidityLabel(netLiq)

  // Map netLiq to rotation degrees: MIN → -90deg, MAX → +90deg
  const spring = useSpring(netLiq, { duration: 1200, bounce: 0 })
  const rotation = useTransform(spring, [MIN_LIQ, MAX_LIQ], [-90, 90])

  useEffect(() => {
    spring.set(netLiq)
  }, [netLiq, spring])

  const W = 200, H = 110, R = 80, CX = 100, CY = 100

  const arc = (startDeg: number, endDeg: number, r: number) => {
    const toRad = (d: number) => (d * Math.PI) / 180
    const x1 = CX + r * Math.cos(toRad(startDeg))
    const y1 = CY + r * Math.sin(toRad(startDeg))
    const x2 = CX + r * Math.cos(toRad(endDeg))
    const y2 = CY + r * Math.sin(toRad(endDeg))
    const large = endDeg - startDeg > 180 ? 1 : 0
    return `M ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2}`
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-2xl p-6 border border-white/5 flex flex-col items-center"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      <span className="text-xs text-white/40 uppercase tracking-widest mb-4">유동성 건강도</span>

      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
        {/* Background track */}
        <path d={arc(-180, 0, R)} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={14} strokeLinecap="round" />

        {/* Zone: red */}
        <path d={arc(-180, -120, R)} fill="none" stroke="#FF4757" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
        {/* Zone: yellow */}
        <path d={arc(-120, -40, R)} fill="none" stroke="#FFBE0B" strokeWidth={14} opacity={0.7} />
        {/* Zone: green */}
        <path d={arc(-40, 0, R)} fill="none" stroke="#00D4AA" strokeWidth={14} strokeLinecap="round" opacity={0.7} />

        {/* Zone labels */}
        <text x="18" y="85" fill="#FF4757" fontSize="9" textAnchor="middle" opacity={0.8}>수축</text>
        <text x="100" y="28" fill="#FFBE0B" fontSize="9" textAnchor="middle" opacity={0.8}>중립</text>
        <text x="182" y="85" fill="#00D4AA" fontSize="9" textAnchor="middle" opacity={0.8}>확장</text>

        {/* Animated needle group */}
        <motion.g
          style={{
            rotate: rotation,
            originX: `${CX}px`,
            originY: `${CY}px`,
          }}
        >
          <line x1={CX} y1={CY} x2={CX} y2={CY - R + 10} stroke="white" strokeWidth={2.5} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={6} fill="white" />
          <circle cx={CX} cy={CY} r={3} fill="#0A0A0F" />
        </motion.g>
      </svg>

      <div className="mt-3 text-center">
        <span className="font-bold text-lg tabular-nums font-mono" style={{ color }}>
          {label}
        </span>
      </div>
    </motion.div>
  )
})
