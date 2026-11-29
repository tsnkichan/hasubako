import fs from 'fs';
import path from 'path';

// 目标文件夹路径
const storiesDir = path.join(process.cwd(), 'src/content/stories');

// 检查文件夹是否存在
if (!fs.existsSync(storiesDir)) {
  console.error(`❌ 找不到文件夹: ${storiesDir}`);
  process.exit(1);
}

const files = fs.readdirSync(storiesDir);
let count = 0;

files.forEach(file => {
  // 只处理 .md 文件
  if (!file.endsWith('.md')) return;

  const filePath = path.join(storiesDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // 1. 识别 Volume 的值
  let volumeValue = '';
  if (file.startsWith('103')) {
    volumeValue = '103';
  } else if (file.startsWith('104')) {
    volumeValue = '104';
  } else if (file.startsWith('105')) {
    volumeValue = '105';
  } else if (file.startsWith('interlude')) {
    volumeValue = 'interlude';
  } else {
    console.log(`⏭️ 跳过 (无法识别期数): ${file}`);
    return;
  }

  // 2. 如果文件已经包含 volume 字段，跳过，避免重复添加
  if (content.includes('\nvolume:')) {
    console.log(`⏭️ 跳过 (已存在 volume): ${file}`);
    return;
  }

  // 3. 使用正则找到第一个 '---' 和 第二个 '---' 之间的内容
  // 我们将在第二个 '---' 之前插入 volume 字段
  const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---/;
  const match = content.match(frontmatterRegex);

  if (match) {
    const fullFrontmatter = match[0]; // 整个 --- xxx ---
    const yamlContent = match[1];     // 里面的字段内容
    
    // 在 YAML 内容的最前面加上 volume，拼装回原文件
    const newYamlContent = `volume: "${volumeValue}"\n${yamlContent}`;
    const newFrontmatter = `---\n${newYamlContent}\n---`;
    content = content.replace(frontmatterRegex, newFrontmatter);

    // 4. 写入文件
    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`✅ 成功添加 volume: "${volumeValue}" 到 ${file}`);
    count++;
  } else {
    console.log(`⚠️ 格式错误 (找不到 --- 头部): ${file}`);
  }
});

console.log(`\n处理完毕！共修改了 ${count} 个文件。`);