/**
 * 分析引擎
 * 整合冲突事件和市场数据，生成投资分析报告
 */

import { calculateRiskScore, calculateRiskTrend, predictMarketImpact, generateRiskBriefing } from '../utils/riskCalculator'
import { getStrategyForLevel, TRADING_SIGNALS } from '../data/strategies'

export function generateDailyAnalysis(events, marketData, escalationLevel) {
  const riskScore = calculateRiskScore(events, marketData)
  const trend = calculateRiskTrend(events)
  const marketImpact = predictMarketImpact(escalationLevel)
  const strategy = getStrategyForLevel(escalationLevel)
  const briefing = generateRiskBriefing(escalationLevel, riskScore, trend)

  // 筛选当前适用的交易信号
  const activeSignals = TRADING_SIGNALS.filter(s => {
    if (s.type === 'critical' && escalationLevel >= 6) return true
    if (s.type === 'warning' && escalationLevel >= 4) return true
    if (s.type === 'opportunity') return true
    if (s.type === 'hold') return true
    return false
  })

  // 生成关键洞察
  const insights = generateInsights(events, escalationLevel, trend)

  return {
    date: new Date().toISOString().split('T')[0],
    escalationLevel,
    riskScore,
    trend,
    marketImpact,
    strategy,
    briefing,
    activeSignals,
    insights,
  }
}

function generateInsights(events, escalationLevel, trend) {
  const insights = []
  const recentEvents = events.slice(0, 7)

  // 军事活动洞察
  const militaryCount = recentEvents.filter(e => e.category === 'military').length
  if (militaryCount >= 3) {
    insights.push({
      type: 'warning',
      title: '军事活动密集',
      text: `过去一周发生${militaryCount}起军事相关事件，显著高于历史均值。建议增加防御性配置。`,
    })
  }

  // 趋势洞察
  if (trend.direction === 'escalating') {
    insights.push({
      type: 'critical',
      title: '升级趋势明显',
      text: '冲突严重度呈上升趋势，未来一周可能进一步恶化。建议提前布局避险头寸。',
    })
  } else if (trend.direction === 'deescalating') {
    insights.push({
      type: 'positive',
      title: '局势出现缓和信号',
      text: '近期事件严重度有所下降，可能存在外交突破机会。可逐步回归常规配置。',
    })
  }

  // 能源供应洞察
  const energyEvents = recentEvents.filter(e => e.category === 'energy' || (e.category === 'military' && e.title.includes('海峡')))
  if (energyEvents.length > 0) {
    insights.push({
      type: 'alert',
      title: '能源供应链风险',
      text: '霍尔木兹海峡相关事件可能影响全球20%石油运输，能源价格上行压力增大。',
    })
  }

  // 外交进展洞察
  const diplomaticEvents = recentEvents.filter(e => e.category === 'negotiation' || e.category === 'diplomatic')
  if (diplomaticEvents.length >= 2) {
    insights.push({
      type: 'positive',
      title: '外交渠道活跃',
      text: '近期多项外交活动正在进行，有望缓解紧张局势。避险资产短期可能面临回调压力。',
    })
  }

  return insights
}

// 计算相关性矩阵
export function calculateCorrelations(marketData) {
  const assets = Object.keys(marketData)
  const matrix = {}

  assets.forEach(a1 => {
    matrix[a1] = {}
    assets.forEach(a2 => {
      if (a1 === a2) {
        matrix[a1][a2] = 1
      } else {
        const changes1 = marketData[a1].map(d => d.change)
        const changes2 = marketData[a2].map(d => d.change)
        matrix[a1][a2] = pearsonCorrelation(changes1, changes2)
      }
    })
  })

  return matrix
}

function pearsonCorrelation(x, y) {
  const n = Math.min(x.length, y.length)
  if (n === 0) return 0

  const meanX = x.slice(0, n).reduce((a, b) => a + b, 0) / n
  const meanY = y.slice(0, n).reduce((a, b) => a + b, 0) / n

  let num = 0
  let denX = 0
  let denY = 0

  for (let i = 0; i < n; i++) {
    const dx = x[i] - meanX
    const dy = y[i] - meanY
    num += dx * dy
    denX += dx * dx
    denY += dy * dy
  }

  const den = Math.sqrt(denX * denY)
  return den === 0 ? 0 : Math.round((num / den) * 100) / 100
}
