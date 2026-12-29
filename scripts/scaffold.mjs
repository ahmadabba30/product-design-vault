#!/usr/bin/env node
// product-design-vault — سازندهٔ ساختار ولت مستندات طراحی.
// استفاده:
//   node scaffold.mjs --root <path> --product "<نام محصول>" --vault <folder-name> \
//     --features "cart,checkout" [--owner "<مالک>"] [--agents "claude,codex"] \
//     [--project-folders] [--dry-run]
// هیچ فایل موجودی را بازنویسی نمی‌کند؛ دوباره اجرا کردنش بی‌خطر است.

import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, symlinkSync, lstatSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const SEEDS = join(HERE, '..', 'templates', 'seeds');
const DOCS = join(HERE, '..', 'templates', 'docs');
const RULES = join(HERE, '..', 'reference', 'claude-md-block.md');

function parseArgs(argv) {
  const out = { features: [], flags: new Set() };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith('--')) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith('--')) { out.flags.add(key); continue; }
    i++;
    if (key === 'features') out.features = next.split(',').map(s => s.trim()).filter(Boolean);
    else out[key] = next;
  }
  return out;
}

const args = parseArgs(process.argv.slice(2));
const root = args.root ?? process.cwd();
const product = args.product ?? 'محصول بدون نام';
const vault = args.vault ?? product.replace(/\s+/g, '-');
const owner = args.owner ?? '';
const dry = args.flags.has('dry-run');
const projectFolders = args.flags.has('project-folders');

// ایجنت‌هایی که در پروژه خروجی می‌سازند؛ هرکدام یک پوشه در 04-outputs دارد
const agents = (args.agents ?? 'claude,codex').split(',').map(a => a.trim().toLowerCase()).filter(Boolean);
const badAgent = agents.find(a => !/^[a-z0-9][a-z0-9-]*$/.test(a));
if (badAgent) {
  console.error(`نام ایجنت «${badAgent}» درست نیست؛ فقط حرف انگلیسی، رقم و خط تیره.`);
  process.exit(1);
}

