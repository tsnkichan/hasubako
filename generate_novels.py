import os

folder_name = "src/content/novels"
os.makedirs(folder_name, exist_ok=True)

# 数据结构：(文件名, 标题, 发布日期, 图片, 系列, 正文简介, 外链, 漫画链接)
# 文件名统一按角色拼音或特征命名，前缀为 39 到 47
novels_data = [
    ("walk-39-nayuki.md", "百生吟子「海月笼丛云 布偶重见日」", "2024-05-20", "/novels/walk-39.webp", "散步日记 ~Cerise Bouquet~", "文本 藍藤唯、みかみてれん、矢野俊策／オルクス\n翻译：锺楼守 校对：中须霞", "", ""),
    ("walk-40-kaho.md", "日野下花帆「Holiday? Holiday!」", "2024-05-20", "/novels/walk-40.webp", "散步日记 ~Cerise Bouquet~", "文本 藍藤唯、みかみてれん、矢野俊策／オルクス\n翻译：柿子 荇子 さくら 校对：中须霞", "", ""),
    ("walk-41-kozue.md", "乙宗梢「六手莲弹」", "2024-05-20", "/novels/walk-41.webp", "散步日记 ~Cerise Bouquet~", "文本 藍藤唯、みかみてれん、矢野俊策／オルクス\n翻译：五十嵐若葉 校对：中须霞", "", ""),
    ("walk-42-kosuzu.md", "徒町小铃「从这里踏出，新的一步！」", "2024-05-20", "/novels/walk-42.webp", "散步日记 ~DOLLCHESTRA~", "文本：藍藤唯、みかみてれん、矢野俊策／オルクス\n图源：ijnkongo25 翻译：中须霞单推人 校对：七影蝶", "", ""),
    ("walk-43-sayaka.md", "村野沙耶香「蓝天与瓢虫」", "2024-05-20", "/novels/walk-43.webp", "散步日记 ~DOLLCHESTRA~", "文本：藍藤唯、みかみてれん、矢野俊策／オルクス\n图源：まいごう 翻译：柿子 校对：中须霞单推人", "", ""),
    ("walk-44-tsuzuri.md", "夕雾缀理「未完成，进行时。」", "2024-05-20", "/novels/walk-44.webp", "散步日记 ~DOLLCHESTRA~", "文本：藍藤唯、みかみてれん、矢野俊策／オルクス\n图源：まいごう 翻译：七影蝶 校对：中须霞单推人", "", ""),
    ("walk-45-hime.md", "安养寺姬芽「音乐与祝福的盛宴」", "2024-05-20", "/novels/walk-45.webp", "散步日记 ~Mira-Cra Park!~", "文本：藍藤唯、みかみてれん、矢野俊策／オルクス\n图源：まいごう 翻译：幻青冥 校对：中须霞单推人", "", ""),
    ("walk-46-rurino.md", "大泽瑠璃乃「小慈，你看好了。」", "2024-05-20", "/novels/walk-46.webp", "散步日记 ~Mira-Cra Park!~", "文本：藍藤唯、みかみてれん、矢野俊策／オルクス\n图源：まいごう 翻译：中须霞单推人", "", ""),
    ("walk-47-megumi.md", "藤岛慈「有史以来最艰苦的战斗」", "2024-05-20", "/novels/walk-47.webp", "散步日记 ~Mira-Cra Park!~", "（文本截断，请补充完整）", "", ""),
]

template = """---
title: "{title}"
release_date: "{release_date}"
image: "{image}"
series: "{series}"
date: ""
description: |
{description}
link: "{link}"
comic_link: "{comic_link}"
---

"""

for item in novels_data:
    filename, title, release_date, image, series, description, link, comic_link = item
    
    # 处理多行 description 的缩进
    formatted_desc = "\n".join(f"  {line}" for line in description.split("\n"))
    
    content = template.format(
        title=title,
        release_date=release_date,
        image=image,
        series=series,
        description=formatted_desc,
        link=link,
        comic_link=comic_link
    )
    
    filepath = os.path.join(folder_name, filename)
    
    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"已生成: {filepath}")

print("所有散步日记小说生成完毕！")