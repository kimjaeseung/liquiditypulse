import './index.css'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import NetLiquidityHero from './components/core/NetLiquidityHero'
import LiquidityGauge from './components/core/LiquidityGauge'
import CapitalFlowDiagram from './components/charts/CapitalFlowDiagram'
import LiquidityTrendChart from './components/charts/LiquidityTrendChart'
import MMFvsNasdaqChart from './components/charts/MMFvsNasdaqChart'
import EventTimeline from './components/charts/EventTimeline'

function Footer() {
  return (
    <footer className="mt-8 px-6 py-4 border-t border-white/5 text-center">
      <p className="text-xs text-white/20">
        데이터 출처: Federal Reserve (WALCL), U.S. Treasury (TGA), NY Fed (RRP), ICI (MMF), CME FedWatch
        &nbsp;·&nbsp;
        본 대시보드는 투자 조언이 아닙니다. 교육 목적의 시각화입니다.
        &nbsp;·&nbsp;
        스냅샷 기준일: 2026-04-01
      </p>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen" style={{ background: '#0A0A0F' }}>
      <Header />

      <div className="flex flex-col lg:flex-row gap-4 p-4 md:p-6 max-w-screen-2xl mx-auto">
        {/* Sidebar */}
        <Sidebar />

        {/* Main content */}
        <main className="flex-1 flex flex-col gap-4 min-w-0">
          {/* Hero + Gauge row */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
            <div className="xl:col-span-2">
              <NetLiquidityHero />
            </div>
            <div>
              <LiquidityGauge />
            </div>
          </div>

          {/* Capital Flow Diagram */}
          <CapitalFlowDiagram />

          {/* Charts 2-col grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <LiquidityTrendChart />
            <MMFvsNasdaqChart />
          </div>

          {/* Event Timeline */}
          <EventTimeline />
        </main>
      </div>

      <Footer />
    </div>
  )
}
