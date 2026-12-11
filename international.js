// Each source describes the local food. The serving suggestions are editorial.
(() => {
  function dish(image, name, ingredient, reason, method, source, url) {
    return {image: 'int-' + image, name, ingredient, reason, method, source, url, season: '地方风味'};
  }

  function city(id, name, country, zone, lat, lon, dishes) {
    return {id, name, country, zone, lat, lon, dishes};
  }

  const paris = ['巴黎旅游局 · 十种风味', 'https://parisjetaime.com/eng/article/good-food-paris-in-10-specialities-a682'];
  const rome = ['罗马旅游局 · 传统菜谱', 'https://www.turismoroma.it/it/node/48592'];
  const madrid = ['马德里旅游局 · 城市美食指南', 'https://www.esmadrid.com/sites/default/files/guia_madrid_en.pdf#page=98'];
  const seoul = ['首尔观光财团 · 广藏市场', 'https://english.visitseoul.net/dongdaemunarea/Gwangjang-Market/ENP000286'];
  const bangkok = ['米其林指南 · 拉达那哥欣的街头美食', 'https://guide.michelin.com/th/en/article/dining-out/a-michelin-listed-food-map-of-bangkok-s-historic-rattanakosin'];
  const mumbai = ['印度旅游部 · 孟买美食', 'https://www.incredibleindia.gov.in/en/maharashtra/mumbai'];
  const dubai = ['迪拜旅游局 · 节庆餐桌', 'https://www.visitdubai.com/en/festivals-and-events/-/media/Files/faqs/wulfa/wulfa-guide-to-the-season.pdf#page=56'];
  const cairo = ['埃及旅游局 · 尼罗河谷饮食指南', 'https://www.experienceegypt.eg/files/Nile%20Valley-Eng.pdf#page=17'];
  const mexico = ['SAVEUR · 墨西哥城的十二道代表菜', 'https://www.saveur.com/culture/essential-dishes-mexico-city/'];
  const toronto = ['多伦多旅游局 · 加拿大风味', 'https://www.destinationtoronto.com/leisure-blog/post/canadian-flavours-toronto'];
  const buenosAires = ['布宜诺斯艾利斯旅游局 · La Moderna', 'https://turismo.buenosaires.gob.ar/es/gastronomico/la-moderna'];
  const istanbul = ['土耳其旅游推广局 · 经典街头食物', 'https://goturkiye.com/branding/press-releases/iconic-street-food-from-istanbul'];
  const lima = ['秘鲁旅游推广委员会 · 克里奥尔菜桌', 'https://www.peru.travel/vivelima/es/oferta/rincon-cervecero-cultura'];
  const hanoi = ['越南国家旅游局 · 街头美食指南', 'https://vietnam.travel/things-to-do/ha-noi-food-guide-best-street-food-dishes-sample/'];
  const vienna = ['维也纳旅游局 · 传统料理课堂', 'https://www.wien.info/en/dine-drink/viennese-cuisine/courses-343732'];

  window.InternationalMenus = [
    city('paris','巴黎','法国','Europe/Paris',48.857,2.352,[
      dish('croissant','黄油可颂','面粉、黄油、酵母','面包房早晨出炉的可颂，切开能看见一层层黄油面团留下的蜂窝。','把可颂略微回烤，趁外皮松脆时掰开，配一杯咖啡。',...paris),
      dish('croque','火腿奶酪焗吐司','吐司、火腿、奶酪、白酱','小酒馆里的 croque-monsieur 在两片吐司间夹火腿，表面再焗出一层金黄奶酪。','吐司夹火腿与奶酪，顶上抹白酱、撒奶酪，烤到表面起泡，切角上桌。',...paris)
    ]),
    city('rome','罗马','意大利','Europe/Rome',41.903,12.496,[
      dish('carbonara','培根蛋酱意面','意面、腌猪颊肉、鸡蛋、佩科里诺奶酪、黑胡椒','传统 carbonara 的香气来自煸脆的腌猪颊肉，蛋和羊奶酪给面条裹上亮亮的一层。','煸香猪颊肉。面条沥水后拌入肉粒，用巴氏杀菌蛋液、奶酪和少量面汤调成浓酱。',...rome),
      dish('cacio','黑胡椒羊奶酪面','意面、佩科里诺奶酪、黑胡椒','在当地经典意面里，cacio e pepe 的材料尤其简单，奶酪的咸香和现磨胡椒就是主味。','用少许放温的面汤把细磨奶酪调开，和热面、黑胡椒拌匀，分次加汤至酱汁挂面。',...rome)
    ]),
    city('berlin','柏林','德国','Europe/Berlin',52.52,13.405,[
      dish('currywurst','咖喱香肠配薯条','猪肉香肠、番茄酱、咖喱粉、土豆','小吃摊把热香肠横切成块，淋酸甜番茄酱，最上面那层咖喱粉是辨认它的记号。','煎熟香肠切块，浇上调过咖喱粉的番茄酱，配热薯条一起吃。','柏林旅游局 · 咖喱香肠','https://www.visitberlin.de/de/berliner-currywurst'),
      dish('doner','口袋饼夹旋转烤肉','扁面包、烤肉、生菜、卷心菜、酱汁','土耳其移民带来的烤肉在街角变成了手持的一餐。热饼兜住薄肉片和脆菜丝，边走边吃也方便。','面饼烤热后剖开，夹进熟烤肉、生菜和卷心菜，吃前加酱。','柏林旅游局 · Döner Kebab','https://www.visitberlin.de/en/doner-kebab/map')
    ]),
    city('madrid','马德里','西班牙','Europe/Madrid',40.417,-3.704,[
      dish('calamari','炸鱿鱼圈面包','鱿鱼、面粉、长面包','主广场一带常见这种 bocadillo：一只切开的面包，只消填上刚炸好的鱿鱼圈。','鱿鱼圈裹薄面粉炸熟沥油，趁热夹进硬皮白面包。',...madrid),
      dish('churros','吉事果配热巧克力','面粉、糖、可可、牛奶','早餐和下午点心都有这份搭配。细长炸面条上有一道道棱，正好挂住浓热巧克力。','刚炸好的吉事果配小杯热巧克力，吃一口蘸一下。',...madrid)
    ]),
    city('seoul','首尔','韩国','Asia/Seoul',37.567,126.978,[
      dish('bindaetteok','绿豆煎饼','去皮绿豆、豆芽、葱、蘸汁','广藏市场里，绿豆磨成的面糊在铁板上煎得边缘焦脆，是可以几个人分着吃的热食。','泡软的绿豆打成粗浆，拌豆芽、葱末，摊薄煎熟，配醋酱油。',...seoul),
      dish('gimbap','紫菜包饭','紫菜、米饭、腌萝卜、胡萝卜、芝麻油','逛广藏市场时，摊上小巧的紫菜饭卷可以拎走就吃。腌萝卜脆脆的，和米饭很搭。','米饭拌少量芝麻油，在紫菜上铺薄薄一层，卷进腌萝卜和炒过的胡萝卜丝。',...seoul)
    ]),
    city('bangkok','曼谷','泰国','Asia/Bangkok',13.756,100.502,[
      dish('pad-thai','鲜虾泰式炒河粉','河粉、虾、豆芽、花生、罗望子、青柠','老城的炒粉摊用热锅把罗望子的酸味和酱汁收进河粉，桌上的青柠可以留到最后挤。','河粉泡软，和熟虾、豆芽及泰式炒粉酱快炒，出锅后撒碎花生。',...bangkok),
      dish('mango-rice','芒果椰浆糯米饭','芒果、糯米、椰浆','甜品摊把柔软的熟芒果摆在椰浆糯米旁，一口里有果汁，也有软糯的米香。','糯米蒸熟后拌入调甜的温椰浆，放到能成团，配切片熟芒果。',...bangkok)
    ]),
    city('mumbai','孟买','印度','Asia/Kolkata',19.076,72.878,[
      dish('vada','香料土豆球面包','土豆、鹰嘴豆粉、面包、辣椒','街边摊上的 vada pav 用小圆面包夹一颗炸土豆球，外壳裹着薄薄的鹰嘴豆粉浆。','土豆泥拌香料捏成球，裹鹰嘴豆粉浆炸熟，和辣椒酱一起夹进圆面包。',...mumbai),
      dish('pav-bhaji','黄油面包配蔬菜咖喱','面包、土豆、番茄、豌豆、黄油','海边小吃摊上的 pav bhaji 把蔬菜煮软压碎，蘸着吃的面包通常先用黄油煎香。','土豆、番茄和豌豆炖软，加香料压成粗泥，配在黄油中煎过的小面包。',...mumbai)
    ]),
    city('dubai','迪拜','阿联酋','Asia/Dubai',25.205,55.271,[
      dish('luqaimat','椰枣糖浆炸面球','面粉、酵母、椰枣糖浆','阿联酋餐桌上的 luqaimat 是一口一个的金色甜点，外层脆，内里松软，趁热淋椰枣糖浆。','取刚炸好的小面球，吃之前淋一圈椰枣糖浆。',...dubai),
      dish('machboos','海湾香料羊肉饭','羊肉、长粒米、洋葱、混合香料','海湾家宴中的 machboos 会把米饭煮进有香料的肉汤，再把炖软的羊肉摆在米上。','羊肉与香料炖到软烂，沥出汤煮长粒米，盛盘后把肉铺回饭上。',...dubai)
    ]),
    city('cairo','开罗','埃及','Africa/Cairo',30.044,31.236,[
      dish('koshari','埃及扁豆通心粉饭','大米、通心粉、扁豆、鹰嘴豆、番茄、洋葱','街头快餐 koshari 会在一碗里同时盛米饭、面和豆子，顶上淋蒜味番茄酱，再铺脆洋葱。','米、面、豆分别煮熟后分层装碗，最后浇番茄酱、放炸洋葱。',...cairo),
      dish('ful','柠檬蚕豆泥配薄饼','蚕豆、橄榄油、柠檬、薄饼','ful medames 是常见的埃及早餐。慢煮蚕豆压到半碎，淋一点橄榄油，就可以用面饼舀着吃。','煮至绵软的蚕豆稍稍压碎，调入柠檬汁与橄榄油，趁温配薄饼。',...cairo)
    ]),
    city('mexico-city','墨西哥城','墨西哥','America/Mexico_City',19.433,-99.133,[
      dish('pastor','菠萝烤猪肉塔可','玉米饼、烤猪肉、菠萝、洋葱、香菜','夜间街摊的 al pastor 从旋转烤架上削肉，用小玉米饼接住，再加一片菠萝提香。','热玉米饼上铺熟烤猪肉，添菠萝、洋葱末与香菜，吃前挤青柠。',...mexico),
      dish('tlacoyo','蓝玉米豆馅饼','蓝玉米面团、熟豆泥、仙人掌嫩茎、鲜奶酪','中部高原常见的 tlacoyo 像一只两头尖的小舟，豆泥包在厚玉米面团里，配料则堆在饼面。','玉米面团包豆泥压成椭圆，平底锅烙熟，再铺熟仙人掌条、鲜奶酪和莎莎酱。',...mexico)
    ]),
    city('los-angeles','洛杉矶','美国','America/Los_Angeles',34.052,-118.244,[
      dish('french-dip','原汁烤牛肉三明治','牛肉、长面包、牛肉原汁','市中心两家老店都把 French dip 当成招牌。薄切烤牛肉之外，面包蘸进肉汁的那一步尤其重要。','把熟烤牛肉切薄片夹入热面包，用小杯装热肉汁，随吃随蘸。','洛杉矶旅游局 · 招牌三明治','https://www.discoverlosangeles.com/eat-drink/the-guide-to-the-best-sandwiches-in-los-angeles'),
      dish('chili-dog','辣肉酱热狗','热狗面包、香肠、牛肉辣酱、洋葱','La Brea 大街的 Pink’s 把浇辣肉酱的热狗做成了招牌。一把洋葱碎能把浓厚肉酱的味道衬得更鲜明。','面包夹入煎熟的香肠，舀上浓稠热肉酱，最后撒洋葱末。','洛杉矶旅游局 · 经典菜肴','https://www.discoverlosangeles.com/eat-drink/las-most-iconic-dishes-the-classics')
    ]),
    city('toronto','多伦多','加拿大','America/Toronto',43.653,-79.383,[
      dish('peameal','玉米粉背肉培根三明治','腌猪里脊、玉米粉、圆面包、芥末','圣劳伦斯市场的 peameal bacon 三明治用的是外裹玉米粉的腌猪里脊，肉片厚实、瘦肉多。','把背肉培根煎熟，两三片叠进圆面包，按口味加芥末。',...toronto),
      dish('butter-tart','加式黄油糖挞','挞皮、黄油、糖、鸡蛋','当地面包房里的 butter tart 一手就能拿起。轻轻掰开薄酥挞皮，里面是黄油和糖烤成的软馅。','取一只放温的糖挞，从边缘掰开，配不加糖的茶或咖啡。',...toronto)
    ]),
    city('sydney','悉尼','澳大利亚','Australia/Sydney',-33.869,151.209,[
      dish('meat-pie','澳式牛肉派','酥皮、牛肉、洋葱、肉汁','从伍卢穆卢码头旁的餐车到街区烘焙店，热肉派都是很方便的一餐。揭开酥皮就能看到浓肉汁。','熟牛肉丁用洋葱和肉汁炖软，包入派皮烤透，趁热配番茄酱。','新南威尔士州旅游局 · Harry’s Café de Wheels','https://www.sydney.com/destinations/sydney/sydney-west/campbelltown/food-and-drink/harrys-cafe-de-wheels-woodbine'),
      dish('lamington','椰蓉巧克力方糕','海绵蛋糕、可可、糖、椰蓉','纽镇的专门店会轮换不同口味，经典 lamington 的搭配仍然是海绵蛋糕、巧克力和厚厚一圈椰蓉。','海绵蛋糕切方块，薄薄裹巧克力糖衣，再滚上干椰蓉，放到外层定型。','新南威尔士州旅游局 · Tokyo Lamington','https://www.sydney.com/destinations/sydney/inner-sydney/newtown/food-and-drink/tokyo-lamington')
    ]),
    city('buenos-aires','布宜诺斯艾利斯','阿根廷','America/Argentina/Buenos_Aires',-34.604,-58.382,[
      dish('empanadas','阿根廷牛肉烤馅饼','面皮、牛肉、洋葱','街坊比萨店里也卖 empanada。月牙形小饼捏出一道花边，能握在手里慢慢吃。','牛肉洋葱馅炒熟放凉，用圆面皮包成半月形，捏紧边缘后烤到金黄。',...buenosAires),
      dish('fugazzeta','洋葱夹心奶酪比萨','面团、洋葱、马苏里拉奶酪','老式比萨店的 fugazzeta 是厚底的，奶酪夹在面团中间，面上铺洋葱丝，烤过后边缘微焦。','薄铺一层面团，包入奶酪后盖第二层面团，铺洋葱丝烤透，趁热切。',...buenosAires)
    ]),
    city('istanbul','伊斯坦布尔','土耳其','Europe/Istanbul',41.008,28.978,[
      dish('simit','芝麻面包圈','面粉、酵母、芝麻','街头摊车的 simit 外层密密裹着芝麻，扭绳形圈身烤出深褐色外壳。早晨配红茶就很好。','把面包圈回烤至表皮脆，撕开来配白奶酪，佐一杯土耳其红茶。',...istanbul),
      dish('balik','烤鱼面包','鲭鱼、长面包、洋葱、生菜、柠檬','加拉塔桥周边的水岸摊常卖 balık ekmek。刚离火的鱼片夹进面包，配洋葱和柠檬。','鱼片去刺煎熟，放进剖开的面包，添洋葱、生菜，挤柠檬汁。',...istanbul)
    ]),
    city('lima','利马','秘鲁','America/Lima',-12.046,-77.043,[
      dish('ceviche','青柠酸橘汁鱼','白肉鱼、青柠、红洋葱、玉米、红薯','沿海克里奥尔餐馆里，酸橘汁鱼搭配红洋葱的辛香，蒸红薯和玉米则添一口甜。','在提供 ceviche 的餐馆点一份，先尝鱼，再将红薯和大粒玉米搭配着吃。',...lima),
      dish('lomo','秘鲁炒牛柳配薯条','牛肉、番茄、红洋葱、薯条、大米','lomo saltado 在克里奥尔餐馆里很常见。快火炒过的牛肉与洋葱仍带锅香，一盘同时有米饭和薯条。','牛肉条与红洋葱、番茄大火炒熟，配酥脆薯条和热米饭。',...lima)
    ]),
    city('hanoi','河内','越南','Asia/Ho_Chi_Minh',21.028,105.834,[
      dish('pho','清汤牛肉河粉','河粉、牛肉、牛骨汤、葱、香草','北方 pho bo 看重清汤的香气。摊主先把河粉烫软，再放牛肉、撒葱，浇进一勺热汤。','河粉烫软，码上熟牛肉薄片和葱花，浇热牛骨汤，先尝一口原汤。',...hanoi),
      dish('bun-cha','炭烤猪肉蘸米线','猪肉饼、猪五花、细米线、鱼露、香草','bun cha 端上来是一套分开的碗碟，烤肉泡在酸甜蘸汁里，米线和香草另放。','烤熟的猪肉饼、五花肉放入酸甜鱼露汁。每次夹一点米线和香草进碗，和肉一起吃。',...hanoi)
    ]),
    city('vienna','维也纳','奥地利','Europe/Vienna',48.208,16.374,[
      dish('schnitzel','面包糠炸小牛排','小牛肉、面粉、鸡蛋、面包糠、柠檬','传统 Wiener Schnitzel 的小牛肉拍得很薄，金黄面衣轻轻鼓起来，一端上来就该动刀。','薄肉排依次裹面粉、蛋液、面包糠，炸熟沥油，上桌时挤几滴柠檬汁。',...vienna),
      dish('strudel','肉桂苹果卷','薄面皮、苹果、肉桂、糖','在本地甜点课堂，苹果卷是常教的经典。卷皮擀得薄，切面里留下层叠的苹果馅。','薄面皮包入肉桂苹果片，卷起烤至表面金黄，切厚片、撒糖粉。',...vienna)
    ])
  ];
})();
