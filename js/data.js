// 汉字小花园：60 个常用字
window.THEMES = [
  { id: "nature", name: "自然天气", icon: "🌈", color: "#7CC8F0", soft: "#E3F4FD" },
  { id: "animal", name: "可爱动物", icon: "🐾", color: "#F49AB5", soft: "#FDEAF1" },
  { id: "food",   name: "美味食物", icon: "🍎", color: "#F2B33D", soft: "#FFF3D6" },
  { id: "body",   name: "身体动作", icon: "✋", color: "#6CC4A1", soft: "#E3F6EE" },
  { id: "life",   name: "生活日常", icon: "🏠", color: "#A493E8", soft: "#EEEAFC" },
  { id: "family", name: "家人学校", icon: "💛", color: "#F29A6B", soft: "#FDEBE1" }
];

window.CHARS = [
  { c: "日", py: "rì", w: "日出", s: "早上，我们一起看日出。", t: "nature" },
  { c: "月", py: "yuè", w: "月亮", s: "晚上，月亮又圆又亮。", t: "nature" },
  { c: "山", py: "shān", w: "大山", s: "远处的大山上有很多树。", t: "nature" },
  { c: "水", py: "shuǐ", w: "喝水", s: "多喝水，身体才会棒棒的。", t: "nature" },
  { c: "火", py: "huǒ", w: "火苗", s: "蜡烛的小火苗一闪一闪的。", t: "nature" },
  { c: "云", py: "yún", w: "白云", s: "天上的白云像棉花糖。", t: "nature" },
  { c: "雨", py: "yǔ", w: "下雨", s: "下雨了，我撑起小雨伞。", t: "nature" },
  { c: "风", py: "fēng", w: "大风", s: "风吹过来，树叶沙沙响。", t: "nature" },
  { c: "花", py: "huā", w: "花朵", s: "花园里开满了五颜六色的花。", t: "nature" },
  { c: "星", py: "xīng", w: "星星", s: "天上的星星一闪一闪的。", t: "nature" },

  { c: "猫", py: "māo", w: "小猫", s: "小猫喜欢晒太阳。", t: "animal" },
  { c: "狗", py: "gǒu", w: "小狗", s: "小狗摇着尾巴跑过来。", t: "animal" },
  { c: "鸟", py: "niǎo", w: "小鸟", s: "小鸟在树上唱歌。", t: "animal" },
  { c: "鱼", py: "yú", w: "小鱼", s: "小鱼在水里游来游去。", t: "animal" },
  { c: "马", py: "mǎ", w: "小马", s: "小马在草地上跑得很快。", t: "animal" },
  { c: "牛", py: "niú", w: "奶牛", s: "奶牛身上有黑白的花纹。", t: "animal" },
  { c: "羊", py: "yáng", w: "小羊", s: "小羊在山坡上吃青草。", t: "animal" },
  { c: "兔", py: "tù", w: "兔子", s: "小兔子的耳朵长长的。", t: "animal" },
  { c: "鸡", py: "jī", w: "小鸡", s: "小鸡在院子里找虫子吃。", t: "animal" },
  { c: "鸭", py: "yā", w: "鸭子", s: "鸭子在池塘里游泳。", t: "animal" },

  { c: "米", py: "mǐ", w: "米饭", s: "我每天都吃米饭。", t: "food" },
  { c: "面", py: "miàn", w: "面条", s: "妈妈给我煮了一碗面条。", t: "food" },
  { c: "果", py: "guǒ", w: "苹果", s: "红红的苹果真甜。", t: "food" },
  { c: "菜", py: "cài", w: "青菜", s: "多吃青菜，身体好。", t: "food" },
  { c: "蛋", py: "dàn", w: "鸡蛋", s: "早饭我吃了一个鸡蛋。", t: "food" },
  { c: "奶", py: "nǎi", w: "牛奶", s: "我每天早上喝一杯牛奶。", t: "food" },
  { c: "茶", py: "chá", w: "喝茶", s: "爷爷喜欢坐下来喝茶。", t: "food" },
  { c: "糖", py: "táng", w: "糖果", s: "这块糖果甜甜的。", t: "food" },
  { c: "瓜", py: "guā", w: "西瓜", s: "夏天吃西瓜最凉快。", t: "food" },
  { c: "桃", py: "táo", w: "桃子", s: "桃子熟了，又大又甜。", t: "food" },

  { c: "手", py: "shǒu", w: "小手", s: "吃饭前要洗小手。", t: "body" },
  { c: "口", py: "kǒu", w: "口水", s: "张开小口，啊，看牙齿。", t: "body" },
  { c: "目", py: "mù", w: "目光", s: "小猫的目光一直看着我。", t: "body" },
  { c: "耳", py: "ěr", w: "耳朵", s: "小兔子的耳朵长长的。", t: "body" },
  { c: "足", py: "zú", w: "足球", s: "哥哥最喜欢踢足球。", t: "body" },
  { c: "牙", py: "yá", w: "刷牙", s: "每天早晚都要刷牙。", t: "body" },
  { c: "头", py: "tóu", w: "头发", s: "妹妹的头发扎成两个小辫子。", t: "body" },
  { c: "心", py: "xīn", w: "开心", s: "收到礼物，我很开心。", t: "body" },
  { c: "走", py: "zǒu", w: "走路", s: "我们走路去公园。", t: "body" },
  { c: "跑", py: "pǎo", w: "跑步", s: "早上，爸爸带我去跑步。", t: "body" },

  { c: "门", py: "mén", w: "大门", s: "请轻轻地关门。", t: "life" },
  { c: "车", py: "chē", w: "汽车", s: "红色的汽车开过来了。", t: "life" },
  { c: "船", py: "chuán", w: "小船", s: "小船在河上慢慢地走。", t: "life" },
  { c: "书", py: "shū", w: "看书", s: "我喜欢看漂亮的图画书。", t: "life" },
  { c: "笔", py: "bǐ", w: "铅笔", s: "我用铅笔写汉字。", t: "life" },
  { c: "衣", py: "yī", w: "衣服", s: "天冷了，要多穿一件衣服。", t: "life" },
  { c: "伞", py: "sǎn", w: "雨伞", s: "下雨天，我带着小雨伞。", t: "life" },
  { c: "灯", py: "dēng", w: "台灯", s: "晚上，我打开台灯看书。", t: "life" },
  { c: "床", py: "chuáng", w: "小床", s: "晚上九点，我上床睡觉。", t: "life" },
  { c: "球", py: "qiú", w: "皮球", s: "我和妹妹一起拍皮球。", t: "life" },

  { c: "爸", py: "bà", w: "爸爸", s: "爸爸下班回家了。", t: "family" },
  { c: "妈", py: "mā", w: "妈妈", s: "妈妈做的饭菜真好吃。", t: "family" },
  { c: "家", py: "jiā", w: "回家", s: "放学了，我高高兴兴回家。", t: "family" },
  { c: "学", py: "xué", w: "学习", s: "我喜欢学习写汉字。", t: "family" },
  { c: "校", py: "xiào", w: "学校", s: "我们的学校门口有一棵大树。", t: "family" },
  { c: "老", py: "lǎo", w: "老师", s: "老师笑着夸我写得好。", t: "family" },
  { c: "师", py: "shī", w: "老师", s: "老师在黑板上写字。", t: "family" },
  { c: "朋", py: "péng", w: "朋友", s: "我和朋友一起做游戏。", t: "family" },
  { c: "友", py: "yǒu", w: "友好", s: "好朋友之间要互相帮助。", t: "family" },
  { c: "妹", py: "mèi", w: "妹妹", s: "妹妹笑起来真可爱。", t: "family" }
];

window.CHARS.forEach(function (item, i) {
  item.id = String(i + 1).padStart(2, "0");
});
