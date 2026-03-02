import React from 'react'
import { timeAgo, getRiskColor } from '../utils/formatters'

export default function NewsPanel({ events, insights }) {
  const latestEvents = events.slice(0, 6)

  return (
    <div className="card">
      <div className="card-header flex items-center justify-between">
        <span>实时动态</span>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-red-500 pulse-red" />
          <span className="text-[10px] text-red-400">LIVE</span>
        </div>
      </div>

      {/* 关键洞察 */}
      {insights && insights.length > 0 && (
        <div className="space-y-2 mb-4">
          {insights.map((insight, i) => (
            <div
              key={i}
              className={`p-3 rounded-lg border text-xs ${
                insight.type === 'critical'
                  ? 'bg-red-950/30 border-red-900 text-red-300'
                  : insight.type === 'warning'
                    ? 'bg-orange-950/30 border-orange-900 text-orange-300'
                    : insight.type === 'positive'
                      ? 'bg-green-950/30 border-green-900 text-green-300'
                      : 'bg-yellow-950/30 border-yellow-900 text-yellow-300'
              }`}
            >
              <div className="font-semibold mb-1">{insight.title}</div>
              <div className="opacity-80">{insight.text}</div>
            </div>
          ))}
        </div>
      )}

      {/* 最新事件列表 */}
      <div className="space-y-3">
        {latestEvents.map(event => (
          <div key={event.id} className="flex gap-3 group">
            <div className="mt-1.5">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: getRiskColor(event.escalation) }}
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm text-gray-200 group-hover:text-white transition-colors truncate">
                {event.title}
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-gray-500">
                  {timeAgo(event.timestamp)}
                </span>
                <span
                  className="text-[10px] px-1.5 rounded"
                  style={{
                    color: getRiskColor(event.escalation),
                    backgroundColor: `${getRiskColor(event.escalation)}10`,
                  }}
                >
                  升级等级 {event.escalation}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
