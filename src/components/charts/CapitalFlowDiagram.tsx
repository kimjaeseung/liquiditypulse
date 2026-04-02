import { memo, useMemo } from 'react'
import { motion } from 'framer-motion'
import { useScenarioStore } from '@/store/scenarioStore'
import { capitalFlowData } from '@/data/snapshot'

const SOURCE_IDS = ['mmf', 'tga', 'rrp']
const DEST_IDS = ['treasury', 'nasdaq', 'spacex', 'privateCredit', 'asia', 'gold']

type FlowNode = typeof capitalFlowData.nodes[number]
const nodeById: Record<string, FlowNode> = Object.fromEntries(capitalFlowData.nodes.map(n => [n.id, n]))

const W = 700, H = 340
const SOURCE_Y = 60, DEST_Y = 270
const SOURCE_H = 52, DEST_H = 44

function nodeX(id: string, ids: string[], totalW: number, padding = 40): number {
  const idx = ids.indexOf(id)
  const count = ids.length
  return padding + (idx / (count - 1)) * (totalW - padding * 2)
}

function FlowPath({
  x1, y1, x2, y2, value, color, label, maxValue,
}: {
  x1: number; y1: number; x2: number; y2: number
  value: number; color: string; label: string; maxValue: number
}) {
  const thickness = Math.max(2, (value / maxValue) * 18)
  const cpY = (y1 + y2) / 2

  const d = `M ${x1} ${y1 + SOURCE_H / 2} C ${x1} ${cpY}, ${x2} ${cpY}, ${x2} ${y2 - DEST_H / 2}`

  return (
    <motion.g
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={thickness}
        strokeOpacity={0.35}
        className="hover:stroke-opacity-70 transition-all cursor-pointer"
      >
        <title>{label}: ${value}B</title>
      </path>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={1}
        strokeOpacity={0.7}
        strokeDasharray="6 8"
        className="pointer-events-none"
      >
        <animateTransform
          attributeName="stroke-dashoffset"
          type="translate"
          from="0"
          to="-280"
          dur="3s"
          repeatCount="indefinite"
        />
      </path>
    </motion.g>
  )
}

function NodeRect({
  id, x, y, w, h, isSource,
}: {
  id: string; x: number; y: number; w: number; h: number; isSource: boolean
}) {
  const node = nodeById[id]
  if (!node) return null

  return (
    <g>
      <rect
        x={x - w / 2} y={y - h / 2} width={w} height={h}
        rx={8}
        fill={`${node.color}18`}
        stroke={node.color}
        strokeWidth={1.5}
        strokeOpacity={0.6}
      />
      <text x={x} y={y - 6} textAnchor="middle" fill={node.color} fontSize={isSource ? 12 : 10} fontWeight="600">
        {node.label}
      </text>
      {node.value > 0 && (
        <text x={x} y={y + 10} textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize={9} fontFamily="monospace">
          ${node.value >= 1000 ? (node.value / 1000).toFixed(2) + 'T' : node.value + 'B'}
        </text>
      )}
    </g>
  )
}

export default memo(function CapitalFlowDiagram() {
  const { iranCeasefire, spacexIPO } = useScenarioStore()

  const activeFlows = useMemo(() => {
    const flows = [...capitalFlowData.baseFlows]
    if (iranCeasefire) flows.push(...capitalFlowData.ceasefireFlows)
    if (spacexIPO) flows.push(...capitalFlowData.spacexFlows)
    return flows
  }, [iranCeasefire, spacexIPO])

  const maxFlowVal = Math.max(...activeFlows.map(f => f.value))

  const sourceXs = Object.fromEntries(SOURCE_IDS.map(id => [id, nodeX(id, SOURCE_IDS, W)]))
  const destXs = Object.fromEntries(DEST_IDS.map(id => [id, nodeX(id, DEST_IDS, W, 30)]))

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="rounded-2xl p-6 border border-white/5"
      style={{ background: 'rgba(255,255,255,0.02)', backdropFilter: 'blur(24px)' }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xs text-white/40 uppercase tracking-widest font-medium">자본 흐름 다이어그램</h2>
        <span className="text-xs text-white/30">유량 두께 = 자금 규모</span>
      </div>

      <div className="w-full overflow-x-auto">
        <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ minWidth: 420 }}>
          <text x={W / 2} y={18} textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize={9} letterSpacing={2}>
            자금 출발지 (SOURCE)
          </text>
          <text x={W / 2} y={H - 4} textAnchor="middle" fill="rgba(255,255,255,0.25)" fontSize={9} letterSpacing={2}>
            자금 도착지 (DESTINATION)
          </text>

          {/* Flow paths */}
          {activeFlows.map((flow, i) => {
            const fromX = SOURCE_IDS.includes(flow.from) ? sourceXs[flow.from] : destXs[flow.from]
            const toX = DEST_IDS.includes(flow.to) ? destXs[flow.to] : sourceXs[flow.to]
            const fromY = SOURCE_IDS.includes(flow.from) ? SOURCE_Y : DEST_Y
            const toY = DEST_IDS.includes(flow.to) ? DEST_Y : SOURCE_Y
            const fromNode = nodeById[flow.from]
            return (
              <FlowPath
                key={`${flow.from}-${flow.to}-${i}`}
                x1={fromX} y1={fromY} x2={toX} y2={toY}
                value={flow.value}
                color={fromNode?.color ?? '#fff'}
                label={flow.label}
                maxValue={maxFlowVal}
              />
            )
          })}

          {/* Source nodes */}
          {SOURCE_IDS.map(id => (
            <NodeRect key={id} id={id} x={sourceXs[id]} y={SOURCE_Y} w={100} h={SOURCE_H} isSource />
          ))}

          {/* Dest nodes */}
          {DEST_IDS.map(id => (
            <NodeRect key={id} id={id} x={destXs[id]} y={DEST_Y} w={88} h={DEST_H} isSource={false} />
          ))}
        </svg>
      </div>
    </motion.div>
  )
})
