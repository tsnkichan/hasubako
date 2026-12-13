// rename-wxms.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 目标文件夹（请确保文件夹路径正确，如果原图在 public/wxms，这里就是 public/wxms）
const targetDir = path.join(__dirname, 'public', 'wxms');

if (!fs.existsSync(targetDir)) {
  console.error(`❌ 找不到文件夹: ${targetDir}`);
  process.exit(1);
}

const files = fs.readdirSync(targetDir);
let count = 0;

files.forEach(file => {
  // 匹配各种 with_ 开头的奇怪格式
  // 正则解释：
  // ^with_        : 以 with_ 开头
  // (?:20)?       : 可选的 20 前缀
  // (\d{2})       : 2位年份
  // (\d{2})       : 2位月份
  // (\d{2})       : 2位日期
  // .*            : 中间随便什么字符（比如 .jpg）
  // \.webp$       : 以 .webp 结尾
  const match = file.match(/^with_(?:20)?(\d{2})(\d{2})(\d{2}).*\.webp$/i);

  if (match) {
    const [_, year2, month, day] = match;
    
    // 如果年份只有2位，补全为 2023
    const fullYear = year2.length === 2 ? `20${year2}` : year2;
    
    // 拼接成新的文件名，例如 2023-05-08.webp
    const newName = `${fullYear}-${month}-${day}.webp`;
    
    const oldPath = path.join(targetDir, file);
    const newPath = path.join(targetDir, newName);

    // 防止覆盖同名文件
    if (fs.existsSync(newPath)) {
      console.warn(`⚠️ 跳过，目标文件已存在: ${file} -> ${newName}`);
      return;
    }

    fs.renameSync(oldPath, newPath);
    console.log(`✅ 已重命名: ${file} -> ${newName}`);
    count++;
  }
});

console.log(`\n🎉 处理完成！共修改了 ${count} 个文件。`);