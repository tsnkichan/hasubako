const fs = require('fs');
const path = require('path');

// ★ 这里填你的图片文件夹名字，和第一步建的文件夹名字一致
const folderPath = './img-to-rename'; 

// 检查文件夹是否存在
if (!fs.existsSync(folderPath)) {
  console.error(`❌ 找不到文件夹: ${folderPath}，请检查路径是否正确！`);
  process.exit(1);
}

const files = fs.readdirSync(folderPath);
// 过滤出所有的 .webp 文件（包括 xxx.jpg.webp）
const webpFiles = files.filter(file => file.toLowerCase().endsWith('.webp'));

console.log(`找到 ${webpFiles.length} 个 webp 文件，开始处理...\n`);

webpFiles.forEach(file => {
  const oldPath = path.join(folderPath, file);
  let newName = null;

  // 匹配 8 位纯数字 (例如 20231015)
  const dateMatch = file.match(/(\d{4})(\d{2})(\d{2})/);

  if (dateMatch) {
    // 将提取到的日期重组，强制使用 .webp 后缀
    // 如果你想保留 with_ 前缀，把这行改成 with_${...}
    newName = `${dateMatch[1]}-${dateMatch[2]}-${dateMatch[3]}.webp`;
  } else {
    // 检查是否已经是标准格式 (2025-12-04.webp)
    const dashMatch = file.match(/^(\d{4})-(\d{2})-(\d{2})\.webp$/i);
    if (dashMatch) {
      console.log(`⏭️ 跳过 (已是标准格式): ${file}`);
      return;
    }
    console.log(`⚠️ 跳过 (无法识别日期): ${file}`);
    return;
  }

  if (file === newName) return;

  const newPath = path.join(folderPath, newName);

  if (fs.existsSync(newPath)) {
    console.log(`❌ 失败 (重名冲突): ${newName}`);
  } else {
    fs.renameSync(oldPath, newPath);
    console.log(`✅ 成功: ${file}  -->  ${newName}`);
  }
});

console.log('\n处理完毕！');