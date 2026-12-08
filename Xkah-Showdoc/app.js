/* XKAH 产品研发文档中心 · H5 前端 */
(() => {
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ls = { get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const fmt = (iso) => { if (!iso) return ''; const d = new Date(iso); const s = (Date.now() - d) / 1000;
  if (s < 60) return '刚刚'; if (s < 3600) return Math.floor(s / 60) + ' 分钟前'; if (s < 86400) return Math.floor(s / 3600) + ' 小时前';
  if (s < 86400 * 7) return Math.floor(s / 86400) + ' 天前'; return d.toLocaleDateString('zh-CN'); };
const STATUS = { todo: '未开始', draft: '编写中', approved: '已定稿' };
const stLabel = (s) => `<span class="row-flex" style="gap:6px"><i class="dot st-${s}"></i>${STATUS[s] || s}</span>`;
const ROLE_CLS = { 产品: 'prod', 研发: 'rd', 设计: 'ui', 测试: 'qa' };
const roleChip = (r) => r ? `<span class="chip ${ROLE_CLS[r] || 'rd'}">${r}</span>` : '';
const FLOW_T = { npd: '硬件', app: '软件' };
const isFlow = (t) => !!FLOW_T[t];
const md = (s) => DOMPurify.sanitize(marked.parse(s || '', { gfm: true }), { ADD_TAGS: ['details', 'summary'] });
const SEARCH_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
const MARK = '<svg class="x" viewBox="116 93 657 724"><polygon fill="currentColor" points="116,93 232,93 528,455 232,817 116,817 413,455"/><polygon fill="currentColor" points="528,455 656,300 773,300 646,455 773,610 656,610"/></svg>';

// GitHub Pages 只能托管静态文件；演示版使用浏览器本地数据，正式版仍由 server.js 提供 API。
const DEMO_MODE = true;
const demoNow = new Date().toISOString();
const DEMO_PROJECT = { id: 1, name: 'XKAH Pro 2 · 硬件新品开发', desc: '下一代智能硬件产品研发协作空间', template: 'npd', stage: 'DVT', docDone: 7, docTotal: 10, updatedAt: demoNow };
const DEMO_CATALOGS = [
  { id: 1, parentId: 0, name: '01 · 概念与立项', sort: 1 },
  { id: 2, parentId: 0, name: '02 · 设计开发', sort: 2 },
  { id: 3, parentId: 0, name: '03 · EVT 工程验证', sort: 3 },
  { id: 4, parentId: 0, name: '04 · DVT 设计验证', sort: 4 },
  { id: 5, parentId: 0, name: '05 · 量产准备', sort: 5 },
];
const DEMO_PAGES = [
  { id: 101, catalogId: 1, title: '产品立项书', status: 'approved', updatedAt: demoNow, updatedBy: '王磊', content: '# 产品立项书\n\n## 项目目标\n打造 XKAH 下一代智能硬件产品，提升佩戴体验与研发交付效率。\n\n## 核心指标\n- 续航：≥ 7 天\n- 防护等级：IPX7\n- 首批量产：10,000 台\n\n> 这是 GitHub Pages 演示版，内容保存在浏览器本地。', node: { role: '产品', owner: '王磊' }, path: '01 · 概念与立项', historyCount: 2 },
  { id: 102, catalogId: 1, title: '用户需求与场景分析', status: 'approved', updatedAt: demoNow, updatedBy: '林晓', content: '# 用户需求与场景分析\n\n聚焦通勤、运动和差旅三类高频场景，围绕便携、可靠和易用展开设计。', node: { role: '产品', owner: '林晓' }, path: '01 · 概念与立项', historyCount: 1 },
  { id: 103, catalogId: 2, title: '工业设计评审记录', status: 'approved', updatedAt: demoNow, updatedBy: '陈一', content: '# 工业设计评审记录\n\n- 外观方向：通过\n- 握持体验：通过\n- CMF 样板：待 DVT 复核', node: { role: '设计', owner: '陈一' }, path: '02 · 设计开发', historyCount: 3 },
  { id: 104, catalogId: 2, title: '结构与硬件方案', status: 'approved', updatedAt: demoNow, updatedBy: '赵工', content: '# 结构与硬件方案\n\n主板、结构件与电池包已完成方案冻结。', node: { role: '研发', owner: '赵工' }, path: '02 · 设计开发', historyCount: 2 },
  { id: 105, catalogId: 3, title: 'EVT 测试报告', status: 'approved', updatedAt: demoNow, updatedBy: '周凯', content: '# EVT 测试报告\n\nEVT 样机完成核心功能验证，遗留 2 项低风险问题进入 DVT 跟踪。\n\n| 项目 | 结果 |\n|---|---|\n| 续航 | 通过 |\n| 防水 | 通过 |\n| 跌落 | 通过 |', node: { role: '测试', owner: '周凯' }, path: '03 · EVT 工程验证', historyCount: 4 },
  { id: 106, catalogId: 4, title: 'DVT 问题清单', status: 'draft', updatedAt: demoNow, updatedBy: '周凯', content: '# DVT 问题清单\n\n| 编号 | 问题 | 负责人 | 状态 |\n|---|---|---|---|\n| DVT-001 | 按键回弹偏软 | 结构组 | 编写中 |\n| DVT-002 | 充电动画优化 | 软件组 | 编写中 |', node: { role: '测试', owner: '周凯' }, path: '04 · DVT 设计验证', historyCount: 1 },
  { id: 107, catalogId: 4, title: '量产风险评估', status: 'todo', updatedAt: demoNow, updatedBy: '—', content: '# 量产风险评估\n\n待 DVT 收尾后补充。', node: { role: '产品', owner: '王磊' }, path: '04 · DVT 设计验证', historyCount: 0 },
  { id: 108, catalogId: 5, title: '量产导入清单', status: 'todo', updatedAt: demoNow, updatedBy: '—', content: '# 量产导入清单\n\n待项目进入量产准备阶段后启用。', node: { role: '研发', owner: '赵工' }, path: '05 · 量产准备', historyCount: 0 },
];
const demoTree = () => ({ project: DEMO_PROJECT, catalogs: DEMO_CATALOGS, pages: DEMO_PAGES });
const demoFlow = () => ({ templateName: '硬件新品开发', current: 'dvt', gateRule: '阶段评审通过后，项目才能进入下一阶段。', stages: [
  { id: 'concept', en: 'CONCEPT', name: '概念与立项', goal: '明确产品目标、用户需求与立项边界。', done: 2, total: 2, docs: DEMO_PAGES.filter((p) => p.catalogId === 1).map((page) => ({ page, role: page.node.role, owner: page.node.owner })) },
  { id: 'design', en: 'DESIGN', name: '设计开发', goal: '完成工业设计、结构和硬件方案冻结。', done: 2, total: 2, docs: DEMO_PAGES.filter((p) => p.catalogId === 2).map((page) => ({ page, role: page.node.role, owner: page.node.owner, gate: true })) },
  { id: 'evt', en: 'EVT', name: '工程验证', goal: '验证工程样机和核心功能。', done: 1, total: 1, docs: DEMO_PAGES.filter((p) => p.catalogId === 3).map((page) => ({ page, role: page.node.role, owner: page.node.owner })) },
  { id: 'dvt', en: 'DVT', name: '设计验证', goal: '收敛量产前问题并完成可靠性验证。', done: 0, total: 2, docs: DEMO_PAGES.filter((p) => p.catalogId === 4).map((page) => ({ page, role: page.node.role, owner: page.node.owner, gate: true })) },
  { id: 'mass', en: 'MASS', name: '量产准备', goal: '完成供应链、品质与量产导入。', done: 0, total: 2, docs: DEMO_PAGES.filter((p) => p.catalogId === 5).map((page) => ({ page, role: page.node.role, owner: page.node.owner })) },
] });
const demoApi = async (method, path, body) => {
  if (path === '/login') return { token: 'demo-token', user: { id: 1, name: '演示访客', username: 'demo', role: 'admin' } };
  if (path === '/projects') return [DEMO_PROJECT];
  if (path === '/activity') return DEMO_PAGES.slice(0, 5).map((p) => ({ by: p.updatedBy, action: '更新了', title: p.title, projectId: 1, pageId: p.id, at: p.updatedAt }));
  if (/^\/projects\/\d+\/tree$/.test(path)) return demoTree();
  if (/^\/projects\/\d+\/flow$/.test(path)) return demoFlow();
  if (/^\/pages\/\d+$/.test(path) && method === 'GET') return DEMO_PAGES.find((p) => p.id === Number(path.split('/').pop())) || DEMO_PAGES[0];
  if (/^\/pages\/\d+\/history$/.test(path)) return [];
  if (path.startsWith('/search')) return DEMO_PAGES.filter((p) => (p.title + p.content).toLowerCase().includes(new URLSearchParams(path.split('?')[1]).get('q').toLowerCase())).map((p) => ({ ...p, projectId: 1, projectName: DEMO_PROJECT.name, snippet: p.content.slice(0, 80) }));
  if (path === '/me') return { token: 'demo-token', user: { id: 1, name: '演示访客', username: 'demo', role: 'admin' } };
  if (path === '/meta') return { templates: [] };
  if (path === '/users') return [{ id: 1, name: '演示访客', username: 'demo', dept: '产品', role: 'admin' }];
  if (path === '/settings') return { wecom: { webhook: '', events: {} }, siteUrl: location.href, eventTypes: {} };
  if (path.startsWith('/templates/render')) return { content: '# 演示模板\n\n请在正式版服务端中插入完整模板。' };
  return { id: Date.now() };
};
const S = { token: DEMO_MODE ? 'demo-token' : ls.get('xk_token', ''), user: DEMO_MODE ? { id: 1, name: '演示访客', username: 'demo', role: 'admin' } : ls.get('xk_user', null), meta: null, tree: null, treePid: 0, renderedTree: null, treeScroll: {} };

async function api(method, path, body, raw) {
  if (DEMO_MODE) return demoApi(method, path, body);
  const opt = { method, headers: { Authorization: 'Bearer ' + S.token } };
  if (raw) opt.body = raw; else if (body !== undefined) { opt.headers['Content-Type'] = 'application/json'; opt.body = JSON.stringify(body); }
  const r = await fetch('/api' + path, opt);
  const j = await r.json().catch(() => ({}));
  if (r.status === 401 && path !== '/login') { logout(true); throw new Error('请重新登录'); }
  if (!r.ok) { const e = new Error(j.error || '请求失败'); e.status = r.status; throw e; }
  return j;
}
function toast(msg, isErr) {
  const t = document.createElement('div'); t.className = 'toast' + (isErr ? ' err' : ''); t.textContent = msg;
  document.body.appendChild(t); setTimeout(() => t.remove(), isErr ? 3800 : 2000);
}
const fail = (e) => toast(e.message || String(e), true);
function modal(title, html, { ok = '确定', cancel = '取消', danger = false, onOk } = {}) {
  return new Promise((resolve) => {
    const bg = document.createElement('div'); bg.className = 'modal-bg';
    bg.innerHTML = `<div class="modal"><h3>${esc(title)}</h3><div class="bd">${html}</div><div class="ft">
      ${cancel ? `<button class="btn" data-x>${cancel}</button>` : ''}${ok ? `<button class="btn ${danger ? 'danger' : 'pri'}" data-ok>${ok}</button>` : ''}</div></div>`;
    document.body.appendChild(bg);
    const close = (v) => { bg.remove(); resolve(v); };
    bg.addEventListener('click', (e) => { if (e.target === bg) close(null); });
    $('[data-x]', bg)?.addEventListener('click', () => close(null));
    $('[data-ok]', bg)?.addEventListener('click', async () => { try { const v = onOk ? await onOk(bg) : true; if (v !== false) close(v); } catch (e) { fail(e); } });
    const first = $('input:not([type=radio]),textarea', bg); if (first) setTimeout(() => first.focus(), 50);
    $$('input', bg).forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') $('[data-ok]', bg)?.click(); }));
  });
}
const confirmBox = (msg, ok = '确定', danger = true) => modal('请确认', `<p style="margin:0 0 8px">${msg}</p>`, { ok, danger });
const ask = (title, label, val = '') => modal(title, `<div class="field"><label>${esc(label)}</label><input class="input" id="pv" value="${esc(val)}"></div>`,
  { onOk: (bg) => { const v = $('#pv', bg).value.trim(); if (!v) { toast('不能为空', true); return false; } return v; } });
async function copy(text) { try { await navigator.clipboard.writeText(text); toast('已复制'); } catch { modal('请手动复制', `<pre class="code">${esc(text)}</pre>`, { cancel: '' }); } }
function logout(silent) {
  if (!silent && S.token) fetch('/api/logout', { method: 'POST', headers: { Authorization: 'Bearer ' + S.token } });
  S.token = ''; S.user = null; ls.set('xk_token', ''); ls.set('xk_user', null); location.hash = '#/login';
}

// ------------------------------------------------------------------ 外壳
function shell(inner, crumb = '') {
  const u = S.user || {};
  $('#app').innerHTML = `
  <header class="top">
    <button class="iconbtn" id="menuBtn" aria-label="目录"><svg width="18" height="18" viewBox="0 0 24 24" stroke="#fff" stroke-width="2"><path d="M3 6h18M3 12h18M3 18h18"/></svg></button>
    <a class="logo" href="#/"><img src="./logo-white.svg" alt="XKAH"><span>产品研发文档</span></a>
    <div class="crumb">${crumb}</div><div class="sp"></div>
    <form class="search" id="sform">${SEARCH_ICON}<input id="sq" placeholder="搜索文档" value="${esc(new URLSearchParams(location.hash.split('?')[1] || '').get('q') || '')}"></form>
    <div class="avatar" id="av" title="${esc(u.name)}">${esc((u.name || '?').slice(0, 1))}</div>
  </header>${inner}`;
  $('#sform').onsubmit = (e) => { e.preventDefault(); const q = $('#sq').value.trim(); if (q) location.hash = '#/search?q=' + encodeURIComponent(q); };
  $('#av').onclick = (e) => {
    e.stopPropagation(); const old = $('.menu'); if (old) return old.remove();
    const m = document.createElement('div'); m.className = 'menu';
    m.innerHTML = `<div class="who">${esc(u.name)} · ${u.role === 'admin' ? '管理员' : '成员'}</div>
      <a href="#/">首页</a><a href="#/settings">个人设置 / AI 接入</a>${u.role === 'admin' ? '<a href="#/users">成员管理</a><a href="#/admin">系统设置 · 企业微信</a>' : ''}<button id="lo">退出登录</button>`;
    document.body.appendChild(m); $('#lo', m).onclick = () => logout();
    setTimeout(() => document.addEventListener('click', () => m.remove(), { once: true }));
  };
  const mb = $('#menuBtn');
  if (!$('.side')) mb.style.display = 'none';
  mb.onclick = () => { $('.side')?.classList.toggle('open'); $('.mask')?.classList.toggle('open'); };
}
const closeSide = () => { $('.side')?.classList.remove('open'); $('.mask')?.classList.remove('open'); };

// ------------------------------------------------------------------ 登录
function viewLogin() {
  $('#app').innerHTML = `<div class="login">
    <div class="art"><img class="lg" src="./logo-white.svg" alt="XKAH">
      <div><h1>Product &amp;<br>R&amp;D Docs</h1><p>XKAH 产品研发文档中心</p></div>
      <div class="ft">XKAH · INTERNAL</div></div>
    <div class="pane"><form class="box" id="lf"><h2>登录</h2><p class="tag">使用管理员分配的账号</p>
      <div class="field"><label>用户名</label><input class="input" name="username" autocomplete="username" required></div>
      <div class="field"><label>密码</label><input class="input" name="password" type="password" autocomplete="current-password" required></div>
      <button class="btn pri block" style="padding:10px;margin-top:6px">登录</button></form></div></div>`;
  $('#lf').onsubmit = async (e) => {
    e.preventDefault(); const f = new FormData(e.target);
    try { const r = await api('POST', '/login', { username: f.get('username'), password: f.get('password') });
      S.token = r.token; S.user = r.user; ls.set('xk_token', r.token); ls.set('xk_user', r.user); location.hash = '#/'; } catch (er) { fail(er); }
  };
}

// ------------------------------------------------------------------ 首页
async function viewHome() {
  shell(`<div class="wrap" id="home"><div class="empty">加载中…</div></div>`);
  const [projects, acts] = await Promise.all([api('GET', '/projects'), api('GET', '/activity')]);
  const npd = projects.filter((p) => isFlow(p.template)), kb = projects.filter((p) => !isFlow(p.template));
  const card = (p) => {
    if (!isFlow(p.template)) return `<a class="card pcard kb" href="#/p/${p.id}">${MARK}<div class="eyebrow" style="color:var(--cyan)">Knowledge</div>
      <h3>${esc(p.name)}</h3><div class="d">${esc(p.desc)}</div><div class="small" style="color:#9a9a9a">${p.pageCount} 篇文档</div></a>`;
    const pct = p.docTotal ? Math.round((p.docDone / p.docTotal) * 100) : 0;
    return `<a class="card pcard" href="#/p/${p.id}">${MARK}<div class="eyebrow">${FLOW_T[p.template]} · ${esc(p.stage || '')}</div>
      <h3>${esc(p.name)}</h3><div class="d">${esc(p.desc)}</div><div class="bar"><i style="width:${pct}%"></i></div>
      <div class="row-flex small muted"><span>已定稿 ${p.docDone}/${p.docTotal}</span><span style="margin-left:auto">${fmt(p.updatedAt)}</span></div></a>`;
  };
  $('#home').innerHTML = `
    <div class="hero"><div><div class="eyebrow">Projects</div><h1 class="pt">项目</h1></div><button class="btn pri" id="np">＋ 新建项目</button></div>
    <div class="two"><div class="grid">${npd.map(card).join('')}${kb.map(card).join('')}</div>
      <aside class="card act"><div class="act-h">最近更新</div>${acts.length ? acts.slice(0, 12).map((a) => `<div class="it">
        <div class="avatar">${esc((a.by || '?').slice(0, 1))}</div>
        <div style="min-width:0"><b>${esc(a.by)}</b> <span class="muted">${esc(a.action)}</span> ${a.pageId ? `<a href="#/p/${a.projectId}/page/${a.pageId}">${esc(a.title)}</a>` : esc(a.title || '')}
        <div class="muted small">${fmt(a.at)}</div></div></div>`).join('') : `<div class="act-empty"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
        <b>还没有动态</b><span>新建、编辑或定稿文档后，会显示在这里</span></div>`}</aside></div>`;
  $('#np').onclick = newProject;
}
async function newProject() {
  const r = await modal('新建项目', `
    <div class="field"><label>项目名称</label><input class="input" id="pn" placeholder="如：XKAH Pro 2"></div>
    <div class="field"><label>一句话描述（选填）</label><input class="input" id="pd"></div>
    <div class="field"><label>类型</label>
      <label class="opt"><input type="radio" name="tp" value="npd" checked><span><b>硬件新品开发</b><span class="muted small">概念 → 设计开发 → EVT → DVT → 量产，28 份文档模板</span></span></label>
      <label class="opt"><input type="radio" name="tp" value="app"><span><b>软件开发（App）</b><span class="muted small">需求 → 设计 → 开发 → 测试 → 发布，含接口文档、UI 稿、蓝牙协议</span></span></label>
      <label class="opt"><input type="radio" name="tp" value="blank"><span><b>空白知识库</b><span class="muted small">自由建目录，适合技术沉淀、会议纪要</span></span></label></div>`,
  { ok: '创建', onOk: async (bg) => {
    const name = $('#pn', bg).value.trim(); if (!name) { toast('请填写项目名称', true); return false; }
    return api('POST', '/projects', { name, desc: $('#pd', bg).value.trim(), template: $('input[name=tp]:checked', bg).value });
  } });
  if (r) { toast('项目已创建'); location.hash = `#/p/${r.id}`; }
}

// ------------------------------------------------------------------ 项目框架
async function loadTree(pid, force) {
  if (force || S.treePid !== pid || !S.tree) { S.tree = await api('GET', `/projects/${pid}/tree`); S.treePid = pid; }
  return S.tree;
}
const byName = (a, b) => (a.sort - b.sort) || a.name.localeCompare(b.name, 'zh', { numeric: true });
const byPage = (a, b) => (a.sort - b.sort) || a.title.localeCompare(b.title, 'zh', { numeric: true });
function containsPage(t, cid, pageId) {
  const p = t.pages.find((x) => x.id === pageId); if (!p) return false;
  let c = t.catalogs.find((x) => x.id === p.catalogId);
  while (c) { if (c.id === cid) return true; c = t.catalogs.find((x) => x.id === c.parentId); }
  return false;
}
function catPath(t, cid) { const out = []; let c = t.catalogs.find((x) => x.id === cid); while (c) { out.unshift(c.name); c = t.catalogs.find((x) => x.id === c.parentId); } return out.join(' / '); }

function markActive(activePage, tab) {
  $$('.side-nav a').forEach((a) => a.classList.toggle('on', tab === 'flow'));
  $$('#tree .pg').forEach((a) => a.classList.toggle('on', Number(a.dataset.id) === activePage));
  const el = activePage && $(`#tree .pg[data-id="${activePage}"]`);
  if (!el) return;
  for (let c = el.closest('.cat'); c; c = c.parentElement.closest('.cat')) c.classList.remove('closed');
  const tr = $('#tree'), r = el.getBoundingClientRect(), tb = tr.getBoundingClientRect();
  if (r.top < tb.top || r.bottom > tb.bottom) el.scrollIntoView({ block: 'center' });
}
async function projectShell(pid, tab, activePage) {
  const t = await loadTree(pid);
  const ex = $('.proj');
  const same = ex && Number(ex.dataset.pid) === pid;
  if (same && S.renderedTree === t) {
    // 同一项目内切换：只更新选中状态，不重绘侧边栏（保持滚动位置）
    markActive(activePage, tab); closeSide(); window.scrollTo(0, 0);
    return t;
  }
  const keepScroll = same ? $('#tree').scrollTop : (S.treeScroll[pid] || 0);
  const pr = t.project;
  const open = ls.get('xk_open_' + pid, []);
  const renderCat = (parentId) => {
    const cats = t.catalogs.filter((c) => c.parentId === parentId).sort(byName);
    const pages = t.pages.filter((p) => p.catalogId === parentId).sort(byPage);
    return pages.map((p) => `<a class="pg ${p.id === activePage ? 'on' : ''}" data-id="${p.id}" href="#/p/${pid}/page/${p.id}"><i class="dot st-${p.status}"></i><span class="nm">${esc(p.title)}</span></a>`).join('') +
      cats.map((c) => `<div class="cat ${open.includes(c.id) || (activePage && containsPage(t, c.id, activePage)) ? '' : 'closed'}" data-cid="${c.id}">
        <div class="row"><span class="car">▼</span><span class="nm">${esc(c.name)}</span>
        <span class="acts"><button data-act="addpage" title="在此新建文档">＋</button><button data-act="ren" title="重命名">✎</button><button data-act="del" title="删除目录">✕</button></span></div>
        <div class="kids">${renderCat(c.id)}</div></div>`).join('');
  };
  shell(`<div class="proj" data-pid="${pid}"><aside class="side">
      <div class="side-head"><h2><span>${esc(pr.name)}</span><button class="iconbtn" id="pset" title="项目设置" style="color:var(--muted)">⋯</button></h2></div>
      <nav class="side-nav">${isFlow(pr.template) ? `<a href="#/p/${pid}" class="${tab === 'flow' ? 'on' : ''}">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/></svg>项目进度</a>` : ''}</nav>
      <div class="tree" id="tree">${renderCat(0) || '<div class="empty">暂无文档</div>'}</div>
      <div class="side-foot"><button class="btn sm" id="addp" style="flex:1">＋ 文档</button><button class="btn sm" id="addc" style="flex:1">＋ 目录</button></div>
    </aside><div class="mask"></div><main class="main" id="main"></main></div>`, `/ ${esc(pr.name)}`);
  S.renderedTree = t;
  const tree = $('#tree');
  tree.scrollTop = keepScroll;
  tree.addEventListener('scroll', () => { S.treeScroll[pid] = tree.scrollTop; }, { passive: true });
  markActive(activePage, tab);
  window.scrollTo(0, 0);
  $('.mask').onclick = closeSide;
  $('#addp').onclick = () => { location.hash = `#/p/${pid}/edit/new`; };
  $('#addc').onclick = () => addCatalog(pid, 0);
  $('#pset').onclick = () => projectSettings(pr);
  $('#tree').addEventListener('click', async (e) => {
    const row = e.target.closest('.row'); if (!row) { if (e.target.closest('.pg')) closeSide(); return; }
    const cat = row.parentElement; const cid = Number(cat.dataset.cid);
    const act = e.target.closest('button')?.dataset.act;
    if (act === 'addpage') return (location.hash = `#/p/${pid}/edit/new?cat=${cid}`);
    if (act === 'ren') { const c = t.catalogs.find((x) => x.id === cid); const v = await ask('重命名目录', '目录名称', c.name);
      if (v) { await api('PUT', '/catalogs/' + cid, { name: v }).catch(fail); await loadTree(pid, true); route(); } return; }
    if (act === 'del') { if (await confirmBox('删除这个目录？（目录需为空）', '删除')) { try { await api('DELETE', '/catalogs/' + cid); await loadTree(pid, true); route(); } catch (er) { fail(er); } } return; }
    cat.classList.toggle('closed');
    ls.set('xk_open_' + pid, $$('.cat:not(.closed)', $('#tree')).map((x) => Number(x.dataset.cid)));
  });
  return t;
}
async function addCatalog(pid, parentId) {
  const v = await ask('新建目录', '目录名称'); if (!v) return;
  try { await api('POST', '/catalogs', { projectId: pid, parentId, name: v }); await loadTree(pid, true); route(); } catch (e) { fail(e); }
}
async function projectSettings(pr) {
  const admin = S.user.role === 'admin';
  const r = await modal('项目设置', `
    <div class="field"><label>项目名称</label><input class="input" id="sn" value="${esc(pr.name)}"></div>
    <div class="field"><label>描述</label><input class="input" id="sd" value="${esc(pr.desc || '')}"></div>
    ${admin ? `<div class="field"><label>企业微信机器人（选填）</label><input class="input" id="sw" value="${esc(pr.wecomWebhook || '')}" placeholder="留空 = 使用系统设置里的全局机器人">
      <div class="muted small" style="margin-top:4px">想让这个项目的动态推送到单独的群（如 App 开发群），就填那个群的机器人地址。</div></div>` : ''}
    <p class="muted small">项目 ID：${pr.id}（AI Agent 调用时使用）</p>
    ${admin ? `<button class="btn sm danger" id="delp" type="button">删除整个项目</button>` : ''}`,
  { ok: '保存', onOk: async (bg) => api('PUT', '/projects/' + pr.id, { name: $('#sn', bg).value.trim(), desc: $('#sd', bg).value.trim(), ...(admin ? { wecomWebhook: $('#sw', bg).value.trim() } : {}) }) });
  if (r) { toast('已保存'); await loadTree(pr.id, true); route(); }
}
document.addEventListener('click', async (e) => {
  if (e.target.id !== 'delp') return;
  if (await confirmBox('确定删除整个项目及全部文档？此操作不可恢复。', '永久删除')) {
    try { await api('DELETE', '/projects/' + S.treePid); $$('.modal-bg').forEach((x) => x.remove()); toast('已删除'); location.hash = '#/'; } catch (er) { fail(er); }
  }
});

// ------------------------------------------------------------------ 项目进度
async function viewFlow(pid) {
  await projectShell(pid, 'flow');
  const f = await api('GET', `/projects/${pid}/flow`);
  const all = f.stages.reduce((a, s) => a + s.total, 0), done = f.stages.reduce((a, s) => a + s.done, 0);
  $('#main').innerHTML = `
    <div class="eyebrow">Progress</div>
    <div class="row-flex" style="align-items:flex-end"><h1 class="pt" style="flex:1">项目进度</h1>
      <div class="legend">${Object.entries(STATUS).map(([k, v]) => `<span><i class="dot st-${k}"></i>${v}</span>`).join('')}</div></div>
    <p class="muted" style="margin:4px 0 0">${esc(f.templateName)} · 已定稿 ${done} / ${all} 份文档</p>
    <div class="steps">${f.stages.map((s, i) => `<div class="step ${s.id === f.current ? 'cur' : ''} ${s.total && s.done === s.total ? 'done' : ''}" data-go="${s.id}">
      <div class="n">0${i + 1} · ${esc(s.en)}</div><b>${esc(s.name)}</b><div class="bar"><i style="width:${s.total ? Math.round(s.done / s.total * 100) : 0}%"></i></div>
      <div class="c" style="margin-top:6px">${s.done}/${s.total}${s.total && s.done === s.total ? ' ✓' : ''}</div></div>`).join('')}</div>
    ${f.stages.map((s, i) => `<section class="stage-sec" id="sec-${s.id}">
      <h2><span class="muted" style="font:600 13px Archivo">0${i + 1}</span>${esc(s.name)}</h2><div class="goal">${esc(s.goal)}</div>
      <div class="dlist">${s.docs.filter((d) => d.page).map((d) => `<a class="drow" href="#/p/${pid}/page/${d.page.id}">
        <i class="dot st-${d.page.status}"></i><span class="t">${d.sub ? `<span class="muted" style="font-weight:400">${esc(d.sub)} / </span>` : ''}${esc(d.page.title)}</span>${d.gate ? '<span class="chip gate">评审</span>' : ''}
        ${roleChip(d.role)}<span class="o">${esc(d.owner)}</span><span class="s">${STATUS[d.page.status] || ''}</span>
        <span class="u">${d.page.status === 'todo' ? '—' : fmt(d.page.updatedAt)}</span></a>`).join('') || '<div class="empty">本阶段文档已删除</div>'}</div></section>`).join('')}
    <p class="muted small">${esc(f.gateRule)}</p>`;
  $$('[data-go]').forEach((el) => (el.onclick = () => $('#sec-' + el.dataset.go).scrollIntoView({ behavior: 'smooth' })));
}

// ------------------------------------------------------------------ 文档查看
async function viewPage(pid, id) {
  await projectShell(pid, '', id);
  const p = await api('GET', '/pages/' + id);
  const n = p.node;
  $('#main').innerHTML = `
    <div class="path">${esc(p.path || '根目录')}</div>
    <div class="ph"><div class="t"><h1 class="pt">${esc(p.title)}</h1></div>
      <div class="row-flex"><div class="seg" id="seg">${Object.entries(STATUS).map(([k, v]) => `<button data-s="${k}" class="${k === p.status ? 'on' : ''}"><i class="dot st-${k}"></i>${v}</button>`).join('')}</div>
        <a class="btn pri" href="#/p/${pid}/edit/${id}">编辑</a><button class="btn" id="more" title="更多">⋯</button></div></div>
    <div class="meta">${n ? `${roleChip(n.role)}<span>负责：${esc(n.owner)}</span>` : ''}<span>${esc(p.updatedBy)} 更新于 ${fmt(p.updatedAt)}</span>${p.historyCount ? `<span>${p.historyCount} 个历史版本</span>` : ''}</div>
    <article class="doc md">${md(p.content) || '<p class="muted">空白文档，点击「编辑」开始。</p>'}</article>`;
  $$('.doc input[type=checkbox]').forEach((c) => (c.disabled = true));
  $('#seg').onclick = async (e) => {
    const b = e.target.closest('button'); if (!b || b.classList.contains('on')) return;
    try { await api('PUT', '/pages/' + id, { status: b.dataset.s }); toast('已标记为「' + STATUS[b.dataset.s] + '」'); S.tree = null; viewPage(pid, id); } catch (er) { fail(er); }
  };
  $('#more').onclick = () => {
    const t = S.tree;
    const opts = '<option value="0">（根目录）</option>' + t.catalogs.slice().sort(byName).map((c) => `<option value="${c.id}" ${c.id === p.catalogId ? 'selected' : ''}>${esc(catPath(t, c.id))}</option>`).join('');
    modal('更多操作', `<div class="row-flex" style="margin-bottom:18px">
        <button class="btn" data-a="hist">历史版本</button><button class="btn" data-a="link">复制链接</button>
        <button class="btn" data-a="md">下载 Markdown</button><button class="btn" data-a="print">打印 / PDF</button></div>
      <div class="field"><label>移动到</label><div class="row-flex"><select class="input" id="mv" style="flex:1">${opts}</select><button class="btn" data-a="move">移动</button></div></div>
      <button class="btn danger" data-a="del">删除文档</button>`, { ok: '', cancel: '关闭' });
    $('.modal-bg').addEventListener('click', async (e) => {
      const a = e.target.closest('[data-a]')?.dataset.a; if (!a) return;
      const closeAll = () => $$('.modal-bg').forEach((x) => x.remove());
      if (a === 'link') copy(location.href);
      if (a === 'md') { const u = URL.createObjectURL(new Blob([p.content], { type: 'text/markdown' })); const x = document.createElement('a'); x.href = u; x.download = p.title.replace(/[\\/]/g, '_') + '.md'; x.click(); }
      if (a === 'print') { closeAll(); setTimeout(() => window.print(), 100); }
      if (a === 'move') { try { await api('PUT', '/pages/' + id, { catalogId: Number($('#mv').value) }); closeAll(); S.tree = null; toast('已移动'); viewPage(pid, id); } catch (er) { fail(er); } }
      if (a === 'hist') { closeAll(); showHistory(pid, id); }
      if (a === 'del') { closeAll(); if (await confirmBox(`删除「${esc(p.title)}」？`, '删除')) { await api('DELETE', '/pages/' + id).catch(fail); S.tree = null; location.hash = `#/p/${pid}`; } }
    });
  };
}
async function showHistory(pid, id) {
  const h = await api('GET', `/pages/${id}/history`);
  const bg = modal('历史版本', h.length ? `<table class="tbl"><tr><th>时间</th><th>修改人</th><th></th></tr>${h.map((x) => `<tr><td>${new Date(x.at).toLocaleString('zh-CN')}</td><td>${esc(x.by)}</td>
    <td style="white-space:nowrap;text-align:right"><button class="btn sm" data-v="${x.index}">查看</button> <button class="btn sm" data-r="${x.index}">恢复</button></td></tr>`).join('')}</table>` : '<div class="empty">还没有历史版本</div>', { ok: '', cancel: '关闭' });
  $('.modal-bg').addEventListener('click', async (e) => {
    const v = e.target.dataset.v, r = e.target.dataset.r;
    if (v !== undefined) { const x = h[Number(v)]; modal(new Date(x.at).toLocaleString('zh-CN') + ' · ' + x.by, `<div class="md">${md(x.content)}</div>`, { ok: '', cancel: '关闭' }); }
    if (r !== undefined && await confirmBox('用这个版本覆盖当前内容？（当前内容会保存为新的历史版本）', '恢复', false)) {
      await api('POST', `/pages/${id}/history`, { index: Number(r) }).catch(fail); $$('.modal-bg').forEach((x) => x.remove()); toast('已恢复'); viewPage(pid, id);
    }
  });
  await bg;
}

// ------------------------------------------------------------------ 编辑器
async function viewEdit(pid, id, q) {
  const t = await projectShell(pid, '', id === 'new' ? 0 : Number(id));
  const meta = S.meta || (S.meta = await api('GET', '/meta'));
  const p = id === 'new' ? { title: '', content: '', status: 'draft', catalogId: Number(q.get('cat')) || 0 } : await api('GET', '/pages/' + id);
  const draftKey = `xk_draft_${pid}_${id}`;
  const draft = ls.get(draftKey, null);
  const opts = '<option value="0">（根目录）</option>' + t.catalogs.slice().sort(byName).map((c) => `<option value="${c.id}" ${c.id === p.catalogId ? 'selected' : ''}>${esc(catPath(t, c.id))}</option>`).join('');
  $('#main').innerHTML = `<div class="ed">
    <div class="ed-top"><input class="input title" id="et" placeholder="文档标题" value="${esc(p.title)}">
      <select class="input" id="ec" style="width:auto;max-width:220px">${opts}</select>
      <select class="input" id="es" style="width:auto">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${k === (p.status === 'todo' ? 'draft' : p.status) ? 'selected' : ''}>${v}</option>`).join('')}</select>
      <button class="btn" id="cancel">取消</button><button class="btn pri" id="save">保存</button></div>
    <div class="ed-tabs"><button class="on" data-t="ed">编辑</button><button data-t="pv">预览</button></div>
    <div class="tb">
      <button data-i="## ">标题</button><button data-w="**"><b>粗体</b></button><button data-i="- ">列表</button><button data-i="- [ ] ">待办</button>
      <button data-x="table">表格</button><span class="sep"></span>
      <button data-x="img" class="hl">图片</button><button data-x="file" class="hl">附件</button><button data-x="tpl">模板</button></div>
    <div class="ed-body"><textarea id="ta" spellcheck="false" placeholder="在这里写内容（Markdown）。可以直接粘贴截图。"></textarea><div class="pv md" id="pv"></div></div>
    <input type="file" id="fi" hidden multiple></div>`;
  const ta = $('#ta'), pv = $('#pv');
  ta.value = p.content;
  if (draft && draft.content !== p.content && draft.base === (p.updatedAt || '') && await confirmBox('发现上次没保存的内容，要恢复吗？', '恢复', false)) ta.value = draft.content;
  let dirty = false, tmr;
  const refresh = () => { pv.innerHTML = md(ta.value); };
  refresh();
  ta.addEventListener('input', () => { dirty = true; clearTimeout(tmr); tmr = setTimeout(() => { refresh(); ls.set(draftKey, { content: ta.value, base: p.updatedAt || '' }); }, 250); });
  ta.addEventListener('scroll', () => { const r = ta.scrollTop / Math.max(1, ta.scrollHeight - ta.clientHeight); pv.scrollTop = r * (pv.scrollHeight - pv.clientHeight); });
  $$('.ed-tabs button').forEach((b) => (b.onclick = () => { $$('.ed-tabs button').forEach((x) => x.classList.toggle('on', x === b)); $('.ed-body').classList.toggle('show-pv', b.dataset.t === 'pv'); refresh(); }));
  const insert = (before, after = '', ph = '') => { const s = ta.selectionStart, e = ta.selectionEnd; ta.setRangeText(before + (ta.value.slice(s, e) || ph) + after, s, e, 'end'); ta.focus(); ta.dispatchEvent(new Event('input')); };
  const lineStart = (prefix) => { const i = ta.value.lastIndexOf('\n', ta.selectionStart - 1) + 1; ta.setRangeText(prefix, i, i, 'end'); ta.focus(); ta.dispatchEvent(new Event('input')); };
  const upload = async (file) => {
    toast('上传中：' + file.name);
    const f = await api('POST', `/upload?projectId=${pid}&name=${encodeURIComponent(file.name)}`, undefined, file);
    insert(/^image\//.test(file.type) ? `\n![${f.name}](${f.url})\n` : `[📎 ${f.name}](${f.url})`);
  };
  $('#fi').onchange = async (e) => { for (const f of e.target.files) await upload(f).catch(fail); e.target.value = ''; };
  ta.addEventListener('paste', async (e) => {
    const files = [...(e.clipboardData?.files || [])]; if (!files.length) return;
    e.preventDefault(); for (const f of files) await upload(new File([f], f.name && f.name !== 'image.png' ? f.name : `截图-${Date.now()}.png`, { type: f.type })).catch(fail);
  });
  $('.tb').addEventListener('click', async (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.i) return lineStart(b.dataset.i);
    if (b.dataset.w) return insert(b.dataset.w, b.dataset.w, '文字');
    const x = b.dataset.x;
    if (x === 'table') insert('\n| 列1 | 列2 | 列3 |\n|---|---|---|\n| | | |\n');
    if (x === 'img') { $('#fi').accept = 'image/*'; $('#fi').click(); }
    if (x === 'file') { $('#fi').accept = ''; $('#fi').click(); }
    if (x === 'tpl') {
      const tt = t.project.template;
      const tpls = meta.templates.filter((x) => !isFlow(tt) || x.for === 'all' || x.for === tt);
      const k = await modal('插入模板', `<div style="display:grid;grid-template-columns:1fr 1fr;gap:0 8px">${tpls.map((tp, i) => `<label class="opt"><input type="radio" name="tk" value="${tp.key}" ${i ? '' : 'checked'}><b>${esc(tp.name)}</b></label>`).join('')}</div>
        <label class="row-flex small" style="margin-top:6px"><input type="checkbox" id="rep"> 替换当前全部内容</label>`, { ok: '插入', onOk: (bg) => ({ kind: $('input[name=tk]:checked', bg).value, rep: $('#rep', bg).checked }) });
      if (!k) return;
      const r = await api('POST', '/templates/render', { kind: k.kind, title: $('#et').value || '未命名文档', nodeId: p.nodeId });
      if (k.rep) { ta.value = r.content; ta.dispatchEvent(new Event('input')); } else insert('\n' + r.content);
    }
  });
  const doSave = async (force) => {
    const body = { title: $('#et').value.trim(), content: ta.value, status: $('#es').value, catalogId: Number($('#ec').value) };
    if (!body.title) return toast('请填写标题', true);
    try {
      const r = id === 'new' ? await api('POST', '/pages', { ...body, projectId: pid }) : await api('PUT', '/pages/' + id, { ...body, baseUpdatedAt: p.updatedAt, force });
      dirty = false; ls.set(draftKey, null); S.tree = null; toast('已保存');
      location.hash = `#/p/${pid}/page/${r.id}`;
    } catch (e) {
      if (e.status === 409) { if (await confirmBox(esc(e.message) + '<br><br>仍要用你的版本覆盖吗？（对方的版本会保留在历史记录里）', '覆盖保存')) doSave(true); }
      else fail(e);
    }
  };
  $('#save').onclick = () => doSave(false);
  $('#cancel').onclick = async () => { if (!dirty || await confirmBox('放弃未保存的修改？', '放弃')) { ls.set(draftKey, null); dirty = false; history.back(); } };
  ta.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 's') { e.preventDefault(); doSave(false); }
    if (e.key === 'Tab') { e.preventDefault(); insert('  '); }
  });
  window.onbeforeunload = () => (dirty ? '有未保存的修改' : undefined);
}

