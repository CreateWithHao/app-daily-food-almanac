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

  function sourceName(f) {
    const stem=f.source.split('·')[0].trim();
    return publishers[stem] || (/\p{Script=Han}/u.test(stem)?new URL(f.url).hostname.replace(/^www\./,''):stem);
  }
  const shortDate=new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',timeZone:'UTC'});
  function dateLabel(day,en) {
    return en?shortDate.format(new Date(day+'T12:00:00Z')):Number(day.slice(5,7))+'月'+Number(day.slice(8))+'日';
  }
  function ingredientName(image,index=0){
    const term=MealTexts[image][1].split(',')[index].trim();
    return /^(Argentine|Yunnan|Northeastern)\b/.test(term) ? term : term[0].toLowerCase()+term.slice(1);
  }
  // The market guide belongs to the city that publishes it, even on a guest menu.
  function marketReason(hit,state,en){
    const stamp=dateLabel(state.day,en);
    const local=!state.borrowed && hit.city.id===state.profile.id;
    const where=local?(en?'the local market':'本地'):cityName(hit.city,en);
    const crop=en?ingredientName(hit.image):hit.ingredient;
    if(hit.city.id==='sao-paulo'){
      const source=local?'the local wholesale market':'São Paulo’s wholesale market';
      return en ? 'For '+stamp+', look for '+crop+' in this month’s buying guide from '+source+'.'
        : stamp+'选'+crop+'，它正好在'+where+'批发市场这个月的采购清单上。';
    }
    const month=Number(state.day.slice(5,7));
    const offset=hit.city.id==='melbourne'?2:0;
    const season=(Math.floor(month%12/3)+offset)%4;
    const zhSeason=['冬','春','夏','秋'][season];
    const enSeason=['winter','spring','summer','autumn'][season];
    if(hit.city.id==='new-york' && season===0){
      return en ? 'Winter farm stands in '+(local?'the city':'New York')+' still carry produce stored after harvest. For '+stamp+', look for '+crop+'.'
        : stamp+'，'+where+'农夫市集仍有农场储藏过冬的蔬菜，今天就挑耐储的'+crop+'。';
    }
    if(hit.city.id==='shanghai' && season===0){
      return en ? 'On '+stamp+', look for winter bok choy at '+(local?'the market':'Shanghai’s markets')+'. The large plants are known locally as “frost-kissed greens”.'
        : stamp+'，'+where+'菜场里能买到冬天长成的大棵青菜，俗称「霜打菜」。';
    }
    if(hit.city.id==='shanghai' && season===3){
      return en ? 'For '+stamp+', try the tender baby bok choy sold as xiaotangcai at '+(local?'the market':'Shanghai’s autumn markets')+'.'
        : stamp+'，'+where+'秋天菜摊上的小青菜正嫩，摊主也叫它「小塘菜」。';
    }
    return en ? 'The '+stamp+' menu takes its cue from '+where+'’s '+enSeason+' produce guide. This is a good time to look for '+crop+'.'
      : stamp+'这顿饭从'+crop+'吃起。它就在'+where+'的'+zhSeason+'季食材清单里。';
  }
  const techniques={
    '蒸制':['都要上锅蒸','both rely on steam'],
    '慢炖':['都讲究小火慢炖','both take their time over low heat'],
    '烘烤':['都用到烘烤','both use dry heat'],
    '翻炒':['都得在锅里翻炒','both call for stirring the ingredients in a hot pan'],
    '煎制':['都要下锅煎','both use a hot pan to brown the surface'],
    '油炸':['都要下油锅炸','are both deep-fried'],
    '凉拌':['都用到凉拌的手法','both involve mixing ingredients once they’ve cooled'],
    '包馅':['都要把馅料包进外皮','both have a filling tucked inside a wrapper']
  };
  const pantry=new Set(['水','盐','糖','食用油','植物油','酵母','泡打粉','油','清水','砂糖','淀粉','面糊','面团']);
  // Use the paired recipe's own wording. A shared ingredient can be a seasoning,
  // so compare its companions rather than calling it the main ingredient.
  function companion(list,image,shared,en){
    const terms=WorldMenu.ingredients(list);
    const index=terms.findIndex(term=>term!==shared && !pantry.has(term));
    if(index<0)return;
    if(!en)return list.split('、')[index];
    const names=MealTexts[image][1].split(',');
    return names.length===terms.length ? ingredientName(image,index) : ingredients[terms[index]];
  }
  const cityNames=new Set(LocalMenu.cities.map(city=>city.name));
  function regionName(origin,en){
    const [country,area]=origin.split(' · ');
    if(cityNames.has(area))return label(area,en);
    const name=label(country,en);
    return en && ['英国','美国','阿联酋'].includes(country) ? 'the '+name : name;
  }
  function pairingReason(f,state,en){
    const other=f.pair;
    const stamp=dateLabel(state.day,en);
    const next=other.day>state.day;
    const relative=en?(next?'tomorrow’s':'yesterday’s'):(next?'明天的':'昨天的');
    const title=en?MealTexts[other.image][0]:other.name;
    if(other.ingredient){
      const shared=en?ingredients[other.ingredient]:other.ingredient;
      const own=companion(f.ingredient,f.image,other.ingredient,en);
      const theirs=companion(other.ingredients,other.image,other.ingredient,en);
      if(own && theirs && own!==theirs){
        if(next)return en
          ? 'The '+stamp+' menu pairs '+shared+' with '+own+'. In tomorrow’s '+title+', the same ingredient goes with '+theirs+'.'
          : '同样用'+shared+'，'+stamp+'这道菜配的是'+own+'，明天的'+title+'则配'+theirs+'。';
        return en ? 'Yesterday’s menu paired '+shared+' with '+theirs+' in '+title+'. For '+stamp+', try '+shared+' with '+own+'.'
          : '昨天食单上的'+title+'用'+shared+'配'+theirs+'。'+stamp+'换个搭配，试试'+shared+'和'+own+'。';
      }
      return en ? 'The '+stamp+' pick and '+relative+' '+title+' both use '+shared+'. Compare how it tastes in the two dishes.'
        : stamp+'这道菜和'+relative+title+'都用到'+shared+'，正好尝尝它在两道菜里的不同滋味。';
    }
    if(other.technique){
      const action=techniques[other.technique];
      return en ? 'The '+stamp+' pick and '+relative+' '+title+' '+action[1]+'.'
        : stamp+'这道菜和'+relative+title+action[0]+'，正好能尝尝同一种做法带来的不同口感。';
    }
    const here=en?ingredientName(f.image):f.ingredient.split('、')[0];
    const home=!state.borrowed && f.city===state.profile.id;
    const where=regionName(f.origin,en);
    if(other.country && where===regionName(other.origin,en)){
      const region=regionName(other.country,en);
      return en ? 'The '+stamp+' pick and '+relative+' '+title+' both come from '+region+'. Today the focus is on '+here+'.'
        : '这两天连着尝两道'+region+'菜。'+stamp+'看'+here+'的做法，'+relative+'食单上是'+title+'。';
    }
    if(en){
      const detail=home?'local cooks':'cooks in '+where;
      return next
        ? 'On '+stamp+', see how '+detail+' use '+here+'. Tomorrow’s pick is '+title+'.'
        : 'After yesterday’s selection of '+title+', the '+stamp+' menu looks at how '+detail+' use '+here+'.';
    }
    const focus=home?'看看本地人怎么吃'+here:'看看'+where+'的厨师怎么处理'+here;
    return next ? stamp+'先'+focus+'，明天换一道'+title+'。'
      : '昨天食单上是'+title+'。'+stamp+'换个口味，'+focus+'。';
  }
  function meal(f, state, en) {
    const [name, ingredient, method, tastingEN, tastingZH]=MealTexts[f.image];
    const both=(zh,english)=>en?english:zh;
    const origin=label(f.origin,en);
    const month=Number(state.day.slice(5,7));
    const isMain=f.image===state.main.image;
    const notes=[];
    const current=f.months?.[month-1];
    const linked=f.linkIngredient && ingredients[f.linkIngredient];
    let related=null;
    if(f.match!=='当天'){
      if(f.marketMatch){
        notes.push(marketReason(f.marketMatch,state,en));
        related=f.marketMatch;
      }else if(isMain && f.pair){
        notes.push(pairingReason(f,state,en));
        related=f.pair;
      }else if(linked && f.linkImage===state.main.image){
        const lead=en?MealTexts[f.linkImage][0]:f.linkName;
        notes.push(both('和今天的主菜'+lead+'一样，这道菜也用到了'+f.linkIngredient+'。',
          'This dish shares '+linked+' with today’s main pick, '+lead+'.'));
        related=state.main;
      }
      if(current && CityFoodContext[f.image])notes.push(both(current.reason,CityFoodContext[f.image]));
    }
    const relatedSource=related && related.url!==f.url
      ? {url:related.url,source:en?sourceName(related):related.source}
      : null;
    notes.push(en?tastingEN:tastingZH);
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
