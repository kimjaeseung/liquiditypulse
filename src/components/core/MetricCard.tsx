import { memo } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils'

type Status = 'safe' | 'warning' | 'danger' | 'neutral'

interface MetricCardProps {
  title: string
  value: string
  delta?: string
  deltaPositive?: boolean
  status?: Status
  subtitle?: string
  className?: string
}

const statusColors: Record<Status, string> = {
  safe:    'text-accent-green',
  warning: 'text-accent-yellow',
  danger:  'text-accent-red',
  neutral: 'text-white/60',
}

const statusBarColors: Record<Status, string> = {
  safe:    'bg-accent-green',
  warning: 'bg-accent-yellow',
  danger:  'bg-accent-red',
  neutral: 'bg-white/20',
}

export default memo(function MetricCard({
  title, value, delta, deltaPositive, status = 'neutral', subtitle, className,
}: MetricCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={cn(
        'rounded-xl p-3 border border-white/5 cursor-default',
        'hover:border-white/10 transition-colors',
        className
      )}
      style={{ background: 'rgba(255,255,255,0.03)', backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-xs text-white/40 font-medium uppercase tracking-wider">{title}</span>
        {status !== 'neutral' && (
          <div className={cn('w-1.5 h-1.5 rounded-full', statusBarColors[status])} />
        )}
      </div>

      <div className="flex items-end gap-2">
        <span className="text-xl font-mono font-bold text-white tabular-nums">{value}</span>
        {delta && (
          <span className={cn(
            'flex items-center gap-0.5 text-xs font-mono mb-0.5',
            deltaPositive ? 'text-accent-green' : 'text-accent-red'
          )}>
            {deltaPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
            {delta}
          </span>
        )}
      </div>

      {subtitle && (
        <div className={cn('text-xs mt-1 font-medium', statusColors[status])}>
          {subtitle}
        </div>
      )}
    </motion.div>
  )
})
