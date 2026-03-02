/**
 * 市场数据模拟
 * 包含原油、黄金、军工股、VIX等与地缘冲突高度相关的市场数据
 */

// 生成带有趋势和噪声的价格序列
function generatePriceSeries(basePrice, days, volatility, trend) {
  const prices = []
  let price = basePrice
  const today = new Date()

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    const noise = (Math.random() - 0.5) * 2 * volatility * price
    const trendComponent = trend * price * (1 / days)
    price = Math.max(price * 0.9, price + noise + trendComponent)

    prices.push({
      date: date.toISOString().split('T')[0],
      price: Math.round(price * 100) / 100,
      change: i === days - 1 ? 0 : Math.round((noise + trendComponent) / price * 10000) / 100,
    })
  }

  return prices
}

export const MARKET_SECTORS = {
  oil: {
    key: 'oil',
    name: '布伦特原油',
    ticker: 'BZ=F',
    unit: 'USD/桶',
    icon: '🛢️',
    color: '#1e3a5f',
    description: '中东冲突直接影响原油供应，霍尔木兹海峡承载全球20%石油运输量',
  },
  gold: {
    key: 'gold',
    name: '黄金现货',
    ticker: 'GC=F',
    unit: 'USD/盎司',
    icon: '🥇',
    color: '#d4a017',
    description: '传统避险资产，地缘紧张局势升级时需求显著上升',
  },
  defense: {
    key: 'defense',
    name: '军工ETF (ITA)',
    ticker: 'ITA',
    unit: 'USD',
    icon: '🛡️',
    color: '#6366f1',
    description: '追踪美国航空航天与国防行业，冲突预期推动军费开支',
  },
  vix: {
    key: 'vix',
    name: 'VIX恐慌指数',
    ticker: 'VIX',
    unit: '点',
    icon: '📊',
    color: '#ef4444',
    description: '衡量市场恐慌程度，地缘冲突导致波动率急剧上升',
  },
  natgas: {
    key: 'natgas',
    name: '天然气期货',
    ticker: 'NG=F',
    unit: 'USD/MMBtu',
    icon: '🔥',
    color: '#06b6d4',
    description: '中东局势影响全球能源供应链，推升天然气价格',
  },
  usdx: {
    key: 'usdx',
    name: '美元指数',
    ticker: 'DX-Y.NYB',
    unit: '点',
    icon: '💵',
    color: '#22c55e',
    description: '避险需求短期推升美元，但长期战争消耗可能削弱美元信心',
  },
}

export function generateMarketData() {
  return {
    oil: generatePriceSeries(82, 30, 0.018, 0.08),
    gold: generatePriceSeries(2950, 30, 0.008, 0.05),
    defense: generatePriceSeries(145, 30, 0.012, 0.06),
    vix: generatePriceSeries(22, 30, 0.04, 0.03),
    natgas: generatePriceSeries(3.2, 30, 0.025, 0.04),
    usdx: generatePriceSeries(104.5, 30, 0.005, 0.02),
  }
}

// 个股数据 - 防务/军工龙头
export const DEFENSE_STOCKS = [
  {
    ticker: 'LMT',
    name: '洛克希德·马丁',
    sector: '航空航天与国防',
    price: 485.20,
    change: 2.8,
    peRatio: 17.5,
    relevance: '全球最大军火商，F-35战斗机主承包商，中东军售核心受益者',
  },
  {
    ticker: 'RTX',
    name: '雷神技术',
    sector: '导弹与防空系统',
    price: 122.50,
    change: 3.1,
    peRatio: 35.2,
    relevance: '爱国者导弹系统制造商，中东防空需求激增直接受益',
  },
  {
    ticker: 'NOC',
    name: '诺斯罗普·格鲁曼',
    sector: '隐身与太空',
    price: 512.80,
    change: 1.9,
    peRatio: 19.8,
    relevance: 'B-21轰炸机与全球鹰无人机，高端国防科技领导者',
  },
  {
    ticker: 'GD',
    name: '通用动力',
    sector: '陆战与海军',
    price: 298.60,
    change: 2.2,
    peRatio: 21.3,
    relevance: '核潜艇与装甲车辆制造商，波斯湾海军部署受益',
  },
  {
    ticker: 'BA',
    name: '波音',
    sector: '航空航天',
    price: 178.40,
    change: 1.5,
    peRatio: 42.1,
    relevance: '军用飞机及武器系统，中东军售重要供应商',
  },
  {
    ticker: 'HII',
    name: '亨廷顿英格尔斯',
    sector: '军用造船',
    price: 245.30,
    change: 2.6,
    peRatio: 16.4,
    relevance: '美国唯一航母建造商，海军扩军计划核心受益者',
  },
]

// 避险资产
export const SAFE_HAVEN_ASSETS = [
  {
    name: '黄金ETF (GLD)',
    ticker: 'GLD',
    price: 272.50,
    change: 1.2,
    reason: '最传统的避险资产，地缘危机中确定性最强',
  },
  {
    name: '美国国债ETF (TLT)',
    ticker: 'TLT',
    price: 95.80,
    change: 0.8,
    reason: '长期国债在恐慌中受益于资金涌入',
  },
  {
    name: '瑞士法郎ETF (FXF)',
    ticker: 'FXF',
    price: 112.40,
    change: 0.5,
    reason: '中立国货币，地缘风险时资金避风港',
  },
  {
    name: '比特币 (BTC)',
    ticker: 'BTC-USD',
    price: 94500,
    change: -0.3,
    reason: '"数字黄金"叙事在地缘危机中获得关注，但波动性高',
  },
]

// 受损板块
export const VULNERABLE_SECTORS = [
  {
    name: '航空运输ETF (JETS)',
    ticker: 'JETS',
    change: -2.8,
    reason: '油价上涨直接挤压航空公司利润，中东航线受影响',
  },
  {
    name: '新兴市场ETF (EEM)',
    ticker: 'EEM',
    change: -1.9,
    reason: '地缘风险导致资金撤离新兴市场，流向避险资产',
  },
  {
    name: '半导体ETF (SMH)',
    ticker: 'SMH',
    change: -1.5,
    reason: '供应链风险忧虑，全球科技投资信心受挫',
  },
  {
    name: '消费ETF (XLY)',
    ticker: 'XLY',
    change: -1.2,
    reason: '能源成本上升抑制消费支出，零售板块承压',
  },
]
