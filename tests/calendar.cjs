// Run with Node.js, with no server or network connection.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
global.window = global;
for (const file of ["china", "international", "photos", "local", "world",
  "annual-cn", "annual-asia", "annual-west", "kitchen", "almanac"]) {
  require(path.join(root, file + ".js"));
}

const dayMs = 86400000;
const start = Date.UTC(2025, 0, 1);
const end = Date.UTC(2030, 0, 1);
// A collision on March 3 is resolved using the city's country.
for(const [cityId,occasion] of [['shanghai','元宵节'],['tokyo','雏祭']]){
  const city=LocalMenu.cities.find(c=>c.id===cityId);
  const menu=FoodAlmanac.get(city,'2026-03-03');
  assert.equal(menu.main.occasion,occasion);
  assert(menu.cards.some(f=>f.match==='当天' && f.occasion!==occasion));
}
const assets = new Set();
let menus = 0;
for (const city of LocalMenu.cities) {
  const lastServed = new Map();
  let yesterday = new Set();
  for (let ms = start; ms < end; ms += dayMs) {
    const date = new Date(ms).toISOString().slice(0, 10);
    const {main, cards} = FoodAlmanac.get(city, date);
    const meals = [main, ...cards];
    const names = new Set(meals.map(meal => meal.name));
    const message = city.name + " " + date;
    assert.equal(meals.length, 4, message);
    assert.equal(names.size, 4, message);
    for (const name of names) assert(!yesterday.has(name), message + " " + name);
    if (lastServed.has(main.name)) {
      assert(ms - lastServed.get(main.name) >= 366 * dayMs, message + " " + main.name);
    }
    const events=WorldMenu.events(date);
    for(const event of events) assert(names.has(event.name), message);
    if(main.match==='当天'){
      assert(events.some(f=>f.image===main.image), message);
      const local=cards.find(f=>f.match!=='当天');
      assert.equal(local.city,city.id,message);
      assert(LocalMenu.monthly(city,new Date(ms).getUTCMonth()).some(f=>f.image===local.image),message);
    }
    if(date==='2026-12-12'){
      assert.equal(new Set(cards.map(f=>f.origin.split(' · ')[0])).size,3,message);
    }
    const pairMs=Date.parse(main.pair.day+'T00:00:00Z');
    assert.equal(Math.abs(ms-pairMs),dayMs,message);
    if(pairMs<ms){
      const adjacent=FoodAlmanac.get(city,main.pair.day).main;
      assert.equal(adjacent.image,main.pair.image,message);
      assert.equal(adjacent.pair.image,main.image,message);
      assert.equal(adjacent.pair.day,date,message);
      assert.equal(adjacent.pair.ingredient,main.pair.ingredient,message);
      assert.equal(adjacent.pair.technique,main.pair.technique,message);
      assert.equal(adjacent.pair.country,main.pair.country,message);
      if(main.pair.country)for(const dish of [main,adjacent])assert.equal(main.pair.country,dish.origin.split(' · ')[0],message);
      assert.equal(adjacent.url,main.pair.url,message);
      assert.equal(adjacent.source,main.pair.source,message);
      assert.equal(adjacent.ingredient,main.pair.ingredients,message);
      assert.equal(adjacent.ingredient.split('、')[0],main.pair.firstIngredient,message);
      if(main.pair.ingredient)for(const dish of [main,adjacent]){
        assert(WorldMenu.ingredients(dish.ingredient).includes(main.pair.ingredient),message);
      }
    }
    for (const meal of meals) {
      assert(meal.source && meal.url && meal.method && meal.reason && meal.image, message);
      if(meal.marketMatch){
        const {city:market,ingredient,image,url,source}=meal.marketMatch;
        assert([city.country,meal.origin.split(' · ')[0]].includes(market.country),message);
        const template=LocalMenu.monthly(market,new Date(ms).getUTCMonth()).find(f=>f.image===image);
        assert(template && template.url===url && template.source===source,message);
        assert.equal(WorldMenu.ingredients(template.ingredient)[0],ingredient,message);
        assert(WorldMenu.ingredients(meal.ingredient).slice(0,2).includes(ingredient),message);
      }
      assets.add(meal.image);
    }
    lastServed.set(main.name, ms);
    yesterday = names;
    menus++;
  }
}
for (const image of assets) assert(fs.existsSync(path.join(root, "assets", image + ".webp")), image);
console.log(menus + " city-days verified, including leap day and year boundaries.");
