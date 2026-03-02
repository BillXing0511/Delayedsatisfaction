import React, { useState, useMemo } from 'react'
import RiskIndicator from './RiskIndicator'
import RiskBriefing from './RiskBriefing'
import ConflictTimeline from './ConflictTimeline'
import EscalationChart from './EscalationChart'
import NewsPanel from './NewsPanel'
import MarketAnalysis from './MarketAnalysis'
import SectorAnalysis from './SectorAnalysis'
import InvestmentStrategy from './InvestmentStrategy'
import { generateConflictEvents, getCurrentEscalationLevel } from '../data/conflictEvents'
import { generateMarketData } from '../data/marketData'
import { generateDailyAnalysis } from '../services/analysisEngine'

const TABS = [
  { key: 'overview', label: '总览', icon: '📊' },
  { key: 'conflict', label: '冲突追踪', icon: '⚔️' },
  { key: 'market', label: '市场分析', icon: '📈' },
  { key: 'strategy', label: '投资策略', icon: '💡' },
]

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('overview')

  // 生成数据（实际应用中从API获取）
  const data = useMemo(() => {
    const events = generateConflictEvents()
    const marketData = generateMarketData()
    const escalationLevel = getCurrentEscalationLevel(events)
    const analysis = generateDailyAnalysis(events, marketData, escalationLevel)
    return { events, marketData, escalationLevel, analysis }
  }, [])

  const { events, marketData, escalationLevel, analysis } = data

  return (
    <div className="min-h-screen">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-50 bg-gray-950/90 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-xl font-bold bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
                GeoStorm
              </div>
              <div className="text-xs text-gray-500 hidden sm:block">
                伊美冲突追踪与投资策略分析系统
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs text-gray-400">数据更新中</span>
              </div>
              <div className="text-xs text-gray-500">
                {new Date().toLocaleDateString('zh-CN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  weekday: 'long',
                })}
              </div>
            </div>
          </div>

          {/* Tab导航 */}
          <div className="flex gap-1 mt-3 -mb-px">
            {TABS.map(tab => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 text-xs font-medium rounded-t-lg transition-colors ${
                  activeTab === tab.key
                    ? 'bg-gray-900 text-white border-t border-x border-gray-700'
                    : 'text-gray-500 hover:text-gray-300 hover:bg-gray-900/50'
                }`}
              >
                <span className="mr-1.5">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* 风险简报 - 始终显示 */}
        <div className="mb-6">
          <RiskBriefing briefing={analysis.briefing} />
        </div>

        {activeTab === 'overview' && (
          <OverviewTab
            events={events}
            marketData={marketData}
            escalationLevel={escalationLevel}
            analysis={analysis}
          />
        )}

        {activeTab === 'conflict' && (
          <ConflictTab events={events} />
        )}

        {activeTab === 'market' && (
          <MarketTab
            marketData={marketData}
            analysis={analysis}
          />
        )}

        {activeTab === 'strategy' && (
          <StrategyTab analysis={analysis} />
        )}
      </main>

      {/* 底部免责声明 */}
      <footer className="max-w-7xl mx-auto px-4 py-6 border-t border-gray-800">
        <p className="text-[10px] text-gray-600 text-center leading-relaxed">
          免责声明：本应用提供的投资策略建议仅供参考，不构成任何投资建议或承诺。
          地缘政治事件具有高度不确定性，历史表现不代表未来结果。
          投资者应根据自身风险承受能力独立做出投资决策。
          市场数据可能存在延迟，请以实时行情为准。
        </p>
      </footer>
    </div>
  )
}

function OverviewTab({ events, marketData, escalationLevel, analysis }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* 左侧 - 风险指标和时间线 */}
      <div className="lg:col-span-1 space-y-6">
        <RiskIndicator
          level={escalationLevel}
          riskScore={analysis.riskScore}
          trend={analysis.trend}
        />
        <NewsPanel
          events={events}
          insights={analysis.insights}
        />
      </div>

      {/* 右侧 - 市场和策略 */}
      <div className="lg:col-span-2 space-y-6">
        <EscalationChart events={events} />
        <MarketAnalysis
          marketData={marketData}
          marketImpact={analysis.marketImpact}
        />
      </div>
    </div>
  )
}

function ConflictTab({ events }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <ConflictTimeline events={events} />
      </div>
      <div>
        <EscalationChart events={events} />
      </div>
    </div>
  )
}

function MarketTab({ marketData, analysis }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <MarketAnalysis
          marketData={marketData}
          marketImpact={analysis.marketImpact}
        />
      </div>
      <div>
        <SectorAnalysis />
      </div>
    </div>
  )
}

function StrategyTab({ analysis }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2">
        <InvestmentStrategy analysis={analysis} />
      </div>
      <div>
        <SectorAnalysis />
      </div>
    </div>
  )
}
