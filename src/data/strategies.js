/**
 * 投资策略引擎
 * 根据冲突升级等级生成动态投资策略建议
 */

// 资产配置模板 - 根据不同升级等级
export const ALLOCATION_TEMPLATES = {
  // 等级 1-2: 和平/低紧张
  low: {
    label: '常规配置',
    description: '冲突风险较低，维持标准多元化投资组合，适度关注地缘事件',
    allocation: [
      { asset: '美股大盘 (SPY)', weight: 40, color: '#3b82f6' },
      { asset: '国际股票 (VXUS)', weight: 15, color: '#6366f1' },
      { asset: '债券 (BND)', weight: 20, color: '#22c55e' },
      { asset: '黄金 (GLD)', weight: 5, color: '#d4a017' },
      { asset: '能源 (XLE)', weight: 10, color: '#06b6d4' },
      { asset: '军工 (ITA)', weight: 5, color: '#8b5cf6' },
      { asset: '现金', weight: 5, color: '#9ca3af' },
    ],
    actions: [
      '维持标准股债配比，无需过度防御',
      '可适度布局能源板块作为对冲',
      '关注伊朗核谈判进展，如有突破性和平协议可能带来市场反弹',
    ],
  },

  // 等级 3-4: 中度紧张
  moderate: {
    label: '防御增强',
    description: '地缘紧张加剧，增加避险资产配置，减少高风险敞口',
    allocation: [
      { asset: '美股大盘 (SPY)', weight: 30, color: '#3b82f6' },
      { asset: '军工 (ITA)', weight: 12, color: '#8b5cf6' },
      { asset: '债券 (BND)', weight: 20, color: '#22c55e' },
      { asset: '黄金 (GLD)', weight: 12, color: '#d4a017' },
      { asset: '能源 (XLE)', weight: 13, color: '#06b6d4' },
      { asset: '国际股票 (VXUS)', weight: 5, color: '#6366f1' },
      { asset: '现金', weight: 8, color: '#9ca3af' },
    ],
    actions: [
      '增加黄金和军工股配置至12%',
      '减少新兴市场和国际股票敞口',
      '关注原油期货曲线形态，考虑远月合约多头',
      '设置止损位，SPY下跌5%触发减仓',
    ],
  },

  // 等级 5-6: 高度紧张
  elevated: {
    label: '高度防御',
    description: '冲突风险显著升高，大幅增加避险资产，积极对冲下行风险',
    allocation: [
      { asset: '美股大盘 (SPY)', weight: 20, color: '#3b82f6' },
      { asset: '军工 (ITA)', weight: 15, color: '#8b5cf6' },
      { asset: '债券 (BND/TLT)', weight: 18, color: '#22c55e' },
      { asset: '黄金 (GLD/IAU)', weight: 18, color: '#d4a017' },
      { asset: '能源 (XLE/USO)', weight: 14, color: '#06b6d4' },
      { asset: 'VIX对冲 (UVXY)', weight: 3, color: '#ef4444' },
      { asset: '现金', weight: 12, color: '#9ca3af' },
    ],
    actions: [
      '黄金配置提升至18%，考虑实物黄金ETF (IAU/GLD)',
      '建立军工龙头个股仓位: LMT, RTX, NOC',
      '买入VIX看涨期权或UVXY作为尾部风险对冲',
      '原油多头仓位可锁定利润，但保留核心头寸',
      '减少科技股、消费股等高beta敞口',
      '准备应急预案：如升级到7级以上的进一步减仓计划',
    ],
  },

  // 等级 7-8: 危机
  crisis: {
    label: '危机模式',
    description: '军事冲突已发生或即将发生，最大化避险配置，保全资本优先',
    allocation: [
      { asset: '黄金 (GLD/IAU)', weight: 25, color: '#d4a017' },
      { asset: '短期国债 (SHV/BIL)', weight: 20, color: '#22c55e' },
      { asset: '军工 (ITA/PPA)', weight: 15, color: '#8b5cf6' },
      { asset: '能源 (XLE/USO)', weight: 12, color: '#06b6d4' },
      { asset: '现金/货币基金', weight: 18, color: '#9ca3af' },
      { asset: 'VIX对冲 (UVXY)', weight: 5, color: '#ef4444' },
      { asset: '美股大盘 (SPY)', weight: 5, color: '#3b82f6' },
    ],
    actions: [
      '立即将黄金配置提升至25%以上',
      '大幅增加现金和短期国债持仓',
      '积极买入VIX衍生品和看跌期权对冲',
      '仅保留军工和能源的多头敞口',
      '考虑做空航空(JETS)和消费(XLY)板块',
      '关注霍尔木兹海峡航运保险费率作为实时风险指标',
      '每日监控美军中央司令部动态和伊朗国家通讯社',
    ],
  },

  // 等级 9-10: 全面冲突
  war: {
    label: '战时配置',
    description: '全面军事冲突，极端避险，关注长期重建机会',
    allocation: [
      { asset: '黄金/白银', weight: 30, color: '#d4a017' },
      { asset: '现金/短期国债', weight: 25, color: '#9ca3af' },
      { asset: '能源期货', weight: 15, color: '#06b6d4' },
      { asset: '军工龙头', weight: 15, color: '#8b5cf6' },
      { asset: 'VIX/对冲', weight: 8, color: '#ef4444' },
      { asset: '数字资产 (BTC)', weight: 5, color: '#f97316' },
      { asset: '网络安全 (HACK)', weight: 2, color: '#a855f7' },
    ],
    actions: [
      '最大化贵金属持仓，考虑实物黄金配置',
      '确保至少25%现金储备以应对极端波动',
      '原油期货可获利了结部分头寸，锁定利润',
      '军工股短期已充分定价，转向选择性布局',
      '关注战后重建概念：基建(XLI)、原材料(XLB)',
      '此阶段应关注保全资本，而非追求收益最大化',
      '密切监控联合国决议及各国表态，判断冲突持续时间',
      '考虑做空出口依赖型新兴市场货币',
    ],
  },
}

