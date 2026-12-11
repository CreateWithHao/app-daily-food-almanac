(() => {
  const {label,cityName,ingredients} = FoodLanguage;
  const publishers = Object.fromEntries(`北京旅游网|Visit Beijing
上海市政府|Shanghai Municipal Government
新民晚报|Xinmin Evening News
商务部老字号数字博物馆|Ministry of Commerce · Time-Honored Brands Museum
广州柏悦酒店|Park Hyatt Guangzhou
深圳新闻网|Shenzhen News
深圳年鉴|Shenzhen Yearbook
香港旅游发展局|Hong Kong Tourism Board
杭州网|Hangzhou.com.cn
杭帮菜|Hangzhou cuisine guide
成都地方小吃名录|Chengdu snack directory
重庆市地方志办公室|Chongqing Local Chronicles Office
重庆市文旅委|Chongqing Culture and Tourism
重庆市政府|Chongqing Municipal Government
南京市地方志办公室|Nanjing Local Chronicles Office
中国江苏网|Jiangsu News
武汉市政府|Wuhan Municipal Government
武汉市商务局|Wuhan Bureau of Commerce
西安饮食指南|Xi’an food guide
西安旅行指南|Xi’an travel guide
澎湃|The Paper
中国南方航空|China Southern Airlines
天津大学|Tianjin University
湖南省政府|Hunan Provincial Government
苏州市政府|Suzhou Municipal Government
苏州市地方志办公室|Suzhou Local Chronicles Office
苏州协和菜馆|Suzhou Xiehe Restaurant
全国标准信息公共服务平台|China’s National Public Standards Platform
厦门市翻译协会|Translators Association of Xiamen
黑龙江省工信厅|Heilongjiang Department of Industry and Information Technology
文化和旅游部|Ministry of Culture and Tourism of China
台北旅游网|Travel Taipei
昆明早点|Kunming breakfast guide
昆明信息港|Kunming Information Hub
昆明地方饮食|Kunming regional food guide
马德里大区旅游局|Community of Madrid Tourism
马德里旅游局|Madrid Tourism
罗马旅游局|Turismo Roma
维也纳旅游局|Vienna Tourist Board
柏林旅游局|visitBerlin
伦敦旅游局|Visit London
巴黎旅游局|Paris je t’aime
纽约旅游局|New York City Tourism
多伦多旅游局|Destination Toronto
秘鲁旅游推广委员会|PROMPERÚ
阿根廷旅游局|Visit Argentina
阿根廷政府|Government of Argentina
布宜诺斯艾利斯旅游局|Buenos Aires Tourism
圣保罗州议会|São Paulo State Legislature
圣保罗市政府|City of São Paulo
墨西哥城旅游局|Mexico City Tourism
墨西哥旅游指南|Mexico travel guide
开普敦旅游局|Cape Town Tourism
南非 Woolworths|Woolworths South Africa
埃及旅游局|Experience Egypt
日本国家旅游局|Japan National Tourism Organization
日本农林水产省|Japan’s Ministry of Agriculture, Forestry and Fisheries
韩国旅游发展局|Korea Tourism Organization
越南国家旅游局|Vietnam Tourism
泰国国家旅游局|Tourism Authority of Thailand
新加坡旅游局|Singapore Tourism Board
印度旅游部|India’s Ministry of Tourism
土耳其旅游推广署|GoTürkiye
土耳其旅游推广局|GoTürkiye
迪拜旅游局|Visit Dubai
澳大利亚旅游局|Tourism Australia
新西兰旅游局|Tourism New Zealand
俄勒冈州立大学|Oregon State University · Food Hero
联合国教科文组织|UNESCO
约旦旅游局|Jordan Tourism Board
格鲁吉亚国家旅游局|Georgia Travel
布鲁塞尔旅游局|visit.brussels
挪威旅游局|Visit Norway
牙买加旅游局|Visit Jamaica
苏格兰旅游局|VisitScotland
联合国粮农组织|Food and Agriculture Organization of the United Nations
旧金山探索馆|Exploratorium
澳大利亚战争纪念馆|Australian War Memorial
联合国|United Nations
秘鲁旅游局|Peru Travel
美国国家航空航天局|NASA
瑞士国家旅游局|Switzerland Tourism
南非旅游局|South African Tourism
瑞典旅游局|Visit Sweden
史密森尼美国国家历史博物馆|Smithsonian National Museum of American History
墨西哥国立自治大学|National Autonomous University of Mexico
圣贝纳迪诺教区报|Inland Catholic Byte
广州市文化广电旅游局|Guangzhou Culture and Tourism
深圳市市场监督管理局|Shenzhen Market Supervision Administration
深圳市光明区人民政府|Guangming District Government
民盟杭州市委会|China Democratic League · Hangzhou
重庆市规划和自然资源局|Chongqing Planning and Natural Resources Bureau
南京市人民政府|Nanjing Municipal Government
天津市人民政府|Tianjin Municipal Government
湖南省委外事办|Hunan Foreign Affairs Office
苏州市人民政府|Suzhou Municipal Government
福建省林业局|Fujian Forestry Administration
黑龙江省人民政府|Heilongjiang Provincial Government
购在中国消费指南|Shopping in China guide
首尔观光财团|Seoul Tourism Organization
米其林指南|MICHELIN Guide
洛杉矶旅游局|Los Angeles Tourism
新南威尔士州旅游局|Destination NSW`.split('\n').map(r=>r.split('|')));

  // Crop calendars describe their own markets. Keep that geography visible
  // when a reader is borrowing a dish from another city.
  const market = {
    shanghai: {
      '冬季':['入冬后，菜场里能找到俗称「霜打菜」的大棵青菜，梗厚、叶嫩，适合分开下锅。','Winter markets carry mature greens known locally as frost-kissed greens. The thick stems take longer to soften than the leaves.'],
      '春季':['春笋、嫩蚕豆和菜薹陆续上市，春菜哪一种先到，就从哪一种吃起。','Bamboo shoots, broad beans and tender flowering greens come to market in succession through spring.'],
      '夏季':['夏日家常汤羹常用瓜类。瓜煮软后会出汁，用来炒蛋或做汤都合适。','Gourds are a summer staple in home kitchens. Their flesh releases enough moisture to soften an egg stir-fry or make a light broth.'],
      '秋季':['秋日菜摊上常见的小棵青菜，当地也叫「小塘菜」，菜叶嫩，适合快炒。','Autumn brings the small, tender greens known locally as xiaotangcai. Their leaves need only a quick turn in a hot pan.']
    },
    'new-york': {
      '冬季':['冬天的农夫市集仍有农场储藏的根菜、苹果和南瓜，适合从耐储食材里挑一道热菜。','Winter farmers’ markets draw on stored roots, apples and winter squash, giving cooks a choice of local produce after the harvest.'],
      '春季':['春季农夫市集陆续迎来嫩叶菜、芦笋和小红萝卜，菜摊从冬储作物换上新绿。','Asparagus, radishes and leafy greens gradually return to spring farmers’ markets as storage crops give way to new growth.'],
      '夏季':['夏季的市集有番茄、甜椒、玉米和核果，可以围绕当季的一种主料来安排这顿饭。','Summer farm stands offer tomatoes, sweet peppers, corn and stone fruit, enough to build a meal around one ripe ingredient.'],
      '秋季':['苹果采收时，农场摊位也逐渐换上南瓜和根菜，适合烤出甜味或慢煮。','Apple harvest coincides with the return of squash and roots to market stands—ingredients that turn sweeter with a little time in the oven.']
    },
    melbourne:{
      '冬季':['维州冬季食材清单里有大葱、土豆、花椰菜和胡萝卜，适合煮汤或烤软再吃。','Victoria’s winter produce guide lists leeks, potatoes, cauliflower and carrots, all well suited to a pot of soup or a roasting tray.'],
      '春季':['维州春季可选芦笋、菠菜和豌豆，柠檬也在这一季的食材清单上。','Asparagus, spinach and peas appear on Victoria’s spring produce list, alongside lemons.'],
      '夏季':['南半球的夏季，维州当季清单里有桃、番茄、甜玉米和黄瓜。','In the Southern Hemisphere summer, Victoria’s seasonal list includes peaches, tomatoes, sweet corn and cucumbers.'],
      '秋季':['维州秋季清单里有苹果、梨、胡萝卜和土豆，既能做甜点，也能配成一餐。','Victoria’s autumn list puts apples and pears alongside carrots and potatoes, with options for both sweet and savoury cooking.']
    }
  };
  const traditions={
    beijing:'Noodle shops serve wheat noodles with a rich bean sauce and bowls of crisp garnishes. At hotpot tables, sesame paste accompanies lamb cooked in clear broth.',
    tokyo:'Everyday cooking still has ties to Edo street stalls and the clam-and-rice meals of the Fukagawa waterfront.',
    singapore:'At hawker centres, neighbours share tables and order from stalls that cook with coconut milk, curry spices and soy sauce.',
    london:'Pie shops, pubs and breakfast cafés each have their own staples. This dish comes from that everyday repertoire.',
    'cape-town':'In the Bo-Kaap neighbourhood, family restaurants serve dishes layered with spices, often with rice to catch the juices.'
  };
  function sourceName(f) {
    const stem=f.source.split('·')[0].trim();
    return publishers[stem] || (/\p{Script=Han}/u.test(stem)?new URL(f.url).hostname.replace(/^www\./,''):stem);
  }
  const shortDate=new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',timeZone:'UTC'});
  function dateLabel(day,en) {
    return en?shortDate.format(new Date(day+'T12:00:00Z')):Number(day.slice(5,7))+'月'+Number(day.slice(8))+'日';
  }
  const techniques={'蒸制':'steaming','慢炖':'slow cooking','烘烤':'baking and roasting','翻炒':'stir-frying','煎制':'pan-frying','油炸':'deep-frying','凉拌':'cold preparations','包馅':'filled dishes'};
  // The neighbouring dish is the one actually served, including any holiday substitution.
  function pairingReason(f,day,en) {
    const other=f.pair;
    const first=other.day>day;
    const today=dateLabel(day,en), next=dateLabel(other.day,en);
    const otherName=en?MealTexts[other.image][0]:other.name;
    const shared=other.ingredient && (en?ingredients[other.ingredient]:other.ingredient);
    if(shared){
      if(en)return first
        ? today+' opens a two-day menu built around '+shared+'. Try it in this dish first, then in '+otherName+' on '+next+'.'
        : 'The '+next+' menu used '+shared+' in '+otherName+'. On '+today+', the second dish shows another way to use the same ingredient.';
      return first
        ? '这两天围绕'+shared+'来做饭。'+today+'用它做'+f.name+'，'+next+'换一道'+otherName+'。'
        : next+'用'+shared+'做了'+otherName+'。'+today+'接着选'+f.name+'，看看同一种食材还能怎么吃。';
    }
    const own=en?MealTexts[f.image][1].split(',')[0].trim().toLowerCase():f.ingredient.split('、')[0];
    const theirs=en?MealTexts[other.image][1].split(',')[0].trim().toLowerCase():other.firstIngredient;
    if(other.technique){
      const topic=other.technique;
      if(en)return first
        ? 'The '+today+' and '+next+' menus explore '+techniques[topic]+'. Start with '+own+' in this dish, then try the technique with '+theirs+' in '+otherName+'.'
        : 'On '+next+' we picked '+otherName+' for a two-day look at '+techniques[topic]+'. On '+today+', try the same approach with '+own+'.';
      return first
        ? today+'和'+next+'用两道菜比较'+topic+'的做法。今天先试'+own+'，明天做'+otherName+'，看看换成'+theirs+'会有什么不同。'
        : next+'的'+otherName+'和今天这道菜都用到'+topic+'。'+today+'换成'+own+'，可以比较同一种手法做出的两种口感。';
    }
    const region=other.country && label(other.country,en);
    if(en)return (region?'These two days explore dishes from '+region+'. ':'This two-day menu changes the main ingredient. ')+
      (first?'On '+today+', start with '+own+'. On '+next+', try '+theirs+' in '+otherName+'.':
        'On '+next+' the menu featured '+theirs+' in '+otherName+'. For '+today+', the second dish turns to '+own+'.');
    return (region?'这两天连着尝'+region+'的两道菜。':'这组两日食单换着主料吃。')+
      (first?today+'先从'+own+'吃起，'+next+'换成用'+theirs+'做的'+otherName+'。':
        next+'选了用'+theirs+'做的'+otherName+'，'+today+'接着换'+own+'上桌。');
  }
  function meal(f, state, en) {
    const [name, ingredient, method, tastingEN, tastingZH]=MealTexts[f.image];
    const both=(zh,english)=>en?english:zh;
    const origin=label(f.origin,en);
    const month=Number(state.day.slice(5,7));
    const stamp=dateLabel(state.day,en);
    const isHome=!state.borrowed && f.city===state.profile.id, isMain=f===state.main || f.image===state.main.image;
    const notes=[];
    const dated=f.match==='当天';
    const seasonalNote=market[f.city]?.[f.season];
    const current=f.months?.[month-1];
    const linked=f.linkIngredient && ingredients[f.linkIngredient];
    let relatedSource=null;
    if(dated){
      // The bilingual occasion copy already explains the date and the food custom.
      notes.push(en?tastingEN:tastingZH);
    }else if(seasonalNote && current){
      const ref=cityName(LocalMenu.cities.find(c=>c.id===f.city),en);
      const crop=en?ingredient.split(',')[0].trim().toLowerCase():f.ingredient.split('、')[0];
      notes.push(both(stamp+'这道菜选的是'+(isHome?'本地':ref)+'当季的'+crop+'。'+seasonalNote[0],
        'For '+stamp+', the seasonal pick from '+(isHome?'the local market':ref)+' is '+crop+'. '+seasonalNote[1]));
    }else if(f.city==='sao-paulo' && current){
      const first=en?ingredient.split(',')[0].trim().toLowerCase():f.ingredient.split('、')[0];
      notes.push(both(stamp+'选'+first+'，因为'+(isHome?'当地':'圣保罗')+'批发市场把它列入了本月的采购清单。',
        'The '+stamp+' pick starts with '+first+', listed in '+(isHome?'the local wholesale market’s':'São Paulo’s wholesale market’s')+' buying guide for this month.'));
    }else if(f.marketMatch){
      const hit=f.marketMatch;
      const crop=en?(ingredients[hit.ingredient] || MealTexts[hit.image][1].split(',')[0].trim().toLowerCase()):hit.ingredient;
      const ref=cityName(hit.city,en);
      const where=hit.city.id===state.profile.id && !state.borrowed?both('本地','the local market'):ref;
      notes.push(both(stamp+'的食材线索来自'+where+'的时令清单。这个月可以留意'+crop+'，今天就用它做'+f.name+'。',
        'For '+stamp+', we followed the seasonal guide from '+where+'. It lists '+crop+' for this month, so it goes into today’s dish.'));
      if(hit.url!==f.url)relatedSource={url:hit.url,source:en?sourceName(hit):hit.source};
    }else if(isMain && f.pair){
      notes.push(pairingReason(f,state.day,en));
      if((f.pair.ingredient || f.pair.technique || f.pair.country) && f.pair.url && f.pair.url!==f.url)relatedSource={url:f.pair.url,source:en?sourceName(f.pair):f.pair.source};
    }else if(linked && f.linkImage!==f.image){
      const ref=en?MealTexts[f.linkImage][0]:f.linkName;
      notes.push(both(stamp+'的主菜是'+ref+'。用到的'+f.linkIngredient+'，也可以拿来做这道菜。',
        'The '+stamp+' menu features '+ref+'. This dish gives you another way to use its '+linked+'.'));
      const counterpart=state.main;
      if(f.linkImage===counterpart.image && counterpart.url!==f.url)relatedSource={url:counterpart.url,source:en?sourceName(counterpart):counterpart.source};
    }else if(!isMain){
      const lead=en?MealTexts[state.main.image][0]:state.main.name;
      const first=en?ingredient.split(',')[0].trim().toLowerCase():f.ingredient.split('、')[0];
      notes.push(both(stamp+'的主菜是'+lead+'。同一天的另一种选择，是这道用'+first+'做的'+f.name+'。',
        'An alternative to '+lead+' on the '+stamp+' menu is '+name+', made with '+first+'.'));
    }
    if(!dated){
      if(current && (CityFoodContext[f.image] || traditions[f.city])){
        notes.push(both(current.reason,CityFoodContext[f.image] || traditions[f.city]));
      }
      notes.push(en?tastingEN:tastingZH);
    }
    if(state.borrowed && isMain){
      const profile=cityName(state.profile,en);
      notes.push(both('当地食单尚在收录，这一页借鉴'+profile+'的菜单。','This location borrows its daily menu from '+profile+'.'));
    }
    const occasion=f.occasion?.startsWith('同用') ?
      (linked?both(f.occasion,'Also uses '+linked):both('地方风味','Regional cooking')) :label(f.occasion||f.match,en);
    return {...f,origin,name:en?name:f.name,ingredient:en?ingredient:f.ingredient,method:en?method:f.method,
      relatedSource,reason:notes.join(en?' ':''),notes,occasion,kind:label(f.kind,en),season:label(f.season,en),
      source:en?sourceName(f):f.source};
  }
  window.FoodCopy={meal};
})();
