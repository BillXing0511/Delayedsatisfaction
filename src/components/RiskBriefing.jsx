import React from 'react'

export default function RiskBriefing({ briefing }) {
  if (!briefing) return null

  const urgencyStyles = {
    critical: {
      bg: 'bg-gradient-to-r from-red-950/50 to-red-900/30',
      border: 'border-red-800',
      icon: '🔴',
      headerColor: 'text-red-400',
    },
    high: {
      bg: 'bg-gradient-to-r from-orange-950/50 to-orange-900/30',
      border: 'border-orange-800',
      icon: '🟠',
      headerColor: 'text-orange-400',
    },
    medium: {
      bg: 'bg-gradient-to-r from-yellow-950/50 to-yellow-900/30',
      border: 'border-yellow-800',
      icon: '🟡',
      headerColor: 'text-yellow-400',
    },
    low: {
      bg: 'bg-gradient-to-r from-green-950/50 to-green-900/30',
      border: 'border-green-800',
      icon: '🟢',
      headerColor: 'text-green-400',
    },
  }

  const style = urgencyStyles[briefing.urgency] || urgencyStyles.medium

  return (
    <div className={`${style.bg} ${style.border} border rounded-xl p-4`}>
      <div className="flex items-center gap-2 mb-2">
        <span>{style.icon}</span>
        <span className={`text-sm font-bold ${style.headerColor}`}>
          {briefing.headline}
        </span>
      </div>
      <p className="text-sm text-gray-300 leading-relaxed">
        {briefing.summary}
      </p>
    </div>
  )
}
