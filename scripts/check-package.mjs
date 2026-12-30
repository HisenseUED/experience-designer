#!/usr/bin/env node
// 静态结构与本地引用检查。仅使用 Node 内置模块。
// 用法：node scripts/check-package.mjs [--root <仓库根目录>]
// 退出码：0 = 结构检查通过（可能有警告）；1 = 存在错误。
// 不检查：远端 URL 是否有效、规则内容是否正确、产品行为是否通过验收。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const args = process.argv.slice(2);
const rootIdx = args.indexOf('--root');
const here = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(rootIdx >= 0 ? args[rootIdx + 1] : path.join(here, '..'));
const SKILLS = path.join(ROOT, 'skills');
const ENTRY_NAME = 'experience-designer';
const ENTRY = path.join(SKILLS, ENTRY_NAME);

const errors = [];
const warnings = [];
const rel = (p) => path.relative(ROOT, p) || '.';
const err = (p, m) => errors.push(`ERROR ${rel(p)}: ${m}`);
const warn = (p, m) => warnings.push(`WARN  ${rel(p)}: ${m}`);

const read = (p) => fs.readFileSync(p, 'utf8');
const exists = (p) => fs.existsSync(p);
const lines = (s) => s.split('\n').length - (s.endsWith('\n') ? 1 : 0);

function walk(dir, out = []) {
  if (!exists(dir)) return out;
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

// 去掉围栏代码块，避免把示例当作真实链接或标题
function stripFences(text) {
  const out = [];
  let inFence = false;
  for (const line of text.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) { inFence = !inFence; continue; }
    if (!inFence) out.push(line);
  }
  return out.join('\n');
}

function headings(text, level = 2) {
  const re = new RegExp(`^${'#'.repeat(level)} (.+?)\\s*$`);
  return stripFences(text).split('\n').map((l) => re.exec(l)).filter(Boolean).map((m) => m[1]);
}

// ---------- 1. 唯一入口 ----------
function checkEntry() {
  if (!exists(SKILLS)) { err(SKILLS, '目录不存在'); return; }
  const skillDirs = fs.readdirSync(SKILLS)
    .filter((n) => fs.statSync(path.join(SKILLS, n)).isDirectory())
    .filter((n) => exists(path.join(SKILLS, n, 'SKILL.md')));
  if (skillDirs.length !== 1 || skillDirs[0] !== ENTRY_NAME) {
    err(SKILLS, `应只有一个入口 Skill「${ENTRY_NAME}」，实际：${skillDirs.join(', ') || '无'}`);
  }
  const f = path.join(ENTRY, 'SKILL.md');
  if (!exists(f)) { err(f, '缺少入口 SKILL.md'); return; }
  const t = read(f);
  const fm = /^---\n([\s\S]*?)\n---\n/.exec(t);
  if (!fm) { err(f, '缺少 frontmatter'); }
  else {
    if (!new RegExp(`^name:\\s*${ENTRY_NAME}\\s*$`, 'm').test(fm[1])) err(f, `frontmatter name 应为 ${ENTRY_NAME}`);
    if (!/^description:\s*\S/m.test(fm[1])) err(f, 'frontmatter 缺少 description');
    if (!/^metadata:\s*\n\s+version:\s*\d+\.\d+\.\d+\s*$/m.test(fm[1])) err(f, 'frontmatter 缺少 metadata.version（x.y.z）');
  }
  if (lines(t) > 150) err(f, `入口 SKILL.md ${lines(t)} 行，超过 150 行上限`);
}

// ---------- 2. 方法模块 ----------
const METHODS = ['requirements', 'product-assets', 'case-analysis', 'interaction', 'prototype-build', 'design-review', 'acceptance'];
const METHOD_SECTIONS = ['适用', '跳过条件', '必要输入及来源', '读取的前序产出', '步骤', '输出位置', '完成标准', '异常处理', '人工判断点', '示例'];

