import React, { useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts'
import { MARKET_SECTORS } from '../data/marketData'
import { formatPrice, formatChange, formatDate, getChangeColor } from '../utils/formatters'

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload || !payload.length) return null
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-xs">
      <div className="text-gray-400 mb-1">{label}</div>
      <div className="text-white font-medium">{formatPrice(payload[0].value)}</div>
    </div>
  )
}

function MarketCard({ sectorKey, data, sector }) {
  if (!data || data.length === 0) return null

  const latest = data[data.length - 1]
  const previous = data[data.length - 2]
  const change = previous ? ((latest.price - previous.price) / previous.price) * 100 : 0
  const first = data[0]
  const totalChange = ((latest.price - first.price) / first.price) * 100
  const isUp = change >= 0

  return (
    <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg">{sector.icon}</span>
          <div>
            <div className="text-sm font-medium text-gray-200">{sector.name}</div>
            <div className="text-[10px] text-gray-500">{sector.ticker}</div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm font-bold text-white">
            {formatPrice(latest.price)}
          </div>
          <div className={`text-xs font-medium ${isUp ? 'text-green-400' : 'text-red-400'}`}>
            {formatChange(change)}
          </div>
        </div>
      </div>

      {/* 迷你图表 */}
      <div className="h-16 mt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id={`gradient-${sectorKey}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={sector.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={sector.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <Area
              type="monotone"
              dataKey="price"
              stroke={sector.color}
              strokeWidth={1.5}
              fill={`url(#gradient-${sectorKey})`}
              dot={false}
            />
            <Tooltip content={<CustomTooltip />} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-between text-[10px] mt-1">
        <span className="text-gray-600">{formatDate(data[0].date)}</span>
        <span className={`font-medium ${totalChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
          30日: {formatChange(totalChange)}
        </span>
        <span className="text-gray-600">{formatDate(data[data.length - 1].date)}</span>
      </div>
    </div>
  )
}

export default function MarketAnalysis({ marketData, marketImpact }) {
  return (
    <div className="card">
      <div className="card-header flex items-center justify-between">
        <span>关键市场指标</span>
        <span className="text-[10px] text-gray-600">30日走势</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {Object.entries(MARKET_SECTORS).map(([key, sector]) => (
          <MarketCard
            key={key}
            sectorKey={key}
            data={marketData[key]}
            sector={sector}
          />
        ))}
      </div>

      {/* 市场影响预测 */}
      {marketImpact && (
        <div className="mt-4 p-3 bg-gray-800/30 rounded-lg">
          <div className="text-xs font-semibold text-gray-400 mb-2">当前冲突等级下的市场影响预测</div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {Object.entries(marketImpact).map(([asset, impact]) => {
              const labels = { oil: '原油', gold: '黄金', spy: '美股(SPY)', vix: 'VIX' }
              return (
                <div key={asset} className="text-center">
                  <div className="text-[10px] text-gray-500 mb-1">{labels[asset]}</div>
                  <div className={`text-sm font-bold ${impact.expected >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {impact.expected >= 0 ? '+' : ''}{impact.expected}%
                  </div>
                  <div className="text-[10px] text-gray-600">
                    区间: {impact.min}% ~ {impact.max > 0 ? '+' : ''}{impact.max}%
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
