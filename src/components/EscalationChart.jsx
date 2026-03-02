import React from 'react'
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ReferenceLine, CartesianGrid,
} from 'recharts'
import { formatDate } from '../utils/formatters'
import { ESCALATION_LEVELS } from '../data/conflictEvents'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null

  const level = Math.round(payload[0].value)
  const escalation = ESCALATION_LEVELS[level] || ESCALATION_LEVELS[5]

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-xs">
      <div className="text-gray-400 mb-1">{label}</div>
      <div className="font-medium" style={{ color: escalation.color }}>
        等级 {payload[0].value.toFixed(1)} - {escalation.label}
      </div>
    </div>
  )
}

export default function EscalationChart({ events }) {
  // 按天聚合升级等级
  const dailyData = {}
  events.forEach(event => {
    if (!dailyData[event.date]) {
      dailyData[event.date] = { levels: [], count: 0 }
    }
    dailyData[event.date].levels.push(event.escalation)
    dailyData[event.date].count++
  })

  const chartData = Object.entries(dailyData)
    .map(([date, data]) => ({
      date: formatDate(date),
      level: data.levels.reduce((a, b) => a + b, 0) / data.levels.length,
      max: Math.max(...data.levels),
      events: data.count,
    }))
    .reverse()

  return (
    <div className="card">
      <div className="card-header">冲突升级等级趋势 (30日)</div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="escalationGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                <stop offset="50%" stopColor="#f97316" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#facc15" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1f2937" />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: '#6b7280' }}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[0, 10]}
              tick={{ fontSize: 10, fill: '#6b7280' }}
              ticks={[0, 2, 4, 6, 8, 10]}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine y={7} stroke="#dc2626" strokeDasharray="3 3" strokeOpacity={0.5} />
            <ReferenceLine y={4} stroke="#f59e0b" strokeDasharray="3 3" strokeOpacity={0.3} />
            <Area
              type="monotone"
              dataKey="level"
              stroke="#f97316"
              strokeWidth={2}
              fill="url(#escalationGradient)"
              dot={{ r: 2, fill: '#f97316' }}
              activeDot={{ r: 4, fill: '#ef4444' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-center gap-6 mt-2 text-[10px] text-gray-500">
        <div className="flex items-center gap-1">
          <div className="w-6 h-px bg-red-500" style={{ borderTop: '1px dashed #dc2626' }} />
          <span>危机线 (7)</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-6 h-px" style={{ borderTop: '1px dashed #f59e0b' }} />
          <span>警戒线 (4)</span>
        </div>
      </div>
    </div>
  )
}