function checkMethods() {
  for (const m of METHODS) {
    const f = path.join(ENTRY, 'methods', `${m}.md`);
    if (!exists(f)) { err(f, '缺少方法文件'); continue; }
    const t = read(f);
    const hs = headings(t, 2);
    if (hs.join('|') !== METHOD_SECTIONS.join('|')) {
      const missing = METHOD_SECTIONS.filter((s) => !hs.includes(s));
      err(f, `章节应依次为：${METHOD_SECTIONS.join(' / ')}；${missing.length ? '缺少：' + missing.join('、') : '顺序或多余章节不符'}`);
    }
    if (lines(t) > 120) err(f, `${lines(t)} 行，超过 120 行上限`);
    // 方法之间不互相引用（由入口组织）
    for (const link of extractLinks(t)) {
      const target = path.resolve(path.dirname(f), link.target);
      if (target.startsWith(path.join(ENTRY, 'methods') + path.sep)) err(f, `方法之间不应互相引用：${link.target}`);
    }
  }
  const extra = exists(path.join(ENTRY, 'methods'))
    ? fs.readdirSync(path.join(ENTRY, 'methods')).filter((n) => n.endsWith('.md') && !METHODS.includes(n.slice(0, -3)))
    : [];
  for (const n of extra) warn(path.join(ENTRY, 'methods', n), '不在七个方法清单内（新增方法须先修订方案）');
}

