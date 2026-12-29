const fs=require("node:fs"),vm=require("node:vm"),path=require("node:path"),assert=require("node:assert/strict");
const source=fs.readFileSync(path.join(__dirname,"../dist/myhs-control-card.js"),"utf8"),defs=new Map(),calls=[];
let theme="1";
function element(tag="element") {
  let classes=new Set(),styles=new Map();
  return {localName:tag,nodeType:1,classList:{toggle:(k,on)=>on?classes.add(k):classes.delete(k),contains:k=>classes.has(k),remove:k=>classes.delete(k)},
    style:{setProperty:(k,v)=>styles.set(k,v),removeProperty:k=>styles.delete(k),getPropertyValue:k=>styles.get(k)||""},
    setAttribute(){},addEventListener(){},replaceChildren(...a){this.children=a},append(...a){this.children.push(...a)},children:[],firstChild:{textContent:""},hidden:false};
}
class Element {
  constructor(){Object.assign(this,element());this.isConnected=false;}
  attachShadow(){const grid=element("div"),empty=element("ha-card");return this.shadowRoot={querySelector:s=>s===".grid"?grid:empty};}
  getRootNode(){return {}}
  dispatchEvent(e){calls.push(e)}
}
const document={head:element("head"),createElement:tag=>element(tag),getElementById:id=>document.head.children.find(e=>e.id===id)};
const sandbox={HTMLElement:Element,window:{addEventListener(){},dispatchEvent(){}},document,
  customElements:{get:k=>defs.get(k),define:(k,v)=>defs.set(k,v)},getComputedStyle:()=>({getPropertyValue:()=>theme}),
  MutationObserver:class{observe(){}disconnect(){}},requestAnimationFrame:()=>1,cancelAnimationFrame(){},
  setTimeout,clearTimeout,console:{info(){},warn(){},error(){}},Event:class{},CustomEvent:class{constructor(type,options){this.type=type;this.detail=options.detail}}};
vm.createContext(sandbox);vm.runInContext(source,sandbox);
assert.equal(defs.size,13);
const demos=vm.runInContext("DEMOS",sandbox);
const stubs = [];
for(const [type,make] of Object.entries(demos)){
  const {config,states}=make(), card=new (defs.get(type))();
  const popup=element("myhs-popup-flaeche");card.parentNode=popup;
  card._make=()=>({card:element("ha-card"),plus:element("button"),icon:{icon:""},text:{textContent:""}});
  card.setConfig(config);
  card.hass={states:Object.fromEntries(states.map(s=>[s.entity_id,s])),callService:(...a)=>{calls.push(a);return Promise.resolve()},formatEntityState:(s,v)=>v||s.state};
  assert(card._grid.classList.contains("lx-reference"),type);
  assert(card._grid.classList.contains("lx-popup"),type);
  assert(card._defs.length>=2,type);
  assert(card._tiles.some(t=>t.card.classList.contains("on")),type);
  assert(card._tiles.every(t=>t.card.style.getPropertyValue("--k-c").startsWith("var(--custom_")),type);
  assert.equal(card._grid.style.getPropertyValue("--k-h"),"84px");
  const target=card._defs.find(d=>!d.gone&&d.tap); assert(target,type);
  target.tap();
  theme="0"; card.hass=card._hass;
  assert(!card._grid.classList.contains("lx-reference"),type);
  theme="1"; card.hass=card._hass;assert(card._grid.classList.contains("lx-reference"),type);
  stubs.push(card);
  console.log("PASS",type,card._defs.length,"tiles, state, actions, theme toggle");
}
const free=stubs.at(-1), cfg={...free._raw,height:52,reference_style:true,uix:{style:"ha-card{background-image:url(test);}"}};free.setConfig(cfg);
assert(free._grid.classList.contains("lx-custom-surface"));assert(free._grid.classList.contains("lx-compact"));assert.equal(free._grid.style.getPropertyValue("--k-h"),"52px");
free.setConfig({...cfg,reference_style:false});assert(!free._grid.classList.contains("lx-reference"));assert(document.head.children.length===1);
assert(calls.some(c=>Array.isArray(c)&&c[0]==="input_select"));assert(calls.some(c=>Array.isArray(c)&&c[0]==="media_player"));assert(calls.some(c=>Array.isArray(c)&&c[0]==="cover"));
assert(source.includes("background:color-mix(in srgb,var(--k-c) 22%,var(--control-surface))"));
console.log("PASS: all six control types and thirteen registrations, explicit size and custom surface protection.");

