/* 北方屏障工作平台 — 应用逻辑（无外部依赖，数据本地持久化） */
(function () {
  'use strict';

  const STORAGE_KEY = 'northBarrierWorkbench_v1';

  const I = {
    shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    dashboard: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
    factory: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21V9l6 3V9l6 3V9l6 3v9z"/><path d="M7 17h2M11 17h2M15 17h2"/></svg>',
    chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6"/><rect x="12" y="8" width="3" height="10"/><rect x="17" y="5" width="3" height="13"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4-4m-4 4-4-4"/><path d="M4 19h16"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 4 4L19 6"/></svg>',
    alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4m0 4h.01"/><path d="M10.3 3.9 2 18a2 2 0 0 0 1.7 3h16.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/></svg>',
    flask: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"/><path d="M7 15h10"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4 14h7l-1 8 9-12h-7z"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3M4.9 4.9l2.1 2.1m10 10 2.1 2.1M19.1 4.9 17 7M7 17l-2.1 2.1"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></svg>',
    coin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M14.5 9.5a2.5 2.5 0 0 0-2.5-1.5c-1.4 0-2.5.8-2.5 2s1.1 2 2.5 2 2.5.8 2.5 2-1.1 2-2.5 2a2.5 2.5 0 0 1-2.5-1.5M12 6v12"/></svg>'
  };

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function esc(v) { return String(v === undefined || v === null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
  function num(v, d) { return Number(v || 0).toLocaleString('zh-CN', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }

  let state;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    state = raw ? JSON.parse(raw) : clone(SEED_DATA);
    if (!state || !state.units || !state.hazards) state = clone(SEED_DATA);
  } catch (e) { state = clone(SEED_DATA); }

  function save() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式下忽略 */ } }

  const ui = { view: 'dashboard', unit: 'caustic', safetyTab: 'hazards', projectTab: 'projects', hazardFilter: '全部', projectFilter: '全部' };
  let searchTerm = '';
  const initialHash = (window.location.hash || '').replace('#', '');
  if (['dashboard', 'production', 'safety', 'project'].indexOf(initialHash) >= 0) ui.view = initialHash;

  /* ---------- 通用组件 ---------- */

  function badge(text, kind) { return '<span class="badge badge-' + kind + '">' + esc(text) + '</span>'; }
  function statusKind(s) {
    if (['正常', '运行', '已闭环', '已完成'].indexOf(s) >= 0) return 'success';
    if (['整改中', '进行中'].indexOf(s) >= 0) return 'info';
    if (['待整改', '待启动', '方案阶段', '备用'].indexOf(s) >= 0) return 'warning';
    return 'default';
  }
  function levelKind(s) { return s === '重大' ? 'danger' : s === '较大' ? 'warning' : 'info'; }
  function statusBadge(s) { return badge(s, statusKind(s)); }

  function kpi(label, value, unit, foot, color, icon, trendClass) {
    return '<div class="kpi-card" style="--kc:' + color + '"><div class="kpi-label">' + I[icon] + esc(label) + '</div>' +
      '<div class="kpi-value">' + value + '<span class="kpi-unit">' + esc(unit) + '</span></div>' +
      '<div class="kpi-foot ' + (trendClass || '') + '">' + foot + '</div></div>';
  }

  function panel(title, sub, body, right, tight) {
    return '<section class="panel"><div class="panel-head"><div><h3 class="panel-title">' + title + '</h3>' +
      (sub ? '<p class="panel-sub">' + sub + '</p>' : '') + '</div>' + (right || '') + '</div>' +
      '<div class="panel-body' + (tight ? ' tight' : '') + '">' + body + '</div></section>';
  }

  function progressBar(pct, color) {
    const p = Math.max(0, Math.min(100, Number(pct) || 0));
    return '<div class="progress"><div class="progress-fill" style="width:' + p + '%;background:' + (color || 'var(--primary)') + '"></div></div>';
  }

  function paramStatus(p) {
    if (p.low !== null && p.value < p.low) return 'danger';
    if (p.value > p.high) return 'danger';
    const span = p.low === null ? p.high : (p.high - p.low);
    if (!span) return 'success';
    if (p.low !== null && (p.value - p.low) / span < 0.2) return 'warning';
    if ((p.high - p.value) / span < 0.2) return 'warning';
    return 'success';
  }

  /* ---------- 轻量图表（纯 SVG） ---------- */

  function lineChart(labels, series, opt) {
    opt = opt || {};
    const W = 760, H = 250, pl = 56, pr = 16, pt = 16, pb = 34;
    const vals = series.reduce((a, s) => a.concat(s.data), []);
    let min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    const span = max - min || 1;
    min = Math.max(0, Math.floor((min - span * 0.25) / 10) * 10);
    max = Math.ceil((max + span * 0.25) / 10) * 10;
    const sx = i => pl + (W - pl - pr) * (labels.length === 1 ? 0.5 : i / (labels.length - 1));
    const sy = v => pt + (H - pt - pb) * (1 - (v - min) / (max - min));
    let grid = '';
    for (let i = 0; i <= 4; i++) {
      const y = pt + (H - pt - pb) * i / 4;
      const val = max - (max - min) * i / 4;
      grid += '<line x1="' + pl + '" y1="' + y + '" x2="' + (W - pr) + '" y2="' + y + '" stroke="#e9edf2" stroke-width="1"/>' +
        '<text x="' + (pl - 9) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#8a94a6">' + Math.round(val) + '</text>';
    }
    labels.forEach((lb, i) => {
      grid += '<text x="' + sx(i) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#8a94a6">' + esc(lb) + '</text>';
    });
    let paths = '';
    series.forEach((s, si) => {
      const pts = s.data.map((v, i) => sx(i).toFixed(1) + ',' + sy(v).toFixed(1)).join(' ');
      if (si === 0 && opt.area !== false) {
        paths += '<polygon points="' + sx(0).toFixed(1) + ',' + (H - pb) + ' ' + pts + ' ' + sx(s.data.length - 1).toFixed(1) + ',' + (H - pb) + '" fill="url(#areaGrad)" opacity=".22"/>';
      }
      paths += '<polyline points="' + pts + '" fill="none" stroke="' + s.color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
      s.data.forEach((v, i) => { paths += '<circle cx="' + sx(i) + '" cy="' + sy(v) + '" r="3.2" fill="#fff" stroke="' + s.color + '" stroke-width="2"/>'; });
    });
    return '<div class="chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img">' +
      '<defs><linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + series[0].color + '"/><stop offset="1" stop-color="#ffffff"/></linearGradient></defs>' +
      grid + paths + '</svg></div>' + legend(series);
  }

  function barChart(labels, values, color, suffix) {
    const W = 760, H = 240, pl = 56, pr = 16, pt = 18, pb = 34;
    const max = Math.max.apply(null, values) * 1.16 || 1;
    let out = '';
    for (let i = 0; i <= 4; i++) {
      const y = pt + (H - pt - pb) * i / 4;
      out += '<line x1="' + pl + '" y1="' + y + '" x2="' + (W - pr) + '" y2="' + y + '" stroke="#e9edf2"/>' +
        '<text x="' + (pl - 9) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#8a94a6">' + Math.round(max - max * i / 4) + '</text>';
    }
    const step = (W - pl - pr) / labels.length;
    labels.forEach((lb, i) => {
      const h = (H - pt - pb) * values[i] / max;
      const x = pl + step * i + step * 0.24;
      const y = H - pb - h;
      out += '<rect x="' + x + '" y="' + y + '" width="' + step * 0.52 + '" height="' + h + '" rx="4" fill="' + color + '" opacity=".88"/>' +
        '<text x="' + (x + step * 0.26) + '" y="' + (y - 6) + '" text-anchor="middle" font-size="11" fill="#4b5563">' + values[i] + '</text>' +
        '<text x="' + (pl + step * i + step / 2) + '" y="' + (H - 10) + '" text-anchor="middle" font-size="11" fill="#8a94a6">' + esc(lb) + '</text>';
    });
    return '<div class="chart-wrap"><svg viewBox="0 0 ' + W + ' ' + H + '" role="img">' + out + '</svg></div>' +
      (suffix ? '<p style="text-align:center;font-size:11px;color:var(--muted);margin:6px 0 0">单位：' + esc(suffix) + '</p>' : '');
  }

  function donutChart(items) {
    const size = 220, c = size / 2, r = 74, circ = 2 * Math.PI * r;
    let acc = 0, circles = '';
    items.forEach(it => {
      const len = circ * it.value / 100;
      circles += '<circle cx="' + c + '" cy="' + c + '" r="' + r + '" fill="none" stroke="' + it.color + '" stroke-width="22" ' +
        'stroke-dasharray="' + Math.max(0, len - 2) + ' ' + (circ - len + 2) + '" stroke-dashoffset="' + (-acc) + '" transform="rotate(-90 ' + c + ' ' + c + ')"/>';
      acc += len;
    });
    return '<svg class="donut-svg" viewBox="0 0 ' + size + ' ' + size + '" role="img">' + circles +
      '<text x="' + c + '" y="' + (c - 4) + '" text-anchor="middle" font-size="22" font-weight="700" fill="#1f2937">100%</text>' +
      '<text x="' + c + '" y="' + (c + 16) + '" text-anchor="middle" font-size="11" fill="#8a94a6">成本构成</text></svg>';
  }

  function legend(series) {
    return '<div class="chart-legend">' + series.map(s => '<span class="legend-item"><i class="legend-swatch" style="background:' + s.color + '"></i>' + esc(s.name) + '</span>').join('') + '</div>';
  }

  /* ---------- 侧栏 / 顶栏 ---------- */

  const NAV = [
    { id: 'dashboard', label: '工作台总览', icon: 'dashboard' },
    { id: 'production', label: '生产工艺管理', icon: 'factory' },
    { id: 'safety', label: '安全与设备', icon: 'shield' },
    { id: 'project', label: '项目与成本', icon: 'chart' }
  ];

  function renderSidebar() {
    const open = state.hazards.filter(h => h.status !== '已闭环').length;
    return '<div class="brand"><div class="brand-mark">' + I.shield + '</div><div>' +
      '<div class="brand-name">' + esc(state.brand.name) + '</div><div class="brand-sub">' + esc(state.brand.subtitle) + '</div></div></div>' +
      '<nav class="nav"><div class="nav-label">工作模块</div>' +
      NAV.map(n => '<button class="nav-item ' + (ui.view === n.id ? 'active' : '') + '" data-nav="' + n.id + '">' + I[n.icon] +
        '<span>' + n.label + '</span>' + (n.id === 'safety' && open ? '<span class="nav-badge">' + open + '</span>' : '') + '</button>').join('') +
      '</nav><div class="sidebar-foot"><div class="plant">' + esc(state.brand.plant) +
      '<small>' + esc(state.brand.location) + ' · ' + esc(state.brand.version) + '</small></div>' +
      '<button class="reset-btn" data-action="reset">恢复示例数据</button></div>';
  }

  function renderTopbar() {
    const names = { dashboard: '工作台总览', production: '生产工艺管理', safety: '安全与设备', project: '项目与成本' };
    const d = new Date();
    const dateStr = d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日';
    return '<div class="crumb">' + esc(state.brand.name) + '<span class="sep">/</span><strong>' + names[ui.view] + '</strong>' +
      '<span class="sep">/</span><span>' + dateStr + '</span></div>' +
      '<div class="top-right"><div class="search-box">' + I.search +
      '<input id="global-search" type="text" placeholder="检索编号、名称、责任人…" value="' + esc(searchTerm) + '"></div>' +
      '<button class="icon-btn" data-action="show-alerts" title="预警提醒">' + I.bell + '<span class="dot"></span></button>' +
      '<div class="user-chip"><div class="avatar">' + esc(state.owner.name.charAt(0)) + '</div><div>' +
      '<div class="u-name">' + esc(state.owner.name) + '</div><div class="u-role">' + esc(state.owner.role) + '</div></div></div></div>';
  }

  /* ---------- 1. 工作台总览 ---------- */

  function viewDashboard() {
    const openHazards = state.hazards.filter(h => h.status !== '已闭环');
    const major = openHazards.filter(h => h.level === '重大' || h.level === '较大').length;
    const integrity = state.equipment.reduce((a, e) => a + e.integrity, 0) / state.equipment.length;
    const activeProjects = state.projects.filter(p => p.status === '进行中' || p.status === '方案阶段');
    const s = state.production.series;
    const last = arr => arr[arr.length - 1];
    const cost = state.costs.total[state.costs.total.length - 1];
    const prevCost = state.costs.total[state.costs.total.length - 2];
    const costDelta = ((cost - prevCost) / prevCost * 100).toFixed(1);

    const kpis = [
      kpi('烧碱日产量', num(last(s[0].data)), 't', '较前日 +1.2%　·　负荷 92%', '#0e7490', 'flask', 'good'),
      kpi('VCM 日产量', num(last(s[1].data)), 't', '较前日 +2.3%　·　负荷 88%', '#2563eb', 'layers', 'good'),
      kpi('本月总成本', num(cost), '万元', '环比 ' + costDelta + '%（下降为优）', '#7c3aed', 'coin', 'good'),
      kpi('待整改隐患', openHazards.length, '项', '其中较大及以上 ' + major + ' 项', '#d9822b', 'alert', ''),
      kpi('设备完好率', integrity.toFixed(1), '%', state.equipment.length + ' 台套在册设备', '#0f9d8a', 'gear', 'good'),
      kpi('在建 / 推进项目', activeProjects.length, '项', '含技改、研发与零星土建', '#d13b3b', 'chart', '')
    ].join('');

    const unitRows = state.units.map(u =>
      '<div class="unit-status-row"><div class="unit-status-left"><div class="unit-icon" style="width:34px;height:34px;flex:0 0 34px">' + I.factory + '</div>' +
      '<div><div class="unit-status-name">' + esc(u.name) + '</div><div class="unit-status-sub">' + esc(u.code) + ' · ' + esc(u.manager) + '</div></div></div>' +
      '<div class="unit-status-right"><span>负荷 ' + u.load + '%</span>' + statusBadge(u.status === 'normal' ? '正常' : '关注') + '</div></div>').join('');

    const alertItems = state.alerts.map(a => {
      const color = a.level === 'danger' ? 'var(--danger)' : a.level === 'warning' ? 'var(--warning)' : 'var(--info)';
      const bg = a.level === 'danger' ? 'var(--danger-bg)' : a.level === 'warning' ? 'var(--warning-bg)' : 'var(--info-bg)';
      return '<div class="alert-item"><div class="alert-icon" style="background:' + bg + ';color:' + color + '">' + I.alert + '</div>' +
        '<div><div class="alert-title">' + esc(a.title) + '</div><div class="alert-desc">' + esc(a.desc) + '</div></div>' +
        '<div class="alert-time">' + esc(a.time) + '</div></div>';
    }).join('');

    const todoItems = state.todos.map(t =>
      '<div class="todo-item ' + (t.done ? 'done' : '') + '"><button class="todo-check ' + (t.done ? 'done' : '') + '" data-action="toggle-todo" data-id="' + t.id + '">' + (t.done ? I.check : '') + '</button>' +
      '<div><div class="todo-title" style="font-size:13px;font-weight:600">' + esc(t.title) + '</div><div class="todo-date">截止 ' + esc(t.due) + '</div></div></div>').join('');

    const costLegend = state.costs.breakdown.map(b =>
      '<span class="legend-item"><i class="legend-swatch" style="background:' + b.color + '"></i>' + esc(b.name) + ' ' + b.value + '%</span>').join('');

    const projRows = activeProjects.slice().sort((a, b) => b.progress - a.progress).map(p =>
      '<div style="padding:9px 0;border-bottom:1px dashed var(--border)"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px">' +
      '<span style="font-size:13px;font-weight:600">' + esc(p.name) + '</span><span style="font-size:11px;color:var(--muted);white-space:nowrap">' + esc(p.owner) + ' · ' + esc(p.due) + '</span></div>' +
      progressBar(p.progress) + '<div style="text-align:right;font-size:11px;color:var(--muted);margin-top:3px">' + p.progress + '%</div></div>').join('');

    return '<div class="page-head"><div><h2 class="page-title">工作台总览</h2>' +
      '<p class="page-desc">烧碱 · VCM · 聚合 · 乙炔 · 动力　五大装置生产运营一屏掌握</p></div>' +
      '<div class="page-actions"><button class="btn" data-action="export" data-export="hazards">' + I.download + '隐患台账</button>' +
      '<button class="btn btn-primary" data-nav="production">' + I.factory + '进入生产管理</button></div></div>' +
      '<div class="kpi-grid">' + kpis + '</div>' +
      '<div class="grid grid-32 mt18">' +
      panel('主要产品产量趋势', '近 7 日 · 烧碱 / VCM / PVC', lineChart(state.production.labels, state.production.series)) +
      panel('装置运行状态', '实时负荷与值班负责人', unitRows, '', true) + '</div>' +
      '<div class="grid grid-2 mt18">' +
      panel('实时预警', '工艺波动与待处理事项', alertItems, '', true) +
      panel('近期待办', '按截止时间排列', todoItems, '', true) + '</div>' +
      '<div class="grid grid-2 mt18">' +
      panel('本月成本结构', '原材料、能源与制造费用占比',
        '<div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap"><div style="width:220px;flex:0 0 220px">' + donutChart(state.costs.breakdown) + '</div>' +
        '<div style="display:flex;flex-direction:column;gap:10px">' + costLegend + '</div></div>') +
      panel('项目推进概览', '按进度排序 · 前 5 项', projRows, '', true) + '</div>';
  }

  /* ---------- 2. 生产工艺管理 ---------- */

  function getUnitTrend(id) {
    if (id === 'acetylene') return { name: '乙炔产量 (t)', data: [598, 606, 602, 614, 610, 604, 618], color: '#d9822b' };
    if (id === 'power') return { name: '蒸汽产量 (t/d)', data: [2940, 2980, 2960, 3020, 3000, 2980, 3080], color: '#0f9d8a' };
    const idx = { caustic: 0, vcm: 1, polymer: 2 }[id];
    const s = state.production.series[idx];
    return { name: s.name, data: s.data, color: s.color };
  }

  function paramCard(p) {
    const st = paramStatus(p);
    const color = st === 'danger' ? 'var(--danger)' : st === 'warning' ? 'var(--warning)' : 'var(--primary)';
    const pct = p.low === null ? Math.min(100, p.value / p.high * 100) : Math.max(0, Math.min(100, (p.value - p.low) / (p.high - p.low) * 100));
    const delta = p.trend > 0 ? '+' + p.trend : p.trend < 0 ? String(p.trend) : '0';
    return '<div class="param-card"><div class="param-name"><span>' + esc(p.name) + '</span>' +
      badge(st === 'danger' ? '超限' : st === 'warning' ? '临界' : '正常', st === 'danger' ? 'danger' : st === 'warning' ? 'warning' : 'success') + '</div>' +
      '<div class="param-value" style="color:' + color + '">' + p.value + '<small>' + esc(p.unit) + '</small></div>' +
      '<div class="param-bar"><div class="param-fill" style="width:' + pct.toFixed(1) + '%;background:' + color + '"></div></div>' +
      '<div class="param-foot"><span>' + esc(p.note) + '</span><span class="' + (p.trend > 0 ? 'delta-up' : p.trend < 0 ? 'delta-down' : '') + '">较上周 ' + delta + '</span></div></div>';
  }

  function viewProduction() {
    const u = state.units.filter(x => x.id === ui.unit)[0] || state.units[0];
    const reports = state.reports[u.id] || [];
    const trend = getUnitTrend(u.id);
    const counts = { success: 0, warning: 0, danger: 0 };
    u.params.forEach(p => counts[paramStatus(p)]++);
    const outUnit = u.id === 'power' ? 't/d' : 't';

    const reportRows = reports.map(r =>
      '<tr class="filter-row"><td>' + esc(r.date) + '</td><td class="num">' + num(r.output) + ' ' + outUnit + '</td>' +
      '<td class="num">' + r.rate + '%</td><td class="num">' + (r.energy ? num(r.energy) + ' kWh/t' : '—') + '</td>' +
      '<td>' + (r.anomaly === '无' ? '<span style="color:var(--muted)">无</span>' : '<span style="color:var(--danger)">' + esc(r.anomaly) + '</span>') + '</td></tr>').join('');

    const anomalies = reports.filter(r => r.anomaly !== '无');
    const anomalyList = anomalies.length ? anomalies.map(r =>
      '<div class="alert-item"><div class="alert-icon" style="background:var(--warning-bg);color:var(--warning)">' + I.alert + '</div>' +
      '<div><div class="alert-title">' + esc(r.anomaly) + '</div><div class="alert-desc">' + esc(r.date) + ' · ' + esc(u.name) + ' · 责任人 ' + esc(u.manager) + '</div></div></div>').join('')
      : '<div class="empty">近期无工艺异常记录</div>';

    const compliance =
      '<div class="stat-line"><span>监控参数总数</span><span>' + u.params.length + ' 项</span></div>' +
      '<div class="stat-line"><span>运行正常</span><span style="color:var(--success)">' + counts.success + ' 项</span></div>' +
      '<div class="stat-line"><span>临界预警</span><span style="color:var(--warning)">' + counts.warning + ' 项</span></div>' +
      '<div class="stat-line"><span>超限报警</span><span style="color:var(--danger)">' + counts.danger + ' 项</span></div>' +
      '<div class="stat-line"><span>工艺纪律执行率</span><span>99.2%</span></div>' +
      '<div class="stat-line"><span>仪表最近校准</span><span>2026-12-01</span></div>';

    return '<div class="page-head"><div><h2 class="page-title">生产工艺管理</h2>' +
      '<p class="page-desc">五大装置关键工艺参数、生产日报与异常闭环跟踪</p></div>' +
      '<div class="page-actions"><button class="btn" data-action="export" data-export="reports">' + I.download + '导出日报</button>' +
      '<button class="btn btn-primary" data-action="add-report">' + I.plus + '填报日报</button></div></div>' +
      '<div class="unit-tabs">' + state.units.map(x => '<button class="tab-btn ' + (x.id === ui.unit ? 'active' : '') + '" data-unit="' + x.id + '">' + esc(x.name) + '</button>').join('') + '</div>' +
      '<div class="unit-head"><div class="unit-meta"><div class="unit-icon">' + I.factory + '</div><div>' +
      '<div class="unit-name">' + esc(u.name) + '　' + statusBadge(u.status === 'normal' ? '运行正常' : '重点关注') + '</div>' +
      '<div class="unit-detail">' + esc(u.code) + ' · ' + esc(u.product) + ' · ' + esc(u.capacity) + ' · 负责人 ' + esc(u.manager) + '</div></div></div>' +
      '<div class="load-chip"><div class="load-value">' + u.load + '%</div><div class="load-label">当前生产负荷</div></div></div>' +
      '<div style="display:flex;gap:10px;align-items:flex-start;padding:12px 16px;margin-bottom:16px;border-radius:10px;background:' +
      (u.status === 'normal' ? 'var(--primary-light)' : 'var(--warning-bg)') + ';color:' + (u.status === 'normal' ? 'var(--primary-dark)' : '#8a5b08') + ';font-size:13px">' +
      I.alert + '<span>' + esc(u.note) + '</span></div>' +
      panel('关键工艺参数', '绿色为正常 · 黄色为临界 · 红色为超限', '<div class="param-grid">' + u.params.map(paramCard).join('') + '</div>') +
      '<div class="grid grid-2 mt18">' +
      panel('近 7 日产量趋势', '数据来源：生产日报', lineChart(state.production.labels, [trend])) +
      panel('参数合规性', '本装置实时监控统计', compliance, '', true) + '</div>' +
      '<div class="panel mt18"><div class="panel-head"><div><h3 class="panel-title">生产日报</h3><p class="panel-sub">' + esc(u.name) + ' · 最近 5 日</p></div>' +
      '<button class="btn btn-sm" data-action="export" data-export="reports">' + I.download + '导出</button></div>' +
      '<div class="table-wrap"><table><thead><tr><th>日期</th><th class="num">产量</th><th class="num">合格率</th><th class="num">综合能耗</th><th>异常记录</th></tr></thead>' +
      '<tbody>' + reportRows + '</tbody></table></div></div>' +
      '<div class="panel mt18"><div class="panel-head"><div><h3 class="panel-title">工艺异常记录</h3><p class="panel-sub">由日报异常项自动归集</p></div></div>' +
      '<div class="panel-body tight">' + anomalyList + '</div></div>';
  }

  /* ---------- 3. 安全与设备 ---------- */

  function filterBar(chips, group, hint) {
    return '<div class="filter-bar">' + chips.map(c =>
      '<button class="filter-chip ' + (c.active ? 'active' : '') + '" data-' + group + '="' + esc(c.value) + '">' + esc(c.value) + '</button>').join('') +
      '<span class="filter-hint" id="filter-hint">' + (hint || '') + '</span></div>';
  }

  function viewSafety() {
    let body = '';
    if (ui.safetyTab === 'hazards') {
      const shown = state.hazards.filter(h => ui.hazardFilter === '全部' || h.status === ui.hazardFilter);
      const chips = ['全部', '待整改', '整改中', '已闭环'].map(v => ({ value: v, active: ui.hazardFilter === v }));
      const rows = shown.map(h =>
        '<tr class="filter-row"><td class="cell-strong">' + esc(h.id) + '</td><td>' + esc(h.title) + '<div class="cell-sub">' + esc(h.desc) + '</div></td>' +
        '<td>' + badge(h.level, levelKind(h.level)) + '</td><td>' + esc(h.area) + '</td><td>' + esc(h.owner) + '</td><td>' + esc(h.due) + '</td>' +
        '<td>' + statusBadge(h.status) + '</td><td><div class="row-actions">' +
        '<button class="btn-link" data-action="hazard-detail" data-id="' + h.id + '">详情</button>' +
        (h.status !== '已闭环' ? '<button class="btn-link" data-action="advance-hazard" data-id="' + h.id + '">推进</button>' : '') +
        '</div></td></tr>').join('');
      body = filterBar(chips, 'hazard-filter') +
        '<div class="table-wrap"><table><thead><tr><th>编号</th><th>隐患描述</th><th>等级</th><th>区域</th><th>责任人</th><th>截止日期</th><th>状态</th><th>操作</th></tr></thead>' +
        '<tbody>' + (rows || '<tr><td colspan="8" class="empty">无符合条件的记录</td></tr>') + '</tbody></table></div>';
    } else if (ui.safetyTab === 'equipment') {
      const rows = state.equipment.map(e =>
        '<tr class="filter-row"><td class="cell-strong">' + esc(e.id) + '</td><td>' + esc(e.name) + '<div class="cell-sub">' + esc(e.model) + '</div></td>' +
        '<td>' + esc(e.unit) + '</td><td>' + statusBadge(e.status) + '</td>' +
        '<td><div class="progress-cell">' + progressBar(e.integrity, e.integrity < 96 ? 'var(--warning)' : 'var(--primary)') + '<span>' + e.integrity + '%</span></div></td>' +
        '<td>' + esc(e.lastOverhaul) + '</td><td>' + esc(e.nextOverhaul) + '</td><td>' + esc(e.manager) + '</td></tr>').join('');
      body = '<div class="filter-bar"><span style="font-size:12px;color:var(--muted)">共 ' + state.equipment.length + ' 台套在册设备 · 完好率低于 96% 的设备已标记</span>' +
        '<span class="filter-hint" id="filter-hint"></span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>设备编号</th><th>设备名称</th><th>装置</th><th>状态</th><th>完好率</th><th>上次检修</th><th>计划检修</th><th>负责人</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>';
    } else {
      const rows = state.maintenance.map(m =>
        '<tr class="filter-row"><td class="cell-strong">' + esc(m.id) + '</td><td>' + esc(m.name) + '</td><td>' + esc(m.type) + '</td><td>' + esc(m.unit) + '</td>' +
        '<td>' + esc(m.owner) + '</td><td>' + esc(m.start) + ' ~ ' + esc(m.end) + '</td><td class="num">' + m.budget + ' 万元</td>' +
        '<td><div class="progress-cell">' + progressBar(m.progress) + '<span>' + m.progress + '%</span></div></td><td>' + statusBadge(m.status) + '</td></tr>').join('');
      body = '<div class="filter-bar"><span style="font-size:12px;color:var(--muted)">设备改造与计划检修统一台账</span>' +
        '<span class="filter-hint" id="filter-hint"></span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>编号</th><th>项目 / 检修内容</th><th>类型</th><th>装置</th><th>负责人</th><th>计划周期</th><th class="num">预算</th><th>进度</th><th>状态</th></tr></thead>' +
        '<tbody>' + rows + '</tbody></table></div>';
    }

    const tabs = [{ id: 'hazards', label: '隐患排查' }, { id: 'equipment', label: '设备台账' }, { id: 'maintenance', label: '改造检修' }];
    const actions = ui.safetyTab === 'hazards'
      ? '<button class="btn" data-action="export" data-export="hazards">' + I.download + '导出台账</button><button class="btn btn-primary" data-action="add-hazard">' + I.plus + '新增隐患</button>'
      : ui.safetyTab === 'maintenance'
        ? '<button class="btn" data-action="export" data-export="maintenance">' + I.download + '导出计划</button><button class="btn btn-primary" data-action="add-maintenance">' + I.plus + '新增计划</button>'
        : '<button class="btn" data-action="export" data-export="equipment">' + I.download + '导出台账</button>';

    return '<div class="page-head"><div><h2 class="page-title">安全与设备</h2>' +
      '<p class="page-desc">隐患排查闭环、设备台账与设备改造 / 检修全过程跟踪</p></div>' +
      '<div class="page-actions">' + actions + '</div></div>' +
      '<div class="sub-tabs">' + tabs.map(t => '<button class="tab-btn ' + (ui.safetyTab === t.id ? 'active' : '') + '" data-safety-tab="' + t.id + '">' + t.label + '</button>').join('') + '</div>' +
      '<section class="panel"><div class="panel-body tight">' + body + '</div></section>';
  }

  /* ---------- 4. 项目与成本 ---------- */

  function viewProject() {
    let body = '';
    if (ui.projectTab === 'projects') {
      const shown = state.projects.filter(p => ui.projectFilter === '全部' || p.type === ui.projectFilter);
      const types = ['全部', '技术改造', '工艺改进', '项目研发', '零星土建'];
      body = filterBar(types.map(v => ({ value: v, active: ui.projectFilter === v })), 'project-filter') +
        '<div class="grid grid-3">' + shown.map(p =>
          '<article class="panel filter-row" style="padding:18px"><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">' +
          badge(p.type, p.type === '项目研发' ? 'info' : p.type === '零星土建' ? 'warning' : 'success') + statusBadge(p.status) + '</div>' +
          '<h4 style="margin:0 0 6px;font-size:15px">' + esc(p.name) + '</h4>' +
          '<p style="margin:0 0 14px;font-size:12px;color:var(--muted);min-height:36px">' + esc(p.desc) + '</p>' +
          '<div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-2);margin-bottom:6px"><span>进度</span><span>' + p.progress + '%</span></div>' +
          progressBar(p.progress) +
          '<div class="stat-line" style="margin-top:12px"><span>负责人 / 装置</span><span>' + esc(p.owner) + ' · ' + esc(p.unit) + '</span></div>' +
          '<div class="stat-line"><span>计划完成</span><span>' + esc(p.due) + '</span></div>' +
          '<div class="stat-line"><span>预算 / 已支出</span><span>' + p.budget + ' / ' + p.spent + ' 万元</span></div>' +
          '<div style="margin-top:12px;text-align:right"><button class="btn-link" data-action="advance-project" data-id="' + p.id + '">更新进度 +10%</button></div>' +
          '</article>').join('') + '</div>';
    } else {
      const c = state.costs;
      const diff = c.total[c.total.length - 1] - c.total[c.total.length - 2];
      const stats =
        '<div class="stat-line"><span>本月总成本</span><span>' + c.total[c.total.length - 1] + ' 万元</span></div>' +
        '<div class="stat-line"><span>环比变化</span><span style="color:' + (diff < 0 ? 'var(--success)' : 'var(--danger)') + '">' + (diff < 0 ? '下降 ' : '上升 ') + Math.abs(diff) + ' 万元</span></div>' +
        '<div class="stat-line"><span>单位成本</span><span>' + c.unitCost[c.unitCost.length - 1] + ' 元/t</span></div>' +
        '<div class="stat-line"><span>预算执行率</span><span>96.8%</span></div>' +
        '<div class="stat-line"><span>原材料占比</span><span>48%</span></div>' +
        '<div class="stat-line"><span>能源占比</span><span>39%</span></div>';
      const unitBars = c.byUnit.map(u =>
        '<div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:5px"><span>' + esc(u.name) + '</span><span>' + num(u.value) + ' 万元</span></div>' +
        progressBar(u.value / c.byUnit[0].value * 100) + '</div>').join('');
      body = '<div class="grid grid-2">' +
        panel('月度总成本趋势', '近 6 个月 · 单位：万元', barChart(c.labels, c.total, '#0e7490', '万元')) +
        panel('单位成本趋势', '近 6 个月 · 单位：元/t', lineChart(c.labels, [{ name: '单位成本 (元/t)', data: c.unitCost, color: '#d9822b' }])) +
        '</div><div class="grid grid-2 mt18">' +
        panel('成本构成', '本月成本费用结构',
          '<div style="display:flex;align-items:center;gap:24px;flex-wrap:wrap"><div style="width:220px;flex:0 0 220px">' + donutChart(c.breakdown) + '</div>' +
          '<div style="display:flex;flex-direction:column;gap:10px">' + c.breakdown.map(b => '<span class="legend-item"><i class="legend-swatch" style="background:' + b.color + '"></i>' + esc(b.name) + ' ' + b.value + '%</span>').join('') + '</div></div>') +
        panel('关键成本指标', '本月运行情况', stats, '', true) + '</div>' +
        '<div class="grid grid-2 mt18">' +
        panel('各装置成本分布', '按发生部门归集', unitBars) +
        panel('降本增效跟踪', '重点措施与效果',
          '<div class="stat-line"><span>离子膜电解槽节能改造</span><span style="color:var(--success)">预计 -186 万元/年</span></div>' +
          '<div class="stat-line"><span>乙炔渣浆综合利用</span><span style="color:var(--success)">预计 -92 万元/年</span></div>' +
          '<div class="stat-line"><span>聚合 DCS 控制优化</span><span style="color:var(--success)">预计 -64 万元/年</span></div>' +
          '<div class="stat-line"><span>动力站余热回收</span><span>评估中</span></div>' +
          '<div class="stat-line"><span>累计降本（年化）</span><span>342 万元</span></div>', '', true) + '</div>';
    }
    const tabs = [{ id: 'projects', label: '项目跟踪' }, { id: 'cost', label: '成本分析' }];
    const actions = ui.projectTab === 'projects'
      ? '<button class="btn" data-action="export" data-export="projects">' + I.download + '导出项目</button><button class="btn btn-primary" data-action="add-project">' + I.plus + '新增项目</button>'
      : '<button class="btn" data-action="export" data-export="cost">' + I.download + '导出成本数据</button>';

    return '<div class="page-head"><div><h2 class="page-title">项目与成本</h2>' +
      '<p class="page-desc">技术改造、工艺改进、项目研发、零星土建与成本指标一体化跟踪</p></div>' +
      '<div class="page-actions">' + actions + '</div></div>' +
      '<div class="sub-tabs">' + tabs.map(t => '<button class="tab-btn ' + (ui.projectTab === t.id ? 'active' : '') + '" data-project-tab="' + t.id + '">' + t.label + '</button>').join('') + '</div>' +
      body;
  }

  /* ---------- 弹窗与提示 ---------- */

  const modalRoot = document.getElementById('modal-root');

  function closeModal() { modalRoot.innerHTML = ''; }

  function bindModal(submit) {
    const overlay = modalRoot.querySelector('.modal-overlay');
    if (!overlay) return;
    const modal = overlay.querySelector('.modal');
    overlay.addEventListener('click', closeModal);
    modal.addEventListener('click', e => e.stopPropagation());
    modal.querySelectorAll('[data-action="close-modal"]').forEach(b => b.addEventListener('click', closeModal));
    const form = modal.querySelector('#modal-form');
    if (form && submit) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        const vals = {};
        new FormData(this).forEach((v, k) => { vals[k] = v; });
        const err = submit(vals);
        if (err) { modal.querySelector('.form-error').textContent = err; return; }
        closeModal(); save(); render(); toast('保存成功');
      });
    }
    const first = modal.querySelector('input,select,textarea');
    if (first) first.focus();
  }

  function openForm(title, fields, submit) {
    const body = '<div class="form-grid">' + fields.map(f => {
      let control;
      if (f.type === 'select') {
        control = '<select name="' + f.name + '">' + f.options.map(o => '<option value="' + esc(o) + '" ' + (f.value === o ? 'selected' : '') + '>' + esc(o) + '</option>').join('') + '</select>';
      } else if (f.type === 'textarea') {
        control = '<textarea name="' + f.name + '" placeholder="' + esc(f.placeholder || '') + '">' + esc(f.value || '') + '</textarea>';
      } else {
        control = '<input type="' + (f.type || 'text') + '" name="' + f.name + '" value="' + esc(f.value || '') + '" placeholder="' + esc(f.placeholder || '') + '" ' + (f.required ? 'required' : '') + '>';
      }
      return '<div class="form-group ' + (f.full ? 'full' : '') + '"><label>' + esc(f.label) + (f.required ? ' <span class="req">*</span>' : '') + '</label>' + control + '</div>';
    }).join('') + '</div>';
    modalRoot.innerHTML = '<div class="modal-overlay"><div class="modal">' +
      '<div class="modal-head"><span>' + esc(title) + '</span><button class="modal-close" type="button" data-action="close-modal">×</button></div>' +
      '<form id="modal-form"><div class="modal-body">' + body + '<div class="form-error"></div></div>' +
      '<div class="modal-foot"><button type="button" class="btn" data-action="close-modal">取消</button><button type="submit" class="btn btn-primary">保存</button></div></form></div></div>';
    bindModal(submit);
  }

  function openInfo(title, rows) {
    modalRoot.innerHTML = '<div class="modal-overlay"><div class="modal">' +
      '<div class="modal-head"><span>' + esc(title) + '</span><button class="modal-close" type="button" data-action="close-modal">×</button></div>' +
      '<div class="modal-body">' + rows.map(r => '<div class="stat-line"><span style="color:var(--muted)">' + esc(r[0]) + '</span><span style="max-width:65%;text-align:right">' + esc(r[1]) + '</span></div>').join('') + '</div>' +
      '<div class="modal-foot"><button type="button" class="btn" data-action="close-modal">关闭</button></div></div></div>';
    bindModal(null);
  }

  function toast(msg) {
    const root = document.getElementById('toast-root');
    const d = document.createElement('div');
    d.className = 'toast'; d.textContent = msg; root.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; d.style.transition = 'opacity .3s'; setTimeout(() => d.remove(), 320); }, 2600);
  }

  /* ---------- 表单动作 ---------- */

  function formHazard() {
    openForm('新增安全隐患', [
      { name: 'title', label: '隐患描述', required: true, full: true, placeholder: '例如：精馏塔进料法兰轻微渗漏' },
      { name: 'level', label: '隐患等级', type: 'select', options: ['一般', '较大', '重大'], value: '一般' },
      { name: 'area', label: '所属区域', type: 'select', options: ['烧碱工段', 'VCM工段', '聚合工段', '乙炔工段', '动力工段', '安全环保部', '公用工程'] },
      { name: 'owner', label: '责任人', required: true, placeholder: '姓名' },
      { name: 'due', label: '整改截止', type: 'date', required: true, value: '2026-12-20' },
      { name: 'status', label: '当前状态', type: 'select', options: ['待整改', '整改中', '已闭环'], value: '待整改' },
      { name: 'source', label: '发现来源', type: 'select', options: ['现场巡检', '班组排查', 'DCS 报警', '专项检查', '其他'] },
      { name: 'desc', label: '具体情况与整改措施', type: 'textarea', full: true }
    ], v => {
      if (!v.title.trim() || !v.owner.trim()) return '请填写隐患描述与责任人';
      const n = 119 + state.hazards.length;
      state.hazards.unshift({ id: 'HZ-2026-' + String(n).padStart(3, '0'), title: v.title.trim(), level: v.level, area: v.area, owner: v.owner.trim(), due: v.due, status: v.status, source: v.source, desc: v.desc || '—' });
      ui.hazardFilter = '全部';
    });
  }

  function formProject() {
    openForm('新增项目', [
      { name: 'name', label: '项目名称', required: true, full: true, placeholder: '例如：烧碱蒸发工序节能改造' },
      { name: 'type', label: '项目类型', type: 'select', options: ['技术改造', '工艺改进', '项目研发', '零星土建'] },
      { name: 'unit', label: '归属装置', type: 'select', options: ['烧碱', 'VCM', '聚合', '乙炔', '动力', '公用工程'] },
      { name: 'owner', label: '项目负责人', required: true },
      { name: 'due', label: '计划完成日期', type: 'date', required: true, value: '2027-03-31' },
      { name: 'status', label: '当前状态', type: 'select', options: ['方案阶段', '进行中', '已完成'], value: '方案阶段' },
      { name: 'budget', label: '预算（万元）', type: 'number', required: true, value: '100' },
      { name: 'spent', label: '已支出（万元）', type: 'number', value: '0' },
      { name: 'desc', label: '项目简介', type: 'textarea', full: true }
    ], v => {
      if (!v.name.trim() || !v.owner.trim()) return '请填写项目名称与负责人';
      const n = 8 + state.projects.length;
      state.projects.unshift({ id: 'PRJ-' + String(n).padStart(3, '0'), name: v.name.trim(), type: v.type, unit: v.unit, owner: v.owner.trim(), due: v.due, status: v.status, budget: Number(v.budget), spent: Number(v.spent), progress: v.status === '已完成' ? 100 : 0, desc: v.desc || '—' });
      ui.projectFilter = '全部';
    });
  }

  function formMaintenance() {
    openForm('新增改造 / 检修计划', [
      { name: 'name', label: '项目内容', required: true, full: true },
      { name: 'type', label: '类型', type: 'select', options: ['设备改造', '计划检修'] },
      { name: 'unit', label: '装置', type: 'select', options: ['烧碱', 'VCM', '聚合', '乙炔', '动力'] },
      { name: 'owner', label: '负责人', required: true },
      { name: 'start', label: '开始日期', type: 'date', required: true, value: '2026-12-20' },
      { name: 'end', label: '结束日期', type: 'date', required: true, value: '2026-12-31' },
      { name: 'budget', label: '预算（万元）', type: 'number', required: true, value: '50' },
      { name: 'status', label: '状态', type: 'select', options: ['待启动', '方案评审', '进行中'], value: '待启动' }
    ], v => {
      if (!v.name.trim() || !v.owner.trim()) return '请填写项目内容与负责人';
      const n = 6 + state.maintenance.length;
      state.maintenance.unshift({ id: 'MT-' + String(n).padStart(3, '0'), name: v.name.trim(), type: v.type, unit: v.unit, owner: v.owner.trim(), start: v.start, end: v.end, budget: Number(v.budget), progress: 0, status: v.status });
    });
  }

  function formReport() {
    const u = state.units.filter(x => x.id === ui.unit)[0];
    openForm('填报生产日报 · ' + u.name, [
      { name: 'date', label: '日期', type: 'date', required: true, value: '2026-12-09' },
      { name: 'output', label: '产量（' + (u.id === 'power' ? 't/d' : 't') + '）', type: 'number', required: true, value: '0' },
      { name: 'rate', label: '合格率（%）', type: 'number', required: true, value: '99.5' },
      { name: 'energy', label: '综合能耗（kWh/t）', type: 'number', value: '0' },
      { name: 'anomaly', label: '异常记录', type: 'textarea', full: true, placeholder: '无异常请填写“无”' }
    ], v => {
      if (!v.date || v.output === '') return '请填写日期与产量';
      state.reports[ui.unit].unshift({ date: v.date, output: Number(v.output), rate: Number(v.rate), energy: Number(v.energy), anomaly: v.anomaly || '无' });
    });
  }

  /* ---------- 导出 ---------- */

  function exportData(kind) {
    let headers = [], rows = [], filename = 'export.csv';
    if (kind === 'hazards') {
      headers = ['编号', '隐患描述', '等级', '区域', '责任人', '截止日期', '状态', '发现来源', '具体情况'];
      rows = state.hazards.map(h => [h.id, h.title, h.level, h.area, h.owner, h.due, h.status, h.source, h.desc]);
      filename = '安全隐患台账.csv';
    } else if (kind === 'equipment') {
      headers = ['设备编号', '设备名称', '型号', '装置', '状态', '完好率(%)', '上次检修', '计划检修', '负责人'];
      rows = state.equipment.map(e => [e.id, e.name, e.model, e.unit, e.status, e.integrity, e.lastOverhaul, e.nextOverhaul, e.manager]);
      filename = '设备台账.csv';
    } else if (kind === 'maintenance') {
      headers = ['编号', '内容', '类型', '装置', '负责人', '开始', '结束', '预算(万元)', '进度(%)', '状态'];
      rows = state.maintenance.map(m => [m.id, m.name, m.type, m.unit, m.owner, m.start, m.end, m.budget, m.progress, m.status]);
      filename = '改造检修计划.csv';
    } else if (kind === 'projects') {
      headers = ['编号', '项目名称', '类型', '装置', '负责人', '状态', '进度(%)', '预算(万元)', '已支出(万元)', '计划完成'];
      rows = state.projects.map(p => [p.id, p.name, p.type, p.unit, p.owner, p.status, p.progress, p.budget, p.spent, p.due]);
      filename = '项目台账.csv';
    } else if (kind === 'reports') {
      headers = ['日期', '装置', '产量', '合格率(%)', '综合能耗(kWh/t)', '异常记录'];
      rows = state.reports[ui.unit].map(r => [r.date, ui.unit, r.output, r.rate, r.energy, r.anomaly]);
      filename = '生产日报_' + ui.unit + '.csv';
    } else if (kind === 'cost') {
      headers = ['月份', '总成本(万元)', '单位成本(元/t)'];
      rows = state.costs.labels.map((l, i) => [l, state.costs.total[i], state.costs.unitCost[i]]);
      filename = '成本数据.csv';
    }
    const csv = [headers].concat(rows).map(r => r.map(v => '"' + String(v === undefined || v === null ? '' : v).replace(/"/g, '""').replace(/\r?\n/g, ' ') + '"').join(',')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('已导出 ' + filename);
  }

  /* ---------- 筛选 ---------- */

  function filterRows(q) {
    document.querySelectorAll('#content .filter-row').forEach(el => {
      el.classList.toggle('hidden', q ? el.textContent.toLowerCase().indexOf(q.toLowerCase()) < 0 : false);
    });
    const hint = document.getElementById('filter-hint');
    if (hint && q) hint.textContent = '匹配 ' + document.querySelectorAll('#content .filter-row:not(.hidden)').length + ' 条';
    const box = document.getElementById('global-search');
    if (box && box.value !== searchTerm) box.value = searchTerm;
  }

  /* ---------- 渲染与事件 ---------- */

  const VIEWS = { dashboard: viewDashboard, production: viewProduction, safety: viewSafety, project: viewProject };

  function render() {
    document.getElementById('sidebar').innerHTML = renderSidebar();
    document.getElementById('topbar').innerHTML = renderTopbar();
    document.getElementById('content').innerHTML = VIEWS[ui.view]();
    if (searchTerm) filterRows(searchTerm);
  }

  document.addEventListener('click', function (e) {
    const nav = e.target.closest('[data-nav]');
    if (nav) { ui.view = nav.dataset.nav; searchTerm = ''; window.location.hash = ui.view; render(); window.scrollTo(0, 0); return; }
    const unit = e.target.closest('[data-unit]');
    if (unit) { ui.unit = unit.dataset.unit; render(); return; }
    const st = e.target.closest('[data-safety-tab]');
    if (st) { ui.safetyTab = st.dataset.safetyTab; render(); return; }
    const pt = e.target.closest('[data-project-tab]');
    if (pt) { ui.projectTab = pt.dataset.projectTab; render(); return; }
    const hf = e.target.closest('[data-hazard-filter]');
    if (hf) { ui.hazardFilter = hf.dataset.hazardFilter; render(); return; }
    const pf = e.target.closest('[data-project-filter]');
    if (pf) { ui.projectFilter = pf.dataset.projectFilter; render(); return; }

    const a = e.target.closest('[data-action]');
    if (!a) return;
    const act = a.dataset.action, id = a.dataset.id;
    if (act === 'close-modal') { closeModal(); return; }
    if (act === 'reset') {
      if (window.confirm('确定恢复示例数据吗？当前录入的数据将被覆盖。')) {
        state = clone(SEED_DATA); save(); render(); toast('已恢复示例数据');
      }
      return;
    }
    if (act === 'show-alerts') { ui.view = 'dashboard'; searchTerm = ''; window.location.hash = 'dashboard'; render(); window.scrollTo(0, 0); return; }
    if (act === 'add-hazard') { formHazard(); return; }
    if (act === 'add-project') { formProject(); return; }
    if (act === 'add-maintenance') { formMaintenance(); return; }
    if (act === 'add-report') { formReport(); return; }
    if (act === 'export') { exportData(a.dataset.export); return; }
    if (act === 'toggle-todo') {
      const t = state.todos.filter(x => x.id === id)[0];
      if (t) { t.done = !t.done; save(); render(); }
      return;
    }
    if (act === 'advance-hazard') {
      const h = state.hazards.filter(x => x.id === id)[0];
      if (h) {
        h.status = h.status === '待整改' ? '整改中' : h.status === '整改中' ? '已闭环' : h.status;
        save(); render(); toast(h.id + ' 状态已更新为「' + h.status + '」');
      }
      return;
    }
    if (act === 'hazard-detail') {
      const h = state.hazards.filter(x => x.id === id)[0];
      if (h) openInfo('隐患详情 · ' + h.id, [
        ['编号', h.id], ['隐患描述', h.title], ['隐患等级', h.level], ['所属区域', h.area],
        ['责任人', h.owner], ['发现来源', h.source], ['截止日期', h.due], ['当前状态', h.status], ['具体情况', h.desc]
      ]);
      return;
    }
    if (act === 'advance-project') {
      const p = state.projects.filter(x => x.id === id)[0];
      if (p) {
        p.progress = Math.min(100, p.progress + 10);
        if (p.progress === 100) p.status = '已完成';
        else if (p.status === '方案阶段') p.status = '进行中';
        save(); render(); toast(p.name + ' 进度更新为 ' + p.progress + '%');
      }
    }
  });

  document.addEventListener('input', function (e) {
    if (e.target.id === 'global-search') { searchTerm = e.target.value.trim(); filterRows(searchTerm); }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  render();
})();
