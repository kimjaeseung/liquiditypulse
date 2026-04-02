export const SNAPSHOT_DATE = "2026-04-01";

// === Core Liquidity Components ===
export const liquidityData = {
  fedBalanceSheet: 6657,    // $B — Fed total assets (WALCL)
  tga: 870,                 // $B — Treasury General Account
  rrp: 65,                  // $B — Reverse Repo (near floor)
  mmfTotal: 7860,           // $B — Money Market Fund assets (ICI)
  mmfGov: 6450,             // $B — Government MMF (82.2%)
  mmfPrime: 1250,           // $B — Prime MMF (15.9%)
  mmfTaxExempt: 160,        // $B — Tax-exempt MMF (1.9%)

  get netLiquidity() { return this.fedBalanceSheet - this.tga - this.rrp; }, // ~$5,722B
};

// === Market Context ===
export const marketData = {
  nasdaqLevel: 20800,
  sp500Level: 6344,
  vix: 28.9,
  wtiOil: 101.38,           // $/bbl
  brentOil: 118.35,
  fedFundsRate: { low: 3.50, high: 3.75 },
  fedWatchHoldProb: 94.8,   // % for April FOMC
  gasPrice: 4.02,           // $/gallon

  // SpaceX IPO
  spacexValuation: 1750,    // $B target
  spacexIPOSize: 75,        // $B target raise
  spacexIPODate: "2026-06-15", // target
  spacexRetailAlloc: 30,    // % retail allocation

  // Key dates
  warshHearing: "2026-04-13",
  powellExpiry: "2026-05-15",
  taxDeadline: "2026-04-15",
  iranCeasefirePause: "2026-04-06",
};

// === Scenario Modifiers ===
export type Scenario = "base" | "bull" | "bear";

export const scenarioModifiers = {
  iranCeasefire: {
    oilDelta: -35,           // WTI drops ~$35
    vixDelta: -10,           // VIX normalizes
    nasdaqDelta: +2200,      // Nasdaq recovery
    mmfOutflow: -400,        // $400B leaves MMF for risk assets
    probability: 50,
  },
  spacexIPO: {
    mmfOutflow: -200,        // $200B redirected from MMF
    spaceStocksMultiple: 1.4,
    privateCreditDrain: -100,
    probability: 65,
  },
  warshQTEnd: {
    fedBSDelta: 0,
    netLiquidityBoost: 150,
    nasdaqDelta: +1500,
    probability: 60,
  },
};

// === Historical Mock Data ===
export const netLiquidityHistory = [
  { date: "2025-04", value: 6100 },
  { date: "2025-05", value: 6050 },
  { date: "2025-06", value: 5980 },
  { date: "2025-07", value: 5920 },
  { date: "2025-08", value: 5900 },
  { date: "2025-09", value: 5850 },
  { date: "2025-10", value: 5820 },
  { date: "2025-11", value: 5800 },
  { date: "2025-12", value: 5780 },
  { date: "2026-01", value: 5760 },
  { date: "2026-02", value: 5740 },
  { date: "2026-03", value: 5722 },
];

export const mmfVsNasdaq = [
  { date: "2025-04", mmf: 7100, nasdaq: 18200 },
  { date: "2025-07", mmf: 7300, nasdaq: 19500 },
  { date: "2025-10", mmf: 7500, nasdaq: 21000 },
  { date: "2026-01", mmf: 7700, nasdaq: 23500 },
  { date: "2026-02", mmf: 7800, nasdaq: 22900 },
  { date: "2026-03", mmf: 7860, nasdaq: 20800 },
];

// === Sankey Flow Data ===
export const capitalFlowData = {
  nodes: [
    { id: "mmf",           label: "MMF",              value: 7860, color: "#00D4AA" },
    { id: "tga",           label: "TGA",              value: 870,  color: "#FFBE0B" },
    { id: "rrp",           label: "RRP",              value: 65,   color: "#8B95A5" },
    { id: "treasury",      label: "국채시장",          value: 0,    color: "#4ECDC4" },
    { id: "nasdaq",        label: "Nasdaq",           value: 0,    color: "#6C5CE7" },
    { id: "spacex",        label: "SpaceX IPO",       value: 0,    color: "#FF6B6B" },
    { id: "privateCredit", label: "사모신용",          value: 0,    color: "#A8E6CF" },
    { id: "asia",          label: "아시아 (KOSPI/Nikkei)", value: 0, color: "#FFD93D" },
    { id: "gold",          label: "금/원자재",         value: 0,    color: "#F4A460" },
  ],
  baseFlows: [
    { from: "mmf", to: "treasury", value: 200, label: "안전자산 선호" },
    { from: "mmf", to: "nasdaq",   value: 80,  label: "소극적 유입" },
    { from: "mmf", to: "gold",     value: 60,  label: "인플레 헷지" },
    { from: "tga", to: "treasury", value: 50,  label: "국채 발행" },
  ],
  ceasefireFlows: [
    { from: "mmf", to: "nasdaq", value: 250, label: "리스크온 복귀" },
    { from: "mmf", to: "asia",   value: 150, label: "평화 배당금" },
    { from: "gold", to: "nasdaq", value: 40, label: "금 → 주식 전환" },
  ],
  spacexFlows: [
    { from: "mmf",           to: "spacex", value: 200, label: "역사적 IPO 자금" },
    { from: "privateCredit", to: "spacex", value: 80,  label: "LP 재배분" },
    { from: "spacex",        to: "nasdaq", value: 60,  label: "우주섹터 밀물효과" },
  ],
};

// === Event Timeline Data ===
export const timelineEvents = [
  { date: "2026-04-06", label: "이란유예 종료", type: "bear" as const, detail: "휴전 유예 만료. 재개 시 유가 재급등 위험." },
  { date: "2026-04-13", label: "Warsh 청문회", type: "neutral" as const, detail: "차기 Fed 의장 후보 Warsh 상원 인준 청문회. QT 종료 시그널 주목." },
  { date: "2026-04-15", label: "세금 납부 마감", type: "bear" as const, detail: "개인세금 납부 → TGA 급증 → 시장 유동성 일시 흡수." },
  { date: "2026-04-29", label: "FOMC", type: "neutral" as const, detail: "금리 동결 확률 94.8%. 파월 최종 회의." },
  { date: "2026-05-15", label: "Powell 임기 만료", type: "bull" as const, detail: "파월 의장 임기 종료. Warsh 체제 전환 시 QT 종료 기대." },
  { date: "2026-06-15", label: "SpaceX IPO", type: "bull" as const, detail: "목표 기업가치 $1.75T. MMF $200B 유출 예상. 역사적 IPO." },
  { date: "2026-09-15", label: "FOMC 인하?", type: "bull" as const, detail: "시장 금리 인하 기대 FOMC. 유동성 확장 전환점." },
  { date: "2026-11-03", label: "중간선거", type: "neutral" as const, detail: "미국 중간선거. 재정 정책 방향 결정." },
];
