import { writeFileSync } from 'node:fs';

// 硬编码这 6 场演出的数据，直接绕过文件读取和解析
const shows = [
  {
    id: "fes-rec-103-first-crossing-day1",
    name: "103期 Fes×ReC：LIVE ～first crossing～ Day.1",
    date: "2024-09-12",
    venue: "Zepp Haneda(TOKYO)",
    series: "Fes×ReC",
    songs: ["Dream Believers", "Mix shake!!", "千変万華", "眩耀夜行", "Holiday∞Holiday", "KNOT", "Mirage Voyage", "Take It Over", "Tragic Drops", "アイデンティティ", "ココン東西", "ノンフィクションヒーローショー", "ド！ド！ド！", "DEEPNESS", "永遠のEuphoria"]
  },
  {
    id: "fes-rec-103-first-crossing-day2",
    name: "103期 Fes×ReC：LIVE ～first crossing～ Day.2",
    date: "2024-09-13",
    venue: "Zepp Haneda(TOKYO)",
    series: "Fes×ReC",
    songs: ["On your mark", "ド！ド！ド！", "ノンフィクションヒーローショー", "ココン東西", "ハクチューアラモード", "Sparkly Spot", "Take It Over", "Mirage Voyage", "KNOT", "Reflection in the mirror", "眩耀夜行", "千変万華", "Mix shake!!", "DEEPNESS", "永遠のEuphoria", "Dream Believers", "Tragic Drops", "アイデンティティ", "Holiday∞Holiday"],
    note: "Day.2 有 13:00/16:00/19:00 三回公演，songs 为三回合并去重。13:00：On your mark / ド！ド！ド！ / ノンフィクションヒーローショー / ココン東西 / ハクチューアラモード / Sparkly Spot / Take It Over / Mirage Voyage / KNOT / Reflection in the mirror / 眩耀夜行 / 千変万華 / Mix shake!! / DEEPNESS (ReC Ver.) / 永遠のEuphoria；16:00：Dream Believers / KNOT / Mirage Voyage / Take It Over / Tragic Drops / Reflection in the mirror / 眩耀夜行 / 千変万華 / Mix shake!! / アイデンティティ / ココン東西 / ノンフィクションヒーローショー / ド！ド！ド！ / DEEPNESS (ReC Ver.) / 永遠のEuphoria；19:00：On your mark / Mix shake!! / 千変万華 / 眩耀夜行 / Holiday∞Holiday / Sparkly Spot / Take It Over / Mirage Voyage / KNOT / ド！ド！ド！ / ノンフィクションヒーローショー / ココン東西 / ハクチューアラモード / DEEPNESS (ReC Ver.) / 永遠のEuphoria"
  },
  {
    id: "fes-rec-103-first-crossing-extra-day1",
    name: "103期 Fes×ReC：LIVE ～first crossing～【追加公演】Day.1",
    date: "2025-01-23",
    venue: "Zepp Osaka Bayside",
    series: "Fes×ReC",
    songs: ["Dream Believers", "Reflection in the mirror", "眩耀夜行", "Special Thanks", "Mix shake!!", "Sparkly Spot", "Take It Over", "青とシャボン", "KNOT", "アイデンティティ", "ココン東西", "ミルク", "ド！ド！ド！", "DEEPNESS", "永遠のEuphoria"]
  },
  {
    id: "fes-rec-103-first-crossing-extra-day2",
    name: "103期 Fes×ReC：LIVE ～first crossing～【追加公演】Day.2",
    date: "2025-01-24",
    venue: "Zepp Osaka Bayside",
    series: "Fes×ReC",
    songs: ["On your mark", "アイデンティティ", "ココン東西", "ミルク", "ド！ド！ド！", "KNOT", "Mirage Voyage", "Take It Over", "Tragic Drops", "Mix shake!!", "千変万華", "眩耀夜行", "Holiday∞Holiday", "DEEPNESS", "永遠のEuphoria", "Dream Believers", "Sparkly Spot", "青とシャボン", "ノンフィクションヒーローショー", "ハクチューアラモード", "Reflection in the mirror", "Special Thanks"],
    note: "Day.2 有 13:00/16:00/19:00 三回公演，songs 为三回合并去重。13:00：On your mark / アイデンティティ / ココン東西 / ミルク / ド！ド！ド！ / KNOT / Mirage Voyage / Take It Over / Tragic Drops / Mix shake!! / 千変万華 / 眩耀夜行 / Holiday∞Holiday / DEEPNESS (ReC Ver.) / 永遠のEuphoria；16:00：Dream Believers / Sparkly Spot / Take It Over / 青とシャボン / KNOT / Mix shake!! / 千変万華 / 眩耀夜行 / Holiday∞Holiday / ド！ド！ド！ / ノンフィクションヒーローショー / ココン東西 / ハクチューアラモード / DEEPNESS (ReC Ver.) / 永遠のEuphoria；19:00：On your mark / Reflection in the mirror / 眩耀夜行 / Special Thanks / Mix shake!! / KNOT / Mirage Voyage / Take It Over / Tragic Drops / ド！ド！ド！ / ノンフィクションヒーローショー / ココン東西 / ハクチューアラモード / DEEPNESS (ReC Ver.) / 永遠のEuphoria"
  },
  {
    id: "fes-rec-103-105-day1",
    name: "103-105th Fes×ReC Day.1",
    date: "2026-01-21",
    venue: "Zepp Haneda(TOKYO)",
    series: "Fes×ReC",
    songs: ["アイドゥーミー！", "ノンフィクションヒーローショー", "全方位キュン♡", "WAWO!", "KNOT", "COMPASS", "アンペア", "千変万華", "ユメワズライ", "Celebration!", "十六夜セレーネ", "シアター生き様", "Colorfulness", "ちょ、尊いLOVE", "Echoes Beyond", "Dream Believers"],
    note: "M02 ノンフィクションヒーローショー (MCP103) / M03 全方位キュン♡ (MCP104) / M04 WAWO! (MCP105) / M05 KNOT (DC103) / M06 COMPASS (DC104) / M07 アンペア (DC105) / M08 千変万華 (CB103) / M09 ユメワズライ (CB104) / M10 Celebration! (CB105) / M11 十六夜セレーネ (EN) / M12 シアター生き様 (EN) / M13 Colorfulness / M14 ちょ、尊いLOVE / M15 Echoes Beyond (初) / M16 Dream Believers 103-105th Ver."
  },
  {
    id: "fes-rec-103-105-day2",
    name: "103-105th Fes×ReC Day.2",
    date: "2026-01-22",
    venue: "Zepp Haneda(TOKYO)",
    series: "Fes×ReC",
    songs: ["アイドゥーミー！", "眩耀夜行", "ユメワズライ", "可惜夜花火", "Mirage Voyage", "COMPASS", "ブルウモーメント", "ハクチューアラモード", "全方位キュン♡", "Very! Very! COCO夏っ", "フュージョンクラスト", "シアター生き様", "ハッピー至上主義！", "Nεw Black", "Echoes Beyond", "Dream Believers", "Take It Over", "太陽であれ！", "Holiday∞Holiday", "フルーツパンチ", "ココン東西", "ニャオシグニャル", "片翼のトリバガ", "Pleasure Feather", "Reflection in the mirror", "Sparkly Spot", "アイデンティティ", "Retrofuture"],
    note: "Day.2 有 11:30/14:30/19:00 三回公演，songs 为三回合并去重。11:30：アイドゥーミー！/ 眩耀夜行 (CB103) / ユメワズライ (CB104) / 可惜夜花火 (CB105) / Mirage Voyage (DC103) / COMPASS (DC104) / ブルウモーメント (DC105) / ハクチューアラモード (MCP103) / 全方位キュン♡ (MCP104) / Very! Very! COCO夏っ (MCP105) / フュージョンクラスト (EN) / シアター生き様 (EN) / ハッピー至上主義！ / Nεw Black / Echoes Beyond / Dream Believers 103-105th Ver.；14:30：アイドゥーミー！/ Take It Over (DC103) / COMPASS (DC104) / 太陽であれ！ (DC105) / Holiday∞Holiday (CB103) / ユメワズライ (CB104) / フルーツパンチ (CB105) / ココン東西 (MCP103) / 全方位キュン♡ (MCP104) / ニャオシグニャル (MCP105) / 片翼のトリバガ (EN) / シアター生き様 (EN) / Pleasure Feather / ちょ、尊いLOVE / Echoes Beyond / Dream Believers 103-105th Ver.；19:00：アイドゥーミー！/ Reflection in the mirror (CB103) / Sparkly Spot (DC103) / アイデンティティ (MCP103) / Colorfulness / ユメワズライ (CB104) / COMPASS (DC104) / 全方位キュン♡ (MCP104) / Celebration! (CB105) / アンペア (DC105) / WAWO! (MCP105) / Retrofuture (EN) / シアター生き様 (EN) / Nεw Black / Echoes Beyond / Dream Believers 103-105th Ver."
  }
];

const outDir = './src/content/lives/';

shows.forEach(show => {
  const fileName = `${show.date}-${show.id}.yaml`;
  
  // 组装最终的对象，type 强制为 live
  const finalData = {
    name: show.name,
    series: show.series,
    type: "live", 
    date: show.date,
    venue: show.venue,
    songs: show.songs
  };
  if (show.note) finalData.note = show.note;

  // 写文件（JSON 是合法的 YAML，不用依赖 yaml 库）
  const yamlStr = JSON.stringify(finalData, null, 2);
  writeFileSync(outDir + fileName, yamlStr, 'utf8');
  console.log(`✅ 已生成: ${fileName}`);
});

console.log(`\n🎉 强行生成完毕！共 ${shows.length} 个文件。请去左侧把原来的 fes-rec.yaml 删掉！`);