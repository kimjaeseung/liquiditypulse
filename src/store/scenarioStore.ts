import { create } from 'zustand'
import { liquidityData, marketData, scenarioModifiers } from '@/data/snapshot'

export type ScenarioState = {
  iranCeasefire: boolean
  spacexIPO: boolean
  warshQTEnd: boolean
}

type DerivedMetrics = {
  netLiquidity: number
  nasdaqTarget: number
  nasdaqBull: number
  nasdaqBear: number
  wtiOil: number
  vix: number
  mmfTotal: number
}

type ScenarioStore = ScenarioState & {
  derived: DerivedMetrics
  toggleIranCeasefire: () => void
  toggleSpacexIPO: () => void
  toggleWarshQTEnd: () => void
}

function computeDerived(state: ScenarioState): DerivedMetrics {
  let netLiquidity = liquidityData.netLiquidity
  let nasdaqBase = marketData.nasdaqLevel
  let wtiOil = marketData.wtiOil
  let vix = marketData.vix
  let mmfTotal = liquidityData.mmfTotal

  if (state.iranCeasefire) {
    wtiOil += scenarioModifiers.iranCeasefire.oilDelta
    vix += scenarioModifiers.iranCeasefire.vixDelta
    nasdaqBase += scenarioModifiers.iranCeasefire.nasdaqDelta
    mmfTotal += scenarioModifiers.iranCeasefire.mmfOutflow
  }
  if (state.spacexIPO) {
    mmfTotal += scenarioModifiers.spacexIPO.mmfOutflow
  }
  if (state.warshQTEnd) {
    netLiquidity += scenarioModifiers.warshQTEnd.netLiquidityBoost
    nasdaqBase += scenarioModifiers.warshQTEnd.nasdaqDelta
  }

  const nasdaqBull = nasdaqBase + (state.iranCeasefire ? 2200 : 2000)
  const nasdaqBear = nasdaqBase - (state.iranCeasefire ? 1500 : 3800)

  return {
    netLiquidity,
    nasdaqTarget: nasdaqBase,
    nasdaqBull,
    nasdaqBear,
    wtiOil,
    vix,
    mmfTotal,
  }
}

const initialState: ScenarioState = {
  iranCeasefire: false,
  spacexIPO: false,
  warshQTEnd: false,
}

export const useScenarioStore = create<ScenarioStore>((set) => ({
  ...initialState,
  derived: computeDerived(initialState),

  toggleIranCeasefire: () =>
    set((s) => {
      const next = { ...s, iranCeasefire: !s.iranCeasefire }
      return { ...next, derived: computeDerived(next) }
    }),

  toggleSpacexIPO: () =>
    set((s) => {
      const next = { ...s, spacexIPO: !s.spacexIPO }
      return { ...next, derived: computeDerived(next) }
    }),

  toggleWarshQTEnd: () =>
    set((s) => {
      const next = { ...s, warshQTEnd: !s.warshQTEnd }
      return { ...next, derived: computeDerived(next) }
    }),
}))
