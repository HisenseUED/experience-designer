#!/usr/bin/env node
// 核对产品仓库的标签与固定提交，检查产品分支、默认起步模板与评测工具的版本差异。
// 用法：node scripts/check-drift.mjs
// 退出码：0 = 全部一致；1 = 有落后或分支差异；2 = 有核验失败。需要网络。
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ENTRY = path.join(ROOT, 'skills', 'experience-designer');
const read = (p) => fs.readFileSync(p, 'utf8');

function lsRemote(args) {
  const run = (extra) => execFileSync('git', [...extra, 'ls-remote', ...args], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 60000 });
  let out;
  // 本机代理不可用时，仅在本次命令上绕过后重试
  try { out = run([]); } catch { out = run(['-c', 'http.proxy=', '-c', 'https.proxy=']); }
  return out.trim().split('\n').filter(Boolean).map((l) => l.split('\t'));
}

let drift = 0;
let failed = 0;
const report = (name, state, detail) => console.log(`${state.padEnd(4, '　')} ${name}  ${detail}`);

const dir = path.join(ENTRY, 'references', 'products');
for (const n of fs.readdirSync(dir).filter((x) => x.endsWith('.md')).sort()) {
  const t = read(path.join(dir, n));
  const id = n.slice(0, -3);
  const url = /^\| 来源仓库 \| (https:\/\/github\.com\/[^ ；|]+)/m.exec(t)?.[1];
  const pinRow = /^\| 固定 commit \| `([0-9a-f]{40})`([^|]*)\|/m.exec(t);
  if (!url || !pinRow) { failed++; report(id, '失败', '接入卡缺少来源仓库或固定 commit'); continue; }
  const [, pin, note] = pinRow;
  const branch = /分支 `([^`]+)`/.exec(note)?.[1] ?? 'main';
  const tag = /标签 `(v\d+\.\d+\.\d+)`/.exec(note)?.[1];
  if (!tag) { failed++; report(id, '失败', '接入卡缺少产品版本标签'); continue; }
  const tagRef = `refs/tags/${tag}`;
  try {
    const remote = lsRemote([url, 'HEAD', `refs/heads/${branch}`, tagRef, `${tagRef}^{}`]);
    const refs = new Map(remote.map(([sha, ref]) => [ref, sha]));
    // 附注标签先解引用，轻量标签直接指向提交。
    const taggedCommit = refs.get(`${tagRef}^{}`) ?? refs.get(tagRef);
    if (!taggedCommit) { failed++; report(id, '失败', `远端没有标签 ${tag}`); continue; }
    if (taggedCommit !== pin) {
      failed++;
      report(id, '失败', `标签 ${tag} 指向 ${taggedCommit.slice(0, 7)}，固定 ${pin.slice(0, 7)}`);
      continue;
    }
    const tip = refs.get(`refs/heads/${branch}`);
    if (!tip) { failed++; report(id, '失败', `远端没有分支 ${branch}`); continue; }
    if (tip !== pin) { drift++; report(id, '落后', `${branch} 已是 ${tip.slice(0, 7)}，固定 ${tag}（${pin.slice(0, 7)}）`); }
    else if (refs.get('HEAD') !== pin) { drift++; report(id, '分支', `固定在 ${branch} 的 ${tag}（${pin.slice(0, 7)}），默认分支是 ${refs.get('HEAD')?.slice(0, 7)}`); }
    else report(id, '一致', `${tag}（${pin.slice(0, 7)}）`);
  } catch (e) { failed++; report(id, '失败', String(e.stderr || e.message).trim().split('\n').pop()); }
}

const newest = (tags) => tags.sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).at(-1);
const tagged = [
  ['hisense-common-shadcn', 'references/public-assets.md', /hisense-common-shadcn），标签 `(v[\d.]+)`/, /^v\d+\.\d+\.\d+$/],
  ['UEDJudge', 'references/specialists/ued-judge.md', /标签 `([\d.]+)`/, /^\d+\.\d+\.\d+$/],
];
for (const [repo, file, pinRe, tagRe] of tagged) {
  const pin = pinRe.exec(read(path.join(ENTRY, file)))?.[1];
  if (!pin) { failed++; report(repo, '失败', `${file} 中没有读到固定标签`); continue; }
  try {
    const latest = newest(lsRemote(['--tags', '--refs', `https://github.com/HisenseUED/${repo}`]).map(([, ref]) => ref.replace('refs/tags/', '')).filter((x) => tagRe.test(x)));
    if (latest !== pin) { drift++; report(repo, '落后', `最新标签 ${latest}，固定 ${pin}`); }
    else report(repo, '一致', pin);
  } catch (e) { failed++; report(repo, '失败', String(e.stderr || e.message).trim().split('\n').pop()); }
}

console.log(`\n结果：${drift} 项与固定版本不同，${failed} 项核验失败。`);
process.exit(failed ? 2 : drift ? 1 : 0);