// ---------- 3. 本地链接 ----------
function extractLinks(text) {
  const out = [];
  const re = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m;
  const body = stripFences(text);
  while ((m = re.exec(body))) {
    const raw = m[1];
    if (/^(https?:|mailto:|#)/.test(raw)) continue;
    out.push({ target: raw.split('#')[0] });
  }
  return out.filter((l) => l.target);
}

function checkLinks() {
  for (const f of walk(ENTRY).filter((p) => p.endsWith('.md'))) {
    for (const { target } of extractLinks(read(f))) {
      let decoded = target;
      try { decoded = decodeURIComponent(target); } catch { /* 保留原值 */ }
      if (!exists(path.resolve(path.dirname(f), decoded))) err(f, `本地引用失效：${target}`);
    }
  }
}

// ---------- 4. 模板 ----------
const TEMPLATES = {
  'design-brief.md': { kind: 'headings', items: ['1. 定位与范围', '2. 信息架构与布局', '3. 核心链路', '4. 组件与资产映射', '5. 边界条件与状态', '6. 验收清单', '7. 产品字段与判定结果', '8. 待确认项', '9. 确认与变更记录'] },
  'task-record.md': { kind: 'text', items: ['task_id', 'product_id', 'task_type', 'scope', 'status', 'current_step', 'next_action', 'updated_at', '## 基线', '## 命令证据', '## 简要记录（local-change）', '## 按需：方法执行', '## 按需：决策', '## 按需：页面证据', '## 按需：人工确认'] },
  'findings.md': { kind: 'text', items: ['finding_id', '档位', '阻塞关键任务', '位置', '现状', '依据', '改法', '证据', '修复状态', '复核结果', '## 检查覆盖范围', '## 符合项'] },
};

function checkTemplates() {
  for (const [name, spec] of Object.entries(TEMPLATES)) {
    const f = path.join(ENTRY, 'assets', 'templates', name);
    if (!exists(f)) { err(f, '缺少模板'); continue; }
    const t = read(f);
    if (spec.kind === 'headings') {
      const hs = headings(t, 2);
      const missing = spec.items.filter((s) => !hs.includes(s));
      if (missing.length) err(f, `缺少章节：${missing.join('、')}`);
    } else {
      const missing = spec.items.filter((s) => !t.includes(s));
      if (missing.length) err(f, `缺少字段：${missing.join('、')}`);
    }
  }
  const tr = path.join(ENTRY, 'references', 'task-routing.md');
  if (!exists(tr)) err(tr, '缺少 task-routing.md');
}

// ---------- 5. 产品接入卡 ----------
const CARD_FIELDS = ['product_id', 'display_name', '形态', '端/角色范围', '来源仓库', '固定 commit', '依赖的其他 Skill', '交付位置', '检查命令', '产品约束摘要', '缺口'];
const RECORD_FIELDS = ['本机位置', '维护人', '映射确认', '核验日期', '资料', '资源', '工程', '体验'];
const MAP_CATEGORIES = ['流程（替代）', '产品字段模板', '判定规则', '产品约束', '资产索引', '专项工具', '不适用', '待负责人确认'];

function checkCards() {
  const dir = path.join(ENTRY, 'references', 'products');
  const cards = exists(dir) ? fs.readdirSync(dir).filter((n) => n.endsWith('.md')) : [];
  if (cards.length === 0) { warn(dir, '尚无产品接入卡（任务 2 创建），产品规则不可用'); return; }
  for (const n of cards) {
    const f = path.join(dir, n);
    const t = read(f);
    const missing = CARD_FIELDS.filter((s) => !t.includes(s));
    if (missing.length) err(f, `接入卡缺少字段：${missing.join('、')}`);
    const idLine = /product_id[^\n]*?`([a-z0-9-]+)`/.exec(t);
    if (idLine && idLine[1] !== n.slice(0, -3)) err(f, `product_id「${idLine[1]}」与文件名不一致`);
    const sec = headings(t, 2).find((h) => h.startsWith('逐节映射'));
    if (!sec) { err(f, '缺少「逐节映射」章节'); continue; }
    const body = t.split('\n');
    const start = body.findIndex((l) => /^## 逐节映射/.test(l));
    const rows = [];
    for (let i = start + 1; i < body.length && !/^## /.test(body[i]); i++) if (/^\|/.test(body[i])) rows.push(body[i]);
    const header = rows[0] || '';
    const cells = (r) => r.split('|').slice(1, -1).map((c) => c.trim());
    const catIdx = cells(header).indexOf('类别');
    if (catIdx < 0) { err(f, '映射表缺少「类别」列'); continue; }
    const data = rows.slice(2);
    if (data.length === 0) err(f, '映射表没有数据行');
    for (const r of data) {
      const c = cells(r)[catIdx];
      if (!MAP_CATEGORIES.includes(c)) err(f, `映射类别不合法：「${c}」，允许：${MAP_CATEGORIES.join(' / ')}`);
      if (c === '待负责人确认') warn(f, `映射含「待负责人确认」：${cells(r)[0]}，确认前按产品约束处理`);
    }
  }
}

// ---------- 6. 识别索引、维护记录与固定版本一致性 ----------
function checkProducts() {
  const dir = path.join(ENTRY, 'references', 'products');
  const catalog = path.join(ENTRY, 'references', 'product-catalog.md');
  if (!exists(dir) || !exists(catalog)) return;
  const ids = fs.readdirSync(dir).filter((n) => n.endsWith('.md')).map((n) => n.slice(0, -3));
  const rows = read(catalog).split('\n')
    .filter((l) => /^\| \[`[a-z0-9-]+`\]/.test(l))
    .map((l) => l.split('|').slice(1, -1).map((c) => c.trim()));
  const rowIds = rows.map((c) => /`([a-z0-9-]+)`/.exec(c[0])[1]);
  for (const id of ids) if (!rowIds.includes(id)) err(catalog, `识别索引缺少产品：${id}`);
  for (const id of rowIds) if (!ids.includes(id)) err(catalog, `识别索引中的 ${id} 没有接入卡`);
  if (new Set(rowIds).size !== rowIds.length) err(catalog, '识别索引有重复的 product_id');

  const words = new Map();
  for (const [i, c] of rows.entries()) {
    if (c.length !== 6) { err(catalog, `${rowIds[i]} 应有 6 列，实际 ${c.length}`); continue; }
    if (!c[2]) err(catalog, `${rowIds[i]} 缺少识别词`);
    if (!/^(是|否|部分)/.test(c[5])) err(catalog, `${rowIds[i]} 的“智能体”列应以 是 / 否 / 部分 开头`);
    for (const w of c[2].split('、').map((x) => x.trim().toLowerCase()).filter(Boolean)) {
      if (words.has(w)) err(catalog, `识别词「${w}」同时属于 ${words.get(w)} 和 ${rowIds[i]}`);
      else words.set(w, rowIds[i]);
    }
  }

  const readmeFile = path.join(ROOT, 'README.md');
  const readme = exists(readmeFile) ? read(readmeFile) : '';
  for (const id of ids) {
    const f = path.join(dir, `${id}.md`);
    const t = read(f);
    const record = path.join(ROOT, 'docs', 'product-records', `${id}.md`);
    if (!exists(record)) err(record, '缺少产品维护记录');
    else {
      const r = read(record);
      const missing = RECORD_FIELDS.filter((x) => !r.includes(x));
      if (missing.length) err(record, `维护记录缺少字段：${missing.join('、')}`);
    }
    const pin = /^\| 固定 commit \| `([0-9a-f]{40})`([^|]*)\|/m.exec(t);
    const repo = /^\| 来源仓库 \| https:\/\/github\.com\/([A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+)/m.exec(t);
    if (!pin) { err(f, '“固定 commit”应以 40 位提交号开头'); continue; }
    if (!/标签 `v\d+\.\d+\.\d+`/.test(pin[2])) err(f, '“固定 commit”须同时登记产品仓库标签 `vX.Y.Z`');
    if (!repo) { err(f, '“来源仓库”应以 GitHub 地址开头'); continue; }
    const clone = readme.split('\n').find((l) => l.startsWith('git clone') && l.includes(`${repo[1]}.git`));
    if (!clone) err(readmeFile, `手动准备缺少 ${id} 的克隆命令`);
    else if (!clone.includes(pin[1])) err(readmeFile, `${id} 的固定版本与接入卡不一致`);
  }
}
// ---------- 7. 占位文件与规则状态 ----------
function checkPlaceholders() {
  for (const name of ['rule-index.md', 'quality-baseline.md', 'public-assets.md', 'product-catalog.md']) {
    const f = path.join(ENTRY, 'references', name);
    if (!exists(f)) { err(f, '缺少文件'); continue; }
    if (/状态：占位/.test(read(f))) warn(f, '仍为占位，尚无内容');
  }
}

function checkRules() {
  const f = path.join(ENTRY, 'references', 'rule-index.md');
  if (!exists(f)) return;
  const t = stripFences(read(f));
  const rows = t.split('\n').filter((l) => /^\| [A-Z]+-[A-Za-z0-9.]+ \|/.test(l) && /\|\s*(待批准|已批准|不采纳)[^|]*\|\s*$/.test(l));
  const pending = rows.filter((l) => /\|\s*待批准[^|]*\|\s*$/.test(l));
  if (rows.length === 0 && !/状态：占位/.test(t)) warn(f, '没有解析到任何规则条目');
  if (pending.length > 0) warn(f, `${pending.length}/${rows.length} 条规则待批准，批准前走查不得按“规则违反”定级`);
}

checkEntry();
checkMethods();
checkLinks();
checkTemplates();
checkCards();
checkProducts();
checkPlaceholders();
checkRules();

for (const w of warnings) console.log(w);
for (const e of errors) console.log(e);
console.log(`\n检查根目录：${ROOT}`);
console.log(`结果：${errors.length} 个错误，${warnings.length} 个警告。`);
console.log(errors.length === 0 ? '结构检查通过（仅表示文件结构与本地引用，不代表规则或体验已验证）。' : '结构检查未通过。');
process.exit(errors.length === 0 ? 0 : 1);
