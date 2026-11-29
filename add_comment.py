import os

folder_path = "src/content/lives"

if not os.path.exists(folder_path):
    print(f"错误：找不到文件夹 {folder_path}")
    exit()

# 定义替换前后的字符串
old_str = "/lives/events/"
new_str = "/images/events/"

count = 0

for filename in os.listdir(folder_path):
    if not filename.endswith(('.yaml', '.yml')):
        continue
        
    filepath = os.path.join(folder_path, filename)
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 如果文件里包含旧路径，则进行替换
    if old_str in content:
        new_content = content.replace(old_str, new_str)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(new_content)
            
        print(f"已替换路径: {filename}")
        count += 1

print(f"\n全部处理完毕！共修改了 {count} 个文件。")