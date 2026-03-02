/**
 * 伊朗-美国冲突事件数据库
 * 每个事件包含：日期、标题、描述、类别、升级等级(1-10)、影响领域
 */

export const EVENT_CATEGORIES = {
  MILITARY: { key: 'military', label: '军事行动', color: '#dc2626' },
  DIPLOMATIC: { key: 'diplomatic', label: '外交动态', color: '#3b82f6' },
  SANCTIONS: { key: 'sanctions', label: '经济制裁', color: '#f59e0b' },
  CYBER: { key: 'cyber', label: '网络攻击', color: '#8b5cf6' },
  PROXY: { key: 'proxy', label: '代理冲突', color: '#ef4444' },
  NUCLEAR: { key: 'nuclear', label: '核问题', color: '#f97316' },
  ENERGY: { key: 'energy', label: '能源影响', color: '#06b6d4' },
  NEGOTIATION: { key: 'negotiation', label: '谈判/缓和', color: '#22c55e' },
}

export const ESCALATION_LEVELS = {
  1: { label: '平静', description: '无明显冲突迹象', color: '#22c55e' },
  2: { label: '低度紧张', description: '零星外交摩擦', color: '#4ade80' },
  3: { label: '中低紧张', description: '制裁/外交施压升级', color: '#a3e635' },
  4: { label: '中度紧张', description: '军事集结/威胁性声明', color: '#facc15' },
  5: { label: '中高紧张', description: '局部军事对峙', color: '#f59e0b' },
  6: { label: '高度紧张', description: '有限军事冲突', color: '#f97316' },
  7: { label: '严重', description: '多点军事交火', color: '#ef4444' },
  8: { label: '危机', description: '大规模军事行动', color: '#dc2626' },
  9: { label: '极度危机', description: '全面战争边缘', color: '#b91c1c' },
  10: { label: '全面冲突', description: '全面战争状态', color: '#7f1d1d' },
}