async function viewProject(pid) {
  const t = await loadTree(pid, true);
  if (isFlow(t.project.template)) return viewFlow(pid);
  const first = t.pages.slice().sort(byPage)[0];
  if (first) return (location.hash = `#/p/${pid}/page/${first.id}`);
  await projectShell(pid, '');
  $('#main').innerHTML = '<div class="empty">还没有文档，点击左下角「＋ 文档」开始</div>';
}

// ------------------------------------------------------------------ 搜索
async function viewSearch(q) {
  shell(`<div class="wrap"><div class="eyebrow">Search</div><h1 class="pt">“${esc(q)}”</h1><div class="card" id="sr" style="margin-top:18px"><div class="empty">搜索中…</div></div></div>`);
  const r = await api('GET', '/search?q=' + encodeURIComponent(q));
  const hl = (s) => esc(s).replace(new RegExp(esc(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi'), (m) => `<mark>${m}</mark>`);
  $('#sr').innerHTML = r.length ? r.map((x) => `<a class="sres" href="#/p/${x.projectId}/page/${x.id}"><div class="row-flex"><b>${hl(x.title)}</b><span class="small muted">${stLabel(x.status)}</span></div>
    <div class="s">${esc(x.projectName)} / ${esc(x.path || '根目录')}</div><div class="s">…${hl(x.snippet)}…</div></a>`).join('') : '<div class="empty">没有找到相关文档</div>';
}

// ------------------------------------------------------------------ 个人设置 / AI 接入
async function viewSettings() {
  shell(`<div class="wrap" id="st"></div>`);
  const me = await api('GET', '/me');
  const base = location.origin;
  const cfg = {
    claude: ['Claude Code', `claude mcp add --transport http xkah-doc ${base}/mcp \\\n  --header "Authorization: Bearer ${me.token}"`],
    json: ['Cursor / Cherry Studio / Trae', JSON.stringify({ mcpServers: { 'xkah-doc': { url: `${base}/mcp`, headers: { Authorization: `Bearer ${me.token}` } } } }, null, 2)],
    stdio: ['Claude Desktop（stdio）', JSON.stringify({ mcpServers: { 'xkah-doc': { command: 'node', args: ['<xkah-showdoc目录>/mcp-stdio.js'], env: { XKAH_URL: base, XKAH_TOKEN: me.token } } } }, null, 2)],
  };
  let cur = 'claude';
  $('#st').innerHTML = `<div class="eyebrow">Settings</div><h1 class="pt">个人设置</h1><p class="muted" style="margin:4px 0 24px">${esc(me.user.name)} · ${esc(me.user.username)}</p>
    <div class="two" style="grid-template-columns:1.4fr 1fr">
    <div class="card" style="padding:22px"><p class="sec-t">接入 AI Agent</p>
      <p class="muted small" style="margin-top:-6px">把配置粘贴到你的 AI 工具里，就能让 AI 直接读写这里的文档。Token 等于你的账号，不要发给别人。</p>
      <div class="field"><label>我的 Token</label><div class="tokenbox"><code>${esc(me.token)}</code><button class="btn sm" id="ct">复制</button><button class="btn sm" id="rt">重置</button></div></div>
      <div class="tabs">${Object.entries(cfg).map(([k, v]) => `<button data-k="${k}" class="${k === cur ? 'on' : ''}">${v[0]}</button>`).join('')}</div>
      <pre class="code" id="cfg"></pre><button class="btn sm" id="cc">复制配置</button></div>
    <div class="card" style="padding:22px;align-self:start"><p class="sec-t">修改密码</p>
      <div class="field"><label>原密码</label><input class="input" type="password" id="op"></div>
      <div class="field"><label>新密码（至少 6 位）</label><input class="input" type="password" id="npw"></div>
      <button class="btn dark" id="cp">修改密码</button></div></div>`;
  const show = () => { $('#cfg').textContent = cfg[cur][1]; $$('.tabs button').forEach((b) => b.classList.toggle('on', b.dataset.k === cur)); };
  show();
  $('.tabs').onclick = (e) => { const k = e.target.dataset.k; if (k) { cur = k; show(); } };
  $('#cc').onclick = () => copy(cfg[cur][1]);
  $('#ct').onclick = () => copy(me.token);
  $('#rt').onclick = async () => { if (await confirmBox('重置后旧 Token 立即失效，已接入的 AI 工具需要更新配置。继续？', '重置')) { await api('POST', '/me/token').catch(fail); viewSettings(); } };
  $('#cp').onclick = async () => { try { await api('POST', '/me/password', { old: $('#op').value, password: $('#npw').value }); toast('密码已修改'); $('#op').value = $('#npw').value = ''; } catch (e) { fail(e); } };
}

// ------------------------------------------------------------------ 成员管理
const DEPTS = ['产品', 'ID设计', '结构', '硬件', '软件', '测试', '管理'];
async function viewUsers() {
  shell(`<div class="wrap" id="us"></div>`);
  const us = await api('GET', '/users');
  $('#us').innerHTML = `<div class="eyebrow">Members</div><div class="row-flex" style="margin-bottom:18px"><h1 class="pt" style="flex:1">成员管理</h1><button class="btn pri" id="au">＋ 添加成员</button></div>
    <div class="card" style="overflow-x:auto"><table class="tbl"><tr><th>姓名</th><th>登录名</th><th>岗位</th><th>角色</th><th></th></tr>
    ${us.map((u) => `<tr><td><b>${esc(u.name)}</b></td><td>${esc(u.username)}</td><td>${esc(u.dept)}</td><td>${u.role === 'admin' ? '管理员' : '成员'}</td>
      <td style="white-space:nowrap;text-align:right"><button class="btn sm" data-e="${u.id}">编辑</button> <button class="btn sm danger" data-d="${u.id}">删除</button></td></tr>`).join('')}</table></div>`;
  const form = (u = {}) => `<div class="field"><label>姓名</label><input class="input" id="un" value="${esc(u.name || '')}"></div>
    ${u.id ? '' : '<div class="field"><label>登录名</label><input class="input" id="uu" placeholder="建议用拼音"></div>'}
    <div class="field"><label>岗位</label><select class="input" id="ud">${DEPTS.map((d) => `<option ${d === u.dept ? 'selected' : ''}>${d}</option>`).join('')}</select></div>
    <div class="field"><label>角色</label><select class="input" id="ur"><option value="member">成员（读写文档）</option><option value="admin" ${u.role === 'admin' ? 'selected' : ''}>管理员（+ 管理成员和项目）</option></select></div>
    <div class="field"><label>${u.id ? '重置密码（不改请留空）' : '初始密码'}</label><input class="input" id="up"></div>`;
  $('#au').onclick = async () => {
    const r = await modal('添加成员', form(), { ok: '添加', onOk: (bg) => api('POST', '/users', { name: $('#un', bg).value.trim(), username: $('#uu', bg).value.trim(), dept: $('#ud', bg).value, role: $('#ur', bg).value, password: $('#up', bg).value }) });
    if (r) { toast('已添加'); viewUsers(); }
  };
  $$('[data-e]').forEach((b) => (b.onclick = async () => {
    const u = us.find((x) => x.id === Number(b.dataset.e));
    const r = await modal('编辑成员', form(u), { ok: '保存', onOk: (bg) => api('PUT', '/users/' + u.id, { name: $('#un', bg).value.trim(), dept: $('#ud', bg).value, role: $('#ur', bg).value, password: $('#up', bg).value || undefined }) });
    if (r) { toast('已保存'); viewUsers(); }
  }));
  $$('[data-d]').forEach((b) => (b.onclick = async () => { if (await confirmBox('删除该成员？')) { await api('DELETE', '/users/' + b.dataset.d).catch(fail); viewUsers(); } }));
}

// ------------------------------------------------------------------ 系统设置（企业微信）
async function viewAdmin() {
  shell(`<div class="wrap" id="ad"></div>`);
  const st = await api('GET', '/settings');
  const w = st.wecom;
  $('#ad').innerHTML = `<div class="eyebrow">Settings</div><h1 class="pt">系统设置</h1><p class="muted" style="margin:4px 0 24px">仅管理员可见</p>
    <div class="two" style="grid-template-columns:1.4fr 1fr">
    <div class="card" style="padding:22px">
      <p class="sec-t">企业微信群机器人</p>
      <p class="muted small" style="margin-top:-6px">有人新建、更新、定稿文档或上传附件时，自动推送到企业微信群。</p>
      <div class="field"><label>Webhook 地址</label><input class="input" id="wh" value="${esc(w.webhook)}" placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=..."></div>
      <div class="field"><label>推送哪些动态</label>${Object.entries(st.eventTypes).map(([k, v]) => `<label class="row-flex" style="font-weight:400;margin:6px 0;color:var(--ink)"><input type="checkbox" data-ev="${k}" ${w.events[k] ? 'checked' : ''} style="accent-color:var(--blue)">${v}</label>`).join('')}</div>
      <div class="field"><label>消息里的链接地址</label><input class="input" id="su" value="${esc(st.siteUrl)}">
        <div class="muted small" style="margin-top:4px">同事在企业微信里点链接会打开这个地址。部署到服务器后改成正式域名。</div></div>
      <div class="row-flex"><button class="btn pri" id="sv">保存</button><button class="btn" id="tst">发送测试消息</button></div>
    </div>
    <div class="card" style="padding:22px;align-self:start"><p class="sec-t">如何获取 Webhook</p>
      <ol style="margin:0;padding-left:18px;line-height:2;font-size:13.5px">
        <li>在企业微信打开要接收通知的群聊</li><li>点右上角「…」→「添加群机器人」</li><li>「新创建一个机器人」，起名如「XKAH 文档」</li><li>复制 Webhook 地址，粘贴到左边并保存</li></ol>
      <p class="muted small" style="margin:14px 0 0">· 同一个人连续编辑同一篇文档，会合并成一条推送（约 20 秒汇总一次），不会刷屏。<br>· 截图类图片不单独推送；PDF、Excel、图纸等附件会推送。<br>· 某个项目想推到别的群：在项目左上角「⋯ 项目设置」里单独填机器人地址。</p></div></div>`;
  const body = () => ({ webhook: $('#wh').value.trim(), siteUrl: $('#su').value.trim(), events: Object.fromEntries($$('[data-ev]').map((c) => [c.dataset.ev, c.checked])) });
  $('#sv').onclick = async () => { try { await api('PUT', '/settings', body()); toast('已保存'); } catch (e) { fail(e); } };
  $('#tst').onclick = async () => {
    const b = $('#tst'); b.disabled = true; b.textContent = '发送中…';
    try { await api('PUT', '/settings', body()); await api('POST', '/settings/test', {}); toast('测试消息已发送，请到企业微信群查看'); } catch (e) { fail(e); }
    b.disabled = false; b.textContent = '发送测试消息';
  };
}

// ------------------------------------------------------------------ 路由
async function route() {
  window.onbeforeunload = null;
  const [h, qs] = location.hash.slice(1).split('?');
  const q = new URLSearchParams(qs || '');
  if (!S.token) { if (h !== '/login') location.hash = '#/login'; return viewLogin(); }
  const seg = (h || '/').split('/').filter(Boolean);
  try {
    if (seg[0] === 'login') return (location.hash = '#/');
    if (!seg.length) return await viewHome();
    if (seg[0] === 'search') return await viewSearch(q.get('q') || '');
    if (seg[0] === 'settings') return await viewSettings();
    if (seg[0] === 'users') return await viewUsers();
    if (seg[0] === 'admin') return await viewAdmin();
    if (seg[0] === 'p') {
      const pid = Number(seg[1]);
      if (seg[2] === 'page') return await viewPage(pid, Number(seg[3]));
      if (seg[2] === 'edit') return await viewEdit(pid, seg[3], q);
      return await viewProject(pid);
    }
    location.hash = '#/';
  } catch (e) { fail(e); }
}
window.addEventListener('hashchange', route);
route();
})();
