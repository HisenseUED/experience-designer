#!/usr/bin/env node
// 检查并更新已安装的 experience-designer。只跟发布标签 vX.Y.Z，不跟 main。
// 用法：node update.mjs check            查看是否有新版本（只读）
//       node update.mjs apply <版本号>   更新到指定版本（先征得用户同意）
//       --repo <地址或路径>              仅供测试替换来源
// 退出码：check：0 已是最新，10 有新版本，2 无法检查。apply：0 成功，1 未更新。
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const NAME = 'experience-designer';
const DEFAULT_REPO = 'https://github.com/HisenseUED/experience-designer.git';
const args = process.argv.slice(2);
const repoIdx = args.indexOf('--repo');
const REPO = repoIdx >= 0 ? args.splice(repoIdx, 2)[1] : DEFAULT_REPO;
// 软链安装时取真实目录
const SKILL_DIR = fs.realpathSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));

const readVersion = (dir) => /^\s+version:\s*(\d+\.\d+\.\d+)\s*$/m.exec(fs.readFileSync(path.join(dir, 'SKILL.md'), 'utf8'))?.[1];
const parts = (v) => v.split('.').map(Number);
const compare = (a, b) => { const x = parts(a), y = parts(b); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return x[i] - y[i]; return 0; };

function git(argv, options = {}) {
  const run = (extra) => execFileSync('git', [...extra, ...argv], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 30000, env: { ...process.env, GIT_TERMINAL_PROMPT: '0' }, ...options }).trim();
  try { return run([]); }
  catch (e) {
    // 本机代理不可用时，仅在本次命令上绕过后重试
    if (/proxy|CONNECT|Could not resolve|Failed to connect|timed out/i.test(String(e.stderr || e.message))) return run(['-c', 'http.proxy=', '-c', 'https.proxy=']);
    throw e;
  }
}
const gitReason = (e) => String(e.stderr || e.message).trim().split('\n').pop();

function latestVersion() {
  const versions = git(['ls-remote', '--tags', '--refs', REPO]).split('\n')
    .map((l) => /refs\/tags\/v(\d+\.\d+\.\d+)$/.exec(l)?.[1]).filter(Boolean);
  return versions.sort(compare).at(-1);
}

// 各新版本在 CHANGELOG 里的一句摘要；取不到时不影响更新
async function summaries(current, latest) {
  if (REPO !== DEFAULT_REPO) return [];
  try {
    const res = await fetch(`https://raw.githubusercontent.com/HisenseUED/${NAME}/v${latest}/CHANGELOG.md`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) return [];
    return [...(await res.text()).matchAll(/^## \[(\d+\.\d+\.\d+)\][^\n]*\n\n?([^\n#-][^\n]*)/gm)]
      .filter((m) => compare(m[1], current) > 0 && compare(m[1], latest) <= 0)
      .slice(0, 5).map((m) => `${m[1]}：${m[2].replace(/发布记录见.*$/, '').trim()}`);
  } catch { return []; }
}

async function check() {
  const current = readVersion(SKILL_DIR);
  let latest;
  try { latest = latestVersion(); } catch (e) { console.log(`无法检查更新：${gitReason(e)}`); process.exit(2); }
  if (!current || !latest) { console.log('无法检查更新：没有读到版本号'); process.exit(2); }
  if (compare(latest, current) <= 0) { console.log(`已是最新版本 ${current}`); process.exit(0); }
  console.log(`有新版本 ${latest}（当前 ${current}）`);
  for (const s of await summaries(current, latest)) console.log(`- ${s}`);
  process.exit(10);
}

function stop(message) { console.log(`未更新：${message}`); process.exit(1); }

function gitRoot() {
  try { return git(['-C', SKILL_DIR, 'rev-parse', '--show-toplevel']); } catch { return null; }
}

// 安装目录是仓库的一部分（软链到克隆）时，只在干净且可快进时移动
function applyInClone(root, version) {
  const source = path.join(root, 'skills', NAME);
  if (!fs.existsSync(source) || fs.realpathSync(source) !== SKILL_DIR) stop(`安装目录位于另一个 Git 仓库 ${root} 内，无法判断如何更新`);
  if (git(['-C', root, 'status', '--porcelain'])) stop(`${root} 有未提交改动`);
  let branch = '';
  try { branch = git(['-C', root, 'symbolic-ref', '--short', '-q', 'HEAD']); } catch { /* 游离状态 */ }
  if (branch && branch !== 'main') stop(`${root} 当前在分支 ${branch}`);
  git(['-C', root, 'fetch', '--tags', REPO], { timeout: 120000 });
  if (branch) {
    try { git(['-C', root, 'merge', '--ff-only', `v${version}`]); } catch (e) { stop(`${root} 无法快进到 v${version}：${gitReason(e)}`); }
  } else git(['-C', root, 'checkout', '--quiet', `v${version}`]);
  if (compare(readVersion(SKILL_DIR), version) < 0) stop('切换后版本号不符');
}

function applyCopy(current, version) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), `${NAME}-`));
  try {
    git(['clone', '--quiet', '--depth', '1', '--branch', `v${version}`, REPO, path.join(tmp, 'repo')], { timeout: 180000 });
    const source = path.join(tmp, 'repo', 'skills', NAME);
    if (readVersion(source) !== version) stop(`下载内容的版本号与 v${version} 不一致`);
    // 备份放在 Skill 目录之外，避免旧版本被工具当成另一个 Skill 加载
    const backup = path.join(os.homedir(), '.experience-designer', 'backup', `${NAME}-${current}-${Date.now()}`);
    fs.mkdirSync(path.dirname(backup), { recursive: true });
    fs.cpSync(SKILL_DIR, backup, { recursive: true });
    try {
      for (const n of fs.readdirSync(SKILL_DIR)) fs.rmSync(path.join(SKILL_DIR, n), { recursive: true, force: true });
      fs.cpSync(source, SKILL_DIR, { recursive: true });
    } catch (e) {
      fs.cpSync(backup, SKILL_DIR, { recursive: true });
      stop(`替换失败，已从备份恢复：${e.message}`);
    }
    console.log(`旧版本备份：${backup}`);
  } finally { fs.rmSync(tmp, { recursive: true, force: true }); }
}

function apply(version) {
  if (!/^\d+\.\d+\.\d+$/.test(version || '')) stop('请给出版本号，例如 apply 0.11.0');
  const current = readVersion(SKILL_DIR);
  if (compare(version, current) <= 0) stop(`当前版本 ${current} 不低于 ${version}`);
  try {
    const root = gitRoot();
    // 只有来源仓库本身的克隆才按 Git 方式更新；用户主目录等恰好是仓库时按复制安装处理
    if (root && fs.existsSync(path.join(root, 'skills', NAME, 'SKILL.md'))) applyInClone(root, version);
    else applyCopy(current, version);
  } catch (e) { stop(gitReason(e)); }
  console.log(`已更新到 ${version}。请新开一个会话再继续。`);
}

const [command, value] = args;
if (command === 'check') await check();
else if (command === 'apply') apply(value);
else { console.log('用法：node update.mjs check | apply <版本号>'); process.exit(2); }
