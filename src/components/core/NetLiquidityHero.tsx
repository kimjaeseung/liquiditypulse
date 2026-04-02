import { memo } from 'react'
import { motion } from 'framer-motion'
import { TrendingDown, TrendingUp } from 'lucide-react'
import AnimatedNumber from './AnimatedNumber'
import { useScenarioStore } from '@/store/scenarioStore'
import { liquidityData, netLiquidityHistory } from '@/data/snapshot'

const BASE_NET = liquidityData.netLiquidity
const BASE_TREND = netLiquidityHistory

// Tiny inline sparkline
function Sparkline({ data }: { data: { value: number }[] }) {
  const vals = data.map(d => d.value)
  const min = Math.min(...vals)
  const max = Math.max(...vals)
  const range = max - min || 1
  const W = 120, H = 28

  const points = vals.map((v, i) => {
    const x = (i / (vals.length - 1)) * W
    const y = H - ((v - min) / range) * H
    return `${x},${y}`
  }).join(' ')

  const isDown = vals[vals.length - 1] < vals[0]

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className="overflow-visible">
      <defs>
        <linearGradient id="spark-gradient" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={isDown ? '#FF4757' : '#00D4AA'} stopOpacity="0.3" />
          <stop offset="100%" stopColor={isDown ? '#FF4757' : '#00D4AA'} stopOpacity="1" />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke="url(#spark-gradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Last dot */}
      <circle
        cx={(vals.length - 1) / (vals.length - 1) * W}
        cy={H - ((vals[vals.length - 1] - min) / range) * H}
        r="3"
        fill={isDown ? '#FF4757' : '#00D4AA'}
      />
    </svg>
  )
}

// Formula pill
function FormulaPill({
  label, value, type,
}: {
  label: string
  value: number
  type: 'positive' | 'negative'
}) {
  const color = type === 'positive' ? '#00D4AA' : '#FF4757'
  const bg = type === 'positive' ? 'rgba(0,212,170,0.08)' : 'rgba(255,71,87,0.08)'
  const border = type === 'positive' ? 'rgba(0,212,170,0.2)' : 'rgba(255,71,87,0.2)'

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="flex flex-col items-center px-4 py-2 rounded-lg cursor-help"
      style={{ background: bg, border: `1px solid ${border}` }}
      title={`${label}: $${value.toLocaleString()}B`}
    >
      <span className="text-xs font-medium mb-1" style={{ color: 'rgba(255,255,255,0.5)' }}>{label}</span>
      <span className="font-mono font-bold tabular-nums" style={{ color, fontSize: '1.1rem' }}>
        ${value.toLocaleString()}B
      </span>
    </motion.div>
  )
}

export default memo(function NetLiquidityHero() {
  const derived = useScenarioStore(s => s.derived)
  const netLiq = derived.netLiquidity
  const isExpanding = netLiq >= BASE_NET

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl p-6 md:p-8 border border-white/5 relative overflow-hidden"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      {/* Subtle background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isExpanding
            ? 'radial-gradient(ellipse at 50% 0%, rgba(0,212,170,0.06) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at 50% 0%, rgba(255,71,87,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10">
        {/* Label row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isExpanding ? 'bg-accent-green' : 'bg-accent-red'}`} />
              <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${isExpanding ? 'bg-accent-green' : 'bg-accent-red'}`} />
            </span>
            <span className="text-sm text-white/40 uppercase tracking-widest font-medium">
              Net Liquidity
            </span>
          </div>
          <div className="flex items-center gap-2 text-sm">
            {isExpanding
              ? <TrendingUp className="w-4 h-4 text-accent-green" />
              : <TrendingDown className="w-4 h-4 text-accent-red" />
            }
            <span className={isExpanding ? 'text-accent-green' : 'text-accent-red'}>
              {isExpanding ? '유동성 확장' : '유동성 수축'}
            </span>
          </div>
        </div>

        {/* Main number */}
        <div className="flex flex-wrap items-end gap-4 mb-6">
          <div className="flex items-baseline gap-1">
            <span className="text-4xl md:text-6xl font-mono font-bold text-white tabular-nums">
              $<AnimatedNumber
                value={netLiq}
                formatFn={(v) => Math.round(v).toLocaleString()}
              />B
            </span>
          </div>
          <div className="flex flex-col mb-1">
            <Sparkline data={BASE_TREND} />
            <span className="text-xs text-white/30 mt-1">12개월 추세</span>
          </div>
        </div>

        {/* Formula breakdown */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-white/30 text-sm font-mono">Fed B/S</span>
          <FormulaPill label="Fed B/S" value={liquidityData.fedBalanceSheet} type="positive" />
          <span className="text-white/30 text-xl font-mono">−</span>
          <FormulaPill label="TGA" value={liquidityData.tga} type="negative" />
          <span className="text-white/30 text-xl font-mono">−</span>
          <FormulaPill label="RRP" value={liquidityData.rrp} type="negative" />
          <span className="text-white/30 text-xl font-mono">=</span>
          <div
            className="flex flex-col items-center px-4 py-2 rounded-lg"
            style={{ background: 'rgba(0,212,170,0.12)', border: '1px solid rgba(0,212,170,0.3)' }}
          >
            <span className="text-xs font-medium mb-1 text-white/50">Net Liquidity</span>
            <span className="font-mono font-bold tabular-nums text-accent-green" style={{ fontSize: '1.1rem' }}>
              $<AnimatedNumber value={netLiq} formatFn={(v) => Math.round(v).toLocaleString()} />B
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  )
})
