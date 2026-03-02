import React from 'react'
import { ESCALATION_LEVELS } from '../data/conflictEvents'
import { getRiskColor } from '../utils/formatters'

export default function RiskIndicator({ level, riskScore, trend }) {
  const escalation = ESCALATION_LEVELS[Math.round(level)] || ESCALATION_LEVELS[5]
  const color = getRiskColor(level)
  const percentage = (level / 10) * 100

  return (
    <div className="card glow-border">
      <div className="card-header flex items-center justify-between">
        <span>冲突升级指数</span>
        {trend && (
          <span className="text-xs px-2 py-0.5 rounded" style={{ color: trend.color, background: `${trend.color}15` }}>
            {trend.label}
          </span>
        )}
      </div>

      {/* 主指标 */}
      <div className="flex items-center gap-6 mb-4">
        <div className="relative">
          <svg width="120" height="120" viewBox="0 0 120 120">
            {/* 背景环 */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke="#1f2937"
              strokeWidth="10"
            />
            {/* 进度环 */}
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={color}
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${percentage * 3.14} ${314 - percentage * 3.14}`}
              transform="rotate(-90 60 60)"
              style={{ transition: 'stroke-dasharray 0.8s ease-in-out' }}
            />
            <text x="60" y="55" textAnchor="middle" fill={color} fontSize="28" fontWeight="bold">
              {level.toFixed(1)}
            </text>
            <text x="60" y="75" textAnchor="middle" fill="#9ca3af" fontSize="11">
              / 10
            </text>
          </svg>
          {level >= 7 && (
            <div className="absolute top-0 right-0 w-3 h-3 rounded-full bg-red-500 pulse-red" />
          )}
        </div>

        <div className="flex-1">
          <div className="text-lg font-bold mb-1" style={{ color }}>
            {escalation.label}
          </div>
          <div className="text-sm text-gray-400 mb-3">
            {escalation.description}
          </div>
          <div className="text-xs text-gray-500">
            综合风险评分
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${riskScore}%`,
                  background: `linear-gradient(90deg, #22c55e, #facc15, #ef4444)`,
                }}
              />
            </div>
            <span className="text-sm font-semibold" style={{ color }}>{riskScore}</span>
          </div>
        </div>
      </div>

      {/* 等级条 */}
      <div className="mt-2">
        <div className="flex gap-0.5">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => (
            <div
              key={i}
              className="flex-1 h-2 rounded-sm transition-all duration-300"
              style={{
                backgroundColor: i <= Math.round(level) ? ESCALATION_LEVELS[i].color : '#1f2937',
                opacity: i <= Math.round(level) ? 1 : 0.3,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between text-[10px] text-gray-600 mt-1">
          <span>平静</span>
          <span>紧张</span>
          <span>危机</span>
          <span>战争</span>
        </div>
      </div>
    </div>
  )
}
