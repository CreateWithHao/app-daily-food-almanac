// City is the menu association. Origin describes the culinary setting of the dish.
(() => {
  const guides = {
    madrid: ["马德里大区旅游局 · 传统餐桌", "https://www.visitmadrid.es/en/things-to-do-in-madrid/what-to-do/gastronomy-in-madrid/traditional-gastronomy"],
    pepitoria: ["马德里旅游局 · 城市饮食", "https://www.madridcitytourism.com/en/editorial/eat-madrid"],
    rome: ["罗马旅游局 · 传统料理", "https://www.turismoroma.it/en/node/53739"],
    artichoke: ["罗马旅游局 · 朝鲜蓟食谱", "https://www.turismoroma.it/en/13052013-ortaggi-che-passione-i-carciofi"],
    suppli: ["罗马旅游局 · 街头小吃", "https://www.turismoroma.it/it/node/47318"],
    gnocchi: ["罗马旅游局 · 两种传统面团", "https://www.turismoroma.it/en/30092013-gnocchi-del-giovedi"],
    vienna: ["维也纳旅游局 · 牛肉与清汤", "https://www.wien.info/en/dine-drink/viennese-cuisine/boiled-beef-784360"],
    goulash: ["维也纳旅游局 · 本地风味", "https://www.wien.info/en/dine-drink/viennese-cuisine/quirks-of-viennese-cuisine-356154"],
    viennaPastry: ["维也纳旅游局 · 甜食文化", "https://www.wien.info/en/dine-drink/viennese-cuisine/pastries-1063158"],
    plum: ["维也纳旅游局 · 李子酱半月饺", "https://www.wien.info/en/dine-drink/viennese-cuisine/recipes/sweets-desserts/plum-jam-turnovers-355444"],
    berlin: ["柏林旅游局 · 地方菜馆", "https://www.visitberlin.de/de/berliner-kueche/karte/mitte"],
    london: ["伦敦旅游局 · 英国传统餐点", "https://www.visitlondon.com/blog/british-food-to-try-in-london"],
    paris: ["巴黎旅游局 · 十种地方风味", "https://parisjetaime.com/eng/article/good-food-paris-in-10-specialities-a682"],
    snails: ["巴黎旅游局 · 深夜餐馆", "https://parisjetaime.com/article/les-restaurants-ouverts-toute-la-nuit-a021"],
    pastrami: ["纽约旅游局 · 曼哈顿社区指南", "https://business.nyctourism.com/press-media/press-releases/nyc-company-invites-visitors-to-see-manhattan-like-a-new-yorker"],
    bagel: ["纽约旅游局 · 烟熏鱼与贝果", "https://business.nyctourism.com/press-media/press-releases/nyc-holiday-gift-guide-2026"],
    cake: ["纽约旅游局 · 城市甜点", "https://www.business.nyctourism.com/de/press-media/press-releases/nyc-company-unveils-new-york-citys-2020-holiday-programming"],
    toronto: ["多伦多旅游局 · 在当地品尝加拿大风味", "https://www.destinationtoronto.com/leisure-blog/post/canadian-flavours-toronto"],
    lima: ["秘鲁旅游推广委员会 · 利马饮食", "https://www.peru.travel/gastronomia/es/cocina-peruana/cocina-de-lima.html"],
    picaron: ["秘鲁旅游推广委员会 · 南瓜红薯甜圈", "https://www.peru.travel/stories/picarones-preparation-and-history-of-this-traditional-peruvian-dessert"],
    argentina: ["阿根廷旅游局 · 适合分享的地方菜", "https://www.argentina.travel/novedades/typical-argentinian-dishes-ideal-for-sharing"],
    buenos: ["布宜诺斯艾利斯旅游局 · 当地餐桌", "https://turismo.buenosaires.gob.ar/es/node/49734"],
    matambre: ["阿根廷政府 · 肉制品名录，第371条", "https://www.argentina.gob.ar/sites/default/files/capitulo_vi_carneos_actualiz._2022-12.pdf#page=53"],
    milanesa: ["布宜诺斯艾利斯旅游局 · 焗炸牛排", "https://turismo.buenosaires.gob.ar/es/article/la-verdad-de-la-milanesa"],
    paulista: ["圣保罗州议会 · 地方饮食文化", "https://www.al.sp.gov.br/noticia/?id=515073"],
    paulistaShops: ["圣保罗市政府 · 城市餐饮遗产", "https://todospelocentro.prefeitura.sp.gov.br/patrimonioamesa"],
    pastel: ["圣保罗市政府 · 伊皮兰加市集", "https://conselhoparticipativomunicipal.prefeitura.sp.gov.br/web/ipiranga/w/feart-ipiranga-gastronomia-cultura-e-compras-locais-ao-ar-livre-no-ipiranga"],
    mexico: ["SAVEUR · 墨西哥城十二味", "https://www.saveur.com/culture/essential-dishes-mexico-city/"],
    coyoacan: ["墨西哥城旅游局 · 科约阿坎市场", "https://mexicocity.cdmx.gob.mx/e/delicias-chilangas/coyoacan-aroma-a-cafe-y-antojitos-tradicionales/"],
    puebla: ["墨西哥旅游指南 · 普埃布拉州", "https://visitmexico.com/es/destino/1965/zacatlan-puebla"],
    cape: ["开普敦旅游局 · 街头餐点", "https://www.capetown.travel/whats-hot-on-cape-towns-fast-food-scene/"],
    capeTable: ["开普敦旅游局 · 社区风味", "https://www.capetown.travel/5-reasons-to-visit-cape-town/"],
    capeFish: ["南非 Woolworths · 开普马来醋渍鱼", "https://www.woolworths.co.za/content/recipe/cape-malay-pickled-fish/_/A-cmp204782"],
    egypt: ["埃及旅游局 · 当地饮食", "https://www.experienceegypt.eg/cs/home/culture"],
  };

  const menus = [
    ["madrid", "西班牙 · 马德里", [
      ["鹰嘴豆杂肉炖锅", "鹰嘴豆、猪肉、香肠、卷心菜", "点一份 cocido，先喝汤，再吃豆、菜和肉。", "一锅汤可以分几次端上桌，豆子吸足肉香，依然保有颗粒。", "madrid"],
      ["红椒香肠炖牛肚", "牛肚、西班牙香肠、红椒粉", "牛肚预煮，再与香肠和红椒炖软，用面包蘸浓汁。", "酒馆里的 callos 味道浓厚，软嫩的牛肚适合和面包一起吃。", "madrid"],
      ["土豆厚蛋饼", "土豆、鸡蛋、橄榄油", "土豆切薄片煎软，沥油拌入蛋液，双面煎至凝固。", "切开 tortilla de patatas，厚厚的切面可以看见层层土豆片。", "madrid"],
      ["蒜油热虾", "虾、大蒜、橄榄油、干辣椒", "小锅把蒜片与辣椒煨香，再放虾煮熟，连锅上桌。", "这是适合两人分食的酒馆小菜，蒜味橄榄油也值得用面包蘸尽。", "madrid"],
      ["杏仁藏红花炖鸡", "鸡肉、杏仁、熟蛋黄、藏红花", "鸡块煎香后炖熟，用捣碎的杏仁和熟蛋黄收浓汤汁。", "Pepitoria 的金色酱汁带着坚果香，蛋黄让汤汁紧紧裹住鸡肉。", "pepitoria"],
      ["红椒大蒜面包汤", "面包、大蒜、红椒粉、鸡蛋", "蒜片用油煸香，加面包、红椒粉和汤煮软，最后打蛋煮熟。", "搁硬的面包在 sopa de ajo 里吸满蒜香，刚好变成一碗省事的热餐。", "madrid"],
    ]],
    ["rome", "意大利 · 罗马", [
      ["鼠尾草火腿小牛肉", "小牛肉、风干火腿、鼠尾草", "在薄牛肉上固定火腿与鼠尾草，平底锅煎熟后以少量清汤收汁。", "Saltimbocca 靠一片咸香火腿和一叶鼠尾草，就能让薄牛肉尝出层次。", "rome"],
      ["芹菜番茄炖牛尾", "牛尾、芹菜、番茄、洋葱", "牛尾煎上色后与蔬菜小火炖至肉能轻松脱骨。", "Coda alla vaccinara 让牛尾慢慢释放胶质，芹菜给浓酱带来清香。", "rome"],
      ["薄荷羊奶酪炖肚丝", "牛肚、番茄、薄荷、佩科里诺奶酪", "牛肚丝预煮至嫩，再与番茄同炖，上桌前撒薄荷和奶酪。", "Trippa alla romana 把薄荷的清新、羊奶酪的咸鲜和番茄酸味放在一起。", "rome"],
      ["香草焖朝鲜蓟", "朝鲜蓟、薄荷、大蒜、橄榄油", "削去老叶，把蒜末与香草塞入叶间，在油和少量水里焖软。", "整颗朝鲜蓟上桌，剥开一层叶片就能尝到一点蒜香，蓟心格外柔嫩。", "artichoke"],
      ["番茄奶酪炸米球", "圆粒米、番茄肉酱、马苏里拉奶酪、面包糠", "把肉酱米饭放凉，包住奶酪捏成长椭圆，裹糠炸透。", "Supplì 的乐趣在掰开时，红色米饭中间藏着能拉丝的奶酪。", "suppli"],
      ["粗粒小麦焗圆饼", "粗粒小麦粉、牛奶、黄油、帕尔马奶酪", "将牛奶煮成稠麦糊，摊凉切圆片，交叠排入盘中撒奶酪焗香。", "Gnocchi alla romana 用麦糊做出柔软圆片，露在外面的边最先烤脆。", "gnocchi"],
    ]],
    ["vienna", "奥地利 · 维也纳", [
      ["根菜清炖牛肉", "牛臀尖、胡萝卜、芹菜根、清汤", "整块牛肉和根菜慢煮，逆纹切片，再舀少许原汤。", "Tafelspitz 一餐能吃到清汤、根菜和切片牛肉，肉味清楚。", "vienna"],
      ["马车夫红椒炖牛肉", "牛肉、洋葱、红椒粉、香肠、鸡蛋", "牛肉与洋葱炖软，以红椒调味，上桌配熟香肠和煎蛋。", "Fiakergulasch 的吃法很丰盛，一盘有浓炖牛肉、煎蛋和香肠。", "goulash"],
      ["皇帝碎松饼", "鸡蛋、面粉、牛奶、糖粉、李子酱", "平锅烙厚松饼，撕成大块再煎一下，撒糖粉配果酱。", "撕开的地方也能煎出焦边，蘸一点酸李子酱尤其合适。", "viennaPastry"],
      ["清汤粗麦丸", "粗粒小麦粉、鸡蛋、黄油、牛肉清汤", "将麦糊用两把勺整成椭圆，轻轻放进汤里煮熟。", "透亮的牛肉清汤配上蓬松的麦丸，适合想吃得清淡的一餐。", "vienna"],
      ["杏酱巧克力萨赫蛋糕", "黑巧克力、杏酱、鸡蛋、黄油", "选带杏酱夹层和巧克力淋面的蛋糕切片，可配无糖打发奶油。", "浓巧克力里留着薄薄一层杏酸，慢慢吃更容易尝出区别。", "viennaPastry"],
      ["李子酱土豆半月饺", "土豆面团、李子酱、黄油、面包糠", "面皮包入浓李子酱，捏成半月煮熟，滚上黄油炒香的面包糠。", "Powidltascherl 把果酱包进面皮，轻咬外层细碎的酥糠才尝到内馅。", "plum"],
    ]],
    ["berlin", "德国 · 柏林", [
      ["酸菜盐煮猪肘", "腌猪肘、酸菜、洋葱", "将盐腌猪肘慢煮至肉质软嫩，切开配加热的酸菜。", "Eisbein 的猪皮柔软，搭酸菜可以让咸香浓厚的一口变得爽快。", "berlin"],
      ["刺山柑奶油肉丸", "肉末、面包、牛奶、刺山柑", "把肉丸在汤里煮熟，用少许煮丸子的汤调白酱，加入刺山柑。", "Königsberger Klopse 的白酱带一点小果实的酸味，与软肉丸很配。", "berlin"],
      ["烤鹅配紫甘蓝", "鹅肉、紫甘蓝、苹果", "鹅肉烤熟烤香，另炖一锅带苹果酸甜味的紫甘蓝。", "烤鹅有丰厚油脂，酸甜的紫甘蓝让下一口依然开胃。", "berlin"],
      ["德式土豆香肠汤", "土豆、胡萝卜、芹菜、香肠", "将根菜丁炖软，把一部分压碎增稠，再放香肠片煮透。", "一锅汤里既有压散的土豆也有小块根菜，不用奶油也能煮得浓厚。", "berlin"],
      ["苹果洋葱煎肝", "肝片、苹果、洋葱、黄油", "先煎苹果圈和洋葱，再把肝片煎熟，合在盘中趁热吃。", "水果的酸甜和洋葱的焦香能托起肝片的浓味。", "berlin"],
      ["芜菁甘蓝炖肉", "芜菁甘蓝、胡萝卜、猪肉、洋葱", "猪肉与洋葱煸香，加根菜块和汤一起炖软。", "酒馆风格的根菜炖锅让芜菁甘蓝吸收肉汁，越炖越甘甜。", "berlin"],
    ]],
    ["london", "英国 · 伦敦", [
      ["苏格兰肉馅炸蛋", "鸡蛋、香肠肉馅、面包糠", "用肉馅裹住剥壳熟蛋，裹上面包糠，炸至肉馅完全熟透后切半。", "把 Scotch egg 切开，能一眼看到酥皮、肉馅和鸡蛋三层。", "london"],
      ["农夫奶酪午餐盘", "切达奶酪、面包、腌菜、苹果", "厚切奶酪，搭配切开的脆苹果、面包和一小碟腌菜。", "Ploughman’s lunch 是一盘可以慢慢搭着吃的冷午餐，奶酪配酸脆腌菜尤其合拍。", "london"],
      ["伊顿草莓蛋白霜杯", "草莓、淡奶油、烤蛋白霜", "将草莓切块，奶油打发，吃前才拌入敲碎的蛋白霜。", "Eton mess 用同一把勺子舀到柔软奶油、鲜果和脆碎糖霜。", "london"],
    ]],
    ["paris", "法国 · 巴黎", [
      ["奶酪焗洋葱汤", "洋葱、高汤、法棍、格吕耶尔奶酪", "慢炒洋葱至深金色，加汤煮透，再盖面包与奶酪烤上色。", "焗过的奶酪把面包封在汤面，勺子穿过焦壳便是甘甜的洋葱汤。", "paris"],
      ["小酒馆牛排薯条", "牛排、土豆、黄油", "煎好牛排稍稍静置，配一份刚炸好的细薯条。", "Steak frites 是小酒馆里熟悉的组合，薯条也能蘸盘里的肉汁。", "paris"],
      ["蒜香欧芹焗蜗牛", "食用蜗牛、大蒜、欧芹、黄油", "选处理好的熟食用蜗牛，填入蒜香欧芹黄油，焗至冒泡。", "一壳一口，剩下的绿色蒜香黄油正好拿面包蘸。", "snails"],
    ]],
    ["new-york", "美国 · 纽约", [
      ["黑麦烟熏牛肉三明治", "黑麦面包、烟熏腌牛肉、芥末", "将热的 pastrami 切薄片堆入黑麦面包，抹芥末后对切。", "熟食店把切得很薄的牛肉叠得很高，黑胡椒外缘给每一口添香。", "pastrami"],
      ["烟熏三文鱼贝果", "贝果、烟熏三文鱼、奶油奶酪、洋葱", "贝果对切抹奶酪，铺鱼片和薄洋葱圈，合起或开放吃都可以。", "有嚼劲的面包、柔软的鱼片和顺滑奶酪，是熟食铺里经得起回味的搭配。", "bagel"],
      ["纽约重乳酪蛋糕", "奶油奶酪、鸡蛋、饼干碎、酸奶油", "选一块冷藏定型的原味烤乳酪蛋糕，切小角慢慢吃。", "细密厚实的奶酪馅只带一点酸，朴素的原味就很有分量。", "cake"],
    ]],
    ["toronto", "加拿大 · 多伦多", [
      ["奶酪凝块肉汁薯条", "土豆、奶酪凝块、肉汁", "薯条炸脆，放上新鲜奶酪凝块，最后才浇滚热肉汁。", "魁北克风味的 poutine 也能在这里吃到，刚上桌时还留着酥脆边。", "toronto"],
      ["班诺克炸面饼", "面粉、泡打粉、水、食用油", "将调好的面团分成小圆饼，炸至两面金黄，趁热掰开。", "当地原住民餐桌有不同版本的 bannock，这里选外脆内软的炸面饼。", "toronto"],
      ["烟鸭腌萝卜塔可", "熟烟鸭、玉米饼、腌萝卜、海鲜酱", "温热饼皮，铺烟鸭与酸脆萝卜，点上带甜味的烧烤海鲜酱。", "当地烟熏烤肉店把鸭肉做成手拿小饼，咸香和清脆可以一同入口。", "toronto"],
    ]],
    ["lima", "秘鲁 · 利马", [
      ["炭烤牛心串", "牛心、秘鲁红辣椒、蒜、醋", "去筋牛心切小块，用辣椒蒜醋腌味，串起烤熟后配土豆。", "Anticuchos 的魅力在炭香和紧实的口感，小串正好边烤边吃。", "lima"],
      ["豆米煎饼塔库塔库", "熟豆子、米饭、洋葱、蒜", "将豆子略压碎，与米饭、炒香的洋葱拌匀，压成厚饼煎出脆面。", "Tacu tacu 让剩米饭与豆子结成一块，外壳焦香，里面仍然软润。", "lima"],
      ["黄土豆泥鸡肉叠层", "黄土豆、鸡肉、牛油果、青柠", "土豆蒸软压泥，拌青柠和黄椒酱，与熟鸡丝和牛油果分层装盘。", "冷食 causa 的土豆泥带轻轻的酸，切开才看见里面鲜明的层次。", "lima"],
      ["黄辣椒奶香炖鸡丝", "鸡肉、黄辣椒酱、牛奶、面包", "鸡肉煮熟撕丝，拌入黄椒与牛奶泡软的面包糊煨浓。", "Ají de gallina 用面包把酱汁收得绵密，配米饭可以吃净最后一勺。", "lima"],
      ["秘鲁中式酱香炒饭", "米饭、鸡蛋、鸡肉、葱、酱油", "熟鸡丁、葱和蛋先炒香，再与米饭大火翻炒，以酱油收味。", "Arroz chaufa 是当地中餐馆常见的一盘饭，可以尝到中式炒锅的影响。", "lima"],
      ["南瓜红薯炸甜圈", "南瓜、红薯、面粉、粗蔗糖浆", "蒸熟南瓜红薯拌入发酵面团，整成环形炸透，淋深色蔗糖浆。", "Picarones 的甜香来自薯泥与瓜泥，刚炸好的圈边还保留一点脆。", "picaron"],
    ]],
    ["buenos-aires", "阿根廷 · 布宜诺斯艾利斯", [
      ["青酱烤肠面包", "阿根廷鲜香肠、面包、欧芹、蒜、醋", "烤熟香肠，剖开夹入面包，浇上蒜香欧芹油醋汁。", "Choripán 把烤架上的香肠变成能捧在手里的午餐。", "argentina"],
      ["烤普罗沃莱塔奶酪", "普罗沃洛内奶酪、牛至、橄榄油", "厚切奶酪放小铁锅烤至边缘褐化，撒牛至，配面包趁热吃。", "烤肉桌上的 provoleta 刚离火时边缘焦脆，中间还会拉丝。", "argentina"],
      ["彩蔬鸡蛋牛肉卷", "薄片牛腹肉、熟蛋、胡萝卜、欧芹", "把熟蛋和蔬菜卷进牛肉，扎紧后煮熟，冷却定型再切片。", "Matambre arrollado 可以提前做好，切面上的蛋黄和胡萝卜很醒目。", "matambre"],
      ["玉米南瓜豆肉炖锅", "白玉米、白豆、南瓜、猪肉", "预先泡软玉米和豆子，再与肉和南瓜同炖至汤汁浓稠。", "Locro 在当地的节日桌上也能见到，一锅可以分给一桌人。", "buenos"],
      ["焦糖牛奶夹心酥饼", "酥饼、焦糖牛奶酱、椰蓉", "两片酥饼夹一层浓稠牛奶焦糖酱，让边缘轻蘸椰蓉。", "Alfajor 把浓郁的牛奶糖香夹进松酥饼皮，尤其适合配一杯无糖茶。", "buenos"],
      ["火腿奶酪焗炸牛排", "薄牛排、面包糠、番茄酱、火腿、马苏里拉", "薄牛排裹糠炸熟，上铺酱、火腿和奶酪，再焗至融化。", "Milanesa napolitana 有两层截然不同的口感，底下酥脆，上面柔软。", "milanesa"],
    ]],
    ["sao-paulo", "巴西 · 圣保罗", [
      ["木薯豆泥猪排拼盘", "熟豆、木薯粉、猪排、甘蓝、鸡蛋", "豆子炒入木薯粉至浓稠，配熟猪排、炒甘蓝和煎蛋分区装盘。", "Virado 的豆泥可以用叉子舀起，和脆叶、肉排交替吃最有意思。", "paulista"],
      ["鲍鲁烤牛肉奶酪包", "法式小面包、烤牛肉、奶酪、番茄、酸黄瓜", "挖去一部分面包芯，夹入薄肉片、融化的奶酪、番茄和酸黄瓜。", "Bauru 让热奶酪裹在薄牛肉上，再靠腌黄瓜带出清脆的酸味。", "paulista"],
      ["咸味玉米粉环糕", "玉米粉、番茄、虾、豌豆、熟蛋", "在环模内排好配料，填入炒稠的咸玉米糊，压实定型后倒扣。", "Cuscuz paulista 翻出模具时，虾、番茄与蛋片会显在糕面上。", "paulista"],
      ["水滴形鸡丝炸团", "鸡丝、面粉、鸡汤、面包糠", "用鸡汤烫成面团，包入熟鸡丝，捏出尖顶，裹糠炸透。", "Coxinha 的形状像小鸡腿，掰开酥壳却是能撕成丝的鸡肉。", "paulistaShops"],
      ["市集薄皮炸馅饼", "薄面皮、奶酪、食用油", "方形薄皮包奶酪，叉子将边封紧，炸到表面冒出细泡。", "菜市场里的 pastel 现炸现吃，壳一咬便碎，奶酪还热着。", "pastel"],
      ["黑豆炖猪肉", "黑豆、猪肉、香肠、米饭、橙子", "黑豆浸泡后与猪肉和香肠慢炖，配米饭及几片鲜橙。", "Feijoada 的黑豆把熏肉味吸进汤里，鲜橙能给浓厚的一口换换味道。", "paulistaShops"],
    ]],
    ["mexico-city", "墨西哥 · 墨西哥城", [
      ["绿莎莎拌脆饼角", "玉米饼、酸浆番茄、辣椒、奶酪、鸡蛋", "饼切三角炸脆，快速拌进绿莎莎，撒奶酪，再放煎蛋。", "Chilaquiles 是适合早餐的旧饼新吃法，酱汁浸软了一部分，边角还脆。", "mexico"],
      ["可可贝壳酥皮甜包", "甜面团、面粉、黄油、可可粉", "甜面包面团上覆可可酥皮，划出贝壳纹路，再醒发烘烤。", "Concha 的名字来自壳纹，薄酥盖和柔软面包吃起来很不一样。", "mexico"],
      ["南瓜花奶酪折饼", "玉米饼、南瓜花、奶酪、洋葱", "花和洋葱炒软，放在玉米饼一侧加奶酪，对折煎热。", "市场的 quesadilla 可以装进各式馅料，南瓜花带着细嫩的口感。", "coyoacan"],
      ["青柠辣椒玉米杯", "玉米粒、青柠、辣椒粉、碎奶酪", "煮熟玉米粒盛杯，拌青柠汁，按口味撒辣椒与奶酪。", "Esquites 用小勺舀着吃，甜玉米和青柠酸味都集中在一杯里。", "coyoacan"],
      ["白玉米猪肉红汤", "碱处理白玉米、猪肉、干红辣椒、萝卜", "大粒白玉米与猪肉煮软，调入红辣椒糊，上桌配萝卜和菜丝。", "Pozole 的大玉米粒煮开像小花，软糯的汤料适合配生脆萝卜。", "coyoacan"],
    ]],
    ["", "墨西哥 · 普埃布拉", [
      ["普埃布拉莫莱酱鸡", "鸡肉、干辣椒、坚果、香料、芝麻", "用高汤调开 mole poblano 酱，小火煮顺滑，淋在熟鸡肉上。", "看似同一种深色，入口却能尝到坚果、烘烤辣椒与香料的几层味道。", "puebla"],
    ]],
    ["cape-town", "南非 · 开普敦", [
      ["盖茨比薯条肉排长包", "长面包、薯条、牛肉、生菜、酱汁", "将烤肉和热薯条塞入长面包，加入生菜和酱，切段分食。", "Gatsby 最大的特色就是分量，一条长包分几截正好大家一起吃。", "cape"],
      ["方包咖喱盅", "方形白面包、羊肉或豆子、咖喱香料", "将浓咖喱煮好，面包挖出中心作碗，留下面包芯蘸汁。", "Bunny chow 来自德班，也在这里的快餐铺扎了根，连盛咖喱的碗都能吃。", "cape"],
      ["椰蓉香料糖团", "发酵面团、肉桂、橙皮、糖浆、椰蓉", "小椭圆面团炸熟，蘸糖浆后滚上椰蓉。", "开普马来 koesister 用香料和柑橘皮提香，外面细碎的椰蓉先碰到舌尖。", "cape"],
      ["肉桂牛奶挞", "牛奶、鸡蛋、面粉、肉桂、挞皮", "将牛奶蛋糊煮至稠滑，填入烤好的挞壳，冷却后撒肉桂。", "Melktert 的乳馅轻柔，肉桂只需薄薄一层就够香。", "capeTable"],
      ["咖喱肉卷烙饼", "烙饼、咖喱肉、洋葱、香料", "将煮浓的肉咖喱舀到热 roti 上，折边卷紧，切半食用。", "Salomi 把整份咖喱卷进有层次的饼皮里，用手拿着也能吃。", "capeTable"],
      ["姜黄洋葱醋渍熟鱼", "白肉鱼、姜黄、洋葱、醋、糖", "鱼块煎熟，浇上煮过的洋葱香料醋汁，冷却后及时冷藏。", "开普马来式醋渍鱼入口先酸后甜，姜黄给鱼肉染上一层金色。", "capeFish"],
    ]],
    ["cairo", "埃及 · 尼罗河谷", [
      ["蒜香黄麻叶汤", "可食黄麻嫩叶、蒜、香菜籽、高汤", "黄麻叶剁碎加入热汤，上桌前拌入爆香的蒜和香菜籽。", "Molokhiya 的绿色汤汁略带黏滑感，浇在米饭上就能薄薄裹住每粒米。", "egypt"],
      ["青麦仁酿乳鸽", "乳鸽、青麦仁、洋葱、香料", "点一份 hamam mahshi，从侧面剖开，搭着吸入肉汁的熟麦仁吃。", "烤成褐色的鸽身里藏着麦仁，吃到内馅才是这道菜的重点。", "egypt"],
      ["香草米酿葡萄叶卷", "食用葡萄叶、大米、莳萝、欧芹、高汤", "叶片铺开包入拌好香草的米，紧密码在锅里，加汤焖到米熟。", "Wara enab 一卷就是一口，叶片保留一点酸香，与柔软米馅很合拍。", "egypt"],
      ["香草蚕豆炸饼", "去皮干蚕豆、香菜、欧芹、芝麻", "浸泡的蚕豆和香草打碎成糊，压成小饼撒芝麻，炸至内外熟透。", "Taameya 的切面因为香草而鲜绿，蚕豆馅比外层酥皮松软得多。", "egypt"],
      ["埃及黄油千层圆饼", "面粉、水、黄油或酥油", "将面皮拉薄、抹油、反复折叠，压成圆饼烤至表面金黄。", "Feteer meshaltet 趁热撕开能看见薄薄的层次，蜂蜜或奶酪都搭得上。", "egypt"],
      ["炭烤欧芹肉糜串", "牛肉末或羊肉末、欧芹、洋葱、香料", "肉末拌入香料和细切欧芹，捏成长条穿串烤熟，配薄饼。", "Kofta 把香料揉进肉里，咬开外层焦边后还能尝到欧芹清香。", "egypt"],
    ]],
  ];

  const foods = [];
  for (const [city, origin, entries] of menus) {
    for (const [name, ingredient, method, reason, guide] of entries) {
      const [source, url] = guides[guide];
      const image = "year-west-" + String(foods.length + 1).padStart(2, "0");
      foods.push({name, ingredient, method, reason, source, url, season: "地方风味", origin, city, image});
    }
  }
  window.AnnualWest = foods;
})();
