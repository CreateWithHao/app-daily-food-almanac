// Seasonal sources support the produce choice. Serving ideas are editorial suggestions.
(() => {
  const cities = [
    ["shanghai", "上海", "中国", "Asia/Shanghai", 31.23, 121.47],
    ["beijing", "北京", "中国", "Asia/Shanghai", 39.90, 116.41],
    ["tokyo", "东京", "日本", "Asia/Tokyo", 35.68, 139.77],
    ["osaka", "大阪", "日本", "Asia/Tokyo", 34.69, 135.50],
    ["singapore", "新加坡", "新加坡", "Asia/Singapore", 1.35, 103.82],
    ["london", "伦敦", "英国", "Europe/London", 51.51, -0.13],
    ["new-york", "纽约", "美国", "America/New_York", 40.71, -74.01],
    ["cape-town", "开普敦", "南非", "Africa/Johannesburg", -33.92, 18.42],
    ["sao-paulo", "圣保罗", "巴西", "America/Sao_Paulo", -23.55, -46.63],
    ["melbourne", "墨尔本", "澳大利亚", "Australia/Melbourne", -37.81, 144.96],
  ].map(([id, name, country, zone, lat, lon]) => ({id, name, country, zone, lat, lon}));

  const additional = new Map([...(window.ChinaMenus || []), ...(window.InternationalMenus || [])]
    .map(({dishes, ...city}) => {
      cities.push(city);
      return [city.id, dishes];
    }));

  function group(season, source, url, reason, dishes) {
    return {season, source, url, reason, dishes};
  }

  const shanghaiGreens = "https://img1.xinmin.cn/xmwb/2024-03-21/8-90321.pdf";
  const shanghaiGourds = "https://english.shanghai.gov.cn/en-Latest-WhatsNew/20240109/0466558b78994807b8ac8bf42637ac37.html";
  const shanghai = [
    group("冬季", "新民晚报 · 上海青菜的四季", shanghaiGreens,
      "冬天长成的大棵青菜，俗称「霜打菜」。厚实的菜梗切成丁，嫩叶留到最后入锅，一口能吃到两种口感。", [
        ["青菜百叶汤面", "青菜、百叶、面条", "百叶切丝，跟面条同煮，青菜梗先下、叶后下。"],
        ["菜心烩豆腐", "青菜、豆腐、姜", "先把豆腐两面煎黄，加入菜梗与少量水，收汁前再拌入菜叶。"],
        ["冬青菜肉馄饨", "青菜、猪肉、馄饨皮", "青菜焯过挤干、切碎，与肉末拌馅。馄饨煮透后配清汤。"],
        ["香菇青菜饭", "青菜、香菇、大米", "香菇切丁随米焖熟，青菜梗叶分开快炒，最后一起拌进热饭。"],
      ]),
    group("春季", "新民晚报 · 江南春菜", shanghaiGreens,
      "春天的菜摊上，春笋、蚕豆和嫩菜薹轮番登场。今天挑一味春菜，让它做盘里的主角。", [
        ["油焖春笋", "春笋、酱油、糖", "春笋去壳切滚刀块，煮透后用油煸香，加酱油、糖和水焖到收汁。"],
        ["葱油蚕豆", "鲜蚕豆、小葱", "净豆炒匀，加水焖透；临出锅再添一把葱花。"],
        ["菜薹炒年糕", "青菜薹、切片年糕", "菜薹的梗和叶分开炒，加年糕与少许水焖软。"],
        ["春笋咸肉汤", "春笋、咸肉、姜", "处理煮透的春笋与咸肉同炖，尝过咸淡再决定是否加盐。"],
      ]),
    group("夏季", "上海市政府 · 上海四季饮食", shanghaiGourds,
      "夏日家常汤羹常用瓜类。瓜肉容易煮软，搭一碗饭就是一顿轻巧的午餐。", [
        ["丝瓜炒蛋", "丝瓜、鸡蛋", "先炒蛋盛起，再把丝瓜炒软，合锅拌匀。"],
        ["冬瓜虾皮汤", "冬瓜、虾皮、姜", "虾皮与姜丝炒香，加水和冬瓜片煮到透亮。"],
        ["丝瓜豆腐汤", "丝瓜、嫩豆腐", "丝瓜炒出香气后加水，小块豆腐下锅轻推，煮透即可。"],
        ["冬瓜肉圆汤", "冬瓜、猪肉末", "肉末搅上劲汆成丸子，加冬瓜煮到丸子熟透。"],
      ]),
    group("秋季", "新民晚报 · 上海青菜的四季", shanghaiGreens,
      "秋天的小棵青菜脆嫩，本地也称「小塘菜」。嫩菜叶稍稍一炒就能配饭。", [
        ["小塘菜炒香干", "小青菜、香干", "香干切片先煸香，下菜梗炒软，再加菜叶快炒。"],
        ["小青菜虾仁面", "小青菜、虾仁、面条", "面条快熟时加虾仁，煮透后下青菜，调味出锅。"],
        ["蒜香小塘菜", "小青菜、蒜", "热油爆香蒜片，整棵小青菜从梗到叶翻炒，少许盐调味。"],
        ["青菜香菇豆腐煲", "小青菜、香菇、豆腐", "豆腐和香菇加汤煮入味，出锅前加小青菜。"],
      ]),
  ];

  const produceDishes = {
    asparagus: ["柠檬芦笋意面", "芦笋、意面、柠檬", "芦笋切段煎香，与煮好的意面、少量面汤和柠檬皮屑拌匀。"],
    spinach: ["菠菜奶酪煎蛋", "菠菜、鸡蛋、奶酪", "菠菜炒软挤去水分，倒入蛋液，撒上奶酪后加盖煎熟。"],
    beets: ["烤甜菜鹰嘴豆碗", "甜菜根、熟鹰嘴豆、酸奶", "甜菜切小块烤软，与熟鹰嘴豆拌在一起，淋少许酸奶。"],
    radish: ["樱桃萝卜三明治", "樱桃萝卜、面包、奶油奶酪", "萝卜切薄片，把奶酪抹在烤热的面包上，再层层铺入萝卜。"],
    tomato: ["番茄罗勒面", "番茄、罗勒、意面", "番茄切碎炒出汁，与煮熟的面拌匀，关火后撕入罗勒叶。"],
    corn: ["甜玉米浓汤", "玉米、土豆、洋葱", "洋葱煸软，加入玉米粒与土豆块炖熟，打碎一半再混合。"],
    peach: ["香煎蜜桃吐司", "桃、厚吐司、酸奶", "桃切片煎至表面焦香，放上烤脆的吐司，添一勺原味酸奶。"],
    pepper: ["彩椒白豆炖锅", "甜椒、熟白豆、洋葱", "甜椒和洋葱切丁炒软，添熟豆和汤，小火收至浓稠。"],
    apple: ["肉桂苹果燕麦", "苹果、燕麦、肉桂", "苹果切丁，加燕麦和牛奶或水同煮，出锅前撒一点肉桂。"],
    carrot: ["胡萝卜红扁豆汤", "胡萝卜、红扁豆、洋葱", "洋葱炒软，加胡萝卜丁、扁豆与水煮至绵软，拌入黑胡椒。"],
    potato: ["脆皮土豆配酸奶", "土豆、无糖酸奶、香葱", "小土豆煮软后压扁烤脆，蘸撒了香葱的酸奶吃。"],
    squash: ["南瓜蘑菇焗饭", "南瓜、蘑菇、熟米饭", "南瓜切小块煮软，拌入炒香的蘑菇与米饭，烤到表层略干。"],
    leek: ["大葱土豆浓汤", "西式大葱、土豆", "大葱切片小火煸软，加入土豆和高汤煮透，再打成细腻的汤。"],
    cauli: ["香料花椰菜饭碗", "花椰菜、孜然、米饭", "花椰菜拆小朵，拌油和孜然烤至边缘焦黄，盛在热米饭上。"],
    pear: ["煎梨核桃吐司", "梨、核桃、吐司", "梨切片煎软，铺上吐司，撒上烤香压碎的核桃。"],
    pea: ["青豌豆烩饭", "豌豆、大米、洋葱", "洋葱炒香后加米，分次添汤煮软，后段加豌豆煮熟。"],
    lemon: ["柠香白豆泥吐司", "柠檬、熟白豆、吐司", "熟白豆用叉子压碎，拌入柠檬汁和橄榄油，抹在烤面包上。"],
    cucumber: ["酸奶黄瓜饼卷", "黄瓜、无糖酸奶、薄饼", "黄瓜切条沥水，与酸奶、香草一同卷进热薄饼。"],
  };

  const seasonNames = ["冬季", "春季", "夏季", "秋季"];
  function seasonalProduce(source, url, reasons, selections) {
    return selections.map((items, index) =>
      group(seasonNames[index], source, url, reasons[index], items.map(key => produceDishes[key]))
    );
  }
  const newYork = seasonalProduce("GrowNYC · 纽约农夫市集", "https://grownyc.org/whats-available/", [
    "农夫市集入冬后仍有农场储藏的根菜、南瓜和苹果。今天这道菜用的就是其中一种。",
    "春季的农夫市集陆续迎来芦笋、小红萝卜和越冬叶菜，摊上的绿色又多了起来。",
    "周边农场的夏季摊位有番茄、甜椒、玉米和核果，适合找一种喜欢的味道来做午饭。",
    "秋天正收苹果，市集也从夏果转向南瓜和根菜。烤制或慢煮能带出它们的甜味。",
  ], [
    ["beets", "potato", "carrot", "squash"], ["spinach", "radish", "beets", "asparagus"],
    ["tomato", "corn", "peach", "pepper"], ["apple", "squash", "beets", "carrot"],
  ]);
  const melbourne = seasonalProduce("Environment Victoria · 维州时令食材", "https://environmentvictoria.org.au/resource/eating-green-guide-seasonal-food/", [
    "维多利亚州进入冬季。大葱、土豆、花椰菜和胡萝卜都在当地冬季食材清单里。",
    "维州春季的菜篮里有芦笋、菠菜和豌豆，也有柠檬。今天挑一样做主角，留住它的本味。",
    "维州夏季清单里有桃、番茄、甜玉米和黄瓜。此时挑这些食材，正好能拼出一份夏日餐。",
    "在维州的秋季清单里能找到苹果、梨、胡萝卜和土豆，可以从菜市场直接带回厨房。",
  ], [
    ["leek", "potato", "carrot", "cauli"], ["asparagus", "spinach", "pea", "lemon"],
    ["peach", "tomato", "corn", "cucumber"], ["apple", "pear", "carrot", "potato"],
  ]);

  // Each pair corresponds to the month's examples in the CEAGESP booklet.
  const saoPauloMonths = [
    ["菠萝薄荷酸奶碗", "菠萝、薄荷、酸奶", "菠萝去皮切丁，放在酸奶上，撒些薄荷。", "西葫芦煎蛋饼", "西葫芦、鸡蛋", "西葫芦刨丝挤干，拌蛋液，煎到两面金黄。"],
    ["卷心菜豆饭", "卷心菜、熟豆、米饭", "卷心菜切丝炒软，与熟豆和热米饭拌匀。", "释迦果酸奶杯", "释迦果、酸奶", "挖出成熟果肉，仔细剔去黑籽，和酸奶分层盛杯。"],
    ["牛油果玉米饼", "牛油果、玉米饼", "把压成泥的牛油果抹在烤热的玉米饼上，撒盐即可。", ...produceDishes.lemon],
    [...produceDishes.squash, "柿子奶酪沙拉", "成熟甜柿、鲜奶酪、生菜", "甜柿切瓣，配撕开的奶酪和生菜，淋一点橄榄油。"],
    ["奇异果燕麦杯", "奇异果、燕麦、酸奶", "把熟燕麦放凉，搭配切片奇异果和酸奶。", ...produceDishes.carrot],
    ["橘瓣烤鸡沙拉", "橘子、熟鸡肉、生菜", "将熟鸡肉撕丝，拌入橘瓣和生菜，用少许橘汁调味。", ...produceDishes.corn],
    ["西洋菜土豆汤", "西洋菜、土豆", "土豆煮软后加入西洋菜煮熟，稍凉再打成汤。", "草莓酸奶吐司", "草莓、酸奶、吐司", "吐司烤脆抹上浓稠酸奶，铺满切片草莓。"],
    ["蒜香羽衣甘蓝豆饭", "叶用甘蓝、大蒜、熟豆、米饭", "甘蓝去粗梗、切细丝，与蒜片快炒，再配熟豆饭。", "西瓜奶酪沙拉", "西瓜、鲜奶酪、薄荷", "西瓜切块配奶酪丁，撕入薄荷叶。"],
    [...produceDishes.cauli, "花椰菜奶酪烤盘", "花椰菜、奶酪", "花椰菜小朵蒸至半软，撒奶酪烤到冒泡。"],
    ["嘉宝果酸奶盅", "嘉宝果、酸奶", "切开成熟嘉宝果，取果肉去籽，拌入原味酸奶。", "烤茄子配米饭", "茄子、大蒜、米饭", "茄子剖开划刀，抹蒜油烤软，刮下茄肉拌饭。"],
    ["西瓜黄瓜沙拉", "西瓜、黄瓜、柠檬", "西瓜与黄瓜切小块，冰凉后挤一点柠檬汁。", ...produceDishes.tomato],
    ["芒果椰香燕麦", "芒果、椰奶、燕麦", "椰奶加水煮燕麦，盛入碗中，铺上芒果丁。", "烤李子配酸奶", "李子、酸奶", "李子去核烤到果汁渗出，放温后与酸奶一起吃。"],
  ].map((pair, index) => group((index + 1) + "月市集", "CEAGESP · 圣保罗时令采购手册", "https://ceagesp.gov.br/wp-content/uploads/2020/10/Cartilha_contra_desperdicio_alimentos.pdf#page=3",
    "批发市场的时令采购手册把这道菜的主料列为" + (index + 1) + "月可留意的食材。今天就用它搭一餐。", [pair.slice(0, 3), pair.slice(3)]));

  const yearRound = {
    beijing: group("京味常食", "北京旅游网 · 老北京饮食", "https://english.visitbeijing.com.cn/article/4JmRYRo1BaD",
      "炸酱面看重厚酱和脆菜码，涮肉讲究清汤和麻酱。一餐京味，往往要主食与配料凑齐了才过瘾。", [
        ["老北京炸酱面", "面条、黄酱、猪肉、菜码", "把肉丁黄酱炒香，浇在面上，另配一碟切丝蔬菜。"],
        ["涮羊肉配芝麻烧饼", "羊肉片、芝麻烧饼、麻酱", "清汤里涮熟羊肉，蘸麻酱，烧饼留到最后蘸汤。"],
        ["卤煮火烧", "火烧、卤制猪肠肺、豆腐", "选一碗现盛的卤煮，让切块火烧吸足热卤汁，再按口味添蒜汁。"],
      ]),
    tokyo: group("江户风味", "GO TOKYO · 东京乡土料理", "https://www.gotokyo.org/en/see-and-do/drinking-and-dining/tokyo-local-food/index.html",
      "从江户街头的小吃到深川水乡的蛤蜊饭，许多旧时吃法依然在日常餐桌上。", [
        ["深川蛤蜊饭", "蛤蜊、大米、葱", "将蛤蜊煮熟取肉，过滤原汤，用汤焖米，最后加蛤肉与葱丝。"],
        ["荞麦面配葱花", "荞麦面、葱、日式蘸汁", "煮好的荞麦面过凉沥干，夹起一小束蘸汁吃。"],
        ["蔬菜天妇罗盖饭", "蔬菜、面糊、米饭", "薄面糊裹菜炸熟沥油，铺在热饭上，再少量淋汁。"],
        ["月岛文字烧", "卷心菜、面粉、高汤", "炒软切碎的菜，围成小圈后倒入稀面糊；煎熟，用小铲贴着铁板吃。"],
      ]),
    singapore: group("小贩中心", "新加坡旅游局 · 本地风味", "https://www.visitsingapore.com/things-to-do/dining/local-food-and-drinks/",
      "小贩中心里，各个社群共用一张餐桌。在相邻的档口，就能尝到椰浆、咖喱和酱油带来的不同香气。", [
        ["海南鸡饭", "鸡肉、米饭、姜、辣椒", "选一份熟鸡肉搭鸡汤饭，另配姜蓉、辣椒酱和黄瓜片。"],
        ["椰浆饭", "大米、椰浆、斑兰叶", "用椰浆和斑兰叶煮饭，配黄瓜、熟鸡蛋和参巴。"],
        ["咖椰烤吐司", "咖椰酱、黄油、吐司", "面包烤到酥脆，夹上咖椰酱和薄黄油，配一杯咖啡。"],
        ["椰香叻沙", "米粉、椰浆咖喱汤、豆腐泡", "把烫熟的米粉放进碗底，浇热汤，配熟虾或豆腐泡。"],
        ["印度煎饼配咖喱", "印度煎饼、咖喱", "煎饼加热到外层酥脆，用手撕一角蘸热咖喱。"],
        ["炒粿条", "河粉、豆芽、鸡蛋", "鸡蛋炒熟后放入河粉与豆芽快炒，以酱油调味。"],
      ]),
    london: group("英伦风味", "Visit London · 伦敦饮食指南", "https://www.visitlondon.com/things-to-do/food-and-drink",
      "街角的派饼店、酒馆和早餐铺，各有一份滋味扎实的招牌。今天从这些家常选择里点一道。", [
        ["肉派配土豆泥", "肉派、土豆", "将肉派烤热，搭一大勺现压土豆泥，浇上喜欢的酱汁。"],
        ["炸鱼薯条", "白肉鱼、土豆", "点餐时另要柠檬或麦芽醋，吃之前再加，让外皮多脆一会儿。"],
        ["烤肉配蔬菜", "烤肉、土豆、胡萝卜", "把切片烤肉配上烤土豆和胡萝卜，最后浇一点肉汁。"],
        ["英式早餐盘", "鸡蛋、烤豆、蘑菇、吐司", "蘑菇和鸡蛋分别煎熟，与热烤豆和吐司一起装盘。"],
        ["太妃椰枣布丁", "椰枣蛋糕、太妃酱", "温热的椰枣蛋糕淋上太妃酱，配一勺原味冰淇淋。"],
      ]),
    "cape-town": group("开普马来菜", "Cape Town Tourism · Bo-Kaap 餐桌", "https://www.capetown.travel/attractions/discover-the-authentic-flavours-of-cape-malay-cuisine-at-biesmiellah-restaurant/",
      "Bo-Kaap 街区的家庭餐馆把香料、慢炖肉和米饭带上餐桌。今天从当地记录的菜单里选一道。", [
        ["开普香料焗肉", "肉末、香料、蛋奶、黄米饭", "点一份 Bobotie，挖起蛋奶烤层和下面的香料肉末，拌黄米饭吃。"],
        ["开普番茄炖肉", "番茄、羊肉、洋葱", "番茄与羊肉慢炖至肉软，配白米饭吸收浓厚的汤汁。"],
        ["开普酸甜炖羊肉", "羊肉、洋葱、酸甜酱汁", "寻找菜单上的 Denningvleis，让米饭接住酸甜的炖汁。"],
        ["香料三角酥", "酥皮、香料、肉馅或蔬菜馅", "点一份刚出锅的 samosa，趁外皮酥脆时，配自己喜欢的蘸酱。"],
      ]),
  };

  function matchCity(place) {
    const exact = cities.find(city => city.id === place.id);
    if (exact) return exact;
    const key = value => String(value).toLowerCase().replace(/[- ’'市]/g, "");
    return cities.find(city => Math.abs(city.lat - place.lat) < 0.09 &&
      Math.abs(city.lon - place.lon) < 0.09 &&
      [city.name, city.id].some(value => key(value) === key(place.name)));
  }

  function resolveCity(city) {
    return typeof city === "string" ? cities.find(item => item.id === city) : city;
  }

  function today(city) {
    const {zone} = resolveCity(city);
    const format = new Intl.DateTimeFormat("en", {timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit"});
    const parts = Object.fromEntries(format.formatToParts(new Date()).map(({type, value}) => [type, value]));
    return [parts.year, parts.month, parts.day].join("-");
  }

  function monthly(city, month) {
    const {id} = resolveCity(city);
    if (additional.has(id)) return additional.get(id);
    if (id === "osaka") return window.AnnualAsia.filter(dish => dish.city === id);
    const quarter = Math.floor(((month + 1) % 12) / 3);
    const menus = {shanghai, "new-york": newYork, melbourne};
    let menu = yearRound[id];
    if (id === "sao-paulo") menu = saoPauloMonths[month];
    if (menus[id]) menu = menus[id][id === "melbourne" ? (quarter + 2) % 4 : quarter];
    const {season, source, url, reason, dishes} = menu;
    return dishes.map(([name, ingredient, method]) => ({
      name, ingredient, reason, method, source, url, season, image: window.PlatePhotos[name]
    }));
  }

  function get(city, dateISO) {
    const date = new Date(dateISO + "T00:00:00Z");
    const choices = monthly(city, date.getUTCMonth());
    const ordinal = date.getTime() / 86400000;
    return choices[((ordinal % choices.length) + choices.length) % choices.length];
  }

  window.LocalMenu = {cities, get, monthly, today, matchCity};
})();
