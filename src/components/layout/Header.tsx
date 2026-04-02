import { Activity, Database } from 'lucide-react'
import { SNAPSHOT_DATE } from '@/data/snapshot'

export default function Header() {
  const formatted = new Date(SNAPSHOT_DATE).toLocaleDateString('ko-KR', {
    year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 border-b border-white/5"
      style={{ background: 'rgba(10,10,15,0.9)', backdropFilter: 'blur(24px)' }}
    >
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-2">
          <Activity className="w-5 h-5 text-accent-green" />
          <span className="text-white font-semibold text-lg tracking-tight">
            Liquidity Pulse <span className="text-accent-green">2026</span>
          </span>
        </div>
        <span className="hidden sm:block px-2 py-0.5 text-xs rounded-full bg-accent-green/10 text-accent-green border border-accent-green/20">
          글로벌 유동성 모니터
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs text-white/40">
          <Database className="w-3.5 h-3.5" />
          <span>스냅샷: {formatted}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-yellow opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-yellow" />
          </span>
          <span className="text-xs text-white/40">정적 데이터</span>
        </div>
      </div>
    </header>
  )
}