const today = new Date();
const iso = today.toISOString().slice(0, 10);
const fa = n => String(n).replace(/[0-9]/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
const jalali = new Intl.DateTimeFormat('fa-IR-u-ca-persian', {
  year: 'numeric', month: '2-digit', day: '2-digit',
}).format(today).replace(/\//g, '-');

// فیچرها: "slug" یا "slug=عنوان فارسی"
const features = args.features.map(f => {
  const [slug, title] = f.split('=');
  return { slug: slug.trim(), title: (title ?? slug).trim() };
});

const vaultDir = join(root, '01-wiki', vault);
const created = [];
const skipped = [];
const rootCreated = [];
const rootSkipped = [];
const notes = [];

function render(text) {
  const tree = features.length
    ? '  ' + features.map(f => f.slug + '/').join(' · ')
    : '  (هنوز فیچری تعریف نشده)';
  const rows = features.length
    ? features.map(f => `| [[MOC - ${f.title}]] | moc | \`draft\` | نقشهٔ اسناد فیچر ${f.title}؛ وضعیت، سندها و چیزهایی که هنوز نوشته نشده‌اند. |`).join('\n')
    : '| | | | |';
  return text
    .replaceAll('{{PRODUCT}}', product)
    .replaceAll('{{OWNER}}', owner)
    .replaceAll('{{DATE}}', iso)
    .replaceAll('{{JDATE}}', jalali)
    .replaceAll('{{FADATE}}', fa(iso))
    .replaceAll('{{FEATURE_TREE}}', tree)
    .replaceAll('{{FEATURE_INDEX_ROWS}}', rows);
}

function put(relPath, content) {
  const abs = join(vaultDir, relPath);
  if (existsSync(abs)) { skipped.push(relPath); return; }
  created.push(relPath);
  if (dry) return;
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, content, 'utf8');
}

function copyTree(srcDir, relBase = '') {
  for (const entry of readdirSync(srcDir)) {
    const src = join(srcDir, entry);
    const rel = relBase ? join(relBase, entry) : entry;
    if (statSync(src).isDirectory()) copyTree(src, rel);
    else put(rel, render(readFileSync(src, 'utf8')));
  }
}

// ۱. دانه‌های ولت: 00-map، 01-shared، _sources، templates
copyTree(SEEDS);

// ۲. قالب‌های سند
for (const entry of readdirSync(DOCS)) {
  put(join('templates', entry), render(readFileSync(join(DOCS, entry), 'utf8')));
}

// ۳. MOC هر فیچر — پوشهٔ مرحله ساخته نمی‌شود تا سندی نداشته باشد
const mocTemplate = readFileSync(join(DOCS, 'T - MOC فیچر.md'), 'utf8');
for (const f of features) {
  const body = mocTemplate
    .replaceAll('{{title}}', f.title)
    .replaceAll('{{date:YYYY-MM-DD}}', iso)
    .replace('title: "' + f.title + '"', `title: "${f.title} - نقشهٔ اسناد"`)
    .replace('description: قالب هاب فیچر.', `description: "صفحهٔ اول فیچر ${f.title}: همهٔ سندهای این فیچر، وضعیتشان و چیزهایی که هنوز نوشته نشده‌اند."`)
    .replace('tags: [moc]', `tags: [moc, feature/${f.slug}]`)
    .replace('product: ""', `product: "${product}"`)
    .replace('feature: ""', `feature: "${f.slug}"`)
    .replace('owner: ""', `owner: "${owner}"`);
  put(join('02-features', f.slug, `MOC - ${f.title}.md`), body);
}

// ۴. پوشه‌هایی که فایل ندارند ولی از روز اول لازم‌اند
if (!dry) for (const d of ['assets', '99-archive']) mkdirSync(join(vaultDir, d), { recursive: true });

// ۵. پوشه‌های پروژه (بیرون از ولت)
// lstat و نه existsSync، تا سیم‌لینک شکسته هم «موجود» حساب شود
const present = abs => { try { lstatSync(abs); return true; } catch { return false; } };

function putRoot(rel, make) {
  const abs = join(root, rel);
  if (present(abs)) { rootSkipped.push(rel); return; }
  rootCreated.push(rel);
  if (dry) return;
  mkdirSync(dirname(abs), { recursive: true });
  make(abs);
}

if (projectFolders) {
  const dirs = ['02-sources', '04-outputs', ...agents.map(a => `04-outputs/${a}`), '05-skills', '99-archive'];
  for (const d of dirs) putRoot(d, abs => mkdirSync(abs));
  putRoot('04-outputs/CHANGELOG.md', abs => writeFileSync(abs, `# چنج‌لاگ خروجی‌ها\n\n> هر خروجی ساخته‌شده یک سطر دارد: نسخه، تاریخ، سازنده و چه چیزی عوض شد. تازه‌ترین بالا.\n\n| نسخه | تاریخ | سازنده | چه چیزی |\n|---|---|---|---|\n| | | | |\n`, 'utf8'));
}

// ۶. قاعده‌ها برای ایجنت‌ها: متن در CLAUDE.md، و AGENTS.md سیم‌لینک به همان
// Claude Code فایل CLAUDE.md را می‌خواند و Codex فایل AGENTS.md را؛ با سیم‌لینک متن فقط یک جا نگه داشته می‌شود.
function rules() {
  let text = readFileSync(RULES, 'utf8').replace(/^<!--[\s\S]*?-->\s*/, '');
  text = projectFolders
    ? text.replace(/<!-- \/?project-folders -->\n/g, '')
    : text.replace(/<!-- project-folders -->[\s\S]*?<!-- \/project-folders -->\n+/g, '');
  return `# ${product}\n\n` + text
    .replaceAll('<Vault>', vault)
    .replaceAll('<agents>', agents.map(a => `\`${a}/\``).join('، '));
}

const needsAgentsMd = agents.some(a => a !== 'claude');
const hasClaude = present(join(root, 'CLAUDE.md'));
const hasAgents = present(join(root, 'AGENTS.md'));
if (!hasClaude && !hasAgents) {
  putRoot('CLAUDE.md', abs => writeFileSync(abs, rules(), 'utf8'));
  if (needsAgentsMd) putRoot('AGENTS.md', abs => symlinkSync('CLAUDE.md', abs));
} else {
  // فایل موجود دست نمی‌خورد؛ فقط گفته می‌شود چه مانده
  if (hasClaude) rootSkipped.push('CLAUDE.md');
  if (hasAgents) rootSkipped.push('AGENTS.md');
  notes.push(`قاعده‌ها به فایل موجود اضافه نشد. اگر در ${hasClaude ? 'CLAUDE.md' : 'AGENTS.md'} نیست، بلوک reference/claude-md-block.md را در آن بگذار.`);
  if (hasClaude && !hasAgents && needsAgentsMd) notes.push('Codex فایل CLAUDE.md را نمی‌خواند. از ریشهٔ پروژه اجرا کن: ln -s CLAUDE.md AGENTS.md');
  if (!hasClaude && hasAgents) notes.push('Claude Code به CLAUDE.md نیاز دارد. از ریشهٔ پروژه اجرا کن: ln -s AGENTS.md CLAUDE.md');
}

const label = dry ? 'ساخته می‌شود' : 'ساخته شد';
console.log(`ولت: ${vaultDir}`);
console.log(`${label} (${created.length}):`);
for (const f of created) console.log('  + ' + f);
if (skipped.length) {
  console.log(`دست‌نخورده ماند چون از قبل بود (${skipped.length}):`);
  for (const f of skipped) console.log('  = ' + f);
}
if (rootCreated.length) {
  console.log(`ریشهٔ پروژه، ${label} (${rootCreated.length}):`);
  for (const f of rootCreated) console.log('  + ' + f);
}
if (rootSkipped.length) {
  console.log(`ریشهٔ پروژه، دست‌نخورده ماند (${rootSkipped.length}):`);
  for (const f of rootSkipped) console.log('  = ' + f);
}
for (const n of notes) console.log('! ' + n);