const overview=new (defs.get("control-tiles"))();
const {config:oCfg,states:oStates}=demos["control-tiles"]();
overview._make=stubs.at(-1)._make;
overview.setConfig({...oCfg,height:104,reference_layout:"overview",tiles:oCfg.tiles.map(t=>({...t,tap_action:{action:"navigate",navigation_path:"/dashboard/rooms"}}))});
overview.hass={states:Object.fromEntries(oStates.map(s=>[s.entity_id,s])),callService:async()=>{}};
assert(overview._grid.classList.contains("lx-overview"));
assert.equal(overview._grid.style.getPropertyValue("--k-h"),"");
theme="0";overview.hass=overview._hass;
assert(!overview._grid.classList.contains("lx-overview"));assert.equal(overview._grid.style.getPropertyValue("--k-h"),"104px");
theme="1";overview.hass=overview._hass;
assert.match(source,/\.grid\.lx-reference\.lx-popup,\s*\.grid\.lx-reference\.lx-overview:not\(\.lx-popup\)\s*\{\s*--t-h:var\(--myhs-overview-tile-height,clamp\(110px,calc\(29\.3vw - 2px\),124px\)\);/);
assert(!source.includes("--myhs-popup-scene-height"));
assert(!source.includes("--myhs-popup-scene-narrow-height"));
assert(source.includes("border-radius:var(--myhs-popup-scene-radius,20px)"));
for (const columns of [2,3,4]) {
  const scene=new (defs.get("myhs-custom-control-card"))();
  scene.parentNode=element("myhs-popup-flaeche");
  scene._make=stubs.at(-1)._make;
  scene.setConfig({tiles:oCfg.tiles,columns,reference_style:true});
  assert(scene._grid.classList.contains("lx-popup"));
  assert.equal(scene._grid.classList.contains("eng"),columns>2);
  assert.equal(scene._grid.style.getPropertyValue("--k-h"),"");
  scene.setConfig({tiles:oCfg.tiles,columns,height:60,reference_style:true});
  assert(scene._grid.classList.contains("lx-compact"));
  assert.equal(scene._grid.style.getPropertyValue("--k-h"),"60px");
}
console.log("PASS: shared category and vertical popup height; compact explicit sizing preserved.");
assert(source.includes(".grid.lx-reference.lx-popup .in span { font-weight:600; }"));
console.log("PASS: overview grid responsive height, legacy 104px restoration, and reference popup geometry.");

const ed=new (defs.get("control-tiles-editor"))();
ed.card=defs.get("myhs-custom-control-card");ed._hass={states:{}};
ed._config={type:"custom:myhs-custom-control-card",tiles:[{name:"Test",icon:"local:add-1"}],reference_layout:"overview",extra:"keep"};
theme="1";ed._render=()=>{};
assert.equal(ed._data().height,undefined);
ed.changed({...ed._data(),columns:3});
assert.equal(ed._config.columns,3);assert.equal(ed._config.extra,"keep");assert.equal(ed._config.tiles[0].icon,"local:add-1");assert(!("height" in ed._config));
ed.changed({...ed._data(),height:128});assert.equal(ed._config.height,128);
assert(!ed.schema().at(-1).schema.some(f=>f.name==="design_mode"));ed._config.reference_style=false;ed.changed({...ed._data(),columns:2});assert.equal(ed._config.reference_style,false);
assert(!ed.schema().at(-1).schema.some(f=>f.name==="reference_layout"));
delete ed._config.reference_style;ed.changed({...ed._data(),columns:3});assert(!("reference_style" in ed._config));assert.equal(ed._config.reference_layout,"overview");
console.log("PASS: reference-aware control editor with optional height, existing options kept and local icons unchanged.");
const palette = vm.runInContext("Object.keys(COLORS)",sandbox);
for (const key of ["white","light_blue","grey","neutral","brown","lime"]) assert(palette.includes(key));
assert(source.includes("--myhs-overview-title-size,18px"));
assert(source.includes("--custom_white,var(--primary-text-color,#fff)"));
console.log("PASS: expanded shared palette, adaptive foreground and theme-controlled overview type.");
ed._config={type:"custom:myhs-custom-control-card",tiles:[{entity:"switch.a",active_when:[]}],reference_style:true};
assert(ed.schema().at(-1).schema.some(f=>f.name==="reference_layout"));
const customFields=ed.schema()[0].selector.object.fields;assert(customFields.active_when);
ed.changed({...ed._data(),columns:3});assert.equal(ed._config.tiles[0].active_when.length,0);
ed.card=defs.get("myhs-light-control-card");assert(!ed.schema().at(-1).schema.some(f=>f.name==="reference_layout"));
console.log("PASS: visible activation conditions, relevant layout controls and existing empty lists.");

assert.match(source,/\.grid\.lx-reference\.lx-popup\.eng:not\(\.lx-compact\)\s*\{\s*--t-h:var\(--myhs-popup-narrow-control-height,clamp\(75px,calc\(19\.5vw - 1px\),88px\)\);/);
console.log("PASS: three-plus-column popup compact height is separate from overview and explicit height.");

assert.match(source,/--t-i:30px;--t-b:30px;--t-f:15px;--t-g:3px;--t-p:3px 5px/);
assert.match(source,/--myhs-popup-narrow-control-font-size,15px\)!important;line-height:18px!important;max-height:36px/);
console.log("PASS: larger icon and label with compact two-line spacing.");
