/**
 * 地缘政治风险计算器
 * 基于多维度指标计算综合风险评分和市场影响预测
 */

// 计算综合风险得分 (0-100)
export function calculateRiskScore(events, marketData) {
  if (!events || events.length === 0) return 0

  const recentEvents = events.slice(0, 10)

  // 1. 事件频率分 (0-25)
  const eventFrequency = Math.min(25, recentEvents.length * 2.5)

  // 2. 事件严重度分 (0-35)
  const avgEscalation = recentEvents.reduce((s, e) => s + e.escalation, 0) / recentEvents.length
  const severityScore = (avgEscalation / 10) * 35

  // 3. 升级趋势分 (0-20)
  const recentAvg = recentEvents.slice(0, 3).reduce((s, e) => s + e.escalation, 0) / 3
  const olderAvg = recentEvents.slice(5, 10).reduce((s, e) => s + e.escalation, 0) / Math.min(5, recentEvents.slice(5, 10).length || 1)
  const trendScore = Math.max(0, Math.min(20, ((recentAvg - olderAvg) / 10) * 20 + 10))

  // 4. 军事行动密度分 (0-20)
  const militaryEvents = recentEvents.filter(e => e.category === 'military' || e.category === 'proxy')
  const militaryDensity = Math.min(20, (militaryEvents.length / recentEvents.length) * 20)

  return Math.round(eventFrequency + severityScore + trendScore + militaryDensity)
}

// 计算风险趋势
export function calculateRiskTrend(events) {
  if (!events || events.length < 7) return { direction: 'stable', magnitude: 0 }

  const week1 = events.slice(0, 7).reduce((s, e) => s + e.escalation, 0) / 7
  const week2 = events.slice(7, 14).reduce((s, e) => s + e.escalation, 0) / Math.min(7, events.slice(7, 14).length || 1)

  const diff = week1 - week2

  if (diff > 1) return { direction: 'escalating', magnitude: diff, label: '急剧升级 ↑↑', color: '#dc2626' }
  if (diff > 0.3) return { direction: 'rising', magnitude: diff, label: '缓慢升级 ↑', color: '#f97316' }
  if (diff < -1) return { direction: 'deescalating', magnitude: Math.abs(diff), label: '快速缓和 ↓↓', color: '#22c55e' }
  if (diff < -0.3) return { direction: 'declining', magnitude: Math.abs(diff), label: '逐步缓和 ↓', color: '#4ade80' }
  return { direction: 'stable', magnitude: Math.abs(diff), label: '基本稳定 →', color: '#facc15' }
}

// 预测市场影响
export function predictMarketImpact(escalationLevel) {
  const impacts = {
    oil: {
      low: { min: -2, max: 2, expected: 0.5 },
      moderate: { min: 0, max: 5, expected: 2.5 },
      elevated: { min: 2, max: 10, expected: 5 },
      crisis: { min: 5, max: 20, expected: 10 },
      war: { min: 10, max: 50, expected: 25 },
    },
    gold: {
      low: { min: -1, max: 1, expected: 0.3 },
      moderate: { min: 0, max: 3, expected: 1 },
      elevated: { min: 1, max: 5, expected: 2.5 },
      crisis: { min: 3, max: 10, expected: 5 },
      war: { min: 5, max: 20, expected: 10 },
    },
    spy: {
      low: { min: -2, max: 1, expected: -0.3 },
      moderate: { min: -4, max: 0, expected: -1.5 },
      elevated: { min: -8, max: -1, expected: -3 },
      crisis: { min: -15, max: -3, expected: -7 },
      war: { min: -25, max: -5, expected: -12 },
    },
    vix: {
      low: { min: -5, max: 5, expected: 1 },
      moderate: { min: 0, max: 15, expected: 5 },
      elevated: { min: 5, max: 30, expected: 15 },
      crisis: { min: 15, max: 50, expected: 30 },
      war: { min: 30, max: 80, expected: 50 },
    },
  }

  let level
  if (escalationLevel <= 2) level = 'low'
  else if (escalationLevel <= 4) level = 'moderate'
  else if (escalationLevel <= 6) level = 'elevated'
  else if (escalationLevel <= 8) level = 'crisis'
  else level = 'war'

  return Object.fromEntries(
    Object.entries(impacts).map(([asset, levels]) => [asset, levels[level]])
  )
}

// 计算各事件类别的分布
export function getCategoryDistribution(events) {
  const dist = {}
  events.forEach(e => {
    dist[e.category] = (dist[e.category] || 0) + 1
  })
  return Object.entries(dist)
    .map(([category, count]) => ({ category, count, pct: Math.round((count / events.length) * 100) }))
    .sort((a, b) => b.count - a.count)
}

// 生成风险简报
export function generateRiskBriefing(escalationLevel, riskScore, trend) {
  if (riskScore >= 80) {
    return {
      headline: '极高风险警报',
      summary: '当前伊美冲突处于极高紧张状态，市场面临重大下行风险。建议立即执行危机投资预案，最大化避险资产配置。',
      urgency: 'critical',
    }
  }
  if (riskScore >= 60) {
    return {
      headline: '高风险预警',
      summary: '冲突局势显著恶化，军事摩擦频繁。建议积极调整投资组合至防御模式，增加黄金、军工和能源头寸。',
      urgency: 'high',
    }
  }
  if (riskScore >= 40) {
    return {
      headline: '风险关注',
      summary: '地缘紧张持续但可控，外交努力与军事施压并存。建议适度增加避险配置，密切关注关键事件触发点。',
      urgency: 'medium',
    }
  }
  return {
    headline: '风险可控',
    summary: '当前伊美关系相对平稳，冲突风险处于较低水平。维持常规投资配置，保持对突发事件的警觉。',
    urgency: 'low',
  }
}
