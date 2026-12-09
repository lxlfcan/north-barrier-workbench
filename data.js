/* 北方屏障工作平台 — 示例数据（贴合氯碱化工电石法生产工艺） */
const SEED_DATA = {
  brand: {
    name: '北方屏障',
    subtitle: '氯碱化工生产运营管理平台',
    plant: '氯碱化工生产基地',
    location: '内蒙古 · 化工园区',
    version: 'V1.0'
  },
  updatedAt: '2026-12-09 08:00',
  owner: { name: '生产管理部', role: '工艺 / 设备 / 项目统筹' },

  units: [
    {
      id: 'caustic', name: '烧碱装置', code: 'CAU-01', status: 'normal', load: 92,
      product: '32% 离子膜烧碱', capacity: '40 万 t/a', manager: '张建国',
      note: '电解槽运行平稳，槽电压较上周上升 1.8%，需结合膜组件更换计划持续跟踪。',
      params: [
        { name: '电解槽电流效率', value: 96.5, unit: '%', low: 95, high: 100, trend: 0.3, note: '目标 ≥95%' },
        { name: '槽电压', value: 3.15, unit: 'V', low: 2.90, high: 3.30, trend: 0.06, note: '控制上限 3.30 V' },
        { name: '烧碱浓度', value: 32.2, unit: '%', low: 31.5, high: 32.5, trend: -0.1, note: '31.5～32.5%' },
        { name: '入槽盐水 NaCl', value: 305, unit: 'g/L', low: 300, high: 320, trend: 2, note: '目标 ≥300 g/L' },
        { name: '氯氢压差', value: 4.2, unit: 'kPa', low: 3.0, high: 6.0, trend: -0.2, note: '3～6 kPa' },
        { name: '蒸汽单耗', value: 0.68, unit: 't/t', low: null, high: 0.75, trend: -0.02, note: '目标 ≤0.75 t/t' }
      ]
    },
    {
      id: 'vcm', name: 'VCM 装置', code: 'VCM-02', status: 'normal', load: 88,
      product: '氯乙烯单体', capacity: '30 万 t/a', manager: '李强',
      note: '合成转化率稳定，精馏塔法兰存在轻微渗漏，已下达隐患整改通知。',
      params: [
        { name: '乙炔转化率', value: 99.2, unit: '%', low: 98.5, high: 100, trend: 0.2, note: '目标 ≥98.5%' },
        { name: 'HCl / 乙炔配比', value: 1.05, unit: '', low: 1.02, high: 1.08, trend: 0.01, note: '1.02～1.08' },
        { name: '合成塔热点温度', value: 185, unit: '℃', low: 175, high: 190, trend: 3, note: '上限 190 ℃' },
        { name: 'VCM 纯度', value: 99.95, unit: '%', low: 99.90, high: 100, trend: 0.02, note: '目标 ≥99.90%' },
        { name: '尾气含氯量', value: 0.82, unit: '%', low: null, high: 1.00, trend: 0.06, note: '目标 ≤1.00%' },
        { name: '乙炔单耗', value: 525, unit: 'kg/t', low: null, high: 530, trend: -3, note: '目标 ≤530 kg/t' }
      ]
    },
    {
      id: 'polymer', name: '聚合装置', code: 'PVC-03', status: 'warning', load: 85,
      product: '悬浮法 PVC 树脂', capacity: '28 万 t/a', manager: '王海',
      note: '3# 聚合釜搅拌轴承温度偏高，已切换备用釜并安排检修；转化率处于控制区间下沿。',
      params: [
        { name: '聚合转化率', value: 86.2, unit: '%', low: 85, high: 90, trend: -1.1, note: '85～90%' },
        { name: '反应温度', value: 56.5, unit: '℃', low: 55, high: 58, trend: 0.2, note: '55～58 ℃' },
        { name: '釜内压力', value: 0.74, unit: 'MPa', low: 0.65, high: 0.80, trend: 0.02, note: '0.65～0.80 MPa' },
        { name: '搅拌轴承温度', value: 78, unit: '℃', low: null, high: 75, trend: 4, note: '超限：上限 75 ℃' },
        { name: '树脂粒径', value: 118, unit: 'μm', low: 100, high: 140, trend: 3, note: '100～140 μm' },
        { name: '残留 VCM', value: 1.8, unit: 'ppm', low: null, high: 5.0, trend: -0.4, note: '目标 ≤5 ppm' }
      ]
    },
    {
      id: 'acetylene', name: '乙炔装置', code: 'C2H2-04', status: 'normal', load: 90,
      product: '溶解乙炔气', capacity: '12 万 t/a', manager: '张伟',
      note: '发生器运行稳定；电石单耗连续三日接近控制线，需核查原料粒度与加料节奏。',
      params: [
        { name: '发生器温度', value: 88, unit: '℃', low: 85, high: 92, trend: 1, note: '85～92 ℃' },
        { name: '乙炔纯度', value: 99.6, unit: '%', low: 99.5, high: 100, trend: 0.1, note: '目标 ≥99.5%' },
        { name: '电石单耗', value: 3.08, unit: 't/t', low: null, high: 3.10, trend: 0.03, note: '接近上限 3.10 t/t' },
        { name: '发生器压力', value: 6.5, unit: 'kPa', low: 5.0, high: 8.0, trend: -0.3, note: '5～8 kPa' },
        { name: '硫磷杂质', value: 0.05, unit: '%', low: null, high: 0.10, trend: 0, note: '目标 ≤0.10%' },
        { name: '渣浆含固量', value: 12.4, unit: '%', low: 10, high: 15, trend: 0.4, note: '10～15%' }
      ]
    },
    {
      id: 'power', name: '动力装置', code: 'PWR-05', status: 'normal', load: 94,
      product: '蒸汽 / 电力 / 压缩空气', capacity: '2×130 t/h 锅炉', manager: '刘洋',
      note: '1# 锅炉水位计排污阀泄漏已完成更换，循环水系统运行正常。',
      params: [
        { name: '供电负荷', value: 18.6, unit: 'MW', low: 12, high: 22, trend: 0.4, note: '经济负荷区间' },
        { name: '蒸汽产量', value: 125, unit: 't/h', low: 100, high: 140, trend: 2, note: '额定 130 t/h' },
        { name: '循环水温度', value: 28.4, unit: '℃', low: null, high: 30, trend: -0.6, note: '目标 ≤30 ℃' },
        { name: '压缩空气压力', value: 0.72, unit: 'MPa', low: 0.65, high: 0.80, trend: 0.01, note: '0.65～0.80 MPa' },
        { name: '吨碱综合电耗', value: 2380, unit: 'kWh/t', low: null, high: 2450, trend: -18, note: '目标 ≤2450 kWh/t' },
        { name: '锅炉热效率', value: 91.2, unit: '%', low: 90, high: 100, trend: 0.4, note: '目标 ≥90%' }
      ]
    }
  ],

  production: {
    labels: ['12-03', '12-04', '12-05', '12-06', '12-07', '12-08', '12-09'],
    series: [
      { name: '烧碱 (t)', data: [1186, 1204, 1192, 1215, 1208, 1198, 1212], color: '#0e7490' },
      { name: 'VCM (t)', data: [932, 945, 938, 958, 951, 940, 962], color: '#2563eb' },
      { name: 'PVC (t)', data: [886, 901, 894, 912, 905, 898, 918], color: '#7c3aed' }
    ]
  },

  reports: {
    caustic: [
      { date: '2026-12-09', output: 1212, rate: 99.6, energy: 2380, anomaly: '槽电压较上周 +1.8%，持续监控' },
      { date: '2026-12-08', output: 1198, rate: 99.5, energy: 2402, anomaly: '无' },
      { date: '2026-12-07', output: 1208, rate: 99.7, energy: 2376, anomaly: '无' },
      { date: '2026-12-06', output: 1215, rate: 99.4, energy: 2358, anomaly: '2# 电解槽短时波动 12 分钟' },
      { date: '2026-12-05', output: 1192, rate: 99.6, energy: 2391, anomaly: '无' }
    ],
    vcm: [
      { date: '2026-12-09', output: 962, rate: 99.3, energy: 486, anomaly: '精馏塔法兰渗漏，下达整改' },
      { date: '2026-12-08', output: 940, rate: 99.4, energy: 492, anomaly: '无' },
      { date: '2026-12-07', output: 951, rate: 99.5, energy: 478, anomaly: '无' },
      { date: '2026-12-06', output: 958, rate: 99.2, energy: 481, anomaly: '合成塔热点温度短时偏高' },
      { date: '2026-12-05', output: 938, rate: 99.4, energy: 490, anomaly: '无' }
    ],
    polymer: [
      { date: '2026-12-09', output: 918, rate: 99.1, energy: 612, anomaly: '3# 釜轴承温度超限，切备用釜' },
      { date: '2026-12-08', output: 898, rate: 99.3, energy: 605, anomaly: '无' },
      { date: '2026-12-07', output: 905, rate: 99.2, energy: 598, anomaly: '转化率接近下限' },
      { date: '2026-12-06', output: 912, rate: 99.4, energy: 601, anomaly: '无' },
      { date: '2026-12-05', output: 894, rate: 99.0, energy: 617, anomaly: '无' }
    ],
    acetylene: [
      { date: '2026-12-09', output: 618, rate: 99.2, energy: 355, anomaly: '电石单耗接近控制线' },
      { date: '2026-12-08', output: 604, rate: 99.3, energy: 361, anomaly: '电石单耗偏高' },
      { date: '2026-12-07', output: 610, rate: 99.4, energy: 349, anomaly: '无' },
      { date: '2026-12-06', output: 614, rate: 99.1, energy: 352, anomaly: '无' },
      { date: '2026-12-05', output: 602, rate: 99.3, energy: 358, anomaly: '无' }
    ],
    power: [
      { date: '2026-12-09', output: 3080, rate: 99.8, energy: 0, anomaly: '无' },
      { date: '2026-12-08', output: 2980, rate: 99.7, energy: 0, anomaly: '无' },
      { date: '2026-12-07', output: 3020, rate: 99.8, energy: 0, anomaly: '无' },
      { date: '2026-12-06', output: 3050, rate: 99.6, energy: 0, anomaly: '水位计排污阀泄漏，已处理' },
      { date: '2026-12-05', output: 2950, rate: 99.8, energy: 0, anomaly: '无' }
    ]
  },

  hazards: [
    { id: 'HZ-2026-118', title: '乙炔发生器北侧安全阀校验标签过期', level: '较大', area: '乙炔工段', owner: '张伟', due: '2026-12-12', status: '整改中', source: '现场巡检', desc: '安全阀本体完好，校验标识已过有效期，需重新校验并归档报告。' },
    { id: 'HZ-2026-117', title: 'VCM 精馏塔进料法兰轻微渗漏', level: '一般', area: 'VCM 工段', owner: '李强', due: '2026-12-10', status: '待整改', source: '班组排查', desc: '法兰密封面有轻微渗漏痕迹，建议择机紧固并更换垫片。' },
    { id: 'HZ-2026-116', title: '3# 聚合釜搅拌轴承温度偏高', level: '一般', area: '聚合工段', owner: '王海', due: '2026-12-15', status: '整改中', source: 'DCS 报警', desc: '轴承温度 78 ℃，超过 75 ℃ 控制上限，需检查润滑与对中。' },
    { id: 'HZ-2026-115', title: '烧碱蒸发器支架局部锈蚀', level: '一般', area: '烧碱工段', owner: '陈刚', due: '2026-12-20', status: '待整改', source: '专项检查', desc: '支架底部防腐层脱落，建议除锈后涂刷防腐涂料。' },
    { id: 'HZ-2026-114', title: '1# 锅炉水位计排污阀泄漏', level: '较大', area: '动力工段', owner: '刘洋', due: '2026-12-08', status: '已闭环', source: '现场巡检', desc: '已完成阀门更换与试压，验收合格。' },
    { id: 'HZ-2026-113', title: '罐区泡沫消防液浓度不足', level: '重大', area: '安全环保部', owner: '赵敏', due: '2026-12-18', status: '整改中', source: '消防专项检查', desc: '取样检测浓度低于设计要求，需更换泡沫液并复核消防系统。' },
    { id: 'HZ-2026-112', title: '氯气管线警示标识脱落', level: '一般', area: '烧碱工段', owner: '陈刚', due: '2026-12-22', status: '已闭环', source: '现场巡检', desc: '已重新制作并粘贴警示标识。' }
  ],

  equipment: [
    { id: 'EQ-001', name: '离子膜电解槽', unit: '烧碱', model: 'ZB-Ⅱ 型', status: '运行', integrity: 98.5, lastOverhaul: '2026-09-15', nextOverhaul: '2027-03-15', manager: '张建国' },
    { id: 'EQ-002', name: '蒸发浓缩器', unit: '烧碱', model: '三效降膜', status: '运行', integrity: 96.2, lastOverhaul: '2026-08-20', nextOverhaul: '2027-02-20', manager: '张建国' },
    { id: 'EQ-003', name: 'VCM 合成塔', unit: 'VCM', model: '列管式', status: '运行', integrity: 97.8, lastOverhaul: '2026-10-05', nextOverhaul: '2027-04-05', manager: '李强' },
    { id: 'EQ-004', name: 'VCM 精馏塔', unit: 'VCM', model: '筛板塔', status: '运行', integrity: 95.4, lastOverhaul: '2026-07-12', nextOverhaul: '2027-01-12', manager: '李强' },
    { id: 'EQ-005', name: '聚合釜 A', unit: '聚合', model: '48 m³', status: '运行', integrity: 99.1, lastOverhaul: '2026-11-02', nextOverhaul: '2027-05-02', manager: '王海' },
    { id: 'EQ-006', name: '聚合釜 B', unit: '聚合', model: '48 m³', status: '备用', integrity: 98.7, lastOverhaul: '2026-10-18', nextOverhaul: '2027-04-18', manager: '王海' },
    { id: 'EQ-007', name: '乙炔发生器', unit: '乙炔', model: '湿式', status: '运行', integrity: 96.8, lastOverhaul: '2026-09-28', nextOverhaul: '2027-03-28', manager: '张伟' },
    { id: 'EQ-008', name: '电石破碎机', unit: '乙炔', model: '颚式', status: '运行', integrity: 94.5, lastOverhaul: '2026-06-30', nextOverhaul: '2026-12-30', manager: '张伟' },
    { id: 'EQ-009', name: '1# 锅炉', unit: '动力', model: '130 t/h', status: '运行', integrity: 97.2, lastOverhaul: '2026-11-15', nextOverhaul: '2027-05-15', manager: '刘洋' },
    { id: 'EQ-010', name: '循环水泵组', unit: '动力', model: '离心式', status: '运行', integrity: 98.0, lastOverhaul: '2026-10-22', nextOverhaul: '2027-04-22', manager: '刘洋' }
  ],

  maintenance: [
    { id: 'MT-001', name: '离子膜电解槽膜组件更换', type: '设备改造', unit: '烧碱', owner: '张建国', start: '2026-12-15', end: '2026-12-28', budget: 280, progress: 35, status: '进行中' },
    { id: 'MT-002', name: 'VCM 合成塔催化剂更换', type: '计划检修', unit: 'VCM', owner: '李强', start: '2026-12-20', end: '2026-12-25', budget: 120, progress: 0, status: '待启动' },
    { id: 'MT-003', name: '聚合釜冷却系统扩容', type: '设备改造', unit: '聚合', owner: '王海', start: '2026-12-10', end: '2027-01-10', budget: 360, progress: 60, status: '进行中' },
    { id: 'MT-004', name: '乙炔发生器自动排渣改造', type: '设备改造', unit: '乙炔', owner: '张伟', start: '2027-01-05', end: '2027-01-25', budget: 85, progress: 12, status: '方案评审' },
    { id: 'MT-005', name: '动力站循环水管道更新', type: '计划检修', unit: '动力', owner: '刘洋', start: '2026-12-18', end: '2026-12-30', budget: 95, progress: 0, status: '待启动' }
  ],

  projects: [
    { id: 'PRJ-001', name: '离子膜电解槽节能改造', type: '技术改造', owner: '张建国', unit: '烧碱', progress: 35, status: '进行中', budget: 280, spent: 96, due: '2027-01-15', desc: '更换高选择性离子膜，降低槽电压与直流电耗。' },
    { id: 'PRJ-002', name: '聚合工序 DCS 控制优化', type: '工艺改进', owner: '王海', unit: '聚合', progress: 62, status: '进行中', budget: 120, spent: 74, due: '2026-12-28', desc: '优化聚合釜温控与加料逻辑，提升转化率稳定性。' },
    { id: 'PRJ-003', name: '高型号 PVC 树脂研发', type: '项目研发', owner: '周慧', unit: '聚合', progress: 24, status: '进行中', budget: 500, spent: 118, due: '2027-06-30', desc: '开展 SG-3 / SG-5 高型号树脂小试与中试。' },
    { id: 'PRJ-004', name: 'VCM 尾气回收工艺研究', type: '项目研发', owner: '李强', unit: 'VCM', progress: 18, status: '进行中', budget: 220, spent: 40, due: '2027-03-31', desc: '尾气中氯乙烯回收与尾气焚烧协同工艺研究。' },
    { id: 'PRJ-005', name: '厂区北侧管廊零星土建', type: '零星土建', owner: '陈刚', unit: '公用工程', progress: 78, status: '进行中', budget: 65, spent: 51, due: '2026-12-20', desc: '管廊基础修复、排水沟改造及地面硬化。' },
    { id: 'PRJ-006', name: '乙炔渣浆综合利用', type: '工艺改进', owner: '张伟', unit: '乙炔', progress: 100, status: '已完成', budget: 150, spent: 143, due: '2026-11-30', desc: '渣浆脱水后作建材原料，实现资源化利用。' },
    { id: 'PRJ-007', name: '动力站余热回收', type: '技术改造', owner: '刘洋', unit: '动力', progress: 8, status: '方案阶段', budget: 310, spent: 22, due: '2027-04-30', desc: '锅炉排烟余热回收用于盐水预热。' }
  ],

  costs: {
    units: ['万元'],
    labels: ['7月', '8月', '9月', '10月', '11月', '12月'],
    total: [6730, 6880, 7020, 6950, 6810, 6720],
    unitCost: [1128, 1142, 1165, 1152, 1131, 1116],
    breakdown: [
      { name: '原材料', value: 48, color: '#0e7490' },
      { name: '电力', value: 27, color: '#2563eb' },
      { name: '蒸汽', value: 12, color: '#7c3aed' },
      { name: '人工', value: 7, color: '#d9822b' },
      { name: '折旧', value: 4, color: '#0f9d8a' },
      { name: '其他', value: 2, color: '#9aa5b4' }
    ],
    byUnit: [
      { name: '烧碱', value: 2680 },
      { name: 'VCM', value: 1820 },
      { name: '聚合', value: 1210 },
      { name: '乙炔', value: 640 },
      { name: '动力', value: 370 }
    ]
  },

  alerts: [
    { level: 'danger', title: '聚合釜搅拌轴承温度超限', desc: '3# 釜 78 ℃，控制上限 75 ℃，已切备用釜', time: '08:12', unit: '聚合' },
    { level: 'warning', title: '乙炔电石单耗接近控制线', desc: '连续 3 日高于 3.05 t/t，控制上限 3.10', time: '07:45', unit: '乙炔' },
    { level: 'warning', title: '烧碱槽电压同比上升 1.8%', desc: '结合膜组件更换计划跟踪处理', time: '07:30', unit: '烧碱' },
    { level: 'info', title: 'VCM 精馏法兰渗漏待整改', desc: '整改截止 12-10，责任人李强', time: '昨日', unit: 'VCM' }
  ],

  todos: [
    { id: 'T1', title: '完成 VCM 精馏塔法兰渗漏整改验收', due: '12-10', done: false },
    { id: 'T2', title: '归档乙炔发生器安全阀校验报告', due: '12-12', done: false },
    { id: 'T3', title: '确认离子膜组件到货与验收计划', due: '12-15', done: false },
    { id: 'T4', title: '组织罐区泡沫消防液更换', due: '12-18', done: false },
    { id: 'T5', title: '聚合釜冷却系统改造中期检查', due: '12-20', done: false }
  ]
};
