import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dirPath = path.join(__dirname, 'src', 'content', 'radios');
if (!fs.existsSync(dirPath)) {
  console.error(`找不到文件夹：${dirPath}`);
  process.exit(1);
}

const files = fs.readdirSync(dirPath).filter(f => f.endsWith('.yaml') || f.endsWith('.yml'));
let totalModified = 0;

files.forEach(file => {
  const filePath = path.join(dirPath, file);
  const lines = fs.readFileSync(filePath, 'utf-8').split('\n');
  let modified = false;
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    
    // 找到每一集的起点
    if (line.trim().startsWith('- title:')) {
      const titleIndentMatch = line.match(/^(\s*)/);
      const titleIndent = titleIndentMatch ? titleIndentMatch[1] : '';
      const childIndent = titleIndent + '  '; // 默认子项比 title 多两个空格
      
      let hasNote = false;
      let noteIndex = -1;
      let hasLinkSharp = false;
      let insertPos = -1;

      // 寻找这一集结束的位置，并检查 note 和 link
      for (let j = i + 1; j < lines.length; j++) {
        const checkLine = lines[j];
        if (checkLine.trim().startsWith('- title:')) break; // 下一集开始了

        // 记录插入位置（放在 date、guests 或 link 前）
        if (insertPos === -1 && /^\s*(date:|guests:|link:)/.test(checkLine)) {
          insertPos = j;
        }

        if (checkLine.trim().startsWith('note:')) {
          hasNote = true;
          noteIndex = j;
        }
        if (checkLine.trim().match(/^link:\s*(["'])#\1/)) {
          hasLinkSharp = true;
        }
      }

      if (insertPos === -1) insertPos = i + 1; // 兜底

      // 处理 note
      let noteText = "";
      if (hasNote) {
        // 提取现有 note 内容
        const noteMatch = lines[noteIndex].match(/note:\s*(["'])(.*?)\1/);
        if (noteMatch) {
          noteText = noteMatch[2].trim();
        }
      }

      // 如果 link 是 "#"，追加生肉
      if (hasLinkSharp && !noteText.includes("生肉")) {
        noteText = noteText ? `${noteText}，生肉` : "生肉";
        modified = true;
      }

      // 如果原本有 note 行，但缩进错了，或者原本没有 note 但我们需要生肉
      if (hasNote) {
        const currentIndentMatch = lines[noteIndex].match(/^(\s*)/);
        const currentIndent = currentIndentMatch ? currentIndentMatch[1] : '';
        
        // 如果缩进不对，或者内容需要更新
        if (currentIndent !== childIndent || lines[noteIndex] !== `${childIndent}note: "${noteText}"`) {
          // 删掉旧的错误行
          lines.splice(noteIndex, 1);
          if (noteIndex < insertPos) insertPos--; // 修正插入位置
          // 插入正确格式的行
          lines.splice(insertPos, 0, `${childIndent}note: "${noteText}"`);
          modified = true;
          // 因为改动较大，重新开始当前集的解析
          continue;
        }
      } else if (noteText) {
        // 原本没 note，但现在需要加（因为 link 是 #）
        lines.splice(insertPos, 0, `${childIndent}note: "${noteText}"`);
        modified = true;
        continue;
      }
    }
    i++;
  }

  if (modified) {
    fs.writeFileSync(filePath, lines.join('\n'), 'utf-8');
    console.log(`✅ 已修复并更新: ${file}`);
    totalModified++;
  }
});

console.log(`\n🎉 修复完成！共处理了 ${totalModified} 个文件。`);