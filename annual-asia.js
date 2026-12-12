// Original editorial serving suggestions. Source links document the food or its regional context.
(() => {
  const sources = {
    jp: ["日本国家旅游局 · 日本的餐桌", "https://www.japan.travel/en/gastronomy/"],
    ramen: ["日本国家旅游局 · 拉面指南", "https://www.japan.travel/en/guide/a-guide-to-ramen-in-japan/"],
    sushi: ["日本农林水产省 · 握寿司", "https://www.maff.go.jp/e/policies/market/k_ryouri/search_menu/1121/index.html"],
    izakaya: ["日本国家旅游局 · 居酒屋指南", "https://www.japan.travel/en/guide/dinner-at-a-japanese-tavern/"],
    yoshoku: ["日本国家旅游局 · 洋食", "https://www.japan.travel/en/ph/guide/yoshoku/"],
    ko: ["韩国旅游发展局 · 韩食指南", "https://tong.visitkorea.or.kr/enu/CU/book/content/1507593_attach1_1.pdf"],
    koStreet: ["韩国旅游发展局 · 必尝小吃", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?dataSetId=12&menuSn=745&vcontsId=1595365"],
    koKimchi: ["韩国旅游发展局 · 泡菜锅", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=178262"],
    koCold: ["韩国旅游发展局 · 冷面", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=178819"],
    koHot: ["韩国旅游发展局 · 冬日街头小吃", "https://english.visitkorea.or.kr/svc/contents/contentsView.do?vcontsId=1595642"],
    vn: ["越南国家旅游局 · 21 道地方美食", "https://vietnam.travel/vi/things-to-do/21-must-try-vietnamese-dishes/"],
    thai: ["泰国国家旅游局 · 美食城市指南", "https://tourismproduct.tourismthailand.org/wp-content/uploads/2022/10/ASEAN-World-Class-Culinary-Heritage-Cities.pdf#page=5"],
    tomyum: ["泰国国家旅游局 · 冬阴功", "https://www.tourismthailand.org/Articles/must-taste-tomyum-kung-in-thailand"],
    khao: ["泰国国家旅游局 · 清迈咖喱面", "https://www.tourismthailand.org/Restaurant/khao-soi-lamduan-faham-charoenrat"],
    green: ["Hot Thai Kitchen · 绿咖喱酱", "https://hot-thai-kitchen.com/green-curry-paste/"],
    basil: ["Hot Thai Kitchen · 打抛", "https://hot-thai-kitchen.com/holy-basil-stir-fry/"],
    fish: ["Eating Thai Food · 盐烤鱼", "https://www.eatingthaifood.com/thai-grilled-fish-recipe-pla-pao/"],
    coconut: ["Hot Thai Kitchen · 南姜椰奶鸡汤", "https://hot-thai-kitchen.com/tom-ka-gai/"],
    sg: ["新加坡旅游局 · 本地必吃", "https://www.visitsingapore.com/content/dam/MICE/Global/downloads/BT_Post_Arrival_Brochure.pdf#page=18"],
    rojak: ["新加坡旅游局 · 饮食指南", "https://www.visitsingapore.com/content/dam/desktop/global/about-singapore/traveller-information/STB_Singapore_Insider_2017_Q3_English.pdf#page=26"],
    head: ["新加坡旅游局 · 本地食单", "https://www.visitsingapore.com/content/dam/desktop/global/about-singapore/traveller-information/singapore-insider-2018-q3-english.pdf#page=16"],
    mumbai: ["印度旅游部 · 孟买街头饮食", "https://www.incredibleindia.gov.in/en/maharashtra/mumbai/a-gastronomic-odyssey"],
    poli: ["印度旅游部 · 马哈拉施特拉邦节日饮食", "https://www.incredibleindia.gov.in/en/festivals-and-events/maharashtra/bail-pola"],
    modak: ["印度旅游部 · 象神节", "https://www.incredibleindia.gov.in/en/maharashtra/mumbai/experiencing-the-essence-of-ganesh-chaturthi"],
    chennai: ["印度旅游部 · 金奈饮食", "https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/chennai/food-and-cuisine.html"],
    biryani: ["印度旅游部 · 海得拉巴饮食", "https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/hyderabad/food-and-cuisine.html"],
    palak: ["Purna’s Kitchen · 菠菜奶酪", "https://www.purnaskitchen.com/recipes/palak-paneer.html"],
    jalebi: ["印度旅游部 · Jalebi", "https://www.prod.incredibleindia.gov.in/content/incredible-india-v2/en/destinations/agra/food-and-cuisine/Jalebi.html"],
    tr: ["土耳其旅游推广署 · 土耳其菜", "https://goturkiye.com/gastronomy/turkish-cuisine"],
    trGuide: ["土耳其旅游推广署 · 必尝美食", "https://goturkiye.com/gastronomy/blog/16-foods-you-have-to-try-on-your-trip-to-turkiye"],
    ae: ["迪拜旅游局 · Fwala 饮食指南", "https://www.visitdubai.com/en/festivals-and-events/-/media/Files/faqs/wulfa/wulfa-guide-to-emirati-fwala.pdf#page=14"],
    aeBook: ["迪拜旅游局 · 阿联酋菜指南", "https://www.visitdubai.com/en/things-to-do/eat-and-drink/-/media/files/det/guidebooks/salt-sand-emirati-cuisine-guidebook.pdf"],
    au: ["澳大利亚旅游局 · 本土食材", "https://www.australia.com/en-gb/things-to-do/food-and-drinks/native-australian-ingredients.html"],
    auFood: ["澳大利亚旅游局 · 饮食指南", "https://www.australia.com/en/things-to-do/food-and-drinks/guide-to-australian-cuisine.html"],
    nz: ["新西兰旅游局 · 毛利传统食物", "https://www.newzealand.com/nz/feature/traditional-maori-foods/"]
  };

  const meals = [];
  function region(origin, city, rows) {
    for (const [name, ingredient, method, reason, ref] of rows) {
      const [source, url] = sources[ref];
      const number = String(meals.length + 1).padStart(2, "0");
      meals.push({name, ingredient, method, reason, source, url, origin, city, season: "地方风味", image: "year-asia-" + number});
    }
  }

  region("日本 · 东京", "tokyo", [
    ["酱油拉面","碱水面、酱油高汤、熟叉烧","面条另锅煮熟沥净，放进调好的热汤，添切片叉烧。","清亮的褐色汤底透出酱油香，卷曲面条带起少量汤汁，趁热最好吃。","ramen"],
    ["葱段鸡肉烧鸟","鸡腿肉、大葱、酱油","鸡腿块与葱段交替穿签，烤熟后薄刷酱汁再略烤。","鸡腿肉和葱段共用一根签，烤出的肉汁浸到葱心里。","izakaya"]
  ]);
  region("日本 · 大阪", "osaka", [
    ["大阪烧","卷心菜、面粉、鸡蛋、烧酱","卷心菜丝混入蛋面糊，双面煎熟后刷酱，趁边缘还脆时切块。","厚饼的主体是细切菜丝，咬开外层便能尝到菜的甜味。","jp"],
    ["章鱼烧","章鱼、面粉、出汁、木鱼花","将熟章鱼丁放进模具面糊，边烤边翻成球，盛盘后淋酱。","圆球里面裹着章鱼丁，外壳薄、内里软，适合几个人趁热分食。","jp"]
  ]);
  region("日本 · 东京", "tokyo", [
    ["鲜虾握寿司","熟虾、米饭、米醋","将调味醋拌进温饭，轻捏成形，盖上剖开的熟虾。","虾的甜味靠一点醋饭衬出来，蘸少许酱油就够。","sushi"],
    ["清汤乌冬","乌冬面、出汁、葱","乌冬煮透，放进酱油调味的热出汁，起锅撒葱。","粗面有弹性，清淡汤底能让小麦和高汤的香味都尝得出来。","jp"],
    ["蒲烧鳗鱼饭","鳗鱼、酱油甜汁、大米","熟蒲烧鳗鱼回温后切段，盖在热饭上，酱汁沿着鱼边淋一点。","刷酱烤过的鳗鱼表面微焦，下面的饭粒吸住咸甜的酱汁。","jp"],
    ["日式唐扬鸡块","鸡腿肉、姜、酱油、淀粉","鸡块用姜汁和酱油腌味，裹薄粉炸熟，吃时挤柠檬。","薄薄的粉壳包住鸡汁，配清淡的蔬菜正好。","izakaya"],
    ["面包糠炸猪排","猪排、面包糠、卷心菜","猪排依次蘸粉、蛋液和面包糠，炸熟后切条，配细菜丝。","粗面包糠让外壳层次分明，菜丝能接住一小口炸物的油香。","yoshoku"]
  ]);

  region("韩国 · 首尔", "seoul", [
    ["酱烤牛肉片","牛肉、酱油、洋葱、芝麻油","薄切牛肉拌酱油和芝麻油入味，和洋葱铺开煎熟。","Bulgogi 的肉切得薄，快速烤出焦边，包进菜叶也方便。","ko"],
    ["韩式杂菜粉丝","红薯粉丝、菠菜、胡萝卜、香菇","粉丝煮软，蔬菜分别炒熟，再用酱油和芝麻油拌匀。","红薯粉丝吸味后仍有韧劲，各色蔬菜提供清脆口感。","ko"],
    ["人参糯米鸡汤","整只小鸡、糯米、人参、蒜","将泡好的糯米和蒜松松填进鸡腹，加入人参炖至鸡肉与内馅熟透。","掰开软嫩鸡肉，里面的糯米已经吸足汤汁，一锅就有肉也有饭。","ko"],
    ["辣炒年糕条","米年糕、韩式辣酱、鱼饼","将酱汁煮开，加入年糕和鱼饼，边翻边煮到软糯挂汁。","条形米糕裹住微甜辣酱，是可以用竹签一口一块吃的街头小食。","koStreet"],
    ["酸泡菜炖锅","熟成泡菜、猪肉、豆腐、葱","先煸香肉片和泡菜，加水炖透，再放豆腐和葱。","发酵泡菜的酸味融进汤里，配白饭尤其合适。","koKimchi"],
    ["切片年糕汤","白米年糕片、牛肉汤、蛋皮、海苔","年糕片入清汤煮软，盛碗后铺蛋皮丝和碎海苔。","椭圆米糕片薄而柔韧，一勺能同时舀起高汤和米香。","ko"],
    ["冰汤荞麦冷面","荞麦面、冷高汤、黄瓜、熟鸡蛋","煮好的面过凉沥干，盘进碗里，加冷汤、瓜丝和半只鸡蛋。","清汤冷面讲究面条弹韧与汤底清爽，酸味可以边吃边调。","koCold"],
    ["黑糖煎饼","面粉、黑糖、肉桂、坚果","发好的小面团包入糖馅，收口朝下压扁煎熟，稍放凉再吃。","煎脆的表皮下面藏着融化的黑糖馅，温热时能尝到肉桂香。","koHot"],
    ["嫩豆腐辣汤","嫩豆腐、辣椒粉、蒜、高汤","蒜与辣椒粉小火炒香，冲入高汤，放大块嫩豆腐轻轻煮透。","豆腐保持松散的大块，舀起来能把辛香汤汁一起送入口中。","ko"]
  ]);

  region("越南 · 街头餐桌", "", [
    ["越式法棍夹馅","法棍、熟肉、腌萝卜、香菜","法棍烤脆后剖开，按口味夹入熟肉、酸甜萝卜丝和香菜。","Bánh mì 的妙处在脆面包和湿润夹馅，最好装好就吃。","vn"],
    ["炭烤猪排碎米饭","碎米、猪排、鱼露、葱油","将腌过的猪排烤熟，配蒸好的碎米饭，最后点上葱油。","碎米饭颗粒细，能接住猪排肉汁和鱼露蘸汁。","vn"]
  ]);
  region("越南 · 顺化", "", [
    ["顺化香茅牛肉粉","粗米粉、牛肉、香茅、辣椒","香茅与牛肉同炖成汤，米粉另煮入碗，放熟肉再冲热汤。","香茅给辣汤添了清香，粗圆米粉与薄牛肉带来两种口感。","vn"]
  ]);
  region("越南 · 会安", "", [
    ["高楼面","粗米面、卤猪肉、生菜、脆面片","将面煮好，摆上熟猪肉与青菜，只淋少量肉汁，最后撒脆片。","Cao lầu 把弹面与薄脆放在一起，少量卤汁能裹面，又不泡软配料。","vn"]
  ]);
  region("越南 · 地方风味", "", [
    ["越式金黄煎饼","大米粉、姜黄、虾、豆芽","米浆调姜黄，薄薄摊入热锅，放虾和豆芽煎熟，对折出锅。","金黄色来自姜黄，米浆煎出的薄脆边适合包着生菜吃。","vn"],
    ["鲜虾米纸卷","米纸、熟虾、细米粉、生菜","米纸沾水变软，铺上菜叶、粉和熟虾，折起两端卷紧。","透明米纸能看见里面的虾和嫩叶，刚包好时最柔韧。","vn"],
    ["小碟虾茸蒸米糕","大米粉、虾、葱油、鱼露","米浆倒进浅碟蒸熟，面上放炒香的虾茸与葱油。","Bánh bèo 用小浅碟托住米糕，每一口都有虾茸和滑嫩米浆。","vn"]
  ]);
  region("越南 · 河内", "hanoi", [
    ["莳萝姜黄煎鱼","鱼柳、姜黄、莳萝、葱","鱼块用姜黄调味，煎熟后加入大把莳萝与葱段，配米线。","Chả cá 把莳萝当作大把入锅的蔬菜，草本香气贴在热鱼块上。","vn"]
  ]);

  region("泰国 · 曼谷", "bangkok", [
    ["冬阴功虾汤","虾、香茅、南姜、青柠","先用香茅与南姜煮汤，加入虾煮熟，离火用青柠汁调酸。","冬阴功的鲜明酸香来自香草与青柠，正适合配一小碗米饭。","tomyum"],
    ["青木瓜沙拉","青木瓜、辣椒、青柠、花生","青木瓜刨丝，用臼轻捣蒜椒，拌鱼露青柠汁，再撒花生。","青木瓜选未熟的，脆丝能挂住酸、辣、咸、甜几种调味。","thai"],
    ["马萨曼土豆鸡咖喱","鸡肉、土豆、椰奶、花生","把咖喱酱炒香，加椰奶、鸡和土豆炖熟，临出锅撒花生。","豆蔻与肉桂一类暖香料融进浓酱，土豆吸汁后很适合搭饭。","thai"]
  ]);
  region("泰国 · 清迈", "", [
    ["椰香脆面咖喱汤","蛋面、咖喱、椰奶、鸡腿","鸡腿炖进咖喱椰汤；另煮一份蛋面，装碗后加一小把炸脆面。","Khao soi 一碗有两种面，先尝顶部的脆面，再吃浸透咖喱汤的软面。","khao"]
  ]);
  region("泰国 · 家常餐桌", "bangkok", [
    ["泰式绿咖喱鸡","鸡肉、青辣椒咖喱酱、椰奶、茄子","椰奶略煮浓，加入绿咖喱酱炒匀，下鸡肉和茄子炖至熟透。","青椒与草本香料调出的咖喱酱，配嫩茄子和温润椰奶很合拍。","green"],
    ["打抛猪肉饭","猪肉末、圣罗勒、辣椒、大米","蒜椒炒香，下肉末炒熟；起锅前拌进圣罗勒，直接浇饭。","刚出锅的圣罗勒辛香突出，肉末细碎，能和饭粒拌得很匀。","basil"],
    ["香茅盐壳烤鱼","整鱼、粗盐、香茅、青柠","将香茅放进清理好的鱼腹，表皮裹盐烤熟，剥去盐壳吃鱼肉。","厚盐壳帮助鱼肉保留水分，吃时蘸一点酸辣汁就很鲜。","fish"],
    ["南姜椰奶鸡汤","鸡肉、南姜、椰奶、蘑菇","南姜先煮出香味，再加椰奶、鸡肉和蘑菇煮熟，挤入青柠汁。","Tom kha gai 以南姜和乳白椰汤见长，酸香与辛香藏在汤底里。","coconut"]
  ]);

  region("新加坡 · 小贩中心", "singapore", [
    ["辣椒螃蟹","螃蟹、番茄、辣椒、鸡蛋","将蟹块用番茄辣酱焖熟，沿锅边淋入蛋液，配蒸馒头蘸汁。","蟹壳也裹满浓酱，吃完蟹肉还能用馒头把盘里的汁收干净。","sg"],
    ["白胡椒肉骨茶","排骨、白胡椒、蒜","排骨焯洗后和拍破的胡椒、蒜同炖，等肉松软再调盐。","清汤里胡椒和蒜的香气很直接，配米饭就能吃一餐。","sg"],
    ["花生酱沙爹肉串","鸡肉、姜黄、香茅、花生","肉片用香料腌过穿串，烤熟后搭配浓花生蘸酱。","肉串边缘焦香，花生酱带一点颗粒，蘸着吃层次更丰富。","sg"],
    ["煎炒菜头粿","白萝卜、大米粉、鸡蛋、菜脯","蒸熟的萝卜米糕放凉切块，和菜脯煎出焦面，再下蛋同炒。","这里的 carrot cake 是白萝卜做的咸糕，煎脆的边角尤其有味。","sg"],
    ["罗惹果蔬沙拉","菠萝、黄瓜、油条、虾膏酱、花生","将果蔬与烤脆的油条切块，食用前才拌进酸甜虾膏酱。","Rojak 把带汁的水果与脆油条拌在一起，花生碎让酱汁更容易附着。","rojak"],
    ["秋葵咖喱鱼头","鱼头、秋葵、茄子、咖喱","鱼头放进辛香咖喱汁里焖熟，加蔬菜煮软，浇饭吃。","鱼头周围的肉与浓咖喱相衬，秋葵、茄子也能吸足汤味。","head"]
  ]);

  region("印度 · 孟买", "mumbai", [
    ["酸甜脆米拌沙拉","膨化米、鹰嘴豆脆丝、番茄、酸角酱","膨化米与切丁蔬菜混合，拌酸角酱和香草酱，立刻撒脆丝。","Bhel puri 拼的是口感，拌和之后马上吃，膨化米才有轻快的脆响。","mumbai"],
    ["发芽豆咖喱配餐包","发芽豆、咖喱香料、脆丝、面包","豆芽炖熟成咖喱，覆洋葱与脆丝，另备小面包蘸食。","Misal pav 让软面包和脆面丝同时上桌，两种口感都靠浓豆汁串起来。","mumbai"],
    ["酸辣汁脆空心球","空心脆球、土豆、薄荷、酸角","脆壳顶部戳小口，放熟土豆，临吃前灌入薄荷酸角调味水。","Pani puri 要一口吃，薄脆壳裂开的同时就能尝到清凉酸辣的汁。","mumbai"],
    ["黄豆瓣甜馅煎饼","鹰嘴豆瓣、粗蔗糖、小麦粉、豆蔻","煮软的豆瓣捣碎，拌糖炒干成馅；包进面皮擀薄，以平底锅烙熟。","Puran poli 里的甜豆馅均匀铺在薄饼中，撕开便有豆蔻香。","poli"],
    ["椰丝蒸莫达克","大米粉、椰丝、粗蔗糖、豆蔻","椰丝与糖炒成馅，包进米粉皮，捏出褶纹和尖顶后蒸熟。","Modak 的白色米皮柔软，尖顶下藏着椰丝糖馅，是象神节常见点心。","modak"]
  ]);
  region("印度 · 印度南部", "", [
    ["土豆馅多萨薄饼","大米、黑豆瓣、土豆、姜黄","将发酵米豆浆摊成薄饼，待边缘金黄，包入炒熟的姜黄土豆。","Masala dosa 边缘薄脆，里面的土豆柔软，配一点椰子酱即可。","chennai"],
    ["蒸米豆糕","大米、黑豆瓣、椰子蘸酱","米豆磨浆发酵，舀进圆模蒸熟，配椰子酱或蔬菜豆汤。","Idli 内部有细小气孔，轻轻一掰就能吸住蘸料。","chennai"]
  ]);
  region("印度 · 海得拉巴", "", [
    ["海得拉巴香料焖饭","长粒米、鸡肉、酸奶、炸洋葱","把腌好的鸡肉与半熟长粒米分层，盖严焖到米肉皆熟，撒焦香洋葱。","Biryani 的香气来自米肉分层焖透，翻开饭粒会遇到不同浓淡的香料。","biryani"]
  ]);
  region("印度 · 印度北部", "", [
    ["菠菜奶酪咖喱","菠菜、印度鲜奶酪、姜、蒜","菠菜焯软打泥，和姜蒜香料煮匀，加入奶酪块加热。","Palak paneer 用绿叶做成浓厚酱汁，鲜奶酪的奶香恰好衬出菠菜味。","palak"],
    ["糖浆螺旋脆圈","面粉、糖浆、小豆蔻","面糊挤成细圈炸脆，短暂浸糖浆，沥出后趁外壳还脆时吃。","Jalebi 的细圈里留着糖汁，一小块就能同时尝到酥壳和甜浆。","jalebi"]
  ]);

  region("土耳其 · 地方餐桌", "istanbul", [
    ["酸奶酱小肉饺","面粉、牛肉末、酸奶、辣椒黄油","薄面皮包成小肉饺，煮熟后浇蒜味酸奶和热辣椒黄油。","Mantı 的饺子个头小，每一勺都能带起酸奶和肉馅。","trGuide"],
    ["土式肉末舟形饼","面团、牛肉末、番茄、青椒","把肉馅薄薄铺在面皮上，两边内折、两头捏尖，烤熟后切段。","Pide 的厚边能拿在手里，中间的肉馅烤到微焦，适合趁热分切。","tr"],
    ["香草肉末圆薄饼","面团、肉末、欧芹、番茄","圆面皮擀得很薄，抹香草肉末烤熟，加柠檬汁后卷着吃。","Lahmacun 能折起入口，薄底让香草和肉末成为每一口的主角。","trGuide"],
    ["白奶酪酥皮卷","薄面皮、白奶酪、欧芹、油","奶酪馅包进薄皮，卷成条再盘成圈，烤到层层金黄。","Börek 用薄皮包咸馅，切开盘卷能看见细密的酥层。","tr"],
    ["番茄青椒炒蛋锅","番茄、青椒、鸡蛋、橄榄油","番茄与青椒炒软出汁，倒入蛋液轻推，煮至凝固后连锅上桌。","Menemen 的蛋和番茄汁融在一起，最适合撕面包来蘸。","trGuide"],
    ["开心果千层蜜酥","薄面皮、开心果、黄油、糖浆","把涂黄油的薄皮与坚果分层铺好，切块烤透，淋糖浆静置。","Baklava 的层皮切得利落，坚果与糖浆让碎酥仍能聚成一小块。","tr"],
    ["炭烤香料肉丸","牛肉末、洋葱、孜然、面包屑","肉末混合洋葱和调料，捏成扁长肉丸，烤熟配甜椒。","Köfte 的颗粒比肉糜酱更扎实，焦面和内部肉汁可以一口尝到。","tr"],
    ["菠菜夹馅烙薄饼","小麦粉、菠菜、奶酪","擀薄的面片装入菠菜和奶酪，封边，在平铁板上烙出焦斑。","Gözleme 的馅料夹在面皮之间，烙好切块，用手拿着吃也整齐。","trGuide"]
  ]);

  region("阿联酋 · 迪拜", "dubai", [
    ["豆蔻甜细面配煎蛋","细面、鸡蛋、豆蔻、糖","细面煮软沥干，用豆蔻和糖调味，盖上薄薄的煎蛋。","Balaleet 让甜面和咸蛋同盘，卷一点蛋皮和面一起吃最完整。","ae"],
    ["薄饼垫底炖羊肉","羊肉、土豆、胡萝卜、薄饼","羊肉和蔬菜慢炖至软，把汤和肉浇到撕碎的薄饼上。","Thareed 的饼会吸收炖汁，最下面的一层也有浓浓肉香。","ae"],
    ["发酵小圆饼配软奶酪","小麦粉、酵母、软奶酪","发好的面团分小份烙烤到鼓起，趁热掰开搭软奶酪。","Khameer 的饼身蓬松，与清淡的 Chami 奶酪一起吃很相衬。","ae"],
    ["拉嘎格薄脆饼","小麦粉、盐、蜂蜜","将稀面糊抹在热铁板上摊得极薄，烙脆后折叠，蘸少许蜂蜜。","Regag 薄到轻碰就碎，折起的边缘特别香脆。","ae"],
    ["香料蚕豆与鹰嘴豆","蚕豆、鹰嘴豆、盐、孜然","两种豆分别煮熟至软，各自调味，装进小碗趁热分食。","Bajella 和 Dango 常作为热食小碟，一次可以比较两种豆子的口感。","ae"],
    ["藏红花煎甜糕","大米粉、鸡蛋、豆蔻、藏红花","将蛋、米粉与香料调成糊，分小份煎成两面金黄的小圆糕。","Khanfaroosh 的米粉糕边缘微酥，配不加糖的热饮很合适。","ae"],
    ["麦仁鸡肉糊","小麦仁、鸡肉、酥油","泡过的麦仁与鸡肉慢煮到软烂，去骨后搅至浓稠，淋少许酥油。","Harees 把谷物和肉煮成浓厚的一碗，靠麦香和肉汁调出底味。","aeBook"],
    ["椰枣炒粉甜酥","椰枣、面粉、酥油、豆蔻","面粉小火炒香，再加入去核枣泥与酥油搓拌成松软碎块。","Batheetha 借椰枣本身的甜味，烘香面粉给枣泥添了坚果般的香气。","aeBook"]
  ]);

  region("澳大利亚 · 海鲜与烘焙", "sydney", [
    ["香煎澳洲盲曹鱼","盲曹鱼、柠檬、食用油","擦干带皮鱼排，先煎鱼皮面，再翻面煎熟，配柠檬。","Barramundi 的白肉厚实，保留一层酥皮就有鲜明的口感对比。","au"],
    ["澳式丹帕面包","小麦粉、泡打粉、盐、水","面粉与膨松剂混匀，加水轻拢成圆团，表面划十字，烤至熟透。","Damper 的做法简朴，趁温热掰开，外壳脆而内里松软。","au"],
    ["澳式烤大虾","大虾、柠檬、橄榄油","大虾清理好后带壳烤熟，剥壳时再挤柠檬汁。","保留虾壳一起上烤架，只需一点柠檬就能衬出虾肉的甜味。","auFood"]
  ]);
  region("新西兰 · 毛利餐桌与海岸", "", [
    ["银鱼蛋煎饼","养殖银鱼、鸡蛋、盐","银鱼拌入少量蛋液，分几小勺摊进热锅，煎熟两面。","Whitebait fritter 以鱼为主、蛋为辅，薄薄一片能尝到细嫩鱼肉。","nz"],
    ["毛利土豆酵种面包","土豆酵种、小麦粉、水","以成熟土豆酵种揉面，发酵后整成圆形烘烤，切厚片食用。","Rēwena 的风味来自土豆酵种，切面的气孔能接住涂开的黄油。","nz"],
    ["清蒸绿壳贻贝","绿壳贻贝、蒜、柠檬","新鲜贻贝和切片蒜入锅，加少量水盖煮到贝肉熟透，蘸柠檬汁。","绿壳衬着饱满贝肉，清蒸能把鲜味留在壳里的原汁中。","nz"]
  ]);
  window.AnnualAsia = meals;
})();
