const assert=require('node:assert/strict');
const path=require('node:path');
const root=path.resolve(__dirname,'..');
global.window=global;
for(const script of ['china','international','photos','local','world','annual-cn','annual-asia',
  'annual-west','kitchen','almanac','language','en-china','en-east','en-west','local-context','meal-copy','locations']){
  require(path.join(root,script+'.js'));
}
const han=/\p{Script=Han}/u;
const all=new Map();
for(const city of LocalMenu.cities){
  for(let m=0;m<12;m++)for(const f of LocalMenu.monthly(city,m))all.set(f.image,f);
}
for(const f of [...AnnualCN,...AnnualAsia,...AnnualWest,...KitchenMenu,...WorldMenu.everyday])all.set(f.image,f);
const dates=Array.from({length:366},(_,i)=>new Date(Date.UTC(2024,0,i+1)).toISOString().slice(0,10));
for(const date of dates)for(const f of WorldMenu.events(date))all.set(f.image,f);
assert.deepEqual(Object.keys(MealTexts).sort(),[...all.keys()].sort());
for(const [image,row] of Object.entries(MealTexts)){
  assert.equal(row.length,5,image);
  for(const [i,col] of row.entries()){
    assert.equal(typeof col,'string',image);
    assert.ok(col.trim().length>1,image);
    assert.equal(han.test(col),i===4,image+' column '+i);
  }
}
const formatDate=new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',timeZone:'UTC'});
for(const city of LocalMenu.cities){
  for(const day of dates){
    const menu=FoodAlmanac.get(city,day);
    const state={day,profile:city,main:menu.main,local:menu.local};
    for(const raw of [menu.main,...menu.cards]){
      const en=FoodCopy.meal(raw,state,true);
      const zh=FoodCopy.meal(raw,state,false);
      for(const field of ['name','ingredient','method','reason','origin','season','kind','occasion','source']){
        if(en[field]!=null) assert(!han.test(en[field]),[raw.image,field,en[field]].join(' / '));
      }
      assert(en.notes.length>=1 && zh.reason.includes(MealTexts[raw.image][4]));
      for(const copy of [en,zh])assert(!copy.reason.includes('undefined'),raw.image);
      if(raw.match==='当天'){
        assert.equal(en.notes[0],MealTexts[raw.image][3]);
        assert.equal(zh.notes[0],MealTexts[raw.image][4]);
      }else if(raw===menu.main || raw.marketMatch){
        assert(en.notes[0].includes(formatDate.format(new Date(day+'T12:00:00Z'))),en.notes[0]);
        assert(zh.notes[0].includes(Number(day.slice(5,7))+'月'+Number(day.slice(8))+'日'),zh.notes[0]);
      }
      assert.equal(en.notes.at(-1),MealTexts[raw.image][3]);
      assert.equal(zh.notes.at(-1),MealTexts[raw.image][4]);
      if(raw.marketMatch && raw.match!=='当天' && raw.url!==raw.marketMatch.url){
        assert.equal(en.relatedSource.url,raw.marketMatch.url);
        assert.equal(zh.relatedSource.url,raw.marketMatch.url);
      }
      if(raw===menu.main && raw.match!=='当天' && !raw.marketMatch){
        assert(en.notes[0].includes(MealTexts[raw.pair.image][0]));
        assert(zh.notes[0].includes(raw.pair.name));
        if(raw.pair.ingredient){
          assert(zh.notes[0].includes(raw.pair.ingredient));
          assert(en.notes[0].includes(FoodLanguage.ingredients[raw.pair.ingredient]));
        }
      }
      assert.equal(en.image,zh.image);assert.equal(en.url,zh.url);
    }
  }
}
const cities=LocalMenu.cities.filter(c=>c.country!=='中国').sort(FoodLocations.compareEnglish);
assert.equal(LocalMenu.cities.length,44);
const osaka=LocalMenu.matchCity({name:"Osaka",lat:34.69,lon:135.50});
assert.equal(osaka.id,"osaka");assert.equal(osaka.zone,"Asia/Tokyo");
assert.equal(FoodLanguage.cityName(osaka,true),"Osaka");
assert.deepEqual(LocalMenu.monthly(osaka,0).map(dish=>dish.name),["大阪烧","章鱼烧"]);
assert.equal(cities.length,26);assert.equal(FoodLanguage.cityName(cities[0],true),'Bangkok');
console.log(all.size+' dish translations, '+(dates.length*LocalMenu.cities.length)+' bilingual menus and World A–Z order verified.');
