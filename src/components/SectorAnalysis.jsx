import React from 'react'
import { DEFENSE_STOCKS, SAFE_HAVEN_ASSETS, VULNERABLE_SECTORS } from '../data/marketData'
import { formatPrice, formatChange } from '../utils/formatters'

function StockRow({ stock }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-800/50 last:border-0">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono font-bold text-blue-400">{stock.ticker}</span>
          <span className="text-xs text-gray-400 truncate">{stock.name}</span>
        </div>
        {stock.relevance && (
          <div className="text-[10px] text-gray-600 mt-0.5 truncate">{stock.relevance}</div>
        )}
        {stock.reason && (
          <div className="text-[10px] text-gray-600 mt-0.5 truncate">{stock.reason}</div>
        )}
      </div>
      <div className="text-right ml-3 flex-shrink-0">
        {stock.price && (
          <div className="text-xs font-medium text-white">${formatPrice(stock.price)}</div>
        )}
        <div className={`text-xs font-medium ${stock.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {formatChange(stock.change)}
        </div>
      </div>
    </div>
  )
}

export default function SectorAnalysis() {
  return (
    <div className="space-y-4">
      {/* 军工龙头 */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <span className="text-base">🛡️</span>
          <span>军工龙头股 - 受益板块</span>
        </div>
        <div className="divide-y divide-gray-800/30">
          {DEFENSE_STOCKS.map(stock => (
            <StockRow key={stock.ticker} stock={stock} />
          ))}
        </div>
      </div>

      {/* 避险资产 */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <span className="text-base">🥇</span>
          <span>避险资产 - 安全港</span>
        </div>
        <div className="divide-y divide-gray-800/30">
          {SAFE_HAVEN_ASSETS.map(asset => (
            <StockRow key={asset.ticker} stock={asset} />
          ))}
        </div>
      </div>

      {/* 受损板块 */}
      <div className="card">
        <div className="card-header flex items-center gap-2">
          <span className="text-base">⚠️</span>
          <span>受损板块 - 风险回避</span>
        </div>
        <div className="divide-y divide-gray-800/30">
          {VULNERABLE_SECTORS.map(sector => (
            <StockRow key={sector.ticker} stock={sector} />
          ))}
        </div>
      </div>
    </div>
  )
}
