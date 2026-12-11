(() => {
  const $ = id => document.getElementById(id);
  const icons = {
    book:'<path d="M4 4h7c1 0 2 1 2 2v14c0-1-1-2-3-2H4zM13 6c0-1 1-2 3-2h5v14h-5c-2 0-3 1-3 2"/>',
    pin:'<path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    down:'<path d="m7 10 5 5 5-5"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',
    calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v5m10-5v5M3 11h18"/>',
    long:'<path d="M3 12h17m-6-6 6 6-6 6"/>',upper:'<path d="M5 19 18 6M7 6h11v11"/>',
    sprout:'<path d="M12 21V12M12 15C5 15 3 11 3 7c6 0 9 3 9 8Zm0-3c0-6 3-9 9-9 0 6-3 9-9 9Z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>'
  };
  function icon(name){return '<i data-icon="'+name+'" aria-hidden="true"><svg viewBox="0 0 24 24">'+icons[name]+'</svg></i>'}
  document.querySelectorAll('i[data-icon]').forEach(el=>el.outerHTML=icon(el.dataset.icon));
  const requestedLanguage=new URLSearchParams(location.search).get('lang');
  const languageKey='food-almanac-language';
  let en=requestedLanguage==='en';
  if(!['en','zh'].includes(requestedLanguage)){
    try{en=localStorage.getItem(languageKey)==='en'}catch{}
  }
  const t=(zh,eng)=>en?eng:zh;
  const weekdays=()=>en?['Mon','Tue','Wed','Thu','Fri','Sat','Sun']:['一','二','三','四','五','六','日'];
  function shellLanguage(){
    document.documentElement.lang=t('zh-CN','en');
    document.title=t('食日历 · 每日食单','Food Almanac · Daily Menu');
    for(const node of document.querySelectorAll('[data-en]')){
      node.dataset.zh??=node.textContent;
      node.textContent=t(node.dataset.zh,node.dataset.en);
    }
    for(const node of document.querySelectorAll('[data-en-label]')){
      node.dataset.zhLabel??=node.getAttribute('aria-label');
      node.setAttribute('aria-label',t(node.dataset.zhLabel,node.dataset.enLabel));
    }
    $('langSwitch').textContent=t('English','中文');
    $('langSwitch').lang=t('en','zh-CN');
    $('langSwitch').setAttribute('aria-label',t('Switch to English','切换为简体中文'));
  }
  const parse = iso => new Date(iso+'T12:00:00Z');
  const iso = date => date.toISOString().slice(0,10);
  const add = (day,n) => iso(new Date(parse(day).getTime()+86400000*n));
  const dow = day => (parse(day).getUTCDay()+6)%7;
  const min='1900-01-01',max='2100-12-31';
  const fmt=(day,opt)=>parse(day).toLocaleDateString(t('zh-CN','en-GB'),{timeZone:'UTC',...opt});
  const escapeHtml = value => String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const art = name => window.FoodArt?.[name] || "assets/"+name+".webp";
  const cityKey='food-almanac-city';
  let city=LocalMenu.cities[0];
  try{
    const saved=JSON.parse(localStorage.getItem(cityKey));
    if(saved && typeof saved.name==='string' && Number.isFinite(saved.lat) && Number.isFinite(saved.lon) && saved.zone){
      LocalMenu.today(saved);
      city=LocalMenu.matchCity(saved)||saved;
    }
  }catch{}
  let day=LocalMenu.today(city),live=true,calMonth,featured,world=[];
  function nearestProfile(place){
    const radians=Math.PI/180;
    function distance(c){
      return Math.sin((c.lat-place.lat)*radians/2)**2+
        Math.cos(c.lat*radians)*Math.cos(place.lat*radians)*Math.sin((c.lon-place.lon)*radians/2)**2;
    }
    const national=LocalMenu.cities.filter(c=>c.country===place.country);
    return (national.length?national:LocalMenu.cities).reduce((a,b)=>distance(a)<distance(b)?a:b);
  }
  function render(){
    const own=LocalMenu.cities.find(c=>c.id===city.id);
    const profile=own||nearestProfile(city);
    const menu=FoodAlmanac.get(profile,day);
    const state={day,profile,borrowed:!own,main:menu.main,local:menu.local};
    const food=FoodCopy.meal(menu.main,state,en);
    featured=food;
    world=menu.cards.map(f=>FoodCopy.meal(f,state,en));
    $('cityName').textContent=FoodLanguage.cityName(city,en);
    $('fullDate').textContent=en?fmt(day,{weekday:'short',day:'numeric',month:'short',year:'numeric'}):
      fmt(day,{year:'numeric',month:'long',day:'numeric'})+' · 周'+weekdays()[dow(day)];
    $('prev').disabled=add(day,-1)<min;$('next').disabled=add(day,1)>max;
    const monday=add(day,-dow(day));
    $('week').replaceChildren(...weekdays().map((name,i)=>{
      const value=add(monday,i),b=document.createElement('button');
      b.setAttribute('aria-label',en?fmt(value,{weekday:'long',year:'numeric',month:'long',day:'numeric'}):value+' 星期'+name);b.setAttribute('aria-pressed',value===day);b.disabled=value<min||value>max;
      b.innerHTML='<span>'+t('周','')+name+'</span><strong>'+Number(value.slice(8))+'</strong>';
      b.onclick=()=>select(value);return b;
    }));
    $('dishName').textContent=food.name;$('dishReason').replaceChildren(...food.notes.map(note=>{
      const p=document.createElement('p');p.textContent=note;return p;
    }));
    const evidence=menu.main.marketMatch && food.relatedSource ? food.relatedSource : food;
    $('mainSource').textContent=evidence.source+' ↗';
    $('mainSource').href=evidence.url;
    const here=own && food.city===city.id;
    if(food.match==='当天'){
      $('featureLabel').textContent=food.kind;
      $('featureMeta').textContent=food.occasion;
    }else{
      $('featureLabel').textContent=menu.main.marketMatch?t('时令食材','In season'):t('两日食单','Two-day menu');
      $('featureMeta').textContent=here?food.season:food.origin;
    }
    $('openCover').setAttribute('aria-label',t('查看'+food.name+'的食材与吃法','Ingredients and serving notes for '+food.name));
    $('coverIngredients').textContent=food.ingredient.split(en?',':'、').slice(0,3).map(x=>x.trim()).join('  /  ');
    $('heroImage').src=art(food.image);
    $('heroImage').alt=t(food.name+'，菜品示意图','Illustration of '+food.name);
    $('cards').replaceChildren(...world.map(f=>{
      const b=document.createElement('button');b.className='food-card';
      b.innerHTML='<img alt="" loading="lazy" decoding="async" src="'+art(f.image)+'"><div><span class="mini">'+escapeHtml(f.origin)+'</span><h3>'+escapeHtml(f.name)+'</h3><span class="kind">'+escapeHtml(f.occasion||f.match)+'</span><span class="card-reason">'+escapeHtml(f.notes[0])+'</span></div>'+icon('right');
      b.onclick=()=>openFood(f);return b;
    }));
  }
  function select(value,follow=false){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(value)||value<min||value>max)return;
    day=value;live=follow||day===LocalMenu.today(city);render();
  }
  function openFood(f){
    $('detailType').textContent=[f.origin,f.match==='当天'?f.occasion:f.kind].filter(Boolean).join(' / ');
    $('detailBody').innerHTML='<h2>'+escapeHtml(f.name)+'</h2><p class="meta">'+fmt(day,{year:'numeric',month:'long',day:'numeric'})+'</p><h3>'+t('为什么推荐','Why this dish')+'</h3>'+
      f.notes.map(note=>'<p>'+escapeHtml(note)+'</p>').join('')+
      '<h3>'+t('主要食材','Ingredients')+'</h3><p>'+escapeHtml(f.ingredient)+'</p><h3>'+t('怎么吃','How to eat it')+'</h3><p>'+escapeHtml(f.method)+'</p>'+
      '<div class="source">'+t('推荐依据　','Source · ')+'<a target="_blank" rel="noopener noreferrer" href="'+escapeHtml(f.url)+'">'+escapeHtml(f.source)+' ↗</a>'+
      (f.relatedSource?' · <a target="_blank" rel="noopener noreferrer" href="'+escapeHtml(f.relatedSource.url)+'">'+escapeHtml(f.relatedSource.source)+' ↗</a>':'')+'</div>'+
      '<p class="img-credit">'+t('配图来源 · 食日历使用 OpenAI ImageGen 生成','Illustration by Food Almanac, generated with OpenAI ImageGen.')+'</p>';
    $('details').showModal();
  }
  function calendar(){
    const first=calMonth+'-01',offset=dow(first),year=Number(first.slice(0,4)),month=Number(first.slice(5,7));
    const days=new Date(Date.UTC(year,month,0)).getUTCDate();
    $('calTitle').textContent=fmt(first,{year:'numeric',month:'long'});
    $('calGrid').innerHTML=weekdays().map(t=>'<span>'+t+'</span>').join('')+'<span></span>'.repeat(offset);
    for(let i=1;i<=days;i++){
      const value=calMonth+'-'+String(i).padStart(2,'0'),b=document.createElement('button');
      b.textContent=i;b.setAttribute('aria-label',value);b.setAttribute('aria-pressed',value===day);
      b.onclick=()=>{select(value);$('calendar').close()};$('calGrid').append(b);
    }
    $('prevMonth').disabled=calMonth===min.slice(0,7);$('nextMonth').disabled=calMonth===max.slice(0,7);
  }
  function turnMonth(n){
    const d=parse(calMonth+'-01');d.setUTCMonth(d.getUTCMonth()+n);calMonth=iso(d).slice(0,7);calendar();
  }
  $('prev').onclick=()=>select(add(day,-1));$('next').onclick=()=>select(add(day,1));
  // Require a clearly horizontal single-finger gesture. Vertical scrolling
  // and pinch zoom stay with the browser.
  function enableSwipe(node, step) {
    let start=null, ignoreClickUntil=0;
    node.addEventListener('touchstart',e=>{
      start=e.touches.length===1 ? [e.touches[0].clientX,e.touches[0].clientY] : null;
    },{passive:true});
    node.addEventListener('touchcancel',()=>{start=null;});
    node.addEventListener('touchend',e=>{
      if(!start||e.touches.length)return;
      const touch=e.changedTouches[0],dx=touch.clientX-start[0],dy=touch.clientY-start[1];
      start=null;
      if(Math.abs(dx)<45||Math.abs(dx)<1.6*Math.abs(dy))return;
      ignoreClickUntil=performance.now()+350;
      select(add(day,dx<0?step:-step));
    },{passive:true});
    node.addEventListener('click',e=>{
      if(performance.now()<ignoreClickUntil){e.preventDefault();e.stopPropagation();}
    },true);
  }
  enableSwipe($('cover'),1);enableSwipe($('week'),7);
  $('openCover').onclick=()=>openFood(featured);
  $('today').onclick=()=>select(LocalMenu.today(city),true);
  $('openCal').onclick=()=>{calMonth=day.slice(0,7);$('jumpDate').value=day;calendar();$('calendar').showModal()};
  $('calendarNav').onclick=()=>$('openCal').click();
  function navState(){
    const atWorld=$('world').getBoundingClientRect().top<innerHeight*.55;
    $('dailyNav').toggleAttribute('data-current',!atWorld);
    $('worldNav').toggleAttribute('data-current',atWorld);
  }
  window.addEventListener('scroll',navState,{passive:true});window.addEventListener('resize',navState);
  $('prevMonth').onclick=()=>turnMonth(-1);$('nextMonth').onclick=()=>turnMonth(1);
  $('jumpDate').onchange=e=>{const value=e.target.value;if(value && e.target.validity.valid){select(value);$('calendar').close()}};
  $('readDish').onclick=()=>openFood(featured);
  function cacheCityName(){
    const target=city;
    FoodLocations.otherName(target,en).then(changed=>{
      if(!changed||city!==target)return;
      try{localStorage.setItem(cityKey,JSON.stringify(city))}catch{}
      $('cityName').textContent=FoodLanguage.cityName(city,en);
    });
  }
  function chooseCity(next){
    city=next;try{localStorage.setItem(cityKey,JSON.stringify(city))}catch{}
    if(live)day=LocalMenu.today(city);
    render();cacheCityName();
  }
  function pickCity(){FoodLocations.open(city,chooseCity,en)}
  $('place').onclick=pickCity;$('cityNav').onclick=pickCity;
  $('langSwitch').onclick=()=>{
    en=!en;
    try{localStorage.setItem(languageKey,en?'en':'zh')}catch{}
    if(requestedLanguage || new URLSearchParams(location.search).has('lang')){
      try{const u=new URL(location.href);u.searchParams.set('lang',en?'en':'zh');history.replaceState(null,'',u)}catch{}
    }
    shellLanguage();render();navState();cacheCityName();
  };
  $('about').onclick=()=>{
    $('detailType').textContent=t('关于食日历','About Food Almanac');
    $('detailBody').innerHTML='<h2>这份食单怎么来？</h2><h3>先看所在地</h3><p>默认显示上海，可点右上角切换。'+LocalMenu.cities.length+' 座精选城市分别编排食单，结合本地时令、地方菜和各国菜式。每座城市任意连续 366 天的主推荐均不同。其他地点优先借鉴同国精选城市，再参考地理距离，并显示原城市。</p><h3>再看今天是什么日子</h3><p>先看这一天有哪些节庆、纪念日或人物典故，以及哪些食材正当季。平日把相邻两天的菜单一起编排，优先让同一种食材有两种做法。四个农历节日覆盖 2020—2040 年。每道菜的详情均可查看依据。</p><h3>设计与开源参考</h3><p>菜品近景参考 <a href="https://www.netflix.com/title/80007945" target="_blank" rel="noopener">Chef’s Table</a>，以食材讲故事的方式借鉴 <a href="https://jishi.cntv.cn/program/sjsdzg/01/index.shtml" target="_blank" rel="noopener">《舌尖上的中国》</a>，封面与短标题参考美食杂志 <a href="https://www.bonappetit.com/" target="_blank" rel="noopener">Bon Appétit</a>。每日一页的结构参考 <a href="https://desaison.app/en/" target="_blank" rel="noopener">De Saison</a>。地域和日期的组织参考 GitHub 上的 <a href="https://github.com/seasoncalendar/seasoncalendar" target="_blank" rel="noopener">Seasonal Foods Calendar</a> 和 <a href="https://github.com/commenthol/date-holidays" target="_blank" rel="noopener">date-holidays</a>。本版独立编写推荐规则与中文菜谱。</p><div class="credits">菜品配图由食日历使用 OpenAI ImageGen 为本项目生成。全球地点搜索使用 Open-Meteo 与 GeoNames，内置菜单可离线使用。</div>';
    if(en){
      $('detailBody').innerHTML='<h2>How the menu is chosen</h2><h3>Your city</h3><p>Tap the city name at the top or Cities in the bottom navigation to change your location. Each of our '+LocalMenu.cities.length+' featured cities has a different menu built from its regional dishes, seasonal market guides and recipes from further afield. Its featured dish never repeats within a 366-day span. Other locations borrow a menu from a named city, giving priority to the same country and then to distance.</p><h3>Your date</h3><p>We look for foods tied to festivals, birthdays and anniversaries, and for ingredients in season. On ordinary dates, we plan two meals together, looking first for two ways to use the same ingredient. Four Chinese lunar festivals are covered from 2020 to 2040. Each dish links to its source.</p><h3>Editorial and software references</h3><p>Our food imagery takes cues from <a href="https://www.netflix.com/title/80007945" target="_blank" rel="noopener">Chef’s Table</a>, our ingredient stories from <a href="https://jishi.cntv.cn/program/sjsdzg/01/index.shtml" target="_blank" rel="noopener">A Bite of China</a>, and our cover layout from <a href="https://www.bonappetit.com/" target="_blank" rel="noopener">Bon Appétit</a>. The daily page draws on <a href="https://desaison.app/en/" target="_blank" rel="noopener">De Saison</a>. We consulted <a href="https://github.com/seasoncalendar/seasoncalendar" target="_blank" rel="noopener">Seasonal Foods Calendar</a> and <a href="https://github.com/commenthol/date-holidays" target="_blank" rel="noopener">date-holidays</a> when designing our own recommendation rules.</p><div class="credits">Food Almanac generated its dish illustrations with OpenAI ImageGen. Worldwide city search uses Open-Meteo and GeoNames. The built-in menus work offline.</div>';
    }
    $('details').showModal();
  };
  document.querySelectorAll('dialog.sheet').forEach(d=>{
    d.querySelector('.close').onclick=()=>d.close();
    d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
  });
  function refresh(){if(live){const now=LocalMenu.today(city);if(now!==day)select(now,true)}}
  window.addEventListener('focus',refresh);setInterval(refresh,60000);shellLanguage();render();navState();cacheCityName();
})();
