import { motion } from 'framer-motion'
import { Switch } from '@/components/ui/switch'
import MetricCard from '@/components/core/MetricCard'
import { useScenarioStore } from '@/store/scenarioStore'
import { marketData, scenarioModifiers } from '@/data/snapshot'

interface ToggleRowProps {
  emoji: string
  title: string
  probability: number
  detail: string
  checked: boolean
  onToggle: () => void
}

function ToggleRow({ emoji, title, probability, detail, checked, onToggle }: ToggleRowProps) {
  return (
    <div
      className="rounded-xl p-3 border transition-colors"
      style={{
        background: checked ? 'rgba(0,212,170,0.05)' : 'rgba(255,255,255,0.02)',
        borderColor: checked ? 'rgba(0,212,170,0.2)' : 'rgba(255,255,255,0.05)',
      }}
    >
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-base">{emoji}</span>
          <span className="text-sm font-medium text-white">{title}</span>
        </div>
        <Switch checked={checked} onCheckedChange={onToggle} />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-xs text-white/30">{detail}</span>
        <span className="text-xs font-mono text-accent-yellow">{probability}%</span>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const {
    iranCeasefire, spacexIPO, warshQTEnd,
    toggleIranCeasefire, toggleSpacexIPO, toggleWarshQTEnd,
    derived,
  } = useScenarioStore()

  const vixStatus = derived.vix >= 30 ? 'danger' : derived.vix >= 20 ? 'warning' : 'safe'
  const oilStatus = derived.wtiOil >= 100 ? 'danger' : derived.wtiOil >= 80 ? 'warning' : 'safe'

  // Scenario probability
  const activeBull = [iranCeasefire, spacexIPO, warshQTEnd].filter(Boolean).length
  const bullProb = Math.min(25 + activeBull * 20, 75)
  const bearProb = Math.max(25 - activeBull * 8, 5)
  const baseProb = 100 - bullProb - bearProb

  const nasdaqRange = derived.nasdaqBull - derived.nasdaqBear
  const nasdaqCurrent = derived.nasdaqTarget
  const nasdaqPct = ((nasdaqCurrent - derived.nasdaqBear) / nasdaqRange) * 100

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full lg:w-72 shrink-0 flex flex-col gap-3"
    >
      {/* Scenario Simulator */}
      <div
        className="rounded-2xl p-4 border border-white/5"
        style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
      >
        <h2 className="text-xs text-white/40 uppercase tracking-widest mb-3 font-medium">
          시나리오 시뮬레이터
        </h2>
        <div className="flex flex-col gap-2">
          <ToggleRow
            emoji="🕊️"
            title="이란 휴전"
            probability={scenarioModifiers.iranCeasefire.probability}
            detail={`유가 $${marketData.wtiOil} → $${marketData.wtiOil + scenarioModifiers.iranCeasefire.oilDelta}`}
            checked={iranCeasefire}
            onToggle={toggleIranCeasefire}
          />
          <ToggleRow
            emoji="🚀"
            title="SpaceX IPO 성공"
            probability={scenarioModifiers.spacexIPO.probability}
            detail="MMF → $200B 유출"
            checked={spacexIPO}
            onToggle={toggleSpacexIPO}
          />
          <ToggleRow
            emoji="🏛️"
            title="Warsh QT 종료"
            probability={scenarioModifiers.warshQTEnd.probability}
            detail="Net Liq +$150B"
            checked={warshQTEnd}
            onToggle={toggleWarshQTEnd}
          />
        </div>

        {/* Composite Probability */}
        <div className="mt-3 pt-3 border-t border-white/5">
          <span className="text-xs text-white/30 block mb-2">복합 시나리오 확률</span>
          <div className="flex gap-2 text-xs font-mono">
            <span className="text-white/40">Base: <span className="text-white">{baseProb}%</span></span>
            <span className="text-accent-green">Bull: {bullProb}%</span>
            <span className="text-accent-red">Bear: {bearProb}%</span>
          </div>
        </div>

        {/* Nasdaq Range Bar */}
        <div className="mt-3 pt-3 border-t border-white/5">
          <span className="text-xs text-white/30 block mb-2">Nasdaq 예상 범위</span>
          <div className="relative h-5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
            <div
              className="absolute inset-y-0 rounded-full transition-all duration-700"
              style={{
                left: 0,
                width: `${nasdaqPct}%`,
                background: 'linear-gradient(to right, rgba(255,71,87,0.4), rgba(0,212,170,0.4))',
              }}
            />
            <div
              className="absolute inset-y-0 w-0.5 bg-white/80"
              style={{ left: `${nasdaqPct}%` }}
            />
          </div>
          <div className="flex justify-between text-xs font-mono mt-1">
            <span className="text-accent-red">🐻 {derived.nasdaqBear.toLocaleString()}</span>
            <span className="text-white/40">{nasdaqCurrent.toLocaleString()}</span>
            <span className="text-accent-green">🐂 {derived.nasdaqBull.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
        <MetricCard
          title="VIX"
          value={derived.vix.toFixed(1)}
          delta={`${Math.abs(derived.vix - marketData.vix).toFixed(1)}`}
          deltaPositive={derived.vix < marketData.vix}
          status={vixStatus}
          subtitle={vixStatus === 'danger' ? '공포 영역' : vixStatus === 'warning' ? '주의 영역' : '안정 영역'}
        />
        <MetricCard
          title="WTI 원유"
          value={`$${derived.wtiOil.toFixed(2)}`}
          delta={`${Math.abs(derived.wtiOil - marketData.wtiOil).toFixed(2)}`}
          deltaPositive={derived.wtiOil < marketData.wtiOil}
          status={oilStatus}
          subtitle={`Brent $${marketData.brentOil}`}
        />
        <MetricCard
          title="MMF 총자산"
          value={`$${(derived.mmfTotal / 1000).toFixed(2)}T`}
          delta={`${Math.abs(derived.mmfTotal - 7860).toFixed(0)}B`}
          deltaPositive={derived.mmfTotal > 7860}
          status="neutral"
          subtitle="ICI 기준"
        />
        <MetricCard
          title="Fed Funds"
          value={`${marketData.fedFundsRate.low}–${marketData.fedFundsRate.high}%`}
          status="neutral"
          subtitle={`동결 확률 ${marketData.fedWatchHoldProb}%`}
        />
        <MetricCard
          title="가스 가격"
          value={`$${marketData.gasPrice}/gal`}
          status={marketData.gasPrice > 4 ? 'warning' : 'safe'}
          subtitle="전국 평균"
        />
        <MetricCard
          title="SpaceX 밸류"
          value={`$${(marketData.spacexValuation / 1000).toFixed(2)}T`}
          status="safe"
          subtitle={`IPO ${marketData.spacexIPODate}`}
        />
      </div>
    </motion.aside>
  )
}