// 模拟最近30天的冲突事件数据
export function generateConflictEvents() {
  const today = new Date()
  const events = []

  const templates = [
    {
      title: '美国在波斯湾增派航母战斗群',
      description: '美国海军宣布向波斯湾地区增派"尼米兹"号航母战斗群，加强区域军事存在。伊朗革命卫队发表声明称将密切监视。',
      category: 'military',
      escalation: 6,
      marketImpact: { oil: 3.2, gold: 1.8, defense: 2.5, vix: 4.1 },
    },
    {
      title: '伊朗宣布铀浓缩突破60%阈值',
      description: '国际原子能机构确认伊朗铀浓缩纯度已超过60%，距离武器级别仅一步之遥。美国国务院发出严厉警告。',
      category: 'nuclear',
      escalation: 7,
      marketImpact: { oil: 4.5, gold: 3.1, defense: 3.8, vix: 5.2 },
    },
    {
      title: '美国宣布新一轮对伊制裁方案',
      description: '美国财政部宣布对伊朗石油出口实施更严厉制裁，涉及23个实体和个人。欧盟表示将评估跟进措施。',
      category: 'sanctions',
      escalation: 4,
      marketImpact: { oil: 2.1, gold: 0.8, defense: 0.5, vix: 1.5 },
    },
    {
      title: '霍尔木兹海峡商船遭不明攻击',
      description: '一艘悬挂利比里亚旗帜的油轮在霍尔木兹海峡附近遭遇水雷攻击，美国指责伊朗革命卫队海军所为。',
      category: 'military',
      escalation: 7,
      marketImpact: { oil: 5.8, gold: 2.9, defense: 4.2, vix: 6.3 },
    },
    {
      title: '伊朗支持的民兵袭击美军基地',
      description: '伊拉克境内伊朗支持的什叶派民兵使用无人机攻击美军驻扎的阿萨德空军基地，造成设施损坏。',
      category: 'proxy',
      escalation: 6,
      marketImpact: { oil: 2.8, gold: 1.5, defense: 3.1, vix: 3.8 },
    },
    {
      title: '中东和平特使开启穿梭外交',
      description: '美国中东和平特使访问多个海湾国家，寻求通过外交渠道缓解伊美紧张局势。阿曼表示愿意充当调解人。',
      category: 'negotiation',
      escalation: 3,
      marketImpact: { oil: -1.2, gold: -0.8, defense: -0.5, vix: -2.1 },
    },
    {
      title: '伊朗革命卫队在海湾举行军演',
      description: '伊朗革命卫队在霍尔木兹海峡及波斯湾举行大规模军事演习，测试新型反舰弹道导弹。',
      category: 'military',
      escalation: 5,
      marketImpact: { oil: 1.9, gold: 1.2, defense: 1.8, vix: 2.5 },
    },
    {
      title: '美国对伊朗实施网络攻击报复',
      description: '据报道，美国网络司令部对伊朗军事指挥控制系统实施网络攻击，作为对此前伊朗黑客攻击的报复。',
      category: 'cyber',
      escalation: 5,
      marketImpact: { oil: 1.5, gold: 0.9, defense: 2.2, vix: 2.0 },
    },
    {
      title: '联合国安理会紧急磋商伊核问题',
      description: '联合国安理会就伊朗核活动举行紧急闭门磋商，中俄反对美国提出的新制裁决议草案。',
      category: 'diplomatic',
      escalation: 4,
      marketImpact: { oil: 0.8, gold: 0.5, defense: 0.3, vix: 1.0 },
    },
    {
      title: '也门胡塞武装攻击红海商业航运',
      description: '伊朗支持的也门胡塞武装使用反舰导弹攻击红海商业航运，美军驱逐舰成功拦截。全球航运成本上升。',
      category: 'proxy',
      escalation: 6,
      marketImpact: { oil: 3.5, gold: 1.8, defense: 2.8, vix: 3.5 },
    },
    {
      title: '伊朗外长提出有条件恢复核谈判',
      description: '伊朗外交部长表示，如果美国解除部分制裁，伊朗愿意重返核协议谈判桌。白宫表示正在评估。',
      category: 'negotiation',
      escalation: 3,
      marketImpact: { oil: -2.0, gold: -1.0, defense: -1.2, vix: -2.8 },
    },
    {
      title: '以色列情报显示伊朗导弹计划加速',
      description: '以色列军方情报部门披露伊朗正在加速远程弹道导弹开发计划，射程可覆盖整个中东和部分欧洲。',
      category: 'military',
      escalation: 7,
      marketImpact: { oil: 3.8, gold: 2.5, defense: 4.0, vix: 4.5 },
    },
    {
      title: '美伊在阿曼进行秘密间接对话',
      description: '消息人士透露美国和伊朗通过阿曼渠道进行秘密间接对话，讨论囚犯交换及降低紧张局势的可能性。',
      category: 'negotiation',
      escalation: 3,
      marketImpact: { oil: -1.5, gold: -0.6, defense: -0.8, vix: -1.8 },
    },
    {
      title: '伊朗扣押一艘国际油轮',
      description: '伊朗革命卫队海军在霍尔木兹海峡扣押一艘希腊籍油轮，称其"违反海洋法"。国际社会强烈谴责。',
      category: 'military',
      escalation: 6,
      marketImpact: { oil: 4.2, gold: 2.0, defense: 1.5, vix: 3.8 },
    },
    {
      title: 'OPEC+因局势紧张拒绝增产',
      description: 'OPEC+组织以中东局势紧张为由，维持现有产量不变，拒绝美国增产以稳定油价的要求。',
      category: 'energy',
      escalation: 4,
      marketImpact: { oil: 3.0, gold: 0.5, defense: 0.2, vix: 1.5 },
    },
  ]

  // 生成最近30天的事件
  for (let i = 0; i < 30; i++) {
    const date = new Date(today)
    date.setDate(date.getDate() - i)

    // 每天1-2个事件
    const numEvents = Math.random() > 0.4 ? 1 : 2
    for (let j = 0; j < numEvents; j++) {
      const template = templates[Math.floor(Math.random() * templates.length)]
      events.push({
        id: `evt-${i}-${j}`,
        date: date.toISOString().split('T')[0],
        timestamp: date.getTime() - Math.floor(Math.random() * 86400000),
        ...template,
        // 添加一些随机变化
        escalation: Math.max(1, Math.min(10, template.escalation + Math.floor(Math.random() * 3) - 1)),
      })
    }
  }

  return events.sort((a, b) => b.timestamp - a.timestamp)
}

// 获取当前综合升级等级
export function getCurrentEscalationLevel(events) {
  if (!events || events.length === 0) return 1

  // 基于最近7天事件加权计算
  const recentEvents = events.slice(0, 14)
  const weights = recentEvents.map((_, i) => Math.exp(-i * 0.15))
  const totalWeight = weights.reduce((s, w) => s + w, 0)

  const weightedLevel = recentEvents.reduce((sum, event, i) => {
    return sum + event.escalation * weights[i]
  }, 0) / totalWeight

  return Math.round(weightedLevel * 10) / 10
}
