import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod'; 

// 1. 演唱会集合
const livesCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/lives' }),
  schema: z.object({
    id: z.string().optional(),
    slug: z.string().optional(),
    name: z.string(),
    full_name: z.string().optional(),
    date: z.union([z.string(), z.date()]).optional(),
    type: z.string().nullable().optional(),
    series: z.string().nullable().optional(),
    venue: z.string().nullable().optional(),
    images: z.string().nullable().optional(),
    comment: z.string().nullable().optional(),
    songs: z.array(z.string()).nullable().optional(),
    note: z.string().nullable().optional(),
  }).passthrough(),
});

// ★ 新增：Fes×LIVE 独立集合
const feslivesCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/feslives' }),
  schema: z.object({
    id: z.string().optional(),
    slug: z.string().optional(),
    name: z.string(),
    full_name: z.string().optional(),
    date: z.union([z.string(), z.date()]).optional(),
    type: z.string().nullable().optional(),
    series: z.string().nullable().optional(),
    venue: z.string().nullable().optional(),
    images: z.string().nullable().optional(),
    comment: z.string().nullable().optional(),
    songs: z.array(z.string()).nullable().optional(),
    note: z.string().nullable().optional(),
    link: z.string().nullable().optional(), 

  }).passthrough(),
});

// 2. 角色集合
const charactersCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/characters' }),
  schema: z.object({
    name: z.string(),
    card_character: z.string().optional(),
    en_name: z.string().optional(),
    nickname: z.string().optional(),
    color: z.string().optional(), // 角色代表色，如 "#F8B500"
    birthday: z.string(),
    height: z.number().optional(),
    hometown: z.string().optional(),
    unit: z.string().optional(),
    cv: z.string(), // 声优
    tags: z.array(z.string()).optional(), // 标签数组
    image: z.string().optional(), // 角色大图
    symbol: z.string().optional(), // 角色图标
    sticker: z.string().optional(), // 主页贴纸
    // ★ 这里定义你的 profile 数组结构
    profile: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ).optional(),
  }),
});

// 3. 声优集合
const membersCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/members' }), 
  schema: z.object({
    name: z.string(),
    en_name: z.string().optional(),
    nickname: z.string().optional(),    agency: z.string().optional(),
    birthday: z.string().optional(),
    hometown: z.string().optional(),
    height: z.number().optional(),
    character: z.string().optional(),
    image: z.string(),
    sticker: z.string().optional(),
    profile: z.array(
      z.object({
        label: z.string(),
        value: z.string(),
      })
    ).optional(),
  }),
});

// 4. 卡池集合
const cardsCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/cards' }),
  schema: z.object({
    id: z.string(),
    name: z.string(),
    date: z.string().nullable().optional(),
    character: z.string().nullable().optional(),
    note: z.string().nullable().optional(),
    tags: z.string().nullable().optional(),
    voice_1: z.string().nullable().optional(),
    voice_2: z.string().nullable().optional(),
    voice_3: z.string().nullable().optional(),
    voice_4: z.string().nullable().optional(),
    image_before: z.string().nullable().optional(),
    image_after: z.string().nullable().optional(),
    card_keywords: z.array(z.string()).optional(),
  }),
});

// 5. 歌曲集合
const songsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/songs' }),
  schema: z.object({
    name: z.string(),
    name_zh: z.string().nullable().optional(), 
    release_date: z.string().nullable().optional(),
    category: z.string().nullable().optional(),
    album: z.string().nullable().optional(),
    center: z.string().nullable().optional(),
    lyrics: z.string().nullable().optional(),
    music: z.string().nullable().optional(),
    arrange: z.string().nullable().optional(),
    movie: z.string().nullable().optional(),
    create_date: z.string().nullable().optional(),
    first_live: z.string().nullable().optional(),
    first_live_date: z.string().nullable().optional(),
    comment: z.string().nullable().optional(),
    lyrics_video: z.string().nullable().optional(),
    live_video: z.string().nullable().optional(),
    video: z.string().nullable().optional(),
    card: z.string().nullable().optional(),
    date: z.string().nullable().optional(),
    versions: z.array(z.string()).nullable().optional(),
  }).passthrough(),
});

// 6. 四格漫画集合
const comicsCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/comics' }),
  schema: z.object({
    episode: z.string(),
    date: z.string().optional(),
    note: z.string().optional(),
    image: z.string().optional(),              
    images: z.array(z.string()).optional(),    
  }).passthrough(),
});

