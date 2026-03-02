import React, { useState } from 'react'
import { EVENT_CATEGORIES, ESCALATION_LEVELS } from '../data/conflictEvents'
import { formatFullDate, timeAgo } from '../utils/formatters'

export default function ConflictTimeline({ events }) {
  const [filter, setFilter] = useState('all')
  const [expanded, setExpanded] = useState(null)

  const filteredEvents = filter === 'all'
    ? events
    : events.filter(e => e.category === filter)

  const displayEvents = filteredEvents.slice(0, 20)

  return (
    <div className="card">
      <div className="card-header">冲突事件时间线</div>

      {/* 过滤器 */}
      <div className="flex flex-wrap gap-2 mb-4">
        <button
          onClick={() => setFilter('all')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            filter === 'all'
              ? 'bg-gray-700 text-white'
              : 'bg-gray-800/50 text-gray-500 hover:text-gray-300'
          }`}
        >
          全部
        </button>
        {Object.values(EVENT_CATEGORIES).map(cat => (
          <button
            key={cat.key}
            onClick={() => setFilter(cat.key)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === cat.key
                ? 'text-white'
                : 'text-gray-500 hover:text-gray-300'
            }`}
            style={{
              backgroundColor: filter === cat.key ? cat.color + '30' : 'rgba(31, 41, 55, 0.5)',
              borderColor: filter === cat.key ? cat.color : 'transparent',
              borderWidth: '1px',
            }}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* 时间线 */}
      <div className="space-y-1 max-h-[600px] overflow-y-auto pr-2">
        {displayEvents.map((event, idx) => {
          const category = EVENT_CATEGORIES[event.category.toUpperCase()] || EVENT_CATEGORIES.DIPLOMATIC
          const escalation = ESCALATION_LEVELS[event.escalation]
          const isExpanded = expanded === event.id

          return (
            <div key={event.id} className="relative pl-6">
              {/* 时间线竖线 */}
              {idx < displayEvents.length - 1 && (
                <div className="absolute left-[9px] top-6 bottom-0 w-px bg-gray-800" />
              )}
              {/* 时间线圆点 */}
              <div
                className="absolute left-0 top-2 w-[18px] h-[18px] rounded-full border-2 flex items-center justify-center"
                style={{ borderColor: category.color, backgroundColor: `${category.color}20` }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: category.color }}
                />
              </div>

              <div
                className="pb-4 cursor-pointer"
                onClick={() => setExpanded(isExpanded ? null : event.id)}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs text-gray-500">{formatFullDate(event.date)}</span>
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{ color: category.color, background: `${category.color}15` }}
                  >
                    {category.label}
                  </span>
                  <span
                    className="text-[10px] px-1.5 py-0.5 rounded"
                    style={{ color: escalation.color, background: `${escalation.color}15` }}
                  >
                    L{event.escalation}
                  </span>
                </div>

                <div className="text-sm font-medium text-gray-200 hover:text-white transition-colors">
                  {event.title}
                </div>

                {isExpanded && (
                  <div className="mt-2 text-xs text-gray-400 leading-relaxed bg-gray-800/50 rounded-lg p-3">
                    {event.description}
                    {event.marketImpact && (
                      <div className="mt-2 flex flex-wrap gap-2">
                        <span className="text-orange-400">原油 {event.marketImpact.oil > 0 ? '+' : ''}{event.marketImpact.oil}%</span>
                        <span className="text-yellow-400">黄金 {event.marketImpact.gold > 0 ? '+' : ''}{event.marketImpact.gold}%</span>
                        <span className="text-purple-400">军工 {event.marketImpact.defense > 0 ? '+' : ''}{event.marketImpact.defense}%</span>
                        <span className="text-red-400">VIX {event.marketImpact.vix > 0 ? '+' : ''}{event.marketImpact.vix}%</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
