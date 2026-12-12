(() => {
  function element(tag, className, label) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (label) node.textContent = label;
    return node;
  }

  function normalized(value) {
    return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/[\s’'-]/g, "");
  }

  function distanceKm(a, b) {
    const rad = Math.PI / 180;
    const hav = Math.sin((b.lat - a.lat) * rad / 2) ** 2 +
      Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin((b.lon - a.lon) * rad / 2) ** 2;
    return 12742 * Math.asin(Math.min(1, Math.sqrt(hav)));
  }

  const collator=new Intl.Collator('en',{sensitivity:'base',numeric:true});
  const compareEnglish=(a,b)=>collator.compare(FoodLanguage.cityName(a,true),FoodLanguage.cityName(b,true));
  function open(currentCity, onSelect, en=false) {
    const t=(zh,eng)=>en?eng:zh;
    if (document.querySelector("dialog.picker[open]")) return;
    const cityOrder = city => city.id === "beijing" ? 0 : city.country === "中国" ? 1 : 2;
    const cities = [...LocalMenu.cities].sort(en ? compareEnglish : (a,b) => cityOrder(a)-cityOrder(b));
    const dialog = element("dialog", "picker");
    dialog.setAttribute("aria-labelledby", "city-picker-title");
    const header = element("div", "dialog-top");
    const title = element("h2", "", t("选择所在地","Choose a city"));
    title.id = "city-picker-title";
    const close = element("button", "close", "×");
    close.type = "button";
    close.autofocus = true;
    close.setAttribute("aria-label", t("关闭城市选择","Close city picker"));
    close.onclick = () => dialog.close();
    header.append(title, close);

    const form = element("form", "search-row");
    const input = element("input");
    input.type = "search";
    input.enterKeyHint = "search";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.placeholder = t("输入中文或英文城市名","Search by city name");
    input.setAttribute("aria-label", t("城市名称","City name"));
    const search = element("button", "pick-action", t("全球搜索","Search worldwide"));
    search.type = "submit";
    form.append(input, search);
    const locate = element("button", "pick-action locate-city", t("定位附近精选城市","Find nearby featured cities"));
    locate.type = "button";
    const status = element("p", "muted");
    status.setAttribute("role", "status");
    const list = element("div", "city-list");
    const attribution = element("small", "muted location-credit", t("全球地点数据　","Location data · "));
    for (const [name, url] of [["GeoNames", "https://www.geonames.org/"], ["Open-Meteo", "https://open-meteo.com/en/docs/geocoding-api"]]) {
      const link = element("a", "", name);
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      attribution.append(link);
      if (name === "GeoNames") attribution.append(" / ");
    }

    const filters = element("div", "city-filters");
    filters.setAttribute("role", "group");
    filters.setAttribute("aria-label", t("城市范围","City group"));
    let region = en ? "世界" : "全部";
    for (const name of (en ? ["世界","全部","中国"] : ["全部", "中国", "世界"])) {
      const button = element("button", "", en?({"世界":"World A–Z","中国":"China","全部":"All cities"})[name]:name);
      button.dataset.region=name;
      button.type = "button";
      button.onclick = () => {
        cancelPending();
        input.value = "";
        region = name;
        filterLocal();
      };
      filters.append(button);
    }

    let revision = 0;
    let controller;
    function cancelPending() {
      revision++;
      controller?.abort();
    }
    function render(items, message) {
      list.replaceChildren();
      status.textContent = message;
      for (const city of (en ? [...items].sort(compareEnglish) : items)) {
        const button = element("button", "city-choice");
        button.type = "button";
        if (city.id === currentCity?.id) button.setAttribute("aria-current", "true");
        button.append(element("strong", "", FoodLanguage.cityName(city,en)), element("small", "muted", [city.admin, FoodLanguage.countryName(city,en)].filter(Boolean).join(" · ")));
        button.onclick = () => {
          cancelPending();
          dialog.close();
          onSelect(city);
        };
        list.append(button);
      }
      // Keep the first search result within reach above the phone keyboard.
      results.scrollTop = dialog.classList.contains("short-picker") && input.value.trim() && items.length
        ? status.offsetTop : 0;
    }
    function filterLocal() {
      const query = normalized(input.value.trim());
      for (const button of filters.children) {
        button.setAttribute("aria-pressed", !query && region === button.dataset.region);
      }
      const items = cities.filter(city => query
        ? [city.name, city.id, city.country, FoodLanguage.cityName(city,true), FoodLanguage.countryName(city,true)].some(key => normalized(key).includes(query))
        : region === "全部" || (city.country === "中国") === (region === "中国"));
      render(items, items.length ? t("本地菜单 · "+items.length+" 座城市",items.length+" featured "+(items.length===1?"city":"cities")+" · A–Z") : t("按「全球搜索」查找更多城市。","Choose “Search worldwide” for more cities."));
    }

    input.oninput = () => {
      cancelPending();
      filterLocal();
    };
    form.onsubmit = async event => {
      event.preventDefault();
      cancelPending();
      const query = input.value.trim();
      if (query.length < 2) {
        status.textContent = t("请输入至少两个字符查找全球地点。","Enter at least two characters to search worldwide.");
        input.focus();
        return;
      }
      input.blur();
      const currentRevision = revision;
      const request = new AbortController();
      controller = request;
      const timer = setTimeout(() => request.abort(), 10000);
      status.textContent = t("正在查询全球地点…","Searching worldwide…");
      try {
        const params = new URLSearchParams({name: query, count: "12", language: en?"en":"zh", format: "json"});
        const response = await fetch("https://geocoding-api.open-meteo.com/v1/search?" + params, {signal: request.signal});
        if (!response.ok) throw new Error("Geocoding unavailable");
        const data = await response.json();
        if (!dialog.open || revision !== currentRevision) return;
        const regions = new Intl.DisplayNames(["zh-CN"], {type: "region"});
        const results = [];
        for (const place of data.results || []) {
          if (!place.name || !place.timezone || !Number.isFinite(place.latitude) || !Number.isFinite(place.longitude)) continue;
          try { new Intl.DateTimeFormat("zh", {timeZone: place.timezone}); } catch { continue; }
          const city = {
            id: "geonames-" + place.id, name: place.name,
            country: /^[A-Z]{2}$/.test(place.country_code) ? regions.of(place.country_code) : place.country,
            admin: place.admin1 === place.name ? "" : place.admin1,
            countryCode: place.country_code, [en?"nameEN":"nameZH"]: place.name,
            zone: place.timezone, lat: place.latitude, lon: place.longitude
          };
          const match = LocalMenu.matchCity(city) || city;
          if (!results.some(item => item.id === match.id)) results.push(match);
        }
        render(results, results.length ? t("选择搜索结果","Choose a result") : t("没有找到这个地点。可以试试英文名或邻近城市。","No locations found. Try another spelling or a nearby city."));
      } catch {
        if (dialog.open && revision === currentRevision) {
          filterLocal();
          status.textContent = t("全球搜索暂时不可用。可以清空输入，选择内置城市。","Worldwide search is unavailable. Clear the search to choose a built-in city.");
        }
      } finally {
        clearTimeout(timer);
      }
    };

    locate.onclick = () => {
      cancelPending();
      if (!navigator.geolocation) {
        status.textContent = t("当前浏览器无法定位，请输入城市名。","Location is unavailable in this browser. Search for a city instead.");
        return;
      }
      const currentRevision = revision;
      status.textContent = t("正在匹配 30 公里内的精选城市…","Looking for featured cities within 30 km…");
      navigator.geolocation.getCurrentPosition(({coords}) => {
        if (!dialog.open || revision !== currentRevision) return;
        const position = {lat: coords.latitude, lon: coords.longitude};
        const near = cities.map(city => ({city, km: distanceKm(position, city)}))
          .filter(item => item.km <= 30).sort((a, b) => a.km - b.km);
        if (near.length) render(near.map(item => item.city), t("根据设备位置近似匹配，请确认城市。","Nearby matches based on your device location. Choose your city."));
        else render(cities, t("附近暂无精选城市。输入你的城市名后，点「全球搜索」。","No featured city nearby. Enter your city and choose “Search worldwide”."));
      }, () => {
        if (dialog.open && revision === currentRevision) status.textContent = t("未能获取位置，请手动选择或搜索城市。","Could not get your location. Choose a city or use search.");
      }, {enableHighAccuracy: false, timeout: 8000, maximumAge: 300000});
    };

    function fitViewport() {
      const viewport = window.visualViewport;
      const height = viewport?.height ?? window.innerHeight;
      const inset = Math.max(0, document.documentElement.clientHeight - height - (viewport?.offsetTop ?? 0));
      dialog.style.setProperty("--available-height", Math.floor(height) + "px");
      dialog.style.setProperty("--keyboard-inset", Math.round(inset) + "px");
      dialog.classList.toggle("short-picker", height <= 550);
    }
    const viewport = window.visualViewport ?? window;
    viewport.addEventListener("resize", fitViewport);
    viewport.addEventListener("scroll", fitViewport);
    dialog.onclose = () => {
      cancelPending();
      viewport.removeEventListener("resize", fitViewport);
      viewport.removeEventListener("scroll", fitViewport);
      dialog.remove();
    };
    dialog.onclick = e => {
      if (e.target !== dialog) return;
      const box = dialog.getBoundingClientRect();
      if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
    };
    const controls = element("div", "picker-controls");
    controls.append(header, form);
    const options = element("div", "picker-options");
    options.append(filters, locate, status);
    const results = element("div", "picker-results");
    results.append(options, list, attribution);
    dialog.append(controls, results);
    document.body.append(dialog);
    fitViewport();
    filterLocal();
    dialog.showModal();
  }
  async function otherName(city, en) {
    const id=/^geonames-(\d+)$/.exec(city.id);
    const key=en?"nameEN":"nameZH";
    if(!id||city[key]) return;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),5000);
    try{
      const params=new URLSearchParams({id:id[1],language:en?"en":"zh"});
      const response=await fetch("https://geocoding-api.open-meteo.com/v1/get?"+params,{signal:controller.signal});
      if(!response.ok)return;
      const place=await response.json();
      if(String(place.id)===id[1] && place.name){
        city[key]=place.name;
        if(place.country_code) city.countryCode=place.country_code;
        return true;
      }
    }catch{}finally{clearTimeout(timer)}
  }
  window.FoodLocations = {open,compareEnglish,otherName};
})();
