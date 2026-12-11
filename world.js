(() => {
  "use strict";

  function dish(name, origin, ingredient, reason, method, source, url) {
    return { name, origin, ingredient, reason, method, source, url };
  }

  const observances = [
    ["01-25", "人物", "彭斯诞辰", dish("哈吉斯配双泥", "英国 · 苏格兰", "哈吉斯、芜菁、土豆",
      "1 月 25 日是诗人罗伯特·彭斯的生日。苏格兰的彭斯晚宴会朗诵诗歌，再端上他写诗赞颂的哈吉斯。",
      "将买来的哈吉斯按包装说明加热，把芜菁和土豆分别煮软压泥，三样并排上桌。", "苏格兰旅游局",
      "https://www.visitscotland.com/things-to-do/events/burns-night")],
    ["02-10", "纪念日", "世界豆类日", dish("番茄红扁豆汤", "全球", "红扁豆、番茄、洋葱",
      "2 月 10 日是世界豆类日。今天选红扁豆做一锅浓汤，尝尝干豆煮散后自然变稠的口感。",
      "炒软洋葱，加入切碎的番茄、洗净的红扁豆和水，炖到豆粒绵软，配面包吃。", "联合国粮农组织",
      "https://www.fao.org/world-pulses-day/en/"), 2019],
    ["03-03", "节日", "雏祭", dish("雏祭彩色米果", "日本", "米果、热茶",
      "日本 3 月 3 日过雏祭。人们摆出雏人偶，在旁边供上桃花和小颗的雏霰米果。",
      "选一小袋雏霰，倒入浅碟，配一杯热茶。几种颜色混在一起就是这份点心的模样。", "日本农林水产省",
      "https://www.maff.go.jp/j/shokusan/gaisyoku/attach/pdf/inbound29-7.pdf#page=5")],
    ["03-14", "事件", "圆周率日", dish("圆形苹果派", "美国 · 旧金山", "苹果、肉桂、派皮",
      "1988 年 3 月 14 日，旧金山探索馆举办了首个圆周率日。英文的 pie 和 pi 同音，一只圆派也就成了庆祝的好道具。",
      "把切片苹果与肉桂装入圆派壳烤软；端上桌，沿着半径切开分食。", "旧金山探索馆 · 发起人访谈",
      "https://annex.exploratorium.edu/piers/media/pdf/10Questions_pi_Gourmet.pdf"), 1988],
    ["04-25", "纪念日", "澳新军团纪念日", dish("澳新军团燕麦饼", "澳大利亚 · 新西兰", "燕麦、椰蓉、金黄糖浆",
      "4 月 25 日是澳新军团纪念日。烘焙 Anzac biscuits 是澳大利亚家庭和社区参与纪念的一种方式。",
      "将燕麦、椰蓉和面粉拌入黄油糖浆糊，加按食谱化开的苏打粉，分成小团烤至金黄。", "澳大利亚战争纪念馆",
      "https://www.awm.gov.au/commemoration/anzac-day"), 1916],
    ["05-21", "纪念日", "国际茶日", dish("冷泡原叶茶", "全球", "原叶茶、饮用水",
      "5 月 21 日是联合国设立的国际茶日。选一种手边的原叶茶，尝尝它冷泡时的香气。",
      "依茶叶包装的冷泡用量加饮用水，放在冰箱冷藏浸泡，滤去茶叶饮用。", "联合国",
      "https://www.un.org/en/delegate/un-stamps-celebrate-international-tea-day"), 2020],
    ["05-30", "纪念日", "国际马铃薯日", dish("带皮烤土豆", "南美洲 · 安第斯山地", "土豆、橄榄油、粗盐",
      "5 月 30 日是国际马铃薯日。今天这盘土豆，可以一路追溯到安第斯山地驯化马铃薯的历史。",
      "将洗净的土豆切成小块，拌油和盐烤至边缘焦黄、中间松软，趁热吃。", "联合国粮农组织",
      "https://www.fao.org/family-farming/detail/en/c/1738150/"), 2024],
    ["06-28", "纪念日", "秘鲁酸橘汁腌鱼日", dish("青柠海鲜配红薯", "秘鲁", "熟虾、青柠、洋葱、红薯",
      "6 月 28 日是秘鲁的酸橘汁腌鱼日。这个家庭版本沿用青柠、洋葱和红薯的搭配，主料换成熟虾。",
      "煮熟的虾放凉后与青柠汁、洋葱丝拌匀，旁边摆几片蒸红薯。", "秘鲁旅游局",
      "https://www.peru.travel/events/national-cebiche-day"), 2008],
    ["07-20", "事件", "阿波罗 11 号登月", dish("登月菜单里的桃子", "美国 · 阿波罗计划", "桃子、饼干",
      "1969 年 7 月 20 日，阿波罗 11 号登月舱着陆。NASA 记录的月面第一餐里有桃子和糖饼干，今天可以在地球上尝一份。",
      "将鲜桃或沥干的罐头桃切片，旁边放上小饼干，一软一脆分开品尝。", "美国国家航空航天局",
      "https://www3.nasa.gov/centers/kennedy/pdf/66772main_apollo11.pdf#page=6"), 1969],
    ["08-01", "节日", "瑞士国庆日", dish("瑞士国庆小圆面包", "瑞士", "小麦面粉、牛奶、黄油",
      "瑞士在 8 月 1 日庆祝国庆。面包师会做节日小面包，有时还会在顶上插一面小国旗。",
      "选一个黄油小圆面包，回烤至表皮微脆；切开涂上黄油，配早餐咖啡。", "瑞士国家旅游局",
      "https://www.myswitzerland.com/en-ch/experiences/events/taditional-events-summer/swiss-national-day-august-1st/"), 1891],
    ["09-24", "节日", "南非遗产日", dish("南非烤玉米", "南非", "整根玉米、黄油、盐",
      "9 月 24 日是南非遗产日。有人会围着 braai 烤炉相聚；除了肉，玉米棒也可以放上烤架。",
      "把玉米先煮熟，再放到烤盘或烤架上，转动烤出焦香，出炉抹少许黄油。", "南非旅游局",
      "https://live.southafrica.net/media/282593/ontmoet-zuid-afrika-algemene-brochure.pdf#page=16"), 1995],
    ["10-04", "纪念日", "肉桂卷日", dish("瑞典肉桂卷", "瑞典", "面粉、黄油、肉桂",
      "瑞典的肉桂卷甚至有自己的日子。每年 10 月 4 日，面包店和家庭烤箱里都有这款肉桂黄油甜面包。",
      "将发好的甜面团擀平，抹肉桂糖黄油，卷起切段，二次发酵后烘烤。", "瑞典旅游局",
      "https://visitsweden.com/what-to-do/food-drink/recipes/cinnamon-buns-recipe/"), 1999],
    ["11-01", "节日", "亡灵节", dish("亡灵节面包", "墨西哥", "甜面包、砂糖",
      "11 月初，墨西哥许多家庭以亡灵节祭坛纪念逝去的亲人，祭品中常有 pan de muerto，也会放上亲人爱吃的食物。",
      "在墨西哥烘焙店找一只 pan de muerto，切开和家人分享，也聊聊各自记得的家常味道。", "史密森尼美国国家历史博物馆",
      "https://americanhistory.si.edu/explore/stories/remembering-life-day-dead")],
    ["11-02", "节日", "亡灵节", dish("墨西哥玉米热可可", "墨西哥", "可可、玛莎玉米粉、肉桂、水",
      "亡灵节期间，有些家庭会在祭坛摆上亲人喜欢的饮食。热可可和玉米可可饮 champurrado 都是当地记录的例子。",
      "将玛莎玉米粉用凉水调开，倒入煮过肉桂的水中，加入巧克力，小火搅拌煮熟至浓稠。",
      "墨西哥国立自治大学 · 亡灵节祭坛饮食", "https://www.personal.unam.mx/Docs/Cendi/dia-de-muertos-elementos-de-la-ofrenda.pdf#page=6")],
    ["12-12", "节日", "瓜达卢佩圣母节", dish("玉米叶蒸塔马尔", "墨西哥", "玉米面团、玉米叶、豆馅",
      "12 月 12 日是瓜达卢佩圣母节。墨西哥裔社区的庆祝餐桌上常有 tamales，蒸透的玉米叶一剥开，就是带馅的玉米面团。",
      "把调软的玛莎玉米面团抹在泡软的玉米叶上，加一勺熟豆馅，包好蒸至面团定型、容易脱叶。", "圣贝纳迪诺教区报",
      "https://www.icbyte.org/index.php/news/diocesan-news/2165-a-user-s-guide-to-the-feast-of-our-lady-of-guadalupe")],
    ["12-13", "节日", "露西亚节", dish("藏红花露西亚面包", "瑞典", "藏红花、葡萄干、面粉",
      "12 月 13 日是瑞典的露西亚节。金黄色的 lussekatter 通常卷成 S 形，两端各嵌一颗葡萄干。",
      "用少许藏红花给甜面团上色，分条后将两端向相反方向卷起，点上葡萄干再烘烤。", "瑞典旅游局",
      "https://visitsweden.com/what-to-do/culture-history-and-art/swedish-traditions/christmas/gingerbread-house-and-magic-swedish-christmas/")],
    ["12-31", "节日", "除夕跨年", dish("跨年荞麦面", "日本", "荞麦面、葱、日式高汤",
      "日本许多人在一年最后一天吃一碗年越荞麦面，用一餐为旧年收尾。",
      "将荞麦面煮好沥干，放进热汤，撒上葱花；也可加一片油豆腐。", "日本国家旅游局",
      "https://www.japan.travel/en/au/news-blog/how-to-celebrate-new-year-like-a-tokyo-local-5-japanese-customs-not-to-miss/")],
    ["L1-1", "节日", "春节", dish("花生酥油角", "中国 · 粤港", "面皮、花生、椰丝",
      "今天是农历正月初一。粤港过年有吃油角的习俗，弯弯的外形像小元宝，咬开有甜馅也有咸馅。",
      "取现成的花生或椰丝油角，放在干燥小碟里，趁外皮酥脆时配热茶。", "香港旅游发展局",
      "https://www.discoverhongkong.com/tc/food-and-drink/traditional-dishes-to-eat-during-chinese-new-year.html")],
    ["L1-15", "节日", "元宵节", dish("姜糖水芝麻汤圆", "中国 · 香港", "糯米粉、黑芝麻、生姜",
      "正月十五元宵节，香港家庭会吃汤圆，取一家团聚的意思。用几片姜煮甜汤，芝麻馅的甜味更鲜明。",
      "将姜片和糖煮成甜汤。汤圆按包装说明煮至熟透，捞进糖水里。", "香港旅游发展局",
      "https://www.discoverhongkong.com/eng/culture/the-ultimate-guide-to-chinese-new-year-in-hong-kong.html")],
    ["L5-5", "节日", "端午节", dish("竹叶糯米粽", "中国", "糯米、粽叶、红豆或肉馅",
      "农历五月初五是端午。赛龙舟之外，各地也用粽叶包糯米，甜馅、咸馅各有拥趸。",
      "选一只喜欢的粽子，按包装说明彻底蒸热，剥开粽叶趁热吃。", "联合国教科文组织",
      "https://ich.unesco.org/en/RL/the-dragon-boat-festival-00225")],
    ["L8-15", "节日", "中秋节", dish("莲蓉月饼", "中国 · 香港", "莲蓉、饼皮、茶",
      "农历八月十五过中秋，香港有赏月、赏灯和分享月饼的习俗。一块月饼切成几小瓣，正好围桌分食。",
      "把莲蓉月饼切成小份，泡一壶清茶，与桌边的人分着吃。", "香港旅游发展局",
      "https://www.discoverhongkong.com/eng/events/mid-autumn-festival.html")]
  ];

  const everyday = [
    dish("番茄鱼饭", "塞内加尔", "鱼、碎米、番茄、胡萝卜",
      "塞内加尔的 ceebu jën 发源于圣路易岛的渔村。鱼、碎米和一锅蔬菜端上桌，各家配方都有自己的味道。",
      "用番茄和蔬菜炖熟鱼块，再用鱼汤煮米，最后让鱼和菜围在饭旁边。", "联合国教科文组织",
      "https://ich.unesco.org/en/RL/ceebu-jn-the-culinary-art-of-senegal-01748"),
    dish("时蔬古斯古斯", "北非 · 马格里布", "古斯古斯、胡萝卜、西葫芦",
      "从摩洛哥到突尼斯，古斯古斯常搭配随季节和家庭而变的蔬菜。这一碗也可以用市场里买得到的菜来配。",
      "将古斯古斯依说明蒸熟或泡开，蔬菜炖软后连汤浇上，用叉子轻轻拨松。", "联合国教科文组织",
      "https://ich.unesco.org/en/RL/knowledge-know-how-and-practices-pertaining-to-the-production-and-consumption-of-couscous-01602"),
    dish("椰香叻沙", "新加坡", "米粉、椰浆、豆腐泡、虾",
      "新加坡叻沙的汤底有椰浆和香料，豆腐泡最会吸汤。想让普通米粉换种吃法，可以从这碗开始。",
      "炒香叻沙酱，加椰浆和高汤，煮熟虾与豆腐泡，再浇到烫好的米粉上。", "新加坡旅游局",
      "https://www.visitsingapore.com/things-to-do/dining/local-food-and-drinks/"),
    dish("酸奶羊肉饭", "约旦", "羊肉、米饭、发酵干酸奶",
      "约旦的 mansaf 常在欢聚时上桌。发酵干酸奶 jameed 给羊肉汤带来特别的酸香，汤汁随后渗进底下的米饭。",
      "将泡开的 jameed 和羊肉汤调匀，放入炖软的羊肉继续煨，吃时把肉和汤舀在饭上。", "约旦旅游局",
      "https://international.visitjordan.com/page/13/feasting-in-jordan/"),
    dish("牛肉烤馅饼", "阿根廷", "面皮、牛肉、洋葱",
      "阿根廷各地都有自己的 empanada。面皮折成半月形，用手拿起就能吃到满满的肉馅。",
      "把炒香放凉的洋葱牛肉包进圆面皮，捏紧封口烤至金黄，配番茄辣酱。", "阿根廷旅游局",
      "https://www.argentina.travel/novedades/la-ruta-de-la-empanada-donde-degustar-este-clasico-argentino-en-buenos-aires"),
    dish("阿扎尔奶酪船饼", "格鲁吉亚", "面粉、奶酪、鸡蛋",
      "格鲁吉亚阿扎尔地区的 khachapuri 像一艘小船，船舱里装着奶酪和鸡蛋，掰下饼边就能蘸着吃。",
      "把面团捏成两端收尖的船形，放奶酪烤至熔化，再打入鸡蛋烤熟。", "格鲁吉亚国家旅游局",
      "https://georgia.travel/get-a-taste-of-khachapuri"),
    dish("蔬菜拌饭", "韩国", "米饭、菠菜、胡萝卜、辣椒酱",
      "韩国拌饭用一碗饭接住几种口感不同的配菜。用辣椒酱或酱油拌匀，就能尝到每一口各不相同的搭配。",
      "把烫熟的菠菜、炒软的胡萝卜丝和豆芽分别码在饭上，酱料少量多次拌入。", "韩国旅游发展局",
      "https://english.visitkorea.or.kr/svc/contents/contentsView.do?menuSn=476&vcontsId=140732"),
    dish("布鲁塞尔华夫饼", "比利时", "面粉、牛奶、糖粉",
      "布鲁塞尔式华夫饼通常是长方形，格子深，外壳脆、内里松软。最简单的吃法只需撒糖粉。",
      "把打好的华夫面糊倒进预热的华夫机，烤到表面酥脆；出炉后薄薄筛上糖粉。", "布鲁塞尔旅游局",
      "https://www.visit.brussels/en/visitors/where-to-eat/waffles"),
    dish("南印度扁豆饭", "印度", "米、扁豆、姜黄、孜然",
      "在泰米尔纳德邦的孔古地区，arisi paruppu sadam 把扁豆和米放在同一锅里。香料先入油，米粒再吸收汤汁。",
      "将孜然和姜黄炒香，放入洗净的米和扁豆，加水同煮至豆软饭熟。", "印度旅游部",
      "https://www.incredibleindia.gov.in/en/tamil-nadu/chennai/a-foodies-guide-to-trying-local"),
    dish("奶油鱼汤", "挪威", "鱼、鲜奶油、胡萝卜、韭葱",
      "挪威式鱼汤用鱼高汤托住奶油的香味，鱼块和细切的蔬菜同在一勺里。",
      "将蔬菜细丝放入鱼高汤煮软，加奶油后调成小火，放入鱼块煨熟。", "挪威旅游局",
      "https://www.visitnorway.com/things-to-do/food-and-drink/the-norwegian-cookbook/traditional-fish-soup/"),
    dish("甜菜红汤", "乌克兰", "甜菜、卷心菜、高汤",
      "乌克兰的红菜汤有许多家庭版本，甜菜带来鲜红的汤色。端上桌时，常搭配面包或蒜味小餐包。",
      "将甜菜切细丝，与卷心菜放进高汤炖软，按口味加一点醋，搭配面包。", "联合国教科文组织",
      "https://ich.unesco.org/en/USL/culture-of-ukrainian-borshch-cooking-01852"),
    dish("牙买加香料烤鸡", "牙买加", "鸡肉、多香果、百里香、辣椒",
      "牙买加 jerk 烹调法用多香果、百里香和辣椒给肉添香，当地的木火还会留下一层烟熏味。",
      "用香料和少量切碎的辣椒腌鸡肉，再放进烤箱烤至熟透，表面稍带焦色。", "牙买加旅游局",
      "https://www.visitjamaica.com/discover-jamaica/cuisine/iconic-meals/"),
    dish("鲜果蛋白霜饼", "新西兰", "蛋白霜、鲜奶油、水果",
      "在新西兰，鲜果与奶油常被堆放在烤好的 pavlova 上。脆壳、软心和带汁的果肉，一勺就能吃到三层。",
      "在烤好放凉的蛋白霜饼上铺一层打发奶油，放上切块鲜果，组装好就分食。", "新西兰旅游局",
      "https://www.newzealand.com/nz/feature/best-new-zealand-food-by-season/")
  ];

  // Spring Festival, Lantern Festival, Dragon Boat and Mid-Autumn respectively.
  // Hong Kong Observatory annual tables, first occurrence of each lunar month:
  // https://www.hko.gov.hk/en/gts/time/conversion.htm
  const lunarKeys = ["L1-1", "L1-15", "L5-5", "L8-15"];
  const festivalDates = {
    2020: ["01-25", "02-08", "06-25", "10-01"],
    2021: ["02-12", "02-26", "06-14", "09-21"],
    2022: ["02-01", "02-15", "06-03", "09-10"],
    2023: ["01-22", "02-05", "06-22", "09-29"],
    2024: ["02-10", "02-24", "06-10", "09-17"],
    2025: ["01-29", "02-12", "05-31", "10-06"],
    2026: ["02-17", "03-03", "06-19", "09-25"],
    2027: ["02-06", "02-20", "06-09", "09-15"],
    2028: ["01-26", "02-09", "05-28", "10-03"],
    2029: ["02-13", "02-27", "06-16", "09-22"],
    2030: ["02-03", "02-17", "06-05", "09-12"],
    2031: ["01-23", "02-06", "06-24", "10-01"],
    2032: ["02-11", "02-25", "06-12", "09-19"],
    2033: ["01-31", "02-14", "06-01", "09-08"],
    2034: ["02-19", "03-05", "06-20", "09-27"],
    2035: ["02-08", "02-22", "06-10", "09-16"],
    2036: ["01-28", "02-11", "05-30", "10-04"],
    2037: ["02-15", "03-01", "06-18", "09-24"],
    2038: ["02-04", "02-18", "06-07", "09-13"],
    2039: ["01-24", "02-07", "05-27", "10-02"],
    2040: ["02-12", "02-26", "06-14", "09-20"]
  };

  function ingredients(list) {
    const names = {米: "大米", 米饭: "大米", 熟米饭: "大米", 碎米: "大米", 甜菜根: "甜菜", 猪肉末: "猪肉", 虾仁: "虾"};
    return list.split("、").map(item => names[item] || item);
  }

  const worldPhotos={
    "哈吉斯配双泥": "world-haggis",
    "番茄红扁豆汤": "world-lentil-soup",
    "雏祭彩色米果": "world-arare",
    "圆形苹果派": "world-apple-pie",
    "澳新军团燕麦饼": "world-anzac",
    "冷泡原叶茶": "world-tea",
    "带皮烤土豆": "world-potato",
    "青柠海鲜配红薯": "world-ceviche",
    "登月菜单里的桃子": "world-peach-cookie",
    "瑞士国庆小圆面包": "world-swiss-roll",
    "南非烤玉米": "world-corn",
    "瑞典肉桂卷": "world-cinnamon",
    "亡灵节面包": "world-pan-muerto",
    "墨西哥玉米热可可":"world-champurrado",
    "玉米叶蒸塔马尔": "world-tamales",
    "藏红花露西亚面包": "world-lussekatter",
    "跨年荞麦面": "world-soba",
    "花生酥油角": "world-gok",
    "姜糖水芝麻汤圆": "world-tangyuan",
    "竹叶糯米粽": "world-zongzi",
    "莲蓉月饼": "world-mooncake",
    "番茄鱼饭": "world-ceebu",
    "时蔬古斯古斯": "world-couscous",
    "椰香叻沙": "world-laksa",
    "酸奶羊肉饭": "world-mansaf",
    "牛肉烤馅饼": "world-empanada",
    "阿扎尔奶酪船饼": "world-khachapuri",
    "蔬菜拌饭": "world-bibimbap",
    "布鲁塞尔华夫饼": "world-waffle",
    "南印度扁豆饭": "world-sadam",
    "奶油鱼汤": "world-fish-soup",
    "甜菜红汤": "world-borsch",
    "牙买加香料烤鸡": "world-jerk",
    "鲜果蛋白霜饼": "world-pavlova"
};

  function events(dateISO) {
    const date = new Date(dateISO + "T12:00:00Z");
    const year = date.getUTCFullYear();
    const solarKey = dateISO.slice(5);
    const lunarIndex = (festivalDates[year] || []).indexOf(solarKey);
    const keys = [solarKey, lunarKeys[lunarIndex]];
    return observances
      .filter(([dates, , , , since]) => (!since || year >= since) &&
        dates.split(" ").some(key => keys.includes(key)))
      .map(([, kind, occasion, meal]) => ({ ...meal, image:worldPhotos[meal.name], kind, occasion, match: "当天" }));
  }

  function eventDates(year) {
    const dates = new Set();
    for (const [key, , , , since] of observances) {
      if (since && year < since) continue;
      const monthDay = key.startsWith("L") ? festivalDates[year]?.[lunarKeys.indexOf(key)] : key;
      if (monthDay) dates.add(year + "-" + monthDay);
    }
    return [...dates].sort();
  }

  function get(dateISO, localCountry = "", featured = {}) {
    const date = new Date(dateISO+"T12:00:00Z");
    const cards = events(dateISO);
    const choices = everyday.filter(meal => meal.name !== featured.name && (!localCountry || !meal.origin.includes(localCountry)) &&
      !cards.some(card => card.origin.split(" · ")[0] === meal.origin.split(" · ")[0]));
    const dayNumber = Math.floor(date.getTime() / 86400000);
    const offset = dayNumber * 3 + Math.floor(dayNumber / choices.length);
    const start = ((offset % choices.length) + choices.length) % choices.length;
    const ordered = choices.slice(start).concat(choices.slice(0, start));
    const localItems = ingredients(featured.ingredient || "");
    const sharedItem = meal => ingredients(meal.ingredient).find(item => localItems.includes(item));
    const paired = ordered.find(sharedItem);
    if (paired && cards.length < 3) {
      const item = sharedItem(paired);
      cards.push({...paired, kind: "同食材推荐", match: "餐桌灵感", occasion: "同用" + item,
        reason: "用"+featured.name+"里的"+item+"，换一道"+paired.origin+"风味。"+paired.reason});
    }
    for (const meal of ordered) {
      if (cards.length === 3) break;
      if (meal !== paired) cards.push({ ...meal, kind: "地方风味", match: "餐桌灵感" });
    }
    return cards;
  }

  window.WorldMenu = { get, events, eventDates, ingredients, everyday: everyday.map(meal=>({...meal,image:worldPhotos[meal.name]})) };
})();
