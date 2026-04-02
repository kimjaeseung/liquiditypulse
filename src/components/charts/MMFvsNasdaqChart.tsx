import { memo } from 'react'
import { motion } from 'framer-motion'
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine,
} from 'recharts'
import { mmfVsNasdaq } from '@/data/snapshot'

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function CustomTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg px-3 py-2 border border-white/10 text-xs font-mono"
      style={{ background: 'rgba(10,10,15,0.95)' }}
    >
      <div className="text-white/40 mb-1">{label}</div>
      {payload.map((p: { name: string; value: number; color: string }) => (
        <div key={p.name} style={{ color: p.color }}>
          {p.name === 'mmf' ? `MMF $${p.value.toLocaleString()}B` : `Nasdaq ${p.value.toLocaleString()}`}
        </div>
      ))}
    </div>
  )
}

export default memo(function MMFvsNasdaqChart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.0 }}
      className="rounded-2xl p-6 border border-white/5"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs text-white/40 uppercase tracking-widest font-medium">
          MMF vs Nasdaq 역상관 관계
        </h2>
        <span className="text-xs px-2 py-0.5 rounded-full text-accent-yellow border border-accent-yellow/20" style={{ background: 'rgba(255,190,11,0.08)' }}>
          갭 = 잠재 랠리
        </span>
      </div>
      <ResponsiveContainer width="100%" height={200}>
        <ComposedChart data={mmfVsNasdaq} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
          <XAxis dataKey="date" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="mmf" orientation="left" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[6800, 8200]} tickFormatter={v => `${(v/1000).toFixed(1)}T`} />
          <YAxis yAxisId="ndx" orientation="right" tick={{ fill: 'rgba(255,255,255,0.3)', fontSize: 10 }} axisLine={false} tickLine={false} domain={[17000, 25000]} tickFormatter={v => v.toLocaleString()} />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine yAxisId="mmf" x="2026-03" stroke="#FFBE0B" strokeDasharray="3 3" label={{ value: '갭 발생', fill: '#FFBE0B', fontSize: 9 }} />
          <Bar yAxisId="mmf" dataKey="mmf" fill="#00D4AA" fillOpacity={0.5} radius={[3, 3, 0, 0]} />
          <Line yAxisId="ndx" type="monotone" dataKey="nasdaq" stroke="#6C5CE7" strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
        </ComposedChart>
      </ResponsiveContainer>
      <p className="text-xs text-white/30 mt-3 text-center">
        이 갭이 닫힐 때 = 나스닥 랠리 시작 신호
      </p>
    </motion.div>
  )
})
