import React from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { HISTORICAL_CASES } from '../data/strategies'

function AllocationChart({ allocation }) {
  return (
    <div className="flex items-center gap-4">
      <div className="w-40 h-40 flex-shrink-0">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={allocation}
              cx="50%"
              cy="50%"
              innerRadius={35}
              outerRadius={65}
              dataKey="weight"
              nameKey="asset"
              stroke="none"
            >
              {allocation.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [`${value}%`, name]}
              contentStyle={{
                background: '#1f2937',
                border: '1px solid #374151',
                borderRadius: '8px',
                fontSize: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex-1 space-y-1.5">
        {allocation.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ backgroundColor: item.color }} />
              <span className="text-gray-300">{item.asset}</span>
            </div>
            <span className="font-medium text-white">{item.weight}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SignalCard({ signal }) {
  const colors = {
    critical: { bg: 'bg-red-950/30', border: 'border-red-900', text: 'text-red-400', label: '紧急' },
    warning: { bg: 'bg-orange-950/30', border: 'border-orange-900', text: 'text-orange-400', label: '警告' },
    opportunity: { bg: 'bg-green-950/30', border: 'border-green-900', text: 'text-green-400', label: '机会' },
    hold: { bg: 'bg-blue-950/30', border: 'border-blue-900', text: 'text-blue-400', label: '持有' },
  }
  const style = colors[signal.type] || colors.hold

  return (
    <div className={`p-3 rounded-lg border ${style.bg} ${style.border}`}>
      <div className="flex items-center gap-2 mb-1">
        <span className={`text-[10px] font-bold uppercase ${style.text}`}>{style.label}</span>
        <span className="text-xs text-gray-300">{signal.signal}</span>
      </div>
      <div className="text-[11px] text-gray-400">{signal.action}</div>
    </div>
  )
}

export default function InvestmentStrategy({ analysis }) {
  if (!analysis) return null

  const { strategy, activeSignals } = analysis

  return (
    <div className="space-y-4">
      {/* 当前策略 */}
      <div className="card">
        <div className="card-header flex items-center justify-between">
          <span>推荐投资策略</span>
          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
            strategy.label === '战时配置' ? 'bg-red-900/50 text-red-400' :
            strategy.label === '危机模式' ? 'bg-orange-900/50 text-orange-400' :
            strategy.label === '高度防御' ? 'bg-yellow-900/50 text-yellow-400' :
            strategy.label === '防御增强' ? 'bg-blue-900/50 text-blue-400' :
            'bg-green-900/50 text-green-400'
          }`}>
            {strategy.label}
          </span>
        </div>

        <p className="text-sm text-gray-400 mb-4">{strategy.description}</p>

        {/* 资产配置饼图 */}
        <AllocationChart allocation={strategy.allocation} />

        {/* 操作建议 */}
        <div className="mt-4">
          <div className="text-xs font-semibold text-gray-400 mb-2">操作建议</div>
          <ul className="space-y-1.5">
            {strategy.actions.map((action, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                <span className="text-blue-400 mt-0.5 flex-shrink-0">▸</span>
                <span>{action}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 交易信号 */}
      {activeSignals && activeSignals.length > 0 && (
        <div className="card">
          <div className="card-header">关键交易信号</div>
          <div className="space-y-2">
            {activeSignals.map((signal, i) => (
              <SignalCard key={i} signal={signal} />
            ))}
          </div>
        </div>
      )}

      {/* 历史参考 */}
      <div className="card">
        <div className="card-header">历史参考案例</div>
        <div className="space-y-3">
          {HISTORICAL_CASES.map((c, i) => (
            <div key={i} className="p-3 bg-gray-800/30 rounded-lg">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-xs font-medium text-gray-200">{c.event}</span>
                <span className="text-[10px] text-gray-500">{c.date}</span>
              </div>
              <div className="flex gap-3 mb-2 text-[10px]">
                <span className="text-cyan-400">原油 {c.oilImpact}</span>
                <span className="text-yellow-400">黄金 {c.goldImpact}</span>
                <span className="text-purple-400">军工 {c.defenseImpact}</span>
                <span className="text-red-400">SPY {c.spyImpact}</span>
                <span className="text-gray-500">持续: {c.duration}</span>
              </div>
              <div className="text-[11px] text-gray-500 italic">{c.lesson}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
