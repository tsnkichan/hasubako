import fs from 'fs';
import path from 'path';

// 1. 你的 csv 路径
const csvFilePath = './date.csv'; 
// 2. 生成的 yaml 存放的目录
const outputBaseDir = './src/content/comics';

// 读取 CSV
const csvContent = fs.readFileSync(csvFilePath, 'utf-8');
const lines = csvContent.split('\n').filter(line => line.trim() !== '');

// 跳过第一行表头
for (let i = 1; i < lines.length; i++) {
  const line = lines[i];
  const [episode, dateRaw] = line.split(',');

  if (!episode) continue;

  const cleanEpisode = episode.trim();
  // 把 2023/4/15 变成 2023-04-15
  const cleanDate = dateRaw ? dateRaw.trim().replace(/\//g, '-') : '';

  // 判断是哪一期，建立对应的文件夹
  let folderName = 'extra';
  if (cleanEpisode.startsWith('103-')) folderName = '103';
  else if (cleanEpisode.startsWith('104-')) folderName = '104';
  else if (cleanEpisode.startsWith('105-')) folderName = '105';

  const targetDir = path.join(outputBaseDir, folderName);
  
  // 如果文件夹不存在，自动创建
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // 生成 YAML 内容 (注意这里路径带了 folderName 并且是 .webp)
  const yamlContent = `episode: "${cleanEpisode}"
date: "${cleanDate}"
image: "/comics/${folderName}/${cleanEpisode}.webp"
`;

  // 写入文件
  const filePath = path.join(targetDir, `${cleanEpisode}.yaml`);
  fs.writeFileSync(filePath, yamlContent, 'utf-8');
  console.log(`✅ 生成了: ${filePath}`);
}

console.log('🎉 四格漫画 YAML 全部生成完毕！');