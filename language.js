(() => {
  const names = {
    "上海":"Shanghai","北京":"Beijing","东京":"Tokyo","新加坡":"Singapore","伦敦":"London","纽约":"New York","开普敦":"Cape Town","圣保罗":"São Paulo","墨尔本":"Melbourne",
    "广州":"Guangzhou","深圳":"Shenzhen","香港":"Hong Kong","杭州":"Hangzhou","成都":"Chengdu","重庆":"Chongqing","南京":"Nanjing","武汉":"Wuhan","西安":"Xi’an","天津":"Tianjin","长沙":"Changsha","苏州":"Suzhou","厦门":"Xiamen","哈尔滨":"Harbin","台北":"Taipei","昆明":"Kunming",
    "巴黎":"Paris","罗马":"Rome","柏林":"Berlin","马德里":"Madrid","首尔":"Seoul","曼谷":"Bangkok","孟买":"Mumbai","迪拜":"Dubai","开罗":"Cairo","墨西哥城":"Mexico City","洛杉矶":"Los Angeles","多伦多":"Toronto","悉尼":"Sydney","布宜诺斯艾利斯":"Buenos Aires","伊斯坦布尔":"Istanbul","利马":"Lima","河内":"Hanoi","维也纳":"Vienna",
    "中国":"China","日本":"Japan","英国":"United Kingdom","美国":"United States","南非":"South Africa","巴西":"Brazil","澳大利亚":"Australia","法国":"France","意大利":"Italy","德国":"Germany","西班牙":"Spain","韩国":"South Korea","泰国":"Thailand","印度":"India","阿联酋":"United Arab Emirates","埃及":"Egypt","墨西哥":"Mexico","加拿大":"Canada","阿根廷":"Argentina","土耳其":"Türkiye","秘鲁":"Peru","越南":"Vietnam","奥地利":"Austria",
    "普埃布拉":"Puebla","尼罗河谷":"Nile Valley","大阪":"Osaka","街头餐桌":"Street food","顺化":"Huế","会安":"Hội An","清迈":"Chiang Mai","家常餐桌":"Home cooking","印度南部":"Southern India","海得拉巴":"Hyderabad","印度北部":"Northern India","地方餐桌":"Regional cooking","海鲜与烘焙":"Seafood & baking","新西兰":"New Zealand","毛利餐桌与海岸":"Māori and coastal cooking","家常食谱":"Home cooking","塞内加尔":"Senegal","北非":"North Africa","马格里布":"Maghreb","约旦":"Jordan","格鲁吉亚":"Georgia","比利时":"Belgium","挪威":"Norway","乌克兰":"Ukraine","牙买加":"Jamaica","苏格兰":"Scotland","全球":"Worldwide","粤港":"Guangdong & Hong Kong","旧金山":"San Francisco","南美洲":"South America","安第斯山地":"Andes","阿波罗计划":"Apollo program","瑞士":"Switzerland","瑞典":"Sweden",
    "地方风味":"Regional cooking","本地风味":"Local cooking","家常风味":"Home cooking","食材灵感":"From the archive","餐桌灵感":"Menu inspiration","冬季":"Winter","春季":"Spring","夏季":"Summer","秋季":"Autumn","京味常食":"Beijing classics","江户风味":"Edo cooking","小贩中心":"Hawker food","英伦风味":"British classics","开普马来菜":"Cape Malay cooking",
    "人物":"Birthday","纪念日":"Observance","节日":"Festival","事件":"Anniversary","彭斯诞辰":"Burns Night","世界豆类日":"World Pulses Day","春节":"Lunar New Year","元宵节":"Lantern Festival","雏祭":"Hinamatsuri","圆周率日":"Pi Day","澳新军团纪念日":"Anzac Day","国际茶日":"International Tea Day","国际马铃薯日":"International Day of Potato","端午节":"Dragon Boat Festival","秘鲁酸橘汁腌鱼日":"Peru’s National Ceviche Day","阿波罗 11 号登月":"Apollo 11 Moon landing","瑞士国庆日":"Swiss National Day","中秋节":"Mid-Autumn Festival","南非遗产日":"Heritage Day","肉桂卷日":"Cinnamon Bun Day","亡灵节":"Día de Muertos","瓜达卢佩圣母节":"Feast of Our Lady of Guadalupe","露西亚节":"St Lucia’s Day","除夕跨年":"New Year’s Eve"
  };
  const ingredients = Object.fromEntries(`丝瓜|loofah gourd
乳鸽|squab
五花肉|pork belly
佩科里诺奶酪|Pecorino
出汁|dashi
切达奶酪|cheddar
南姜|galangal
南瓜|pumpkin
卷心菜|cabbage
可可|cacao
可可粉|cocoa powder
吐司|toast
咖喱|curry
土豆|potatoes
坚果|nuts
大米|rice
大蒜|garlic
奶油奶酪|cream cheese
奶酪|cheese
姜|ginger
姜黄|turmeric
嫩豆腐|silken tofu
孜然|cumin
小青菜|baby greens
小麦粉|wheat flour
干辣椒|dried chillies
意面|pasta
挞皮|tart pastry
整鸡|whole chicken
柠檬|lemon
椰奶|coconut milk
椰浆|coconut milk
椰蓉|shredded coconut
橄榄油|olive oil
欧芹|parsley
河粉|flat rice noodles
洋葱|onion
烤肉|roast meat
熟叉烧|char siu
熟白豆|white beans
熟虾|cooked shrimp
熟豆|beans
燕麦|oats
牛奶|milk
牛油果|avocado
牛肉|beef
牛肉末|minced beef
牛肚|tripe
猪排|pork chops
猪油|lard
猪肉|pork
玉米粉|cornmeal
玉米饼|corn tortillas
甜椒|bell peppers
甜菜|beets
生抽|light soy sauce
生菜|lettuce
番茄|tomatoes
番茄酱|tomato sauce
白肉鱼|white fish
碱水面|alkaline noodles
米浆|rice batter
大米粉|rice flour
米粉|rice noodles
米醋|rice vinegar
粉丝|glass noodles
粉条|starch noodles
粗蔗糖|unrefined cane sugar
糖浆|syrup
糯米|sticky rice
糯米粉|glutinous rice flour
红椒粉|paprika
红油|chilli oil
红薯|sweet potatoes
红豆沙|red bean paste
细米粉|rice vermicelli
细面|thin noodles
羊肉|lamb
肉末|minced meat
肉桂|cinnamon
肉汁|gravy
肉片|sliced meat
胡萝卜|carrots
腌萝卜|pickled radish
芒果|mango
芝麻|sesame seeds
芝麻油|sesame oil
芝麻酱|sesame paste
芥末|mustard
花椒|Sichuan pepper
花生|peanuts
芹菜|celery
苹果|apples
茄子|aubergine
草莓|strawberries
荞麦面|soba
莳萝|dill
菠菜|spinach
菠萝|pineapple
葱|scallions
葱姜|scallions and ginger
蒜|garlic
薄荷|mint
薄面皮|pastry sheets
薄饼|flatbread
薯条|fries
藏红花|saffron
蘑菇|mushrooms
虾|shrimp
蚕豆|broad beans
西瓜|watermelon
西葫芦|courgette
豆腐|tofu
豆芽|bean sprouts
豆蔻|cardamom
豌豆|peas
辣椒|chillies
辣椒油|chilli oil
酥油|ghee
酱油|soy sauce
酵母|yeast
酸奶|yogurt
醋|vinegar
长粒米|long-grain rice
长面包|bread rolls
青柠|lime
青椒|green peppers
青菜|greens
面包|bread
面包糠|breadcrumbs
面团|dough
面条|noodles
面粉|flour
面糊|batter
香肠|sausage
香茅|lemongrass
香菇|shiitakes
香菜|coriander
马苏里拉奶酪|mozzarella
高汤|stock
鱼|fish
鱼头|fish head
鱼露|fish sauce
鲜奶油|cream
鲜奶酪|fresh cheese
鸡肉|chicken
鸡腿肉|chicken thighs
鸡蛋|eggs
鸭肉|duck
鹅肉|goose
鹰嘴豆|chickpeas
麦芽糖|malt syrup
黄油|butter
黄瓜|cucumber
黑胡椒|black pepper
春笋|spring bamboo shoots
糖|sugar
小葱|scallions
冬瓜|winter melon
虾皮|tiny dried shrimp
蔬菜|vegetables
豆腐泡|fried tofu puffs
无糖酸奶|unsweetened yogurt
红扁豆|red lentils
玉米|corn
香料|spices
酥皮|flaky pastry
花椰菜|cauliflower
淀粉|starch
盐|salt
鸭血|duck blood curd
肉丁|diced meat
油条|fried dough sticks
食用油|cooking oil
豆豉|fermented black beans
米线|rice noodles
生姜|fresh ginger
火腿|ham
酱汁|sauce
扁豆|lentils
面皮|pastry wrappers
红洋葱|red onion
香草|herbs
小牛肉|veal
蛋面|egg noodles
淡水鱼|freshwater fish
鲜汤|broth
黑芝麻|black sesame seeds
豆瓣|fermented chilli bean paste
白胡椒|white pepper
油|oil
水|water
细面线|fine wheat vermicelli
腌菜|pickled vegetables
辣椒粉|ground chilli
法棍|baguette
葱油|scallion oil
粗盐|coarse salt
咖喱香料|curry spices
椰丝|shredded coconut
黑豆瓣|split black gram
泡打粉|baking powder
粗粒小麦粉|semolina
糖粉|icing sugar
李子酱|plum preserves
熟蛋|cooked eggs
葡萄干|raisins
蓝莓|blueberries`.split('\n').map(row=>row.split('|')));
  const months = Array.from({length:12},(_,i)=>new Date(Date.UTC(2020,i,1)).toLocaleDateString('en',{month:'long',timeZone:'UTC'}));
  function label(text, en) {
    if(!en||!text)return text;
    if(names[text]) return names[text];
    const market=/^(\d+)月市集$/.exec(text);
    if(market)return months[Number(market[1])-1]+' market';
    return text.split(' · ').map(x=>names[x]||x).join(' · ');
  }
  function cityName(c,en){
    return (en ? (c.nameEN||names[c.name]) : c.nameZH) || c.name;
  }
  function countryName(c,en){
    if(!en)return c.country;
    if(c.countryCode)return new Intl.DisplayNames(['en'],{type:'region'}).of(c.countryCode);
    return names[c.country]||c.country;
  }
  window.FoodLanguage={label,cityName,countryName,ingredients};
})();
