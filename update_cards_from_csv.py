import os
import pandas as pd
import re

# ==========================================
# 配置路径
# ==========================================
CSV_FILE = 'cards.csv'  # 你的 CSV 文件路径
YAML_DIR = 'src/content/cards' # 你的 YAML 文件夹路径

def clean_text(text):
    """清理文本并格式化为 YAML 的 | 块状字符串"""
    if pd.isna(text) or str(text).strip() == "":
        return '""' # 如果是空，返回空字符串
    
    # 把 Windows 的 \r\n 统一成 \n，防止 YAML 格式错乱
    text = str(text).replace('\r\n', '\n').strip()
    
    # 检查是否包含换行符，如果有，使用 | 块状语法
    if '\n' in text:
        # YAML 的 | 语法要求下面的每一行前面至少有 2 个空格缩进
        indented = '\n'.join(['  ' + line for line in text.split('\n')])
        return '\n' + indented
    else:
        # 单行文本，直接用双引号包裹，并转义内部的双引号
        text = text.replace('"', '\\"')
        return f'"{text}"'

def main():
    if not os.path.exists(CSV_FILE):
        print(f"找不到 {CSV_FILE}，请检查路径。")
        return

    if not os.path.exists(YAML_DIR):
        print(f"找不到目录 {YAML_DIR}，请检查路径。")
        return

    # 1. 读取 CSV 文件（因为你的表头有一行，数据从第二行开始）
    # 加上 encoding='utf-8-sig' 防止中文乱码
    try:
        df = pd.read_csv(CSV_FILE, encoding='utf-8-sig')
    except Exception as e:
        print(f"读取 CSV 失败: {e}")
        return

    # 2. 遍历 CSV 的每一行
    success_count = 0
    skip_count = 0

    for index, row in df.iterrows():
        # 获取素材 ID
        raw_id = row.get('素材ID')
        if pd.isna(raw_id):
            continue
        
        # 把类似 "1" 的 ID 转换成字符串，并去除多余空格
        card_id = str(int(raw_id)) if isinstance(raw_id, (int, float)) else str(raw_id).strip()
        
        # 构建对应的 yaml 文件路径
        yaml_path = os.path.join(YAML_DIR, f"{card_id}.yaml")
        
        if not os.path.exists(yaml_path):
            print(f"⚠️ 找不到对应的 YAML 文件，跳过: {yaml_path}")
            skip_count += 1
            continue

        # 3. 提取要更新的内容
        date_val = row.get('卡池时间')
        # 处理时间格式，比如把 2023/05/20 改成 2023-05-20
        if pd.notna(date_val) and str(date_val).strip() != "":
            date_str = str(date_val).strip().replace('/', '-')
            # 如果只有年月日，用双引号包裹
            date_yaml = f'"{date_str}"'
        else:
            date_yaml = '""'
            
        note = clean_text(row.get('备注'))
        voice_1 = clean_text(row.get('入手语音'))
        voice_2 = clean_text(row.get('卡面语音1'))
        voice_3 = clean_text(row.get('卡面语音2'))
        voice_4 = clean_text(row.get('语音3')) # CSV 里是语音3，对应 YAML 里的 voice_4

        # 4. 读取原 YAML 文件内容
        with open(yaml_path, 'r', encoding='utf-8') as f:
            content = f.read()

        # 5. 使用正则替换掉对应的字段（支持有无双引号、支持多行块）
        def replace_field(content, field_name, new_value):
            # 匹配 field_name: "..." 或者 field_name: | ... 直到下一个非缩进行
            pattern = rf'^{field_name}:\s*(?:".*?"|[\s\S]*?(?=\n[a-zA-Z_]+:|$))'
            # 构建替换的字符串
            replacement = f'{field_name}: {new_value}'
            
            # 检查原文件里有没有这个字段
            if re.search(rf'^{field_name}:', content, flags=re.MULTILINE):
                # 替换现有的
                return re.sub(pattern, replacement, content, count=1, flags=re.MULTILINE)
            else:
                # 如果原文件没有这个字段，直接追加在文件末尾
                return content + f'\n{replacement}\n'

        # 执行替换
        new_content = content
        new_content = replace_field(new_content, 'date', date_yaml)
        new_content = replace_field(new_content, 'note', note)
        new_content = replace_field(new_content, 'voice_1', voice_1)
        new_content = replace_field(new_content, 'voice_2', voice_2)
        new_content = replace_field(new_content, 'voice_3', voice_3)
        new_content = replace_field(new_content, 'voice_4', voice_4)

        # 6. 写回文件
        with open(yaml_path, 'w', encoding='utf-8') as f:
            f.write(new_content)
        
        print(f"✅ 已更新: {card_id}.yaml")
        success_count += 1

    print(f"\n全部完成！成功更新 {success_count} 个文件，跳过 {skip_count} 个文件。")

if __name__ == '__main__':
    main()