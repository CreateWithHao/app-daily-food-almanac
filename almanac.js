// Each position in a 366-day cycle owns distinct dishes. Additional dishes
// alternate only within that position, so a repeat is always 366+ days away.
(() => {
  const period = 366;
  const dayMs = 86400000;
  const edition = Date.UTC(2026, 11, 12);
  const editorialDate = new Date(edition).toISOString().slice(0, 10);
  const mod = (n, d) => ((n % d) + d) % d;
  const seasons = Array.from({length:period}, (_,i) => new Date(edition+i*dayMs).getUTCMonth());
  const cities = LocalMenu.cities;
  const aliases = {
    "阿根廷牛肉烤馅饼":"牛肉烤馅饼"
  };
  const key = name => aliases[name] || name;
  function hash(text) {
    let value=2166136261;
    for(const ch of text) value=Math.imul(value ^ ch.codePointAt(0),16777619);
    return value>>>0;
  }

  const catalog=[];
  for(const city of cities){
    const byName=new Map();
    for(let month=0;month<12;month++){
      for(const food of LocalMenu.monthly(city,month)){
        if(!byName.has(food.name)) byName.set(food.name,{
          ...food,city:city.id,origin:city.country+' · '+city.name,months:{}
        });
        byName.get(food.name).months[month]=food;
      }
    }
    catalog.push(...byName.values());
  }
  catalog.push(...window.AnnualCN,...window.AnnualAsia,...window.AnnualWest,...window.KitchenMenu,...WorldMenu.everyday);
  // Reserve observance dishes for their actual calendar dates, including lunar dates.
  const eventsByDate=new Map();
  const eventNames=new Set();
  for(let year=1899;year<=2101;year++){
    for(const date of WorldMenu.eventDates(year)){
      const events=WorldMenu.events(date);
      eventsByDate.set(date,events);
      for(const f of events)eventNames.add(key(f.name));
    }
  }
  const featuredEvents=new Map();
  function eventsFor(country){
    if(featuredEvents.has(country)) return featuredEvents.get(country);
    const plan=new Map();
    const dates=[...eventsByDate.keys()];
    const firstYear=dates.findIndex(date=>date>='2026-01-01');
    // Start with the launch year's observances. In either direction an annual
    // dish can return to the cover as soon as 366 actual days have elapsed.
    const earliest=new Map();
    function assign(dates,last,forward){
      for(const date of dates){
        const time=Date.parse(date+'T00:00:00Z');
        const eligible=eventsByDate.get(date).filter(f=>!last.has(f.image)||Math.abs(time-last.get(f.image))>=period*dayMs);
        const chosen=eligible.find(f=>f.origin.split(' · ').includes(country)) || eligible[0];
        if(!chosen) continue;
        plan.set(date,chosen);
        last.set(chosen.image,time);
        if(forward && !earliest.has(chosen.image)) earliest.set(chosen.image,time);
      }
    }
    assign(dates.slice(firstYear),new Map(),true);
    assign(dates.slice(0,firstYear).reverse(),earliest,false);
    featuredEvents.set(country,plan);
    return plan;
  }
  const cache=new Map();
  const incidental=new Set(['水','油','盐','食用油','糖','淀粉','泡打粉','香料','香草','蔬菜','黑胡椒','酱油','生抽','醋','酵母','面糊','面团','橄榄油','植物油','饮用水','清水','胡椒粉','白胡椒粉','白糖','砂糖','葱花','葱','姜','蒜','蒜末','辣椒粉']);

  const ingredientCache=new Map();
  function items(f){
    if(!ingredientCache.has(f.ingredient))ingredientCache.set(f.ingredient,WorldMenu.ingredients(f.ingredient).filter(x=>!incidental.has(x)));
    return ingredientCache.get(f.ingredient);
  }
  function shared(a,b){
    const left=items(a),right=items(b);
    let match,rank=Infinity;
    for(let i=0;i<left.length;i++){
      const j=right.indexOf(left[i]);
      if(j<0)continue;
      if(i+j<rank || (i+j===rank && left[i]<match)){match=left[i];rank=i+j;}
    }
    return match;
  }

  // Match actions in the serving instructions, rather than words in dish names.
  const actions=[
    ['蒸制',/蒸至|蒸到|蒸透|蒸熟|隔水蒸|上锅蒸/],
    ['慢炖',/慢炖|小火.{0,6}炖|炖软|炖至|炖到/],
    ['烘烤',/烘烤|放[进入]烤箱|送入烤箱|烤至|烤到/],
    ['翻炒',/翻炒|快炒|拌炒|炒至|炒到/],
    ['煎制',/煎至|煎到|煎熟|煎软|煎黄|煎脆|煎香/],
    ['油炸',/油炸|炸至|炸到|炸熟|炸透|炸脆/],
    ['凉拌',/凉拌|(?:放凉|冷却|过凉)后[^。；]{0,14}拌/],
    ['包馅',/包入|包进|包住|包上[^。；，]{0,6}馅|裹入[^。；，]{0,6}馅/]
  ];
  const methods=new Map();
  function techniques(method){
    if(!methods.has(method))methods.set(method,actions.filter(([,re])=>re.test(method)).map(([name])=>name));
    return methods.get(method);
  }
  function sharedTechnique(a,b){
    const other=techniques(b.method);
    return techniques(a.method).find(action=>other.includes(action));
  }
  const countryOf=f=>f.origin.split(' · ')[0];

  // Only these four local menus are based on monthly or seasonal produce guides.
  const markets=new Map();
  for(const id of ['shanghai','new-york','melbourne','sao-paulo']){
    const city=cities.find(c=>c.id===id);
    const months=Array.from({length:12},(_,month)=>{
      const produce=new Map();
      for(const dish of LocalMenu.monthly(city,month)){
        const ingredient=WorldMenu.ingredients(dish.ingredient)[0];
        produce.set(ingredient,{city,ingredient,image:dish.image,source:dish.source,url:dish.url});
      }
      return produce;
    });
    markets.set(city.country,months);
  }
  function marketFor(dish,home,month){
    const leading=WorldMenu.ingredients(dish.ingredient).slice(0,2);
    for(const country of [home,dish.origin.split(' · ')[0]]){
      const produce=markets.get(country)?.[month];
      if(produce)for(const ingredient of leading)if(produce.has(ingredient))return produce.get(ingredient);
    }
  }

  function build(city){
    const country=city.country;
    const tier=f=>f.city===city.id ? 0 : f.origin.split(' · ')[0]===country ? 1 : 2;
    const weight=new Map(catalog.map(f=>[f,hash(city.id+'|'+f.name)]));
    const ordered=catalog.slice().sort((a,b)=>tier(a)-tier(b)||weight.get(a)-weight.get(b));
    const seen=new Set(eventNames);
    const unique=ordered.filter(f=>{
      const id=key(f.name);
      if(seen.has(id)) return false;
      seen.add(id); return true;
    });
    if(unique.length<period) throw new Error("食单需要至少 366 道独立菜品");
    const marketMonths=new Map(unique.map(f=>[f,Array.from({length:12},(_,month)=>Boolean(marketFor(f,country,month)))]));
    const fitsMarket=(f,slot)=>marketMonths.get(f)[seasons[slot]];
    const slots=Array.from({length:period},()=>[]);
    const first=LocalMenu.get(city,editorialDate);
    const cover=unique.find(f=>f.name===first.name);
    slots[0].push(cover);
    const remaining=unique.filter(f=>f!==cover);

    function spread(foods){
      foods.forEach((f,i)=>{
        const target=Math.floor((i+.5)*period/foods.length);
        let best=-1,score=Infinity;
        for(let slot=0;slot<period;slot++){
          if(slots[slot].length)continue;
          const gap=Math.abs(target-slot);
          const cost=Math.min(gap,period-gap)+(fitsMarket(f,slot)?0:period)
            +(f.months && !f.months[seasons[slot]] ? 2*period : 0);
          if(cost<score){best=slot;score=cost;}
        }
        slots[best].push(f);
      });
    }
    const active=remaining.slice(0,period-1);
    // Reserve room for local and regional dishes throughout the cycle.
    for(const priority of [0,1,2]) spread(active.filter(f=>tier(f)===priority));
    const guestSlots=slots.filter(group=>tier(group[0])===2);
    remaining.slice(period-1).forEach((f,i)=>guestSlots[i%guestSlots.length].push(f));
    // Keep each city's distribution of local covers and its seasonal slots.
    // Within those constraints, pair adjacent dates around a shared ingredient
    // first, then a shared preparation or a shared culinary region.
    const fits=(f,slot)=>!f.months || Boolean(f.months[seasons[slot]]);
    for(let i=1;i<period;i+=2){
      const first=slots[i-1][0],incumbent=slots[i][0];
      let best=i,bestScore=-1;
      for(let j=i;j<period;j++){
        const other=slots[j][0];
        if(j!==i && (tier(other)!==tier(incumbent) || !fits(other,i) || !fits(incumbent,j)))continue;
        if(j!==i && (fitsMarket(other,j) && !fitsMarket(other,i) || fitsMarket(incumbent,i) && !fitsMarket(incumbent,j)))continue;
        const ingredient=shared(first,other);
        const score=ingredient ? 6-Number(items(first)[0]!==ingredient)-Number(items(other)[0]!==ingredient)
          : 2*Number(Boolean(sharedTechnique(first,other)))+Number(countryOf(first)===countryOf(other));
        if(score>bestScore){bestScore=score;best=j;}
        if(score===6)break;
      }
      [slots[i],slots[best]]=[slots[best],slots[i]];
    }
    return slots;
  }

  function get(city, dateISO){
    if(!cache.has(city.id))cache.set(city.id,build(city));
    const slots=cache.get(city.id);
    const ms=Date.parse(dateISO+'T00:00:00Z'), elapsed=(ms-edition)/dayMs;
    const eventPlan=eventsFor(city.country);
    const month=new Date(ms).getUTCMonth();
    const dayAt=offset=>new Date(ms+offset*dayMs).toISOString().slice(0,10);
    function at(offset,monthIndex=month){
      const index=elapsed+offset;
      const group=slots[mod(index,period)];
      const chosen=group[mod(Math.floor(index/period),group.length)];
      const current=chosen.months?.[monthIndex];
      const meal={...chosen,...current};
      if(chosen.months && !current){
        meal.reason='这道菜取自'+chosen.origin.split(' · ').pop()+'的'+chosen.season+'食单。'+chosen.method;
        meal.season='食材灵感';
      }
      meal.kind=meal.city===city.id?'本地风味':meal.season||'地方风味';
      meal.match='餐桌灵感';
      return meal;
    }
    const main={...(eventPlan.get(dateISO) || at(0))};
    const offset=mod(elapsed,2)===0 ? 1 : -1;
    const pairDate=new Date(ms+offset*dayMs);
    const pairDay=pairDate.toISOString().slice(0,10);
    const pair=eventPlan.get(pairDay) || at(offset,pairDate.getUTCMonth());
    main.pair={day:pairDay,name:pair.name,image:pair.image,origin:pair.origin,ingredient:shared(main,pair),
      technique:sharedTechnique(main,pair),country:countryOf(main)===countryOf(pair)?countryOf(main):undefined,
      firstIngredient:pair.ingredient.split('、')[0],ingredients:pair.ingredient,url:pair.url,source:pair.source};
    const local=LocalMenu.get(city,dateISO);
    const ingredient=shared(main,local);
    if(main.match!=='当天' && main.city!==city.id && ingredient){
      Object.assign(main,{linkIngredient:ingredient,linkName:local.name,linkImage:local.image});
      main.reason='本地食单里的'+ingredient+'，也能在这道菜里尝到。'+main.reason;
    }
    const events=eventsByDate.get(dateISO)||[];
    const cards=events.filter(f=>key(f.name)!==key(main.name)).map(f=>({...f}));
    function addCard(f){
      const item=shared(f,main);
      if(item)Object.assign(f,{linkIngredient:item,linkName:main.name,linkImage:main.image});
      f.occasion=f.city===city.id?'本地风味':item?'同用'+item:'地方风味';
      cards.push(f);
    }
    // On observances, keep a local choice alongside the shared international feature.
    // Shift a run of consecutive holidays together to avoid either adjacent cover.
    const nearbyEvent=delta=>eventPlan.has(dayAt(delta));
    if(main.match==='当天'){
      let start=0,end=0;
      while(nearbyEvent(start-1))start--;
      while(nearbyEvent(end+1))end++;
      const menu=LocalMenu.monthly(city,month);
      const pick=(delta,shift)=>menu[mod(ms/dayMs+delta+shift,menu.length)];
      const before=key(at(start-1).name),after=key(at(end+1).name);
      for(let shift=0;shift<menu.length;shift++){
        if(key(pick(start,shift).name)===before || key(pick(end,shift).name)===after)continue;
        const dish=pick(0,shift);
        if(key(dish.name)===key(main.name))continue;
        addCard({...dish,city:city.id,origin:city.country+' · '+city.name,months:{[month]:dish},
          match:'餐桌灵感',kind:'本地风味'});
        break;
      }
    }
    // Monthly offsets are far enough apart that neighbouring menus cannot overlap.
    // Keep the local dishes free on both sides of an observance.
    const allowHome=main.match!=='当天' && main.city!==city.id && !nearbyEvent(-1) && !nearbyEvent(1);
    const candidates=[];
    for(const offset of [91,183,274,30,61,122,152,213,244,305,335]){
      const f=at(offset);
      if(f.city===city.id && !allowHome)continue;
      if(f.months && !f.months[month])continue;
      let score=0;
      if(f.city===city.id)score+=4;
      if(shared(f,main))score+=2;
      if(marketFor(f,city.country,month))score++;
      candidates.push({f,score});
    }
    candidates.sort((a,b)=>b.score-a.score);
    const countries=new Set([main,...cards].map(countryOf));
    for(const {f} of candidates){
      if(cards.length===3)break;
      if(f.city===city.id){
        if(cards.some(card=>card.city===city.id))continue;
      }else if(countries.has(countryOf(f)))continue;
      addCard(f);
      countries.add(countryOf(f));
    }
    for(const {f} of candidates){
      if(cards.length===3)break;
      if(!cards.includes(f) && f.city!==city.id)addCard(f);
    }
    for(const f of [main,...cards]){
      const match=marketFor(f,city.country,month);
      if(match)f.marketMatch=match;
    }
    return {main,cards,local};
  }
  window.FoodAlmanac={get};
})();
