window.LEARNING_PROJECT = {
    id: 'chiikawa-learning',
    storagePrefix: 'chiikawaLearning',
    title: '吉伊卡哇人物劇情測驗',
    subtitle: '看提示分辨角色、篇章與世界觀設定',
    catalogTitle: '人物劇情圖鑑',
    catalogSubtitle: '把人物、配角與重要劇情放在一起記',
    guideTitle: '人物劇情對照',
    guideSubtitle: '依類型整理主要角色、配角與篇章',
    visualType: 'character',
    sourceNote: '粉絲學習用整理；示意圖為非官方簡化符號，不使用原作圖像、商標或官方素材。劇情描述以常見已公開篇章印象為主。',
    quizHelp: '先看分類、關鍵行為、常見關係與篇章核心事件。',
    labels: {
        item: '項目',
        group: '分類',
        name: '名稱',
        combo: '分類+名稱',
        catalog: '圖鑑',
        quiz: '測驗',
        guide: '對照',
        groupAll: '全部分類',
        family: '類型',
        year: '核心印象',
        cue: '記憶點',
        search: '搜尋人物、篇章、關係、關鍵事件'
    },
    questions: {
        group: '這個提示屬於哪一類？',
        name: '這個提示對應哪個人物或劇情？',
        combo: '選出正確的分類與名稱'
    },
    items: [
        {
            id: 'chiikawa',
            group: '主要角色',
            name: '吉伊卡哇',
            family: '主角',
            year: '努力又容易害怕',
            difficulty: 'easy',
            tags: ['主角', '白色', '努力'],
            cues: ['故事核心角色', '常常緊張、哭泣但仍努力面對任務', '重視朋友與小小日常', '考試與討伐常呈現成長感'],
            art: { type: 'character', shape: 'small', body: '#f7f3ec', panel: '#d9e1e4', accent: '#e9a9ad', dark: '#2a3037', mood: 'worried', badge: '主角' }
        },
        {
            id: 'hachiware',
            group: '主要角色',
            name: '小八貓',
            family: '朋友',
            year: '可靠又樂觀',
            difficulty: 'easy',
            tags: ['藍白', '朋友', '吐槽'],
            cues: ['吉伊卡哇最親近的朋友之一', '常用樂觀語氣鼓勵大家', '會說話與解釋狀況', '在冒險中常扮演支撐角色'],
            art: { type: 'character', shape: 'cat', body: '#dfeffc', panel: '#76a8cf', accent: '#e7a6aa', dark: '#24313a', mood: 'happy', badge: '朋友' }
        },
        {
            id: 'usagi',
            group: '主要角色',
            name: '兔兔',
            family: '朋友',
            year: '自由奔放',
            difficulty: 'easy',
            tags: ['黃色', '兔耳', '行動派'],
            cues: ['行為最難預測的主要角色', '常以叫聲與動作表達', '戰鬥與危機時意外可靠', '喜歡直接行動、節奏很快'],
            art: { type: 'character', shape: 'rabbit', body: '#f2cf63', panel: '#eadf9a', accent: '#e59a80', dark: '#2a3037', mood: 'happy', badge: '兔' }
        },
        {
            id: 'momonga',
            group: '朋友與配角',
            name: '飛鼠',
            family: '小型角色',
            year: '任性可愛',
            difficulty: 'medium',
            tags: ['飛鼠', '任性', '可愛'],
            cues: ['常用撒嬌與任性推動笑點', '外表可愛但行為很自我', '與勞動、交換身體等設定有關聯感', '常讓旁人困擾'],
            art: { type: 'character', shape: 'flying', body: '#efd5ea', panel: '#f5edf2', accent: '#d283aa', dark: '#2a3037', mood: 'happy', badge: '飛鼠' }
        },
        {
            id: 'kurimanju',
            group: '朋友與配角',
            name: '栗子饅頭',
            family: '前輩角色',
            year: '成熟吃喝系',
            difficulty: 'medium',
            tags: ['前輩', '吃喝', '沉穩'],
            cues: ['常展現像大人一樣的吃喝日常', '反應沉穩而有餘裕', '和主角群形成生活經驗差', '常以美食與飲品建立印象'],
            art: { type: 'character', shape: 'round', body: '#b67b47', panel: '#e8d3b5', accent: '#d8a263', dark: '#33251e', mood: 'neutral', badge: '前輩' }
        },
        {
            id: 'rakko',
            group: '朋友與配角',
            name: '海獺師傅',
            family: '強者前輩',
            year: '討伐高手',
            difficulty: 'medium',
            tags: ['海獺', '師傅', '強者'],
            cues: ['被視為討伐能力很強的前輩', '有成熟可靠的氣場', '和主角群的弱小形成對比', '常被記成戰鬥力高的角色'],
            art: { type: 'character', shape: 'round', body: '#9b7656', panel: '#eadfce', accent: '#d7a24d', dark: '#2f251f', mood: 'neutral', badge: '強者' }
        },
        {
            id: 'shisa',
            group: '朋友與配角',
            name: '獅薩',
            family: '打工夥伴',
            year: '認真修行',
            difficulty: 'medium',
            tags: ['獅薩', '打工', '認真'],
            cues: ['常和拉麵、打工與師徒關係連在一起', '個性認真努力', '有沖繩獅子意象', '和鎧甲人篇章容易一起記'],
            art: { type: 'character', shape: 'round', body: '#f0b467', panel: '#f4d8a1', accent: '#d9784d', dark: '#30241d', mood: 'happy', badge: '打工' }
        },
        {
            id: 'kani-furuhonya',
            group: '朋友與配角',
            name: '古本屋',
            family: '朋友角色',
            year: '安靜溫柔',
            difficulty: 'hard',
            tags: ['古本屋', '螃蟹', '朋友'],
            cues: ['常與飛鼠互動而被記住', '個性溫柔低調', '後來有螃蟹相關稱呼印象', '屬於配角但人氣很高'],
            art: { type: 'character', shape: 'small', body: '#f2c7b8', panel: '#f6e6df', accent: '#d06b63', dark: '#2f2a2a', mood: 'neutral', badge: '古本' }
        },
        {
            id: 'pochette-armor',
            group: '鎧甲人',
            name: '小包鎧甲人',
            family: '管理者角色',
            year: '溫和照顧',
            difficulty: 'medium',
            tags: ['鎧甲人', '小包', '照顧'],
            cues: ['常與小包、商品或照顧感連結', '屬於鎧甲人系統中的溫和角色', '外表是鎧甲但對小傢伙友善', '可用配件印象辨識'],
            art: { type: 'character', shape: 'armor', body: '#eef0e8', panel: '#d8dee5', accent: '#c64f36', dark: '#333b45', metal: '#c7ced5', badge: '小包' }
        },
        {
            id: 'labor-armor',
            group: '鎧甲人',
            name: '勞動鎧甲人',
            family: '工作管理',
            year: '派工與報酬',
            difficulty: 'medium',
            tags: ['鎧甲人', '勞動', '工作'],
            cues: ['常與工作、任務、報酬制度連在一起', '像管理員一樣安排小傢伙勞動', '是世界觀制度感的代表', '和除草、討伐任務容易一起記'],
            art: { type: 'character', shape: 'armor', body: '#dfe5e8', panel: '#bfc8cf', accent: '#2f8798', dark: '#2d3540', metal: '#b6c0c8', badge: '勞動' }
        },
        {
            id: 'ramen-armor',
            group: '鎧甲人',
            name: '拉麵鎧甲人',
            family: '店主角色',
            year: '郎拉麵',
            difficulty: 'medium',
            tags: ['鎧甲人', '拉麵', '店主'],
            cues: ['和郎拉麵篇章強烈相關', '常被記成拉麵店的鎧甲人', '和獅薩的打工線有關', '美食日常與工作制度交會'],
            art: { type: 'character', shape: 'armor', body: '#efe5d4', panel: '#d3b98a', accent: '#d86f3f', dark: '#3a3029', metal: '#d0c4b2', badge: '拉麵' }
        },
        {
            id: 'anoko',
            group: '朋友與配角',
            name: '那孩子',
            family: '巨大強者',
            year: '可愛與危險反差',
            difficulty: 'hard',
            tags: ['巨大', '怪異', '反差'],
            cues: ['外表或記憶和小傢伙世界有反差', '和巨大強、異變感連在一起', '帶出世界觀陰影', '不是單純可愛角色'],
            art: { type: 'character', shape: 'round', body: '#f3d7df', panel: '#a46a78', accent: '#e59aa2', dark: '#2d2529', mood: 'neutral', badge: '那孩子' }
        },
        {
            id: 'kabutomushi',
            group: '朋友與配角',
            name: '甲蟲',
            family: '神祕生物',
            year: '可愛到不安',
            difficulty: 'medium',
            tags: ['甲蟲', '神祕', '異變'],
            cues: ['一開始有寵物般的可愛感', '後續帶出不安與異樣', '和吉伊卡哇的情感牽動很深', '容易與甲蟲篇一起記'],
            art: { type: 'character', shape: 'round', body: '#7c5b3f', panel: '#4a3426', accent: '#d8a263', dark: '#211a16', mood: 'neutral', badge: '甲蟲' }
        },
        {
            id: 'deka-tsuyo',
            group: '世界觀設定',
            name: '巨大強',
            family: '危險存在',
            year: '世界觀陰影',
            difficulty: 'hard',
            tags: ['怪物', '危險', '反差'],
            cues: ['代表小可愛世界中的巨大危險', '和討伐、異變、失控感相關', '讓作品不只是日常療癒', '常帶出可愛與恐怖並存'],
            art: { type: 'character', shape: 'round', body: '#5d6670', panel: '#3d454f', accent: '#d04d3e', dark: '#171b21', mood: 'neutral', badge: '巨大' }
        },
        {
            id: 'subjugation',
            group: '劇情篇章',
            name: '討伐',
            family: '任務篇章',
            year: '賺報酬也有危險',
            difficulty: 'easy',
            tags: ['任務', '戰鬥', '報酬'],
            cues: ['小傢伙會接任務打怪', '可愛角色面對真實危險', '成功後可獲得報酬', '是世界觀中工作制度的一部分'],
            art: { type: 'character', shape: 'story', body: '#ebf0f2', panel: '#738493', accent: '#c64f36', dark: '#2e3741', light: '#ffffff', badge: '討伐' }
        },
        {
            id: 'weeding-exam',
            group: '劇情篇章',
            name: '除草檢定',
            family: '考試篇章',
            year: '努力讀書',
            difficulty: 'easy',
            tags: ['考試', '除草', '努力'],
            cues: ['資格考與努力學習的代表篇章', '吉伊卡哇面對考試壓力', '和勞動制度有關', '可用書本與練習印象記住'],
            art: { type: 'character', shape: 'story', body: '#e8f2e8', panel: '#78a56f', accent: '#d8a236', dark: '#2d4030', light: '#ffffff', badge: '檢定' }
        },
        {
            id: 'labor-system',
            group: '世界觀設定',
            name: '勞動制度',
            family: '生活制度',
            year: '打工與任務',
            difficulty: 'medium',
            tags: ['工作', '報酬', '鎧甲人'],
            cues: ['小傢伙需要透過工作獲得報酬', '鎧甲人常扮演管理角色', '把可愛日常接上現實壓力', '討伐、除草、打工都可歸入這個脈絡'],
            art: { type: 'character', shape: 'story', body: '#eef0e8', panel: '#9aa7b2', accent: '#2f8798', dark: '#303944', light: '#ffffff', badge: '勞動' }
        },
        {
            id: 'rou-ramen',
            group: '劇情篇章',
            name: '郎拉麵',
            family: '美食與打工',
            year: '吃拉麵與工作',
            difficulty: 'medium',
            tags: ['拉麵', '鎧甲人', '獅薩'],
            cues: ['拉麵店相關篇章', '和拉麵鎧甲人、獅薩容易一起記', '美食日常帶出角色關係', '也是工作與修行的舞台'],
            art: { type: 'character', shape: 'story', body: '#f1e3c8', panel: '#d7a45f', accent: '#c64f36', dark: '#3b3028', light: '#fff8ea', badge: '拉麵' }
        },
        {
            id: 'pajama-parties',
            group: '劇情篇章',
            name: '睡衣派對隊',
            family: '歌曲與表演',
            year: '可愛表演背後有危機',
            difficulty: 'medium',
            tags: ['睡衣', '表演', '歌曲'],
            cues: ['以歌曲、舞台與可愛隊伍建立印象', '表面歡樂但劇情有危機感', '常被記成作品中反差很強的篇章', '和團體表演意象相關'],
            art: { type: 'character', shape: 'story', body: '#e8dff2', panel: '#9b80b5', accent: '#d28cb1', dark: '#3a3044', light: '#ffffff', badge: '睡衣' }
        },
        {
            id: 'black-shooting-star',
            group: '劇情篇章',
            name: '黑色流星',
            family: '願望篇章',
            year: '願望與代價',
            difficulty: 'hard',
            tags: ['流星', '願望', '時間感'],
            cues: ['和願望實現的誘惑有關', '帶有不安與代價感', '讓日常情境變得異常', '常被記成氣氛偏詭異的篇章'],
            art: { type: 'character', shape: 'story', body: '#202633', panel: '#3c4658', accent: '#d8a236', dark: '#121820', light: '#f1d27a', badge: '流星' }
        },
        {
            id: 'siren-island',
            group: '劇情篇章',
            name: '塞壬島',
            family: '旅行篇章',
            year: '觀光與危機',
            difficulty: 'hard',
            tags: ['島', '塞壬', '旅行'],
            cues: ['主角群離開平常場景到島上', '觀光、食物與危機並存', '塞壬相關角色推動事件', '篇幅較長、資訊量較大'],
            art: { type: 'character', shape: 'story', body: '#dcebed', panel: '#71a9b5', accent: '#d7a236', dark: '#263d48', light: '#ffffff', badge: '島' }
        },
        {
            id: 'kabutomushi-arc',
            group: '劇情篇章',
            name: '甲蟲篇',
            family: '神祕生物篇章',
            year: '可愛與不安',
            difficulty: 'medium',
            tags: ['甲蟲', '異樣', '情感'],
            cues: ['吉伊卡哇和甲蟲建立情感', '可愛互動逐漸轉向不安', '呈現作品的反差敘事', '和甲蟲角色需要一起記'],
            art: { type: 'character', shape: 'story', body: '#eadfcf', panel: '#7a5c3c', accent: '#d8a263', dark: '#33251e', light: '#fff8ea', badge: '甲蟲' }
        },
        {
            id: 'body-swap-hint',
            group: '世界觀設定',
            name: '交換與異變',
            family: '詭異設定',
            year: '身份不穩定',
            difficulty: 'hard',
            tags: ['異變', '身份', '反差'],
            cues: ['作品中有外表、身份或狀態改變的不安感', '常和飛鼠、巨大強等討論連在一起', '不是單純日常搞笑設定', '理解劇情陰影時很重要'],
            art: { type: 'character', shape: 'story', body: '#e6e2ec', panel: '#7d738b', accent: '#c64f36', dark: '#302b38', light: '#ffffff', badge: '異變' }
        },
        {
            id: 'food-moments',
            group: '世界觀設定',
            name: '美食日常',
            family: '生活橋段',
            year: '療癒與關係',
            difficulty: 'easy',
            tags: ['美食', '日常', '療癒'],
            cues: ['吃東西常是角色關係的核心橋段', '可愛療癒感最容易出現', '也常和打工報酬連動', '栗子饅頭與拉麵篇都可歸入這個印象'],
            art: { type: 'character', shape: 'story', body: '#f0dfc6', panel: '#d9a263', accent: '#c64f36', dark: '#3a3026', light: '#fff8ea', badge: '美食' }
        },
        {
            id: 'certification-growth',
            group: '世界觀設定',
            name: '考證與成長',
            family: '努力線',
            year: '資格帶來機會',
            difficulty: 'medium',
            tags: ['考試', '努力', '成長'],
            cues: ['資格、檢定與工作機會相連', '吉伊卡哇的努力常透過考試呈現', '失敗與重試是情緒重點', '除草檢定是代表例子'],
            art: { type: 'character', shape: 'story', body: '#edf2e7', panel: '#8fb779', accent: '#d8a236', dark: '#2f4030', light: '#ffffff', badge: '成長' }
        }
    ]
};

window.LEARNING_PROJECT.quizScopes = [
    { key: 'all', label: '全部' },
    { key: 'character', label: '人物', include: ['character'] },
    { key: 'story', label: '劇情', include: ['story'] }
];
window.LEARNING_PROJECT.defaultQuizScope = 'all';
window.LEARNING_PROJECT.balanceQuizScopes = ['character', 'story'];
window.LEARNING_PROJECT.quizMeta = ['difficulty'];
window.LEARNING_PROJECT.correctDelay = 520;
window.LEARNING_PROJECT.hideQuizBadge = true;

const CHIIKAWA_STORY_IDS = new Set([
    'subjugation',
    'weeding-exam',
    'labor-system',
    'rou-ramen',
    'pajama-parties',
    'black-shooting-star',
    'siren-island',
    'kabutomushi-arc',
    'body-swap-hint',
    'food-moments',
    'certification-growth'
]);

window.LEARNING_PROJECT.items.forEach(item => {
    item.quizScope = CHIIKAWA_STORY_IDS.has(item.id) ? 'story' : 'character';
    item.quizQuestion = item.quizScope === 'story'
        ? '根據劇情線索選出篇章或設定'
        : '根據角色線索選出人物';
    item.quizCues = item.cues;
});