// 7. With×MEET 集合
const withmeetsCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/withmeets' }),
  schema: z.object({
    title: z.string(),
    date: z.union([z.string(), z.date()]).optional(), 
    image: z.string().optional(),                     
    description: z.string().optional(),               
    link: z.string().optional(),                      
    archive_link: z.string().optional(),              
    members: z.array(z.string()).optional(),          
    location: z.string().optional(),                  
    outfit: z.string().optional(),                    
    content: z.string().optional(),                   
  }).passthrough(),
});

// 8. 主线剧情集合
const storiesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/stories' }),
  schema: z.object({
    volume: z.string().optional(), // ★ 加上这一行
    chapter: z.number(),
    chapter_title: z.string(),
    date: z.string().optional(),
    image: z.string().optional(),       
    description: z.string().optional(), 
    episodes: z.array(z.object({
      title: z.string(),
      link: z.string(),
      comic_link: z.string().optional(),
      date: z.string().optional(),
  
    })),
    feslives: z.array(z.object({
      title: z.string(),    
      date: z.string().optional(), 
      location: z.string().optional(), 
      link: z.string(),        
    })).optional(),
  }).passthrough(),
});

// 9. 小说集合
const novelsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/novels' }),
  schema: z.object({
    title: z.string(),
    release_date: z.string().optional(),
    date: z.string().optional(),         
    image: z.string().optional(),       
    series: z.string().optional(),       
    timeline: z.string().optional(),     
    description: z.string().optional(),  
    link: z.string().optional(),         
    video_link: z.string().optional(),   
    comic_link_1: z.string().optional(),
    comic_link_2: z.string().optional(),
  }).passthrough(),
});

// ★10 新增：广播集合
const radiosCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/radios' }), // ★ 注意这里是 yaml 和 radios
  schema: z.object({
    program_name: z.string(),
    short_name: z.string().optional(),
    start_date: z.string().optional(),
    end_date: z.string().optional(),
    status: z.string().optional(),
    hosts: z.array(z.string()).optional(),
    image: z.string().optional(),
    description: z.string().optional(),
    episodes: z.array(z.object({
      title: z.string(),
      date: z.string().optional(),
      guests: z.string().optional(),
      note: z.string().optional(),
      link: z.string().optional(),
    })).optional(),
  }).passthrough(),
});

//11. books 集合
const booksCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/books' }), 
  schema: z.object({
    title: z.string(),
    description: z.string().optional(),
    source: z.string().optional(), // ★ 加上这一行
    date: z.string(), 
    cover: z.string(), // 列表页展示的封面图
  }),
});

// 12. sehasu 集合
const sehasuCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/sehasu' }),
  schema: z.object({
    program_name: z.string(),
    short_name: z.string(),
    start_date: z.string(),
    end_date: z.string().optional(),
    status: z.string(),
    image: z.string(),
    description: z.string(),
    episodes: z.array(z.object({
      title: z.string(),
      date: z.string(),
      note: z.string().optional(),
      link: z.string(),
      members: z.array(z.string()).optional(), 
    })),
  }),
});


// 13. supporting 集合
const supportingCollection = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/supporting' }),
  schema: z.object({
    episodes: z.array(z.object({
      name: z.string(),
      relationship: z.string().optional(),
      image: z.string().optional(),
      description: z.string().optional(),
    })),
  }),
});
// 在 config.ts 中新增
const unitsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/units' }),
  schema: z.object({
    name: z.string(),
    en_name: z.string().optional(),
    color: z.string().optional(),
    image: z.string().optional(),
    symbol: z.string().optional(),
    members: z.array(z.string()).optional(), // 成员名单
    description: z.string().optional(),      // 一句话简介
  }),
});

export const collections = {
  lives: livesCollection,
  feslives: feslivesCollection,   // ★ 新增：Fes×LIVE 集合导出
  characters: charactersCollection,
  members: membersCollection,
  cards: cardsCollection,
  songs: songsCollection,
  comics: comicsCollection,
  withmeets: withmeetsCollection,
  stories: storiesCollection,
  novels: novelsCollection,
  radios: radiosCollection, // ★ 导出s
  books: booksCollection,
  sehasu: sehasuCollection,
  supporting: supportingCollection,
  units: unitsCollection,
};