// 获取当前推荐策略
export function getStrategyForLevel(level) {
  if (level <= 2) return ALLOCATION_TEMPLATES.low
  if (level <= 4) return ALLOCATION_TEMPLATES.moderate
  if (level <= 6) return ALLOCATION_TEMPLATES.elevated
  if (level <= 8) return ALLOCATION_TEMPLATES.crisis
  return ALLOCATION_TEMPLATES.war
}

// 关键交易信号
export const TRADING_SIGNALS = [
  {
    signal: '原油突破 $90/桶',
    action: '考虑减仓能源多头，利润锁定',
    type: 'warning',
  },
  {
    signal: 'VIX突破35',
    action: '卖出VIX对冲头寸获利，市场恐慌已被充分定价',
    type: 'opportunity',
  },
  {
    signal: '黄金突破 $3,100/盎司',
    action: '维持核心黄金头寸，新增仓位等待回调',
    type: 'hold',
  },
  {
    signal: '霍尔木兹海峡航运中断',
    action: '紧急增仓能源和黄金，全面风险回避',
    type: 'critical',
  },
  {
    signal: '美伊恢复外交对话',
    action: '逐步减仓避险资产，回归常规配置',
    type: 'opportunity',
  },
  {
    signal: '以色列宣布对伊打击',
    action: '立即启动危机配置，增加VIX和黄金',
    type: 'critical',
  },
]

// 历史参考案例
export const HISTORICAL_CASES = [
  {
    event: '2020年苏莱曼尼事件',
    date: '2020年1月',
    oilImpact: '+4.3%',
    goldImpact: '+2.4%',
    defenseImpact: '+3.1%',
    spyImpact: '-1.2%',
    duration: '2周',
    lesson: '市场对精准打击的反应通常短暂，但升级风险溢价持续数周',
  },
  {
    event: '2019年沙特油田遇袭',
    date: '2019年9月',
    oilImpact: '+14.7%',
    goldImpact: '+1.1%',
    defenseImpact: '+2.8%',
    spyImpact: '-0.5%',
    duration: '3周',
    lesson: '直接打击石油基础设施导致能源价格跳涨，但供应快速恢复后回落',
  },
  {
    event: '2018年伊核协议退出',
    date: '2018年5月',
    oilImpact: '+3.5%',
    goldImpact: '+0.8%',
    defenseImpact: '+1.5%',
    spyImpact: '-0.3%',
    duration: '持续影响',
    lesson: '政策性事件影响渐进且持续，制裁效果逐步显现在油价中',
  },
  {
    event: '2024年伊朗对以色列直接打击',
    date: '2024年4月',
    oilImpact: '+3.5%',
    goldImpact: '+1.8%',
    defenseImpact: '+4.2%',
    spyImpact: '-1.5%',
    duration: '1周',
    lesson: '有限报复性打击被市场快速消化，预期管理比实际打击影响更大',
  },
]
