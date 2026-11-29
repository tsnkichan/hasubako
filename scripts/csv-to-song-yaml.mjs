import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'csv-parse/sync';
import * as yaml from 'js-yaml';

const CSV_FILE = process.argv[2] ?? 'songs.csv';
const OUT_DIR = process.argv[3] ?? 'output_yaml/songs';

/* ---------- 文本清理工具 ---------- */
// 单行字段：去掉换行和首尾空格
const clean = s => String(s ?? '').replace(/\r?\n/g, ' ').trim();

// ★ 多行字段专用：保留换行，去掉每行首尾空白，压缩连续空行
function cleanMulti(s) {
  return String(s ?? '')
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map(l => l.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')   // 最多保留一个空行
    .replace(/^\n+|\n+$/g, '');   // 去掉首尾空行
}

/* ---------- 日期处理工具 ---------- */
function isoDate(s) {
  const str = String(s ?? '').trim();
  // 遇到空值、横线或 Excel 的 ###### 直接返回 null
  if (!str || str === '————' || str === '----' || str.includes('#')) return null;
  
  // 处理 Excel 序列号 (如 44713)
  if (/^\d{4,5}$/.test(str)) {
    const n = parseInt(str, 10);
    const ms = (n - 25569) * 86400 * 1000;
    const d = new Date(ms);
    if (isNaN(d.getTime())) return null;
    return d.toISOString().slice(0, 10);
  }
  
  // 处理日期字符串
  const m = str.match(/^(\d{4})[/.\-年](\d{1,2})[/.\-月]?(\d{1,2})?/);
  if (!m) return null;
  const y = m[1];
  const mo = String(m[2]).padStart(2, '0');
  const d = String(m[3] ?? '1').padStart(2, '0');
  return `${y}-${mo}-${d}`;
}

function prune(o) {
  for (const k of Object.keys(o)) {
    const v = o[k];
    if (v == null || v === '' || (Array.isArray(v) && !v.length)) delete o[k];
  }
  return o;
}

/* ---------- 读取 CSV ---------- */
const rows = parse(fs.readFileSync(CSV_FILE, 'utf8'), {
  bom: true,
  columns: true,
  relax_column_count: true,
  skip_empty_lines: true,
});

const songs = [];
const missingSlug = [];

for (const row of rows) {
  const name = clean(row['name']);
  if (!name) continue;

  const slug = clean(row['slug']);
  if (!slug) {
    missingSlug.push(name);
    continue;
  }

  const releaseDate = isoDate(row['release_date']);
  const createDateRaw = clean(row['create_date']);
  const isCover = clean(row['album']) === 'lovelive系列' || clean(row['album']) === '翻唱';

  // 处理创作时间
  let create_date;
  if (createDateRaw === '传统曲') {
    create_date = '传统曲';
  } else if (createDateRaw === '————' || createDateRaw === '') {
    create_date = undefined;
  } else {
    create_date = isoDate(createDateRaw) ?? createDateRaw;
  }

  // 处理日历时间 (取较早的)
  let date;
  if (!create_date) {
    date = releaseDate || undefined;
  } else if (create_date === '传统曲') {
    date = releaseDate || undefined;
  } else if (!releaseDate) {
    date = create_date;
  } else {
    date = create_date > releaseDate ? releaseDate : create_date;
  }

  // 处理版本号
  const versionRaw = clean(row['version']);
  const versions = versionRaw
    ? versionRaw.split('、').map(v => v.replace(/<br>/g, '').trim()).filter(Boolean)
    : [];

  // 组装 YAML 数据
  const yamlData = prune({
    name,
    release_date: releaseDate ?? undefined,
    category: isCover ? 'cover' : (clean(row['category']) || undefined),
    album: isCover ? undefined : (clean(row['album']) || undefined),
    center: clean(row['center']) || undefined,
    create_date,
    first_live: clean(row['first live']) || undefined,
    first_live_date: isoDate(row['first live date']) ?? undefined,
    
    // ★ 这里改用了 cleanMulti 保留换行
    review: cleanMulti(row['review']) || undefined,
    quote: cleanMulti(row['quote']) || undefined,
    
    lyrics_video: clean(row['Lyrics Video']) || undefined,
    live_video: clean(row['live影像']) || undefined,
    card: clean(row['card']) || undefined,
    date,
    versions: versions.length ? versions : undefined,
  });

  songs.push({ slug, data: yamlData });
}

/* ---------- 输出文件 ---------- */
fs.rmSync(OUT_DIR, { recursive: true, force: true });
fs.mkdirSync(OUT_DIR, { recursive: true });

for (const { slug, data } of songs) {
  const file = path.join(OUT_DIR, `${slug}.yaml`);
  // js-yaml 遇到 \n 会自动使用 | 块标量，完美支持多行文本
  fs.writeFileSync(file, yaml.dump(data, { lineWidth: -1, sortKeys: false }), 'utf8');
}

console.log(`✔ 生成 ${songs.length} 首 → ${OUT_DIR}`);
if (missingSlug.length) {
  console.log(`✘ ${missingSlug.length} 首缺 slug：`);
  missingSlug.forEach(n => console.log('  - ' + n));
}