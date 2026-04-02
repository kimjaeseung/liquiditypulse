import { memo } from 'react'
import { motion } from 'framer-motion'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ReferenceLine, ResponsiveContainer,
} from 'recharts'
import { netLiquidityHistory } from '@/data/snapshot'

const EVENTS = [
  { date: '2026-02', label: '이란 전쟁', color: '#FF4757' },
  { date: '2026-03', label: 'S&P 조정', color: '#FFBE0B' },
]

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg px-3 py-2 border border-white/10 text-xs font-mono"
      style={{ background: 'rgba(10,10,15,0.95)' }}
    >
      <div className="text-white/40 mb-1">{label}</div>
      <div className="text-accent-green">${payload[0]?.value?.toLocaleString()}B</div>
    </div>
  )
}

export default memo(function LiquidityTrendChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="rounded-2xl p-6 border border-white/5"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      <h2 className="text-xs text-white/40 uppercase tracking-widest mb-4 font-medium">
        Net Liquidity 12개월 추세
      </h2>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={netLiquidityHistory} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="liq-gradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#00D4AA" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#00D4AA" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis domain={[5600, 6200]} tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}B`} />
          <Tooltip content={<CustomTooltip />} />
          {EVENTS.map(ev => (
            <ReferenceLine key={ev.date} x={ev.date} stroke={ev.color} strokeDasharray="3 3" label={{ value: ev.label, fill: ev.color, fontSize: 9, position: 'insideTopRight' }} />
          ))}
          <Area type="monotone" dataKey="value" stroke="#00D4AA" strokeWidth={2} fill="url(#liq-gradient)" dot={false} activeDot={{ r: 4, fill: '#00D4AA' }} />
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  )
})
