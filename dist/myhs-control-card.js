/*
 * MYHS Control Card für Home Assistant – große Auswahlkacheln mit visuellem Editor
 *   custom:myhs-light-control-card         Stimmungen mehrerer Räume, Plus mischt dazu, Kachel „Adaptiv“
 *   custom:myhs-climate-control-card         Modi von Klima und Heizung (Komfort, Eco, Aus …)
 *   custom:myhs-audio-control-card         Räume: Tipp = nur hier, Plus = Raum dazunehmen, Minus = Raum herausnehmen
 *   custom:myhs-source-control-card       Sender bzw. Quellen eines Lautsprechers, Fernsehers oder Receivers
 *   custom:myhs-cover-control-card   feste Positionen (Offen, Halb, Zu …)
 *   custom:myhs-custom-control-card               frei belegbar: Schalter, Auswahlfelder, Alarm, Skripte …
 */
const VERSION = "1.20.0";

/* ---------- Farben: zuerst die eigene Palette aus dem Theme, sonst Ersatzwert ---------- */
const COLORS = {
  yellow: ["Gelb", "255,230,71"],
  amber: ["Amber", "255,184,74"],
  orange: ["Orange", "255,125,48"],
  red: ["Rot", "255,0,84"],
  pink: ["Pink", "255,92,221"],
  purple: ["Lila", "164,112,255"],
  blue: ["Blau", "15,164,255"],
  cyan: ["Türkis", "0,224,255"],
  green: ["Grün", "141,255,112"],
  light_green: ["Hellgrün", "185,245,66"],
  brown: ["Braun", "141,110,99"],
  light_blue: ["Hellblau", "93,220,245"],
  grey: ["Grau", "160,162,168"],
  neutral: ["Neutral", "142,142,142"],
  lime: ["Limette", "141,255,112"],
  white: ["Vordergrund (hell/dunkel)", "255,255,255"],
};
const REF_FONTS = () => {
  if (!document.head || document.getElementById("myhs-loxone-reference-fonts")) return;
  const root = (typeof window.MYHS_LOXONE_ASSET_ROOT === "string" ? window.MYHS_LOXONE_ASSET_ROOT : "/local/myhs/loxone").replace(/\/$/, "");
  const style = document.createElement("style"); style.id = "myhs-loxone-reference-fonts";
  style.textContent = [400, 500, 600, 700].map(w => '@font-face{font-family:"MYHS Loxone Reference";font-style:normal;font-weight:' + w +
    ';font-display:swap;src:url("' + root + '/fonts/loxone-' + (w === 400 ? "regular" : "semibold") + '.woff") format("woff")}').join("\n");
  document.head.append(style);
};
const MYHS_CONTROL_LOCAL=Object.freeze({"mdi:plus":"local:add-1","mdi:plus-circle-outline":"local:add-1","mdi:minus":"local:substract-1","mdi:power":"local:onnoff","mdi:power-off":"local:off","mdi:power-on":"local:on","mdi:play":"local:control-play","mdi:play-circle-outline":"local:play-button-2","mdi:pause":"local:control-pause","mdi:stop":"local:control-stop","mdi:stop-circle-outline":"local:control-stop","mdi:skip-previous":"local:control-previous","mdi:skip-next":"local:control-next","mdi:volume-minus":"local:volume-down","mdi:volume-plus":"local:volume-up","mdi:volume-high":"local:volume-max","mdi:volume-low":"local:volume-min","mdi:chevron-right":"local:arrow-right-2","mdi:arrow-right":"local:arrow-right-2","mdi:chevron-left":"local:arrow-left-2","mdi:arrow-left":"local:arrow-left-2","mdi:arrow-down":"local:arrow-down-2","mdi:chevron-down":"local:arrow-down-2","mdi:arrow-up":"local:arrow-up-2","mdi:chevron-up":"local:arrow-up-2","mdi:lightbulb-outline":"local:lightbulb-3","mdi:lightbulb-on-outline":"local:lightbulb-3","mdi:brightness-6":"local:brightness","mdi:brightness-5":"local:brightness-decrease","mdi:weather-sunny":"local:sun","mdi:white-balance-sunny":"local:sun","mdi:fan":"local:fan-1","mdi:snowflake":"local:snowflake","mdi:weather-snowy":"local:snowflake","mdi:thermometer":"local:thermometer","mdi:thermostat":"local:temperature-increase-decrease","mdi:thermometer-plus":"local:temperature-increase","mdi:air-conditioner":"local:air-conditioner","mdi:fire":"local:flame-2","mdi:water-percent":"local:humidity","mdi:water":"local:water-drop","mdi:water-outline":"local:water-drop","mdi:music":"local:music-note","mdi:music-note":"local:music-note","mdi:television":"local:tv-screen-1","mdi:speaker":"local:speakers","mdi:speaker-multiple":"local:speakers","mdi:playlist-play":"local:playlist-3","mdi:playlist-music":"local:playlist-4","mdi:equalizer":"local:audio-equalizer","mdi:remote-tv":"local:remote-television","mdi:video":"local:video-camera","mdi:video-outline":"local:video-camera","mdi:cctv":"local:video-camera","mdi:lock":"local:lock-close-1","mdi:lock-outline":"local:lock-close-1","mdi:lock-open":"local:lock-open-1","mdi:lock-open-variant":"local:lock-open-1","mdi:shield":"local:shield","mdi:shield-outline":"local:shield","mdi:shield-check":"local:shield-ok","mdi:shield-check-outline":"local:shield-ok","mdi:shield-off":"local:shield-cancel","mdi:shield-lock":"local:door-lock","mdi:check-circle":"local:check-circle-2","mdi:check-circle-outline":"local:check-circle-2","mdi:alert-outline":"local:report-problem-triangle","mdi:home":"local:home-3","mdi:home-outline":"local:home-3","mdi:window-shutter":"local:blinds-half-closed","mdi:window-shutter-settings":"local:blinds-half-closed","mdi:window-shutter-open":"local:blinds-opened","mdi:weather-night":"local:night-mode","mdi:weather-sunset-up":"local:sunrise","mdi:weather-sunset":"local:sunrise-sunset","mdi:clock":"local:clock-3","mdi:clock-outline":"local:clock-3","mdi:timer":"local:timer","mdi:timer-outline":"local:timer","mdi:alarm":"local:alarm-clock","mdi:refresh":"local:refresh","mdi:autorenew":"local:automatic","mdi:gesture-tap-button":"local:trigger","mdi:sofa":"local:sofa-1","mdi:sofa-outline":"local:sofa-1","mdi:silverware-fork-knife":"local:knife-fork","mdi:chef-hat":"local:chef-hat","mdi:bed":"local:bed-single","mdi:bed-outline":"local:bed-single","mdi:account":"local:person-2","mdi:account-outline":"local:person-2","mdi:motion-sensor":"local:presence","mdi:lightning-bolt":"local:flash-1","mdi:flash":"local:flash-1","mdi:battery":"local:battery-charge","mdi:battery-70":"local:battery-charge","mdi:battery-low":"local:battery-low","mdi:car-electric":"local:electric-car","mdi:car":"local:car","mdi:washing-machine":"local:washing-machine","mdi:robot-vacuum":"local:vacuum-cleaner","mdi:server":"local:server","mdi:trash-can-outline":"local:bin-1","mdi:router-wireless":"local:wifi-modem-2","mdi:sprout-outline":"local:plant","mdi:leaf":"local:plant","mdi:flower-outline":"local:flower","mdi:water-pump":"local:circulation-pump","mdi:power-socket-de":"local:plug-1","mdi:cog":"local:cog","mdi:cog-outline":"local:cog","mdi:star":"local:star","mdi:star-outline":"local:star","mdi:chart-line":"local:graph-line-3","mdi:magnify":"local:search","mdi:search-web":"local:search","mdi:close":"local:delete-1","mdi:weather-cloudy":"local:day-cloud","mdi:weather-partly-cloudy":"local:day-cloud","mdi:weather-rainy":"local:umbrella-open","mdi:weather-pouring":"local:umbrella-open","mdi:weather-lightning":"local:thunderstorm","mdi:weather-lightning-rainy":"local:thunderstorm","mdi:truck-delivery":"local:truck-2","mdi:mailbox-outline":"local:mailbox-1","mdi:menu":"local:navigation-drawer"});
const controlLocal=()=>!!(window.customIcons?.local||window.customIconsets?.local);
const controlExtra=new WeakMap();
function controlDefaultIcon(icon,onReady){
  const provider=window.customIcons?.local||window.customIconsets?.local;
  if(icon==="mdi:radio"&&provider&&typeof provider.getIcon==="function"){
    let entry=controlExtra.get(provider);
    if(!entry){entry={ready:false,promise:null};controlExtra.set(provider,entry);entry.promise=Promise.resolve().then(()=>provider.getIcon("myhs-radio")).then(data=>entry.ready=Boolean(data?.path)).catch(()=>false);}
    if(entry.ready)return "local:myhs-radio";
    if(onReady)entry.promise.then(ok=>{if(ok)onReady("local:myhs-radio");});
  }
  return controlLocal()?(MYHS_CONTROL_LOCAL[icon]||icon):icon;
}
const controlDomainIcon=Object.freeze({light:"mdi:lightbulb-outline",switch:"mdi:power",input_boolean:"mdi:power",scene:"mdi:lightbulb-outline",script:"mdi:gesture-tap-button",button:"mdi:gesture-tap-button",input_button:"mdi:gesture-tap-button",fan:"mdi:fan",climate:"mdi:air-conditioner",cover:"mdi:window-shutter",media_player:"mdi:music-note",camera:"mdi:cctv",lock:"mdi:lock",vacuum:"mdi:robot-vacuum"});
const REF_BULBS = {"mdi:lightbulb":"auroraSolid-lightbulb-3.svg","mdi:lightbulb-on":"auroraSolid-lightbulb-3.svg","mdi:lightbulb-on-outline":"aurora-lightbulb-3-off.svg"};
const REF_ICON_CACHE = new Map();
function refBulb(node, icon, enabled) {
  if (!node?.style || !node.setAttribute) return;
  const file = enabled && REF_BULBS[icon];
  if (!file || typeof Image !== "function") {
    node.removeAttribute("data-lx-control-icon");node.style.removeProperty("--lx-control-icon");node._lxControlIcon = null;return;
  }
  if (node._lxControlIcon === file) return;
  node._lxControlIcon = file;
  node.removeAttribute("data-lx-control-icon");
  const root = (typeof window.MYHS_LOXONE_ASSET_ROOT === "string" ? window.MYHS_LOXONE_ASSET_ROOT : "/local/myhs/loxone").replace(/\/$/,"");
  const url = root + "/icons/" + file;
  const apply = () => {
    if (node._lxControlIcon !== file) return;
    node.style.setProperty("--lx-control-icon", 'url("' + url + '")');
    node.setAttribute("data-lx-control-icon","");
  };
  if (REF_ICON_CACHE.get(url) === true) { apply(); return; }
  if (REF_ICON_CACHE.get(url) === false) return;
  let pending = REF_ICON_CACHE.get(url);
  if (!pending) {
    pending = { image:new Image(), callbacks:new Set() };REF_ICON_CACHE.set(url,pending);
    pending.image.onload=()=>{REF_ICON_CACHE.set(url,true);for(const cb of pending.callbacks)cb();};
    pending.image.onerror=()=>REF_ICON_CACHE.set(url,false);
    pending.image.src=url;
  }
  pending.callbacks.add(apply);
}
const inRefPopup = (el) => {
  for (let n = el; n; n = n.assignedSlot || n.parentNode || n.host)
    if (n.localName === "myhs-popup-flaeche" || n.classList?.contains("bubble-pop-up")) return true;
  return false;
};
const GONE = ["unavailable", "unknown"];
const domainOf = (id) => (id || "").split(".")[0];
const slug = (s) => String(s).toLowerCase().replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss").replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "");
const list = (x) => (x === undefined || x === null || x === "" ? [] : [].concat(x));
const fire = (node, type, detail) => node.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail }));

/* Fokus-Rahmen nur bei Tastaturbedienung */
let byKeyboard = false;
window.addEventListener?.("keydown", (ev) => { if (ev.key === "Tab" || ev.key.startsWith("Arrow")) byKeyboard = true; }, true);
window.addEventListener?.("pointerdown", () => { byKeyboard = false; }, { capture: true, passive: true });

const CSS = `
:host{display:block;-webkit-tap-highlight-color:transparent}
.grid{display:grid;grid-template-columns:repeat(var(--k-cols,2),minmax(0,1fr));gap:var(--grid-card-gap,8px)}
/* Form der Kacheln: über das Theme einstellbar (myhs-tile-…), .eng = 3 oder 4 pro Reihe (myhs-tile-narrow-…) */
.grid{--t-h:var(--myhs-tile-height,104px);--t-d:var(--myhs-tile-direction,column);--t-a:var(--myhs-tile-align,center);--t-j:var(--myhs-tile-justify,center);--t-g:var(--myhs-tile-gap,10px);
  --t-p:var(--myhs-tile-padding,0 8px);--t-i:var(--myhs-tile-icon-size,30px);--t-b:var(--myhs-tile-icon-box,38px);--t-f:var(--myhs-tile-font-size,15px);--t-w:var(--myhs-tile-wrap,nowrap)}
.grid.eng{--t-h:var(--myhs-tile-narrow-height,var(--myhs-tile-height,104px));--t-d:var(--myhs-tile-narrow-direction,column);--t-a:var(--myhs-tile-narrow-align,center);--t-j:var(--myhs-tile-narrow-justify,center);--t-g:var(--myhs-tile-narrow-gap,10px);
  --t-p:var(--myhs-tile-narrow-padding,0 8px);--t-i:var(--myhs-tile-narrow-icon-size,30px);--t-b:var(--myhs-tile-narrow-icon-box,38px);--t-w:nowrap}
.hint{padding:16px;color:var(--secondary-text-color);font-size:14px}
ha-card{position:relative;height:var(--k-h,var(--t-h));box-sizing:border-box;overflow:hidden;transition:none;cursor:pointer;outline:none;
  user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;touch-action:manipulation;color:var(--text-color,var(--primary-text-color));
  --k-i:var(--text-color,var(--primary-text-color))}
ha-card.gone{opacity:.45;cursor:default}
ha-card[hidden]{display:none}
ha-card.keys:focus-visible{box-shadow:inset 0 0 0 2px var(--k-c)}
.in{position:absolute;inset:0;display:flex;flex-direction:var(--t-d);align-items:var(--t-a);justify-content:var(--t-j);gap:var(--t-g);padding:var(--t-p);box-sizing:border-box;pointer-events:none}
ha-card:has(.plus:not([hidden])) .in{padding-right:var(--myhs-tile-plus-space,8px)}
.in ha-icon{display:flex;align-items:center;justify-content:center;flex:none;height:var(--t-b);--mdc-icon-size:var(--t-i);
  /* Symbolfarbe fest vorgeben: Pop-up und Theme setzen sie sonst auf die Textfarbe */
  color:var(--k-i)!important;--card-mod-icon-color:var(--k-i)!important;--icon-color:var(--k-i)!important;--state-icon-color:var(--k-i)!important;
  --tile-color:var(--k-i)!important;--bubble-icon-color:var(--k-i)!important;--icon-primary-color:var(--k-i)!important}
.in span{min-width:0;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:var(--t-w);hyphens:auto;-webkit-hyphens:auto;font-size:var(--t-f);font-weight:var(--ha-font-weight-normal,400);line-height:1.2;color:var(--primary-text-color)}
/* Aktiv: dunkle Füllung mit Verlauf in der Farbe der Kategorie */
/* --myhs-menu-card-active und --myhs-menu-glow kommen aus dem Theme „MYHS Dark 2026“ */
ha-card.on{--k-i:var(--k-c);--k-g:var(--myhs-menu-glow,.28);background:linear-gradient(135deg,rgba(var(--k-rgb),var(--k-g)) 0%,rgba(var(--k-rgb),var(--k-g)) 14%,rgba(var(--k-rgb),0) 68%) border-box,
  var(--myhs-menu-card-active,linear-gradient(color-mix(in srgb,var(--text-color,var(--primary-text-color)) 9%,transparent),color-mix(in srgb,var(--text-color,var(--primary-text-color)) 9%,transparent)) border-box,
  linear-gradient(rgba(var(--k-rgb),.05),rgba(var(--k-rgb),.03)) border-box,linear-gradient(180deg,#262626 0%,#202020 100%) border-box);
  background-color:var(--myhs-menu-card-active,#222);border-color:transparent;backdrop-filter:none;-webkit-backdrop-filter:none}
ha-card.on .in span{color:#fff}
/* Plus/Minus: Tippfläche 44 px, sichtbares Feld 28 px */
.plus{position:absolute;top:var(--myhs-tile-plus-top,0px);right:0;width:44px;height:44px;margin:0;padding:0;border:none;background:none;cursor:pointer;outline:none;touch-action:manipulation;--k-p:var(--primary-text-color)}
.on .plus{--k-p:#fff}
.plus[hidden]{display:none}
.plus::before{content:"";position:absolute;top:8px;right:8px;width:28px;height:28px;border-radius:6px;background:var(--k-p);opacity:.07}
.on .plus::before{opacity:.14}
.plus:active::before,.plus:focus-visible::before{opacity:.25}
.plus svg{position:absolute;top:15px;right:15px;width:14px;height:14px;stroke:var(--k-p);stroke-width:1.6;stroke-linecap:round;pointer-events:none}
.plus.minus .v{display:none}
/* Schmale Kacheln (3–4 pro Reihe): kleineres Feld in der Ecke, damit das Symbol frei bleibt */
ha-card{container-type:inline-size}
@container (max-width:120px){.in span{font-size:14px}.plus{width:34px;height:34px}.plus::before{top:5px;right:5px;width:20px;height:20px;border-radius:5px}.plus svg{top:10px;right:10px;width:10px;height:10px;stroke-width:2}}
/* One reference style for all six control types. Keep all existing actions and configured columns/heights. */
.grid.lx-reference {
  gap: var(--myhs-lx-grid-gap,12px);
  --t-h:var(--myhs-control-height,104px);
  --t-d:var(--myhs-tile-direction,column);--t-a:var(--myhs-tile-align,center);--t-j:var(--myhs-tile-justify,center);
  --t-g:var(--myhs-control-gap,8px);--t-p:var(--myhs-tile-padding,12px 8px);
  --t-i:var(--myhs-control-icon-size,32px);--t-b:38px;--t-f:var(--myhs-control-font-size,15px);--t-w:normal;
  --control-surface:var(--myhs-card-glass,var(--ha-card-background,var(--card-background-color,#fff)));
  --control-filter:var(--ha-card-backdrop-filter,none);--control-shadow:var(--myhs-lx-shadow,none);
  font-family:"MYHS Loxone Reference","LOXONE Sans",var(--primary-font-family,sans-serif),sans-serif;font-synthesis:none;
}
.grid.lx-reference.eng {
  --t-h:var(--myhs-control-narrow-height,var(--myhs-control-height,104px));--t-d:var(--myhs-tile-narrow-direction,column);
  --t-a:var(--myhs-tile-narrow-align,center);--t-j:var(--myhs-tile-narrow-justify,center);
  --t-g:var(--myhs-control-gap,8px);--t-p:var(--myhs-tile-narrow-padding,10px 6px);
  --t-i:var(--myhs-control-narrow-icon-size,30px);--t-b:36px;--t-f:var(--myhs-control-narrow-font-size,14px);
}
.grid.lx-reference.lx-popup {
  --control-surface:var(--myhs-lx-popup-card-surface,var(--myhs-menu-card,var(--ha-card-background,var(--card-background-color,#fff))));
  --control-filter:none;--control-shadow:none;
  --t-i:32px;--t-b:36px;--t-f:16px;--t-g:8px;--t-p:12px 8px;
}
.grid.lx-reference.lx-popup.eng {
  --t-i:28px;--t-b:32px;--t-f:14px;
}
.grid.lx-reference.lx-popup:not(.lx-custom-surface) ha-card {
  border-radius:var(--myhs-popup-scene-radius,20px);
}
.grid.lx-reference.lx-popup:not(.lx-custom-surface) ha-card.on {
  background:color-mix(in srgb,var(--k-c) 17%,var(--myhs-popup-selected-neutral,rgba(255,255,255,.16)))!important;
}
.grid.lx-reference.lx-popup .in span {
  font-weight:600;line-height:20px;max-height:40px;
}
/* Vertical popup controls and category/room tiles share one responsive height.
   Explicit per-card --k-h overrides (including horizontal compact tiles) still take precedence. */
.grid.lx-reference.lx-popup {--t-h:var(--myhs-popup-scene-height,128px);--t-g:10px;}
.grid.lx-reference.lx-overview:not(.lx-popup) {
  --t-h:var(--myhs-overview-tile-height,128px);
}
/* Narrow selection tiles scale to their smaller width. Two-column scenes and
   explicit heights remain unchanged. */
/* The desktop reference MoodTile uses 140px height, 10px content gap and a 20px radius.
   Mobile dimensions and explicit configured heights remain unchanged. */
@media (min-width:768px){
  :host(myhs-light-control-card) .grid.lx-reference.lx-popup:not(.eng):not(.lx-compact),
  :host(control-tiles-licht) .grid.lx-reference.lx-popup:not(.eng):not(.lx-compact){--t-h:var(--myhs-desktop-mood-height,140px);--t-g:10px;--t-p:12px}
  :host(myhs-light-control-card) .grid.lx-reference.lx-popup:not(.eng):not(.lx-compact) .in span,
  :host(control-tiles-licht) .grid.lx-reference.lx-popup:not(.eng):not(.lx-compact) .in span{line-height:17px!important;max-height:34px}
}
.grid.lx-reference.lx-popup.eng:not(.lx-compact) {
  --t-h:var(--myhs-popup-narrow-control-height,clamp(75px,calc(19.5vw - 1px),88px));
  --t-i:30px;--t-b:30px;--t-f:15px;--t-g:3px;--t-p:3px 5px;
}
/* Overview navigation tiles retain the user's photo/category backgrounds. */
.grid.lx-reference.lx-overview:not(.lx-popup) {
  --t-f:var(--myhs-overview-title-size,18px)!important;--t-i:var(--myhs-card-icon-size,32px)!important;--t-b:34px!important;--t-g:16px!important;
  --t-p:12px 8px!important;gap:var(--myhs-lx-grid-gap,12px)!important;width:100%;min-width:0;box-sizing:border-box;
}
.grid.lx-reference.lx-overview:not(.lx-popup) ha-card {
  border-radius:var(--myhs-overview-tile-radius,16px)!important;
  box-shadow:var(--myhs-lx-shadow,none);border:0!important;
}
/* Use the exact same icon box as the reference entity cards. */
.grid.lx-reference.lx-overview:not(.lx-popup) .in ha-icon {
  width:var(--myhs-card-icon-size,32px);height:var(--myhs-card-icon-size,32px);
  --mdc-icon-size:var(--myhs-card-icon-size,32px);
}
.grid.lx-reference.lx-overview:not(.lx-popup) ha-card.overview-colored{--k-i:var(--k-c)}
.grid.lx-reference.lx-overview:not(.lx-popup) ha-card:not(.overview-colored){--k-i:var(--primary-text-color)}
.grid.lx-reference.lx-overview:not(.lx-popup) ha-card.overview-photo {
  background:linear-gradient(180deg,rgba(0,0,0,.50),rgba(0,0,0,.78)),var(--myhs-room-photo) center/cover no-repeat,#252525!important;
  --k-i:#fff;color:#fff;text-shadow:0 0 6px #000;
}
.grid.lx-reference.lx-overview:not(.lx-popup) ha-card.overview-photo .in span{color:#fff}
.grid.lx-reference.lx-overview:not(.lx-popup) .in span {
  font-family:"MYHS Loxone Reference","LOXONE Sans",var(--primary-font-family,sans-serif),sans-serif!important;
  font-size:var(--myhs-overview-title-size,18px)!important;font-weight:var(--myhs-overview-title-weight,400)!important;line-height:23px!important;
}
/* Stronger selectors than the generic theme's ha-card.on rule; do not overwrite explicit photo/category overrides. */
.grid.lx-reference:not(.lx-custom-surface) ha-card {
  background:var(--control-surface)!important;box-shadow:var(--control-shadow)!important;
  -webkit-backdrop-filter:var(--control-filter);backdrop-filter:var(--control-filter);border:0!important;border-radius:14px;
}
.grid.lx-reference:not(.lx-custom-surface) ha-card.on {
  --k-i:var(--k-c);background:var(--control-surface)!important;background:color-mix(in srgb,var(--k-c) 22%,var(--control-surface))!important;border:0!important;
}
.grid.lx-reference .in span {
  color:var(--myhs-lx-on-surface,var(--primary-text-color));font-family:inherit;font-weight:400;
  font-size:var(--t-f);line-height:20px;letter-spacing:0;text-align:center;max-height:40px;
  display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;overflow:hidden;
}
.grid.lx-reference .on .in span {color:var(--myhs-lx-on-surface,var(--primary-text-color));}
.grid.lx-reference.eng .in span {line-height:18px;max-height:36px}
.grid.lx-reference.lx-compact {--t-d:row;--t-b:28px;--t-i:24px;--t-g:6px;--t-p:4px 8px}
.grid.lx-reference.lx-compact .in span {line-height:18px;max-height:36px}
.grid.lx-reference .plus {--k-p:var(--myhs-lx-on-surface,var(--primary-text-color));}
.grid.lx-reference .plus::before {top:8px;right:8px;border-radius:8px;background:var(--myhs-dashboard-button-fill,rgba(0,0,0,.05));opacity:1}
.grid.lx-reference .plus:active::before {background:var(--myhs-dashboard-button-pressed,rgba(0,0,0,.12));opacity:1}
.grid.lx-reference .plus:focus-visible {box-shadow:inset 0 0 0 2px var(--k-c);border-radius:8px}
.grid.lx-reference ha-card:has(.plus:not([hidden])) .in {padding-top:calc(12px + 8px)}
/* The selection icon and label remain centered even when the add/remove button is visible. */
/* Only light-detail popups may provide the contrasting selected scene palette. */
/* Thermal mode groups inherit their own compact geometry from the popup wrapper. */
.grid.lx-reference.lx-popup:not(.lx-compact){grid-template-columns:repeat(var(--myhs-popup-mode-columns,var(--k-cols,2)),minmax(0,1fr));--t-h:var(--myhs-popup-mode-height,var(--myhs-popup-scene-height,128px));--t-i:var(--myhs-popup-mode-icon-size,32px);--t-b:var(--myhs-popup-mode-icon-size,36px);--t-p:var(--myhs-popup-mode-padding,12px 8px);--t-g:var(--myhs-popup-mode-gap,10px);}
.grid.lx-reference.lx-popup.eng:not(.lx-compact){--t-h:var(--myhs-popup-mode-height,var(--myhs-popup-narrow-control-height,84px));--t-i:var(--myhs-popup-mode-icon-size,30px);--t-b:30px;}
.grid.lx-reference.lx-popup:not(.lx-custom-surface) ha-card.on {--k-i:var(--myhs-popup-selected-icon,var(--k-c));}
.grid.lx-reference.lx-popup:not(.lx-custom-surface) ha-card.on {background:var(--myhs-popup-selected-surface,color-mix(in srgb,var(--k-c) 22%,var(--control-surface)))!important;}
.grid.lx-reference.lx-popup:not(.lx-custom-surface) ha-card.on .in span {color:var(--myhs-popup-selected-ink,var(--myhs-lx-on-surface,var(--primary-text-color)));}
.grid.lx-reference.lx-popup .in span { font-weight:600; }
.grid.lx-reference.lx-popup:not(.lx-compact) .in span {font-size:var(--myhs-popup-scene-font-size,16px)!important;line-height:21px!important;max-height:42px}
.grid.lx-reference.lx-popup.eng:not(.lx-compact) .in span {font-size:var(--myhs-popup-narrow-control-font-size,15px)!important;line-height:18px!important;max-height:36px}
.grid.lx-reference.lx-popup .in ha-icon,
.grid.lx-reference.lx-overview .in ha-icon { align-self:center;justify-self:center;margin:0!important;transform:none!important; }
.grid.lx-reference.lx-popup .plus svg { display:block;position:absolute;left:50%;top:50%;right:auto;transform:translate(-50%,-50%); }
.grid.lx-reference.lx-popup ha-icon[data-lx-control-icon] {
  background:currentColor;-webkit-mask:var(--lx-control-icon) center/contain no-repeat;mask:var(--lx-control-icon) center/contain no-repeat;
  width:var(--t-i);height:var(--t-i);
}
.grid.lx-reference.lx-popup ha-card:has(.plus:not([hidden])) .in { padding:var(--t-p); }
.grid.lx-reference.lx-popup .plus { width:54px;height:54px; }
.grid.lx-reference.lx-popup .plus::before { top:12px;right:12px;width:32px;height:32px;border-radius:6px;background:var(--myhs-popup-add-fill,rgba(255,255,255,.08)); }
.grid.lx-reference.lx-popup .plus svg { left:auto;top:21px;right:21px;width:14px;height:14px;stroke-width:1.6;transform:none; }
.grid.lx-reference.lx-popup.lx-compact { --t-d:row;--t-b:28px;--t-i:24px;--t-g:6px;--t-p:4px 8px; }
.grid.lx-reference.lx-popup.lx-compact:not(.lx-custom-surface) ha-card { border-radius:12px; }
@container (max-width:120px) {
  .grid.lx-reference.lx-popup .plus { width:40px;height:40px; }
  .grid.lx-reference.lx-popup .plus::before { top:7px;right:7px;width:26px;height:26px; }
  .grid.lx-reference.lx-popup .plus svg { top:14px;right:14px;width:12px;height:12px; }
  .grid.lx-reference .in span {font-size:var(--myhs-control-narrow-font-size,14px);line-height:18px;max-height:36px}
  .grid.lx-reference .plus {width:34px;height:34px}
  .grid.lx-reference .plus::before {top:5px;right:5px;width:20px;height:20px;border-radius:6px}
}
`;

/* ======================================================================= */
/*  Grundkarte: zeichnet die Kacheln, die tiles() liefert                  */
/*  { name, icon, on, gone, hidden, color, tap, hold, plus, minus }        */
/* ======================================================================= */
class TilesBase extends HTMLElement {
  static defaults = {};
  static color = "blue";
  static schema() { return []; }
  static getConfigElement() { const el = document.createElement("control-tiles-editor"); el.card = this; return el; }
  static base() { return { columns: 2, height: 104, haptic: true, color: this.color, ...this.defaults }; }
  static first(hass, ok) { return Object.keys(hass?.states || {}).find((id) => ok(id, hass.states[id])) || ""; }
  getCardSize() { return 2 * Math.ceil((this._tiles?.length || 2) / (this._c?.columns || 2)); }
  getGridOptions() { return { columns: 12, rows: "auto", min_columns: 6 }; }

  setConfig(config) {
    if (!config) throw new Error("Ungültige Konfiguration");
    this._c = { ...this.constructor.base(), ...config };
    this._color = config.color;                // selbst gewählte Farbe
    this._raw = config;
    this._last = this._shape = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" }).innerHTML = `<style>${CSS}</style><div class="grid"></div><ha-card class="empty" style="height:auto;cursor:default" hidden><div class="hint"></div></ha-card>`;
      this._grid = this.shadowRoot.querySelector(".grid");
      this._empty = this.shadowRoot.querySelector(".empty");
    }
    this._grid.style.setProperty("--k-cols", this._c.columns);
    this._grid.classList.toggle("eng", +this._c.columns > 2);
    this._grid.classList.toggle("lx-compact", !!config.height && +config.height <= 72);
    this._grid.classList.toggle("lx-custom-surface", /(?:background(?:-color|-image)?|--k-[a-z]*surface)\s*:/i.test(typeof config.uix?.style === "string" ? config.uix.style : "") ||
      /(?:background(?:-color|-image)?|--k-[a-z]*surface)\s*:/i.test(typeof config.card_mod?.style === "string" ? config.card_mod.style : ""));
    this._syncReference();
    this._update();
  }
  _syncReference() {
    if (!this._grid || !this._c) return;
    const ref = !!(this._raw?.reference_style ?? (getComputedStyle(this).getPropertyValue("--myhs-loxone-reference").trim() === "1"));
    const popup = inRefPopup(this);
    // Navigation-only grids are the room/category overview, not selection buttons.
    const allNavigation = Array.isArray(this._raw.tiles) && this._raw.tiles.length > 0 &&
      this._raw.tiles.every(t => t?.tap_action?.action === "navigate" && !String(t.tap_action.navigation_path || "").startsWith("#"));
    const overview = ref && !popup && (this._raw.reference_layout === "overview" || (this._raw.reference_layout !== "selection" && allNavigation));
    if (this._reference !== ref || this._referencePopup !== popup) this._last = null;
    this._reference = ref; this._referencePopup = popup;
    this._grid.classList.toggle("lx-overview", overview);
    const legacyOverviewHeight = overview && Number(this._raw.height) === 104 && this._raw.reference_layout !== "selection";
    if (this._raw.height && !legacyOverviewHeight) this._grid.style.setProperty("--k-h", `${this._raw.height}px`);
    else this._grid.style.removeProperty("--k-h");
    this._grid.classList.toggle("lx-reference", ref);
    this._grid.classList.toggle("lx-popup", ref && popup);
    if (ref) REF_FONTS();
  }
  connectedCallback() {
    this._syncReference();
    this._themeObserver?.disconnect();
    this._themeObserver = new MutationObserver(() => {
      if (!this._themeFrame) this._themeFrame = requestAnimationFrame(() => { this._themeFrame = 0; if (this.isConnected) { this._syncReference(); this._update(); } });
    });
    for (let n = this; n; n = n.assignedSlot || n.parentNode || n.host) if (n.nodeType === 1)
      this._themeObserver.observe(n, { attributes: true, attributeFilter: ["style", "class"] });
  }
  disconnectedCallback() { this._themeObserver?.disconnect(); cancelAnimationFrame(this._themeFrame); this._themeFrame = 0; }
  set hass(hass) { this._hass = hass; this._syncReference(); this._update(); }
  get hass() { return this._hass; }

  watched() { return [this._c.entity]; }
  tiles() { return []; }
  hint() { return "Bitte im Editor Kacheln hinzufügen"; }

  st(id) { return id ? this._hass.states[id] : undefined; }
  is(id) { return this.st(id)?.state; }
  attr(id, a) { return this.st(id)?.attributes[a]; }
  nameOf(id) { return this.attr(id, "friendly_name") || id; }
  call(service, id, data = {}) {
    return Promise.resolve(this._hass.callService(...service.split("."), data, id ? { entity_id: id } : undefined))
      .catch((e) => { this.haptic("failure"); console.warn(`MYHS Control Card: ${service} fehlgeschlagen`, e); });
  }
  haptic(type) {
    if (!this._c.haptic) return;
    const ev = new Event("haptic", { bubbles: true, composed: true });
    ev.detail = type;
    window.dispatchEvent(ev);
  }
  _update() {
    if (!this._hass || !this._c) return;
    const seen = this.watched().map((id) => this.st(id));
    if (this._last?.length === seen.length && seen.every((x, i) => x === this._last[i])) return;   // nur bei Änderungen zeichnen
    this._last = seen;
    const defs = (this._defs = this.tiles());
    if (defs.length !== this._tiles?.length) {
      this._tiles = defs.map((_, i) => this._make(i));
      this._grid.replaceChildren(...this._tiles.map((t) => t.card));
    }
    this._empty.hidden = defs.length > 0;
    if (!defs.length) this._empty.firstChild.textContent = this.hint();
    defs.forEach((d, i) => {
      const { card, icon, text, plus } = this._tiles[i], color = COLORS[d.color] ? d.color : COLORS[this._c.color] ? this._c.color : this.constructor.color;
      card.style.setProperty("--k-rgb", `var(--custom_rgb_${color},${COLORS[color][1]})`);
      card.style.setProperty("--k-c", color === "white" ? "var(--custom_white,var(--primary-text-color,#fff))" : `var(--custom_${color}, rgb(${COLORS[color][1]}))`);
      card.classList.toggle("overview-colored", !!d.color);
      const photo=typeof d.background_image==="string"&&d.show_background===true?d.background_image.trim():"";
      const photoValid=/^(?:\/(?!\/)|https?:\/\/)/i.test(photo)&&!/[\u0000-\u001f]/.test(photo);
      card.classList.toggle("overview-photo",photoValid);
      if(photoValid)card.style.setProperty("--myhs-room-photo","url("+JSON.stringify(photo)+")");
      else card.style.removeProperty("--myhs-room-photo");
      const symbol=d.icon==="local:lightbulb-3"&&d.on?"mdi:lightbulb-on":d.icon;
      if (icon.icon !== symbol) icon.icon = symbol;
      if(d.defaultRadio)controlDefaultIcon("mdi:radio",extra=>{if(icon.icon===d.icon)icon.icon=extra;});
      refBulb(icon,symbol,this._reference && this._referencePopup);
      if (text.textContent !== d.name) text.textContent = d.name;
      card.hidden = !!d.hidden;
      card.classList.toggle("on", !!d.on);
      card.classList.toggle("gone", !!d.gone);
      card.setAttribute("aria-label", d.name);
      card.setAttribute("aria-pressed", String(!!d.on));
      plus.hidden = !!d.gone || !(d.plus || d.minus);
      plus.classList.toggle("minus", !d.plus && !!d.minus);
      plus.setAttribute("aria-label", d.plus ? `${d.name} dazunehmen` : `${d.name} herausnehmen`);
    });
  }
  _make(i) {
    const card = document.createElement("ha-card");
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `<ha-ripple></ha-ripple><div class="in"><ha-icon></ha-icon><span></span></div>
      <button class="plus" type="button" hidden><svg viewBox="0 0 14 14"><path class="v" d="M7 1v12"/><path d="M1 7h12"/></svg></button>`;
    const plus = card.querySelector(".plus"), run = (f, h) => { const d = this._defs[i]; if (!d || d.gone || !f(d)) return; this.haptic(h); f(d)(); };
    let timer, held = false, x = 0, y = 0;
    const stop = () => { clearTimeout(timer); timer = undefined; };
    card.addEventListener("pointerdown", (ev) => {
      held = false; x = ev.clientX; y = ev.clientY; stop();
      if (ev.button === 0 && this._defs[i]?.hold) timer = setTimeout(() => { held = true; run((d) => d.hold, "medium"); }, 500);
    });
    card.addEventListener("pointermove", (ev) => { if (timer && Math.hypot(ev.clientX - x, ev.clientY - y) > 10) stop(); });
    for (const t of ["pointerup", "pointercancel", "pointerleave"]) card.addEventListener(t, stop);
    card.addEventListener("contextmenu", (ev) => { if (this._defs[i]?.hold) ev.preventDefault(); });
    card.addEventListener("focusin", () => card.classList.toggle("keys", byKeyboard));
    card.addEventListener("click", () => { if (held) { held = false; return; } run((d) => d.tap, "light"); });
    card.addEventListener("keydown", (ev) => { if (ev.target === card && (ev.key === "Enter" || ev.key === " ")) { ev.preventDefault(); run((d) => d.tap, "light"); } });
    plus.addEventListener("click", (ev) => { ev.stopPropagation(); run((d) => d.plus || d.minus, "light"); });
    for (const t of ["pointerdown", "touchstart", "mousedown"]) plus.addEventListener(t, (ev) => ev.stopPropagation(), { passive: true });
    return { card, plus, icon: card.querySelector("ha-icon"), text: card.querySelector("span") };
  }
}

/* Listenfeld im Editor */
const rows = (name, label_field, description_field, fields) => ({ name, selector: { object: { multiple: true, label_field, description_field, fields } } });
const NAME = { name: { label: "Name", selector: { text: {} } }, icon: { label: "Symbol", selector: { icon: {} } } };

/* ======================================================================= */
/*  Licht                                                                  */
/* ======================================================================= */
/* Jeder Raum merkt sich über die Zeitstempel, welche Stimmung dort zuletzt gestartet wurde. Eine Kachel leuchtet, solange sie noch in
   mindestens einem eingeschalteten Raum gilt; dadurch können mehrere leuchten. Ein Schalter (Adaptive Lighting oder eine Gruppe davon)
   wird zur Kachel „Adaptiv“: sichtbar, solange er an ist, und sie leuchtet, wo die Lampen nicht übersteuert sind (manual_control). */
const MOOD_SLACK = 10000;                    // Lampen melden „an“ erst kurz nach dem Start der Stimmung
class TilesLicht extends TilesBase {
  static color = "yellow";
  static getStubConfig(hass) {
    return { entity: this.first(hass, (id, s) => domainOf(id) === "light" && Array.isArray(s.attributes.entity_id)),
      scenes: Object.keys(hass?.states || {}).filter((id) => domainOf(id) === "scene").slice(0, 2).map((entity) => ({ entity })) };
  }
  static schema() {
    return [{ name: "entity", selector: { entity: { domain: "light" } } },
      rows("scenes", "name", "entity", {
        entity: { label: "Szene, Skript oder Schalter (Adaptive Lighting)", required: true, selector: { entity: { domain: ["scene", "script", "switch", "input_boolean"] } } }, ...NAME,
        rooms: { label: "Räume (Lichter), leer = ganzer Bereich", selector: { entity: { domain: "light", multiple: true } } },
        always: { label: "Schalter: Kachel auch zeigen, wenn er aus ist", selector: { boolean: {} } } })];
  }
  get _list() { return list(this._c.scenes).filter((m) => m?.entity); }
  watched() {
    const rooms = this._allRooms();
    return [this._c.entity, ...rooms, ...rooms.flatMap((r) => this._lamps(r)), ...this._list.flatMap((m) => [m.entity, ...(this._isAuto(m) ? this._als(m) : [])])];
  }
  tiles() {
    const now = this._now(), active = new Set([...now.values()].map((m) => m.entity));
    return this._list.map((m) => {
      const st = this.st(m.entity), gone = !st || st.state === "unavailable", on = active.has(m.entity), mine = this._rooms(m);
      return { name: m.name || this.nameOf(m.entity), icon: m.icon || st?.attributes.icon || controlDefaultIcon(this._isAuto(m) ? "mdi:weather-sunset-up" : on ? "mdi:lightbulb-on" : "mdi:lightbulb-on-outline"), on, gone,
        hidden: this._isAuto(m) && !m.always && st?.state === "off", tap: () => this._start(m, false),
        /* Plus nur, wenn nach dem Dazumischen noch eine andere Stimmung übrig bleibt */
        plus: !on && [...now.keys()].some((r) => !mine.includes(r)) && (() => this._start(m, true)) };
    });
  }

  /* Alle Räume der Karte und ihre Lampen; Lampen außerhalb des Bereichs (entity) bleiben unberührt */
  _lamps(room) {
    const of = (id) => { const m = this.st(id)?.attributes.entity_id; return Array.isArray(m) ? m : [id]; };
    const zone = this._c.entity && this.st(this._c.entity)?.attributes.entity_id;
    return Array.isArray(zone) && room !== this._c.entity ? of(room).filter((id) => zone.includes(id)) : of(room);
  }
  _allRooms() {
    const all = [...new Set(this._list.flatMap((m) => m.rooms || []))];
    return all.length ? all : [this._c.entity].filter(Boolean);
  }
  _rooms(m) { return m.rooms?.length ? [].concat(m.rooms) : this._allRooms(); }
  _started(m) {
    const st = this.st(m.entity);
    if (this._isAuto(m)) return st?.state === "on" && !this._als(m).length ? Date.parse(st.last_changed) || 0 : 0;   // einfacher Schalter: zählt wie eine Stimmung ab dem Einschalten
    return Date.parse(domainOf(m.entity) === "script" ? st?.attributes.last_triggered : st?.state) || 0;
  }
  _isAuto(m) { return ["switch", "input_boolean"].includes(domainOf(m.entity)); }
  /* Hauptschalter von Adaptive Lighting (nicht Schlafmodus/Farbe/Helligkeit); ausgeschaltet fehlt manual_control, dann zählt die Integration */
  _isAL(id) {
    const st = this.st(id);
    if (!st) return false;
    return "manual_control" in st.attributes || (this._hass.entities?.[id]?.platform === "adaptive_lighting" && !/(sleep_mode|adapt_color|adapt_brightness)/.test(id));
  }
  /* Adaptive-Lighting-Schalter hinter einem Eintrag: er selbst oder die Mitglieder einer Schaltergruppe */
  _als(m) {
    const ids = this.st(m.entity)?.attributes.entity_id;
    return (Array.isArray(ids) ? ids : [m.entity]).filter((id) => this._isAL(id));
  }
  /* Schalter für diesen Raum: bei einer Gruppe nach dem Namen (light.kuche → switch.…_kuche) */
  _alFor(m, room) {
    const all = this._als(m);
    return all.length === 1 ? all[0] : all.find((id) => id.endsWith(`_${room.split(".")[1]}`));
  }
  _autos() { return this._list.filter((m) => this._isAuto(m) && this._als(m).length); }
  /* Raum → dort geltende Stimmung (undefined: aus oder von Hand eingeschaltet) */
  _now() {
    const now = new Map();
    for (const room of this._allRooms()) {
      const on = this._lamps(room).map((id) => this.st(id)).filter((x) => x?.state === "on");
      if (!on.length) continue;
      const since = Math.min(...on.map((x) => Date.parse(x.last_changed)));
      const best = this._list.filter((m) => this._rooms(m).includes(room)).sort((a, b) => this._started(b) - this._started(a))[0];
      const mood = best && this._started(best) >= since - MOOD_SLACK ? best : undefined;
      const auto = this._autos().filter((m) => this._rooms(m).includes(room)).find((m) => {
        const al = this.st(this._alFor(m, room));
        if (al?.state !== "on") return false;
        const manual = [].concat(al.attributes.manual_control || []).flatMap((id) => [id, ...[].concat(this.st(id)?.attributes.entity_id || [])]);   // Hue-Gruppen zählen für ihre Lampen
        const free = on.filter((x) => !manual.includes(x.entity_id));
        return free.length > 0 && (free.length === on.length || !mood);
      });
      if (auto || mood) now.set(room, auto || mood);
    }
    return now;
  }
  async _start(m, add) {
    if (!this.st(m.entity) || this.st(m.entity).state === "unavailable") return;
    const send = (service, data, target) => Promise.resolve(this._hass.callService(...service.split("."), data, target)).catch(() => {});
    const call = (service, id) => send(service, {}, { entity_id: id });
    if (this._isAuto(m)) return this._startAuto(m, send, call);
    if (!add) {                              // nur diese Stimmung: Lampen der übrigen Räume aus
      const mine = this._rooms(m), keep = mine.flatMap((r) => this._lamps(r));
      const off = [...new Set(this._allRooms().filter((r) => !mine.includes(r)).flatMap((r) => this._lamps(r)))]
        .filter((id) => !keep.includes(id) && this.st(id)?.state === "on");
      if (off.length) call("light.turn_off", off);
    }
    /* Adaptive Lighting für diese Lampen anhalten, sonst überschreibt es die Stimmung wieder */
    const als = new Set(this._autos().flatMap((a) => this._rooms(m).map((room) => this._alFor(a, room))).filter((id) => this.st(id)?.state === "on"));
    await Promise.all([...als].map((id) => send("adaptive_lighting.set_manual_control", { entity_id: id, manual_control: true })));
    call(`${domainOf(m.entity)}.turn_on`, m.entity);
  }
  /* „Adaptiv“: eingeschaltete Lampen zurück an Adaptive Lighting geben; ist alles aus, alle einschalten */
  async _startAuto(m, send, call) {
    const st = this.st(m.entity), d = domainOf(m.entity), rooms = this._rooms(m), lamps = [...new Set(rooms.flatMap((r) => this._lamps(r)))];
    const dark = !lamps.some((id) => this.st(id)?.state === "on");
    if (!this._als(m).length) {                                                    // einfacher Schalter: neu anstoßen
      if (st.state === "on") await call(`${d}.turn_off`, m.entity);
      await call(`${d}.turn_on`, m.entity);
    } else {
      if (st.state !== "on") await call(`${d}.turn_on`, m.entity);
      const als = [...new Set(rooms.map((room) => this._alFor(m, room)).filter(Boolean))];
      const off = als.filter((id) => st.state === "on" && this.st(id).state !== "on");
      if (off.length) await call("switch.turn_on", off);
      await Promise.all(als.map((id) => send("adaptive_lighting.set_manual_control", { entity_id: id, manual_control: false })));
    }
    if (dark) call("light.turn_on", lamps);
  }
}

/* ======================================================================= */
/*  Klima und Heizung                                                      */
/* ======================================================================= */
const MODE_ICONS = { aus: "mdi:power-off", off: "mdi:power-off", komfort: "mdi:sofa-outline", eco: "mdi:leaf", nacht: "mdi:weather-night", essen: "mdi:silverware-fork-knife",
  fernsehen: "mdi:television", reinigen: "mdi:creation", heat: "mdi:fire", heizen: "mdi:fire", cool: "mdi:snowflake", kuhlen: "mdi:snowflake", fan_only: "mdi:fan", luften: "mdi:fan",
  dry: "mdi:water-percent", entfeuchten: "mdi:water-percent", auto: "mdi:autorenew", heat_cool: "mdi:autorenew", comfort: "mdi:sofa-outline", boost: "mdi:rocket-launch", away: "mdi:home-export-outline" };
const isOff = (m) => ["aus", "off"].includes(slug(m));
class TilesKlima extends TilesBase {
  static color = "orange";
  /* climate.klima_wohnbereich → input_select.klima_modus_wohnbereich */
  static modeEntity(hass, entity) {
    const [first, ...rest] = (entity?.split(".")[1] || "").split("_");
    return [`input_select.${first}_modus_${rest.join("_")}`, `input_select.${first}_${rest.join("_")}_modus`].find((x) => hass?.states[x]);
  }
  static getStubConfig(hass) { return { entity: this.first(hass, (id) => domainOf(id) === "climate") }; }
  static schema(c, hass) {
    const sel = hass?.states[c.mode_entity || this.modeEntity(hass, c.entity)], a = hass?.states[c.entity]?.attributes || {};
    const options = [...(sel ? sel.attributes.options || [] : [...(a.hvac_modes || []), ...(a.preset_modes || [])])];
    return [{ name: "entity", required: true, selector: { entity: { domain: "climate" } } },
      { name: "mode_entity", selector: { entity: { domain: ["input_select", "select"] } } },
      rows("modes", "name", "mode", { mode: { label: "Modus", required: true, selector: { select: { mode: "dropdown", custom_value: true, options } } }, ...NAME,
        script: { label: "Skript (leer = automatisch)", selector: { entity: { domain: "script" } } } })];
  }
  get _sel() { return this._c.mode_entity || TilesKlima.modeEntity(this._hass, this._c.entity); }
  watched() { return [this._c.entity, this._sel]; }
  hint() { return "Bitte im Editor ein Klimagerät oder eine Heizung auswählen"; }
  tiles() {
    const c = this._c, st = this.st(c.entity), sel = this.st(this._sel);
    if (!st) return [];
    const own = list(c.modes).filter((m) => m?.mode), hvac = st.attributes.hvac_modes || [], presets = (st.attributes.preset_modes || []).filter((p) => p !== "none");
    const modes = own.length ? own : (sel ? sel.attributes.options || [] : [...(presets.length ? presets : hvac.filter((m) => m !== "off")), ...(hvac.includes("off") ? ["off"] : [])]).map((mode) => ({ mode }));
    const off = st.state === "off" || (sel && isOff(sel.state));
    const color = this._color || { cool: "blue", fan_only: "light_green" }[st.state];                   // kühlt blau, lüftet hellgrün, sonst orange
    return modes.map(({ mode, name, icon, script }) => {
      const preset = !sel && presets.includes(mode), none = isOff(mode);
      return { name: name || (sel ? mode : none ? "Aus" : preset ? this._hass.formatEntityAttributeValue?.(st, "preset_mode", mode) : this._hass.formatEntityState?.(st, mode)) || mode,
        color, icon: icon || controlDefaultIcon(MODE_ICONS[slug(mode)] || "mdi:thermostat"), gone: GONE.includes(st.state),
        on: none ? off : !off && (sel ? sel.state === mode : preset ? st.attributes.preset_mode === mode : st.state === mode),
        tap: () => this._run(mode, script, sel, preset, none) };
    });
  }
  /* Reihenfolge wie bei den Kachel-Karten: eigenes Skript, script.<gerät>_<modus>, dann Auswahlfeld bzw. Gerät */
  _run(mode, script, sel, preset, none) {
    const id = this._c.entity, guess = `script.${id.split(".")[1]}_${slug(mode)}`, own = script || (this.st(guess) ? guess : "");
    if (own) return this.call(own, id);                                                                // wie bisher: Skript bekommt das Gerät als entity_id
    if (none) return this.call("climate.turn_off", id);
    if (sel) return this.call(`${domainOf(this._sel)}.select_option`, this._sel, { option: mode });
    return preset ? this.call("climate.set_preset_mode", id, { preset_mode: mode }) : this.call("climate.set_hvac_mode", id, { hvac_mode: mode });
  }
}

/* ======================================================================= */
/*  Audio: Räume zusammenschalten                                          */
/* ======================================================================= */
const GROUPING = 524288;                     // MediaPlayerEntityFeature.GROUPING
class TilesAudio extends TilesBase {
  static color = "cyan";
  static getStubConfig(hass) {
    return { rooms: Object.keys(hass?.states || {}).filter((id) => domainOf(id) === "media_player" && hass.states[id].attributes.supported_features & GROUPING).slice(0, 4).map((entity) => ({ entity })) };
  }
  static schema() { return [rows("rooms", "name", "entity", { entity: { label: "Lautsprecher", required: true, selector: { entity: { domain: "media_player" } } }, ...NAME })]; }
  get _rooms() { return list(this._c.rooms).filter((r) => r?.entity); }
  watched() { return this._rooms.map((r) => r.entity); }
  _group(id) { const g = this.attr(id, "group_members"); return Array.isArray(g) && g.length ? g : [id]; }
  _can(id) { return !!(this.attr(id, "supported_features") & GROUPING); }
  tiles() {
    const ids = this._rooms.map((r) => r.entity), live = ids.filter((id) => this.is(id) === "playing");
    const lead = live.map((id) => this._group(id)[0]).find((id) => this._can(id));                    // hier läuft Musik, der man beitreten kann
    return this._rooms.map((r) => {
      const id = r.entity, st = this.st(id), on = st?.state === "playing", mates = this._group(id).filter((x) => x !== id);
      return { name: r.name || this.nameOf(id), icon: r.icon || st?.attributes.icon || controlDefaultIcon("mdi:speaker"), on, gone: !st || GONE.includes(st.state),
        tap: () => this._solo(id, live, lead),
        plus: !on && lead && this._can(id) && (() => this.call("media_player.join", lead, { group_members: [id] })),
        minus: on && mates.length > 0 && this._can(id) && (() => this.call("media_player.unjoin", id)) };
    });
  }
  /* Tipp: Musik nur in diesem Raum; läuft sie schon nur hier, Pause */
  async _solo(id, live, lead) {
    const others = live.filter((x) => x !== id), on = live.includes(id);
    if (!others.length && on) return this.call("media_player.media_pause", id);
    if (!others.length) return this.call("media_player.media_play", id);
    let mates = others.filter((x) => this._group(x).includes(id));
    if (!on) {
      if (lead && this._can(id)) {           // Musik mitnehmen: erst beitreten, dann die anderen herauslösen
        await this.call("media_player.join", lead, { group_members: [id] });
        mates = others.filter((x) => this._group(lead).includes(x));
      } else { this.call("media_player.media_play", id); }
    }
    for (const x of mates) await this.call("media_player.unjoin", x);
    const rest = others.filter((x) => !mates.includes(x));
    if (rest.length) this.call("media_player.media_pause", rest);
  }
}

/* ======================================================================= */
/*  Sender und Quellen                                                     */
/* ======================================================================= */
class TilesQuellen extends TilesBase {
  static color = "cyan";
  static getStubConfig(hass) { return { entity: this.first(hass, (id, s) => domainOf(id) === "media_player" && s.attributes.source_list?.length) }; }
  static schema(c, hass) {
    const options = [...(hass?.states[c.entity]?.attributes.source_list || [])];
    return [{ name: "entity", required: true, selector: { entity: { domain: "media_player" } } },
      rows("sources", "name", "source", { source: { label: "Sender oder Quelle", required: true, selector: { select: { mode: "dropdown", custom_value: true, options } } }, ...NAME })];
  }
  hint() { return "Bitte im Editor ein Gerät und Quellen auswählen"; }
  tiles() {
    const st = this.st(this._c.entity), own = list(this._c.sources).map((s) => (typeof s === "string" ? { source: s } : s)).filter((s) => s?.source);
    const all = own.length ? own : (st?.attributes.source_list || []).slice(0, 6).map((source) => ({ source }));
    const live = st && !["off", "standby", "idle", "paused", ...GONE].includes(st.state), a = st?.attributes || {};
    const now = live ? [a.source, a.media_channel, a.media_title].filter(Boolean).map(slug) : [];
    /* genau eine Kachel: erst die gemeldete Quelle, dann Sendername, dann Titel */
    const hit = now.map((n) => all.find((s) => [s.source, s.name].some((x) => x && slug(x) === n))).find(Boolean);
    return all.map((s) => ({ name: s.name || s.source, icon: s.icon || controlDefaultIcon("mdi:radio"), defaultRadio:!s.icon, on: s === hit, gone: !st || st.state === "unavailable",
      tap: () => this.call("media_player.select_source", this._c.entity, { source: s.source }) }));
  }
}

/* ======================================================================= */
/*  Beschattung                                                            */
/* ======================================================================= */
class TilesBeschattung extends TilesBase {
  static color = "purple";
  static getStubConfig(hass) { return { entity: this.first(hass, (id) => domainOf(id) === "cover") }; }
  static schema() {
    return [{ name: "entity", required: true, selector: { entity: { domain: "cover" } } },
      rows("positions", "name", "position", { ...NAME, position: { label: "Position in % (0 = zu, 100 = offen)", required: true, selector: { number: { min: 0, max: 100, step: 1, mode: "box" } } } })];
  }
  hint() { return "Bitte im Editor eine Beschattung auswählen"; }
  tiles() {
    const st = this.st(this._c.entity);
    if (!st) return [];
    const now = st.attributes.current_position ?? (st.state === "closed" ? 0 : st.state === "open" ? 100 : undefined), can = !!(st.attributes.supported_features & 4);
    const own = list(this._c.positions).filter((p) => p && Number.isFinite(+p.position));
    const all = own.length ? own : [{ name: "Offen", position: 100, icon: controlDefaultIcon("mdi:window-shutter-open") }, ...(can ? [{ name: "Halb", position: 50, icon: controlDefaultIcon("mdi:window-shutter-settings") }] : []), { name: "Zu", position: 0, icon: controlDefaultIcon("mdi:window-shutter") }];
    const moving = ["opening", "closing"].includes(st.state), id = this._c.entity;
    const gap = (p) => Math.abs(+p.position - now), best = moving || now === undefined ? undefined : [...all].sort((a, b) => gap(a) - gap(b))[0];
    return all.map((p) => ({ name: p.name || `${p.position} %`, icon: p.icon || controlDefaultIcon("mdi:window-shutter"), gone: GONE.includes(st.state), on: p === best && gap(p) <= 3,
      tap: () => (moving ? this.call("cover.stop_cover", id)                                           // Tipp während der Fahrt stoppt
        : +p.position === 100 ? this.call("cover.open_cover", id) : +p.position === 0 ? this.call("cover.close_cover", id)
          : this.call("cover.set_cover_position", id, { position: +p.position })) }));
  }
}

/* ======================================================================= */
/*  Frei belegbar                                                          */
/* ======================================================================= */
class TilesFrei extends TilesBase {
  static color = "blue";
  static getStubConfig(hass) { return { tiles: Object.keys(hass?.states || {}).filter((id) => ["switch", "input_boolean"].includes(domainOf(id))).slice(0, 2).map((entity) => ({ entity })) }; }
  static schema(c={}) {
    return [rows("tiles", "name", "entity", { entity: { label: "Entität", required: true, selector: { entity: {} } }, ...NAME,
      option: { label: "Option (nur bei Auswahlfeldern)", selector: { text: {} } },
      state: { label: "Leuchtet bei diesem Zustand (leer = automatisch)", selector: { text: {} } },
      active_when: {label:"Aktiv-Bedingungen (alle müssen zutreffen)",selector:{object:{multiple:true,label_field:"entity",description_field:"attribute",fields:{
        entity:{label:"Entität (leer = Kachel)",selector:{entity:{}}},attribute:{label:"Attribut (optional)",selector:{text:{}}},state:{label:"Zustand",selector:{select:{multiple:true,custom_value:true,options:[]}}},not:{label:"Nicht diese Zustände",selector:{select:{multiple:true,custom_value:true,options:[]}}},above:{label:"Ab",selector:{number:{mode:"box",step:"any"}}},below:{label:"Bis",selector:{number:{mode:"box",step:"any"}}},missing:{label:"Fehlender Wert zählt als aktiv",selector:{boolean:{}}}
      }}}},
      color: { label: "Farbe", selector: { select: { mode: "dropdown", options: COLOR_OPTIONS } } },
      ...(c?.reference_layout==="overview"?{
        show_background:{label:"Raumbild anzeigen",selector:{boolean:{}}},
        background_image:{label:"Raumbild (Pfad /local/… oder Bild-URL)",selector:{text:{}}}
      }:{}),
      tap_action: { label: "Beim Antippen (leer = automatisch)", selector: { ui_action: {} } },
      hold_action: { label: "Beim Gedrückthalten", selector: { ui_action: {} } } })];
  }
  get _list() { return list(this._c.tiles).filter((t) => t?.entity); }
  watched() { return this._list.flatMap((t) => [t.entity, ...list(t.active_when).map((w) => w?.entity)]).filter(Boolean); }
  /* Bedingung { entity, attribute, state, not }: ohne entity zählt die Entität der Kachel. Groß/Klein und Satzzeichen sind egal,
     * am Anfang und Ende heißt „kommt darin vor“; missing: true = Attribut darf fehlen */
  _hit(w, own) {
    const st = this.st(w?.entity || own);
    if (!st) return false;
    const v = w.attribute ? st.attributes[w.attribute] : st.state;
    if (v === undefined || v === null || v === "") return !!w.missing;
    const flat = (x) => slug(x).replace(/_/g, ""), is = (x) => (/^\*.*\*$/.test(x) ? flat(v).includes(flat(x)) : flat(v) === flat(x));
    return (w.state === undefined || list(w.state).some((x) => is(String(x)))) && !list(w.not).some((x) => is(String(x)))
      && (w.above === undefined || +v >= +w.above) && (w.below === undefined || +v <= +w.below);
  }
  tiles() {
    const act = (t, which) => fire(this, "hass-action", { config: { entity: t.entity, [`${which}_action`]: t[`${which}_action`] }, action: which });
    return this._list.map((t) => {
      const st = this.st(t.entity), s = st?.state, d = domainOf(t.entity), want = list(t.state).flatMap((x) => String(x).split(",")).map((x) => x.trim()).filter(Boolean);
      const on = Array.isArray(t.active_when) ? t.active_when.length > 0 && t.active_when.every((w) => this._hit(w, t.entity)) : want.length ? want.includes(s) : t.option ? s === String(t.option)
        : !["scene", "button", "input_button"].includes(d) && !["off", "closed", "locked", "disarmed", "standby", "idle", "paused", "not_home", ...GONE].includes(s);
      return { name: t.name || t.option || this.nameOf(t.entity), icon: t.icon || st?.attributes.icon || controlDefaultIcon(controlDomainIcon[d]||"mdi:gesture-tap-button"), on: !!st && on, color: t.color,
        show_background:t.show_background,background_image:t.background_image,
        gone: !st || s === "unavailable", tap: () => (t.tap_action ? act(t, "tap") : this._auto(t, d)),
        hold: t.hold_action && t.hold_action.action !== "none" ? () => act(t, "hold") : undefined };
    });
  }
  _auto(t, d) {
    if (t.option) return this.call(`${d}.select_option`, t.entity, { option: String(t.option) });
    if (["scene", "script"].includes(d)) return this.call(`${d}.turn_on`, t.entity);
    if (["button", "input_button"].includes(d)) return this.call(`${d}.press`, t.entity);
    if (["switch", "input_boolean", "light", "fan", "automation", "cover", "siren", "humidifier"].includes(d)) return this.call(`${d}.toggle`, t.entity);
    return fire(this, "hass-more-info", { entityId: t.entity });                                       // Schloss, Alarm, Sensoren: nie ungefragt schalten
  }
}

/* ======================================================================= */
/*  Visueller Editor                                                       */
/* ======================================================================= */
const COLOR_OPTIONS = Object.entries(COLORS).map(([value, [label]]) => ({ value, label }));
const LABELS = { entity: "Entität", scenes: "Stimmungen", modes: "Modi", mode_entity: "Modus-Auswahl (input_select)", rooms: "Räume", sources: "Sender und Quellen", positions: "Positionen", tiles: "Kacheln",
  columns: "Kacheln pro Reihe", height: "Höhe der Kacheln", color: "Farbe", reference_style: "Referenzdesign (leer = Theme folgen)", reference_layout: "Referenzlayout (leer = automatisch)", haptic: "Haptisches Feedback" };
const HELP = {
  height: "Leer = automatische Höhe des Designs. Alte 104-px-Werte im Raum-/Gewerke-Layout gelten weiterhin als automatisch.",
  scenes: "Tipp startet nur diese Stimmung und schaltet die übrigen Räume aus. Das Plus erscheint, wenn in einem anderen Raum schon eine Stimmung läuft.",
  modes: "Leer lassen = alle Modi automatisch.", mode_entity: "Leer lassen = wird automatisch gesucht, sonst die Modi des Geräts.",
  rooms: "Tipp = Musik nur in diesem Raum. Plus nimmt den Raum dazu, Minus nimmt ihn heraus (z. B. Sonos).",
  sources: "Leer lassen = die ersten sechs Quellen des Geräts.", positions: "Leer lassen = Offen, Halb und Zu.",
};
let formReady;                               // ha-form lädt Home Assistant erst bei Bedarf
const loadForm = () => (formReady ??= (async () => {
  if (customElements.get("ha-form")) return;
  const card = await (await window.loadCardHelpers()).createCardElement({ type: "button", entity: "sun.sun" });
  await card.constructor.getConfigElement?.();
  await customElements.whenDefined("ha-form");
})().catch((e) => { formReady = undefined; console.error("MYHS Control Card: Editor konnte nicht geladen werden", e); }));

class TilesEditor extends HTMLElement {
  setConfig(config) { this._config = config; this._render(); }
  set hass(h) { this._hass = h; this._render(); }
  connectedCallback() { this._render(); }
  _reference() {
    if(this._config.reference_style != null) return !!this._config.reference_style;
    const marker=getComputedStyle(this).getPropertyValue("--myhs-loxone-reference").trim();
    if(marker) return marker==="1";
    const themes=this._hass?.themes, theme=themes?.themes?.[themes.theme];
    return String(theme?.modes?.[themes.darkMode?"dark":"light"]?.["myhs-loxone-reference"] ?? theme?.["myhs-loxone-reference"] ?? "")==="1";
  }
  _data() {
    const base = this.card.base(), data = {...base,...this._config};
    delete data.design_mode;
    if (this._reference() && !("height" in this._config)) delete data.height;
    return data;
  }
  schema() {
    const ref = this._reference();
    return [...this.card.schema(this._config, this._hass),
      {type:"expandable",name:"",flatten:true,title:"Bedienung",icon:"mdi:gesture-tap",schema:[{name:"haptic",selector:{boolean:{}}}]},
      { type: "expandable", name: "", flatten: true, title: "Aussehen", icon: "mdi:palette", schema: [
      { name: "color", selector: { select: { mode: "dropdown", options: COLOR_OPTIONS } } },
      ...(ref && (this.card === TilesFrei || this.card.prototype instanceof TilesFrei) ? [{ name: "reference_layout", selector: { select: { options: [{value:"overview",label:"Räume / Gewerke"},{value:"selection",label:"Auswahlkacheln"}] } } }] : []),
      { type: "grid", name: "", schema: [{ name: "columns", selector: { number: { min: 1, max: 4, step: 1, mode: "box" } } },
        { name: "height", selector: { number: { min: 42, max: 220, step: 1, mode: "box", unit_of_measurement: "px" } } }] }] }];

  }
  async _render() {
    if (!this.isConnected || !this._config || !this._hass || !this.card) return;
    if (!this._form) {
      await loadForm();
      if (!this._form) {
        this._form = document.createElement("ha-form");
        this._form.computeLabel = (s) => LABELS[s.name] ?? s.title ?? s.name;
        this._form.computeHelper = (s) => HELP[s.name];
        this._form.addEventListener("value-changed", (ev) => { ev.stopPropagation(); this.changed(ev.detail.value); });
        this.append(this._form);
      }
    }
    const schema = this.schema(), sig = JSON.stringify(schema);
    if (sig !== this._sig) { this._sig = sig; this._form.schema = schema; }
    this._form.hass = this._hass;
    this._form.data = this._data();
  }
  /* Nur speichern, was vom Standard abweicht */
  changed(value) {
    const base = this.card.base(), out = {}, shown=this._data(), ref=this._reference();
    value = {...value};
    delete value.design_mode;
    if("reference_style" in this._config)value.reference_style=this._config.reference_style;
    else delete value.reference_style;
    const visible=new Set();
    const collect=fields=>fields.forEach(f=>{if(f.name)visible.add(f.name);if(f.schema)collect(f.schema);}); collect(this.schema());
    for(const [k,v] of Object.entries(this._config)) if(k!=="reference_style"&&k!=="design_mode"&&!visible.has(k))value[k]=v;
    for (const [k, v] of Object.entries(value)) {
      if (!visible.has(k) && k in this._config && k!=="reference_style") {out[k]=this._config[k];continue;}
      if (v === undefined || v === null || v === "") continue;
      if (k!=="reference_style" && JSON.stringify(v)===JSON.stringify(shown[k])) {if(k in this._config)out[k]=this._config[k];continue;}
      if (!ref && k in base && v === base[k]) continue;
      out[k] = v;
    }
    if (JSON.stringify(out) === JSON.stringify(this._config)) return;
    this._config = out;
    this._render();
    fire(this, "config-changed", { config: out });
  }
}

/* ---------- Anmelden ---------- */
/* ======================================================================= */
/*  Vorschaubilder in der Kartenauswahl                                    */
/* ======================================================================= */
/* Nur in „Karte hinzufügen“ zeichnet die Karte Beispieldaten statt eines zufälligen Geräts. Im Dashboard und beim Bearbeiten gilt immer das echte Gerät. */
const inPicker = (el) => {
  for (let host = el.getRootNode()?.host, n = 0; host && n < 4; host = host.getRootNode()?.host, n++) if (host.localName === "hui-card-picker") return true;
  return false;
};
const AGO = (min) => new Date(Date.now() - min * 60000).toISOString();
const demoState = (id, state, attributes = {}, min = 90) => ({ entity_id: id, state, attributes, last_changed: AGO(min), last_updated: AGO(min) });
function showDemo(el, make) {
  if (el._demo || !make || !inPicker(el)) return;
  el._demo = true;
  const { config, states, width, ...more } = make();
  const draw = (hass) => {
    el._hass = { ...hass, states: Object.fromEntries(states.map((x) => [x.entity_id, x])), callService: async () => {}, hassUrl: (x) => x, ...more };
    el.setConfig(config);
  };
  const first = el._hass;
  Object.defineProperty(el, "hass", { configurable: true, get: () => el._hass, set: (h) => { if (h && !el._drawn) { el._drawn = true; draw(h); } } });
  if (first) el.hass = first;
  el.style.width = "100%";
  el.style.height = "auto";
  el.style.maxWidth = width || "180px";
}
/* vor dem Anmelden einklinken: läuft vor dem connectedCallback der Karte */
function withDemo(cls, make) {
  const run = cls.prototype.connectedCallback;
  cls.prototype.connectedCallback = function () { showDemo(this, make); run?.call(this); if (this._demo) this.classList.remove("fill"); };
}
const DEMOS = {
  "control-tiles-licht": () => ({ config: { height: 84, scenes: [{ entity: "scene.a", name: "Hell", icon: "mdi:white-balance-sunny", rooms: ["light.a", "light.b"] }, { entity: "scene.b", name: "Abend", icon: "mdi:sofa-outline", rooms: ["light.a", "light.b"] },
    { entity: "scene.c", name: "Kochen", icon: "mdi:chef-hat", rooms: ["light.a"] }, { entity: "scene.d", name: "Essen", icon: "mdi:silverware-fork-knife", rooms: ["light.b"] }] },
    states: [demoState("light.a", "on"), demoState("light.b", "on"), demoState("scene.a", AGO(80)), demoState("scene.b", AGO(200)), demoState("scene.c", AGO(60)), demoState("scene.d", AGO(300))] }),
  "control-tiles-klima": () => ({ config: { height: 84, entity: "climate.demo", mode_entity: "input_select.demo" },
    states: [demoState("climate.demo", "heat"), demoState("input_select.demo", "Komfort", { options: ["Komfort", "Eco", "Nacht", "Aus"] })] }),
  "control-tiles-audio": () => ({ config: { height: 84, rooms: [["a", "Wohnen"], ["b", "Küche"], ["c", "Bad"], ["d", "Büro"]].map(([x, name]) => ({ entity: `media_player.${x}`, name, icon: "mdi:speaker" })) },
    states: ["a", "b", "c", "d"].map((x) => demoState(`media_player.${x}`, x < "c" ? "playing" : "paused", { supported_features: GROUPING, group_members: x < "c" ? ["media_player.a", "media_player.b"] : [`media_player.${x}`] })) }),
  "control-tiles-quellen": () => ({ config: { height: 84, entity: "media_player.demo", sources: [["Radio", "mdi:radio"], ["Musik", "mdi:music"], ["TV", "mdi:television"], ["Podcast", "mdi:podcast"]].map(([source, icon]) => ({ source, icon })) },
    states: [demoState("media_player.demo", "playing", { source: "Radio" })] }),
  "control-tiles-beschattung": () => ({ config: { height: 84, entity: "cover.demo", positions: [{ name: "Offen", position: 100, icon: "mdi:window-shutter-open" }, { name: "Halb", position: 50, icon: "mdi:window-shutter-settings" }, { name: "Schatten", position: 20, icon: "mdi:sun-angle-outline" }, { name: "Zu", position: 0, icon: "mdi:window-shutter" }] },
    states: [demoState("cover.demo", "open", { current_position: 50, supported_features: 15 })] }),
  "control-tiles": () => ({ config: { height: 84, tiles: [{ entity: "switch.a", name: "Zuhause", icon: "mdi:home", color: "green" }, { entity: "switch.b", name: "Party", icon: "mdi:party-popper", color: "pink" }, { entity: "switch.c", name: "Urlaub", icon: "mdi:airplane", color: "blue" }, { entity: "switch.d", name: "Gäste", icon: "mdi:account-group", color: "amber" }] },
    states: ["a", "b", "c", "d"].map((x) => demoState(`switch.${x}`, x < "c" ? "on" : "off")) }),
};

/* Bezeichnung im YAML-Code: neu → alt. Beide zeigen dieselbe Karte, die alte bleibt für bestehende Dashboards. */
const OLD = {
  "myhs-light-control-card": "control-tiles-licht",
  "myhs-climate-control-card": "control-tiles-klima",
  "myhs-audio-control-card": "control-tiles-audio",
  "myhs-source-control-card": "control-tiles-quellen",
  "myhs-cover-control-card": "control-tiles-beschattung",
  "myhs-custom-control-card": "control-tiles",
};
const NEW = Object.fromEntries(Object.entries(OLD).map(([a, b]) => [b, a]));
const define = (tag, cls) => { if (!customElements.get(tag)) customElements.define(tag, cls); };
define("control-tiles-editor", TilesEditor);
window.customCards = window.customCards || [];
for (const [type, cls, name, description] of [
  ["control-tiles-licht", TilesLicht, "MYHS Licht-Steuerung", "Stimmungen mehrerer Räume, mit Plus zum Dazumischen und Adaptive Lighting"],
  ["control-tiles-klima", TilesKlima, "MYHS Klima-Steuerung", "Modi wie Komfort, Eco und Aus als große Kacheln"],
  ["control-tiles-audio", TilesAudio, "MYHS Audio-Steuerung", "Musik nur hier oder mit Plus in weiteren Räumen"],
  ["control-tiles-quellen", TilesQuellen, "MYHS Quellen-Steuerung", "Radiosender oder Quellen eines Geräts"],
  ["control-tiles-beschattung", TilesBeschattung, "MYHS Beschattungs-Steuerung", "Feste Positionen, Tipp während der Fahrt stoppt"],
  ["control-tiles", TilesFrei, "MYHS Eigene Steuerung", "Beliebige Entitäten, Optionen und Aktionen"],
]) {
  withDemo(cls, DEMOS[type]);
  define(type, cls);
  const tag = NEW[type];
  define(tag, class extends cls {});
  if (!window.customCards.some((c) => c.type === tag)) window.customCards.push({ type: tag, name, description, preview: true });
}
console.info(`%c MYHS CONTROL CARD %c ${VERSION} `, "background:#00bcd4;color:#fff;border-radius:3px 0 0 3px", "background:#333;color:#fff;border-radius:0 3px 3px 0");

/* MYHS Logik – zeigt je Raum, welche Regel Heizung und Licht gerade bestimmt. */
(() => {
const COLORS = { heating: '255,152,0', light: '255,204,0' };
const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const list = v => (v == null ? [] : Array.isArray(v) ? v : [v]);
const num = v => (v == null || v === '' || isNaN(v) ? null : Number(v).toLocaleString('de-DE', { maximumFractionDigits: 1 }));
const known = s => !!s && !['unknown', 'unavailable'].includes(s.state);
const present = s => known(s) && ['on', 'home'].includes(s.state);

const key = v => String(v).replace(/_zimmer$/, '').replace('kueche', 'kuche').replace('badezimmer', 'bad');
/* Der visuelle Editor speichert flach, YAML darf heating/light auch verschachteln. */
const normalize = r => {
  const room = { name: r.name, id: r.id || key(r.name.toLowerCase().replace(/ü/g, 'ue').replace(/ö/g, 'oe').replace(/ä/g, 'ae').replace(/\s+/g, '_')) };
  if (r.heating) room.heating = r.heating;
  else if (r.climate || r.status) room.heating = { climate: r.climate, status: r.status, window: r.window, presence: r.presence, comfort_from: r.comfort_from, comfort_to: r.comfort_to };
  if (r.light && typeof r.light === 'object') room.light = r.light;
  else if (r.light) room.light = { entity: r.light, adaptive: r.adaptive, scene: r.scene, pause_automation: r.pause_automation };
  return room;
};

class MyhsLogicCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.addEventListener('click', e => this._click(e));
  }

  setConfig(config) {
    this._config = { central: 'input_select.heizmodus_zentral', pause_minutes: 120, reset_script: 'script.zurueck_zur_automatik', ...config };
    this._own = list(config.rooms).filter(r => r && r.name).map(normalize);
    this._rooms = this._own;
    this._room = null;
    this._found = 0;
    this._autos = {};
    this._view = config.view === 'light' ? 'light' : 'heating';
    this._sig = null;
    this._render();
  }

  set hass(hass) { this._hass = hass; this._render(); }
  connectedCallback() { this._timer = setInterval(() => this._render(), 20000); this._render(); }
  disconnectedCallback() { clearInterval(this._timer); }
  getCardSize() { return 8; }
  getGridOptions() { return { columns: 12, rows: 'auto', min_columns: 6 }; }

  /* Ohne eigene Räume: aus den Logik-Sensoren und den adaptiven Lichtern selbst zusammenstellen. */
  _find() {
    const st = this._hass.states, rooms = new Map(), get = (k, name) => rooms.get(k) || rooms.set(k, { name, id: k }).get(k);
    for (const [id, s] of Object.entries(st)) {
      const m = id.match(/^sensor\.logik_heizung_(.+)$/);
      if (!m) continue;
      const a = s.attributes, room = get(key(m[1]), String(a.friendly_name || m[1]).replace(/^Logik Heizung\s+/i, ''));
      room.id = m[1];
      room.heating = { status: id, climate: a.heizung, window: a.fenster, presence: a.praesenz_quellen, comfort_from: a.komfort_von, comfort_to: a.komfort_bis };
    }
    const pauses = {};
    for (const [id, s] of Object.entries(st)) {
      const m = id.startsWith('automation.') && String(s.attributes.id || '').match(/^szene_pausiert_adaptiv_(.+)$/);
      if (m) pauses[key(m[1])] = s.attributes.id;
    }
    const scenes = Object.keys(st).filter(id => id.startsWith('sensor.aktive_szene_'));
    for (const id of Object.keys(st)) {
      const m = id.match(/^switch\.adaptives_licht_(.+)$/);
      if (!m || /_(sleep_mode|adapt_color|adapt_brightness)$/.test(m[1])) continue;
      const k = key(m[1]), light = `light.licht_${m[1]}`;
      if (!st[light] || (Object.keys(pauses).length && !pauses[k])) continue;
      const area = this._hass.areas?.[this._hass.entities?.[id]?.area_id]?.name;
      const room = get(k, (area || m[1].replace(/_/g, ' ').replace(/(^|\s)\S/g, c => c.toUpperCase())).replace(/\s+Zimmer$/, ''));
      room.light = { entity: light, adaptive: id, scene: scenes.find(x => key(x.slice(20)) === k), pause_automation: pauses[k], scene_prefix: [area].filter(Boolean) };
    }
    return [...rooms.values()].sort((a, b) => a.name.localeCompare(b.name, 'de'));
  }

  static getConfigForm() {
    const entity = (label, domain) => ({ label, selector: { entity: { filter: [].concat(domain).map(d => ({ domain: d })) } } });
    const many = (label, domain) => ({ label, selector: { entity: { multiple: true, filter: [].concat(domain).map(d => ({ domain: d })) } } });
    const text = label => ({ label, selector: { text: {} } });
    return {
      schema: [
        { name: 'title', selector: { text: {} } },
        { name: 'view', selector: { select: { mode: 'dropdown', options: [{ value: 'heating', label: 'Heizung' }, { value: 'light', label: 'Licht' }] } } },
        { name: 'room', selector: { text: {} } },
        { name: 'rooms', selector: { object: { multiple: true, label_field: 'name', fields: {
          name: { ...text('Name'), required: true },
          climate: entity('Heizung', 'climate'),
          status: entity('Heizung: Logik-Sensor', 'sensor'),
          window: many('Heizung: Fenster und Türen', 'binary_sensor'),
          presence: many('Heizung: Präsenz', ['binary_sensor', 'person']),
          comfort_from: text('Heizung: Komfort ab (z. B. 06:00)'),
          comfort_to: text('Heizung: Komfort bis (z. B. 22:00)'),
          id: text('Heizung: Raum-Kennung für „Zurück zur Automatik“'),
          light: entity('Licht', 'light'),
          adaptive: entity('Licht: Adaptiv-Schalter', 'switch'),
          scene: entity('Licht: Sensor aktive Szene', 'sensor'),
          pause_automation: text('Licht: ID der Pausen-Automation'),
        } } } },
      ],
      computeLabel: s => ({ title: 'Titel', view: 'Startansicht', room: 'Startraum (Name)', rooms: 'Eigene Räume' }[s.name]),
      computeHelper: s => (s.name === 'rooms' ? 'Leer lassen: Die Karte findet die Räume selbst.' : undefined),
    };
  }
  static getStubConfig() { return { title: 'Was gilt gerade?' }; }

  _s(id) { return id ? this._hass.states[id] : undefined; }

  _heating(room) {
    const h = room.heating, status = this._s(h.status), climate = this._s(h.climate), central = this._s(this._config.central);
    const windows = list(h.window), open = windows.some(id => this._s(id)?.state === 'on');
    const missing = windows.some(id => !known(this._s(id)));
    const ok = known(status), reason = ok ? String(status.attributes.grund || '') : '';
    const main = reason.split(' · Fenster offen')[0], soon = reason.match(/Gebäudeschutz in (\d+) s/);
    const until = main.match(/ bis (\d\d:\d\d)/)?.[1];
    let hit = -1;
    if (/^Fenster\/Tür offen/.test(main)) hit = 0;
    else if (/^Übersteuerung/.test(main)) hit = 1;
    else if (/^(Heizmodus|Modus -1)/.test(main)) hit = 2;
    else if (/^(Wecker|Frühpräsenz|Sleep-Timer)/.test(main)) hit = 3;
    else if (/^(Zeitplan|Präsenz|Aufheizen|Abkühlen)/.test(main)) hit = 4;
    const people = list(h.presence), here = people.some(id => present(this._s(id)));
    let presence = here ? 'jemand da' : 'niemand da';
    if (hit === 4) {
      const after = main.match(/Nachlauf bis (\d\d:\d\d)/), since = main.match(/seit (\d+) min \(Komfort ab (\d+) min\)/);
      if (after) presence = `gerade verlassen, noch bis ${after[1]}`;
      else if (since) presence = `jemand da, Komfort ab ${since[2]} min`;
    }
    const rules = [
      { icon: open ? 'local:window-state-open-3' : 'local:window-state-closed', name: 'Fenster', value: missing ? 'Kontakt meldet nichts' : open ? (soon ? `Offen, Heizung aus in ${soon[1]} s` : 'Offen') : 'Zu' },
      { icon: 'local:timer', name: 'Von Hand', value: hit === 1 && until ? `Gilt bis ${until}` : ok ? (status.attributes.uebersteuert ? 'Eingestellt' : 'Nein') : '–' },
      { icon: 'local:central', name: 'Heizung zentral', value: known(central) ? (central.state === 'Auto' ? 'Automatik' : central.state) : '–' },
      { icon: 'local:alarm-clock', name: 'Wecker und Morgen', value: hit === 3 ? main.replace(/ · Komfort bis /, ', bis ') : 'Nicht aktiv' },
      { icon: 'local:presence', name: 'Uhrzeit und Präsenz', value: `${h.comfort_from || '06:00'}–${h.comfort_to || '22:00'} · ${presence}` },
    ];
    const target = ok ? num(status.attributes.solltemperatur) : null;
    const current = num(climate?.attributes.current_temperature ?? status?.attributes.isttemperatur);
    const mode = ok ? status.state : 'Keine Meldung';
    const off = ['Aus', 'Gebäudeschutz'].includes(mode);
    return {
      rules, hit, active: ok && !off, icon: 'local:temperature-increase', name: `Heizung ${room.name}`,
      value: ok ? mode + (target != null && mode !== 'Aus' ? ` · ${target} °C` : '') : mode,
      note: !ok ? 'Node-RED hat noch keinen Zustand geschickt' : missing ? 'Fensterkontakt fehlt, letzter Befehl bleibt' : current != null ? `Jetzt ${current} °C` : '',
      reset: hit === 1 ? () => this._call(this._config.reset_script, { raum: room.id }) : null,
    };
  }

  _light(room) {
    const l = room.light, light = this._s(l.entity), adaptive = this._s(l.adaptive), scene = this._s(l.scene);
    const auto = this._automation(l.pause_automation);
    const start = auto?.attributes.last_triggered ? Date.parse(auto.attributes.last_triggered) : NaN;
    const left = Math.ceil((start + this._config.pause_minutes * 60000 - Date.now()) / 60000);
    const adaptiveOn = adaptive?.state === 'on';
    const paused = !adaptiveOn && Number(auto?.attributes.current) > 0 && left > 0;
    const sceneState = known(scene) && scene.state.startsWith('scene.') ? this._s(scene.state) : null;
    let sceneName = sceneState?.attributes.friendly_name || (known(scene) && scene.state.startsWith('scene.') ? scene.state.split('_').pop() : '');
    sceneName = sceneName.replace(/^Licht\s+/i, '');
    for (const n of [room.name, ...list(l.scene_prefix)]) if (sceneName.toLowerCase().startsWith(n.toLowerCase() + ' ')) sceneName = sceneName.slice(n.length + 1);
    const time = left >= 60 ? `${Math.floor(left / 60)} h ${left % 60} min` : `${left} min`;
    const hit = paused ? 0 : adaptiveOn ? 1 : 2;
    const on = light?.state === 'on', bri = on && light.attributes.brightness ? Math.round(light.attributes.brightness / 2.55) + ' %' : '';
    const what = [sceneName || 'Szene', 'Tagesverlauf', sceneName || 'Von Hand'][hit];
    return {
      rules: [
        { icon: 'local:sofa-1', name: 'Szene gewählt', value: paused ? `${sceneName ? sceneName + ', ' : ''}noch ${time}` : 'Nein' },
        { icon: 'local:sunrise-sunset', name: 'Adaptiv', value: !known(adaptive) ? '–' : adaptiveOn ? 'An' : paused ? 'Pausiert' : 'Aus' },
        { icon: 'local:brightness', name: 'Von Hand', value: hit === 2 ? 'Bleibt, wie es eingestellt ist' : 'Nicht nötig' },
      ],
      hit, active: on, icon: 'local:lightbulb-3', name: `Licht ${room.name}`,
      value: !known(light) ? 'Keine Meldung' : on ? what + (bri ? ` · ${bri}` : '') : 'Aus',
      note: known(light) && !on ? `Beim Einschalten gilt: ${what}` : '',
      reset: hit === 0 ? () => this._call('switch.turn_on', { entity_id: l.adaptive }) : null,
    };
  }

  _automation(id) {
    if (!id) return null;
    const hit = this._s(this._autos[id]?.entity);
    if (hit?.attributes.id === id) return hit;
    if (this._autos[id] && Date.now() - this._autos[id].at < 60000) return null;
    const found = Object.values(this._hass.states).find(s => s.entity_id.startsWith('automation.') && s.attributes.id === id);
    this._autos[id] = { entity: found?.entity_id, at: Date.now() };
    return found || null;
  }

  _call(service, data) {
    const [domain, name] = service.split('.');
    this._hass.callService(domain, name, data);
  }

  _click(e) {
    const b = e.composedPath().find(n => n.dataset && n.dataset.act);
    if (!b) return;
    this.dispatchEvent(new CustomEvent('haptic', { bubbles: true, composed: true, detail: 'light' }));
    window.dispatchEvent(new CustomEvent('haptic', { detail: 'light' }));
    if (b.dataset.act === 'room') this._room = this._rooms[Number(b.dataset.i)]?.name;
    if (b.dataset.act === 'view') this._view = b.dataset.v;
    if (b.dataset.act === 'reset') this._reset?.();
    this._render();
  }

  _render() {
    if (!this._config || !this._hass) return;
    // Suche nur ab und zu, nicht bei jeder Zustandsänderung im Haus.
    if (!this._own.length && !(Date.now() - this._found < (this._rooms.length ? 60000 : 3000))) { this._rooms = this._find(); this._found = Date.now(); }
    if (!this._rooms.length) {
      if (this._sig === 'leer') return;
      this._sig = 'leer';
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card style="--c:${COLORS.heating}"><div class="title">${esc(this._config.title || 'MYHS Logik')}</div><div class="sub">Noch keine Räume gefunden. Die Karte braucht die Logik-Sensoren aus Node-RED oder eigene Räume im Editor.</div></ha-card>`;
      return;
    }
    const room = this._rooms.find(r => r.name === (this._room ?? this._config.room)) || this._rooms[0];
    const views = ['heating', 'light'].filter(v => room[v]);
    const view = views.includes(this._view) ? this._view : views[0];
    if (!view) return;
    const d = view === 'heating' ? this._heating(room) : this._light(room);
    this._reset = d.reset;
    const sig = JSON.stringify([room.name, this._rooms.map(r => r.name), view, d, !!d.reset]);
    if (sig === this._sig) return;
    this._sig = sig;
    const scroll = this.shadowRoot.querySelector('.rooms')?.scrollLeft || 0;
    const rule = (r, i) => {
      const cls = i === d.hit ? 'hit' : d.hit >= 0 && i > d.hit ? 'below' : 'pass';
      return `<li class="${cls}"${i === d.hit ? ' aria-current="true"' : ''}><span class="dot"><ha-icon icon="${r.icon}"></ha-icon></span><span class="txt"><span class="sub">${esc(r.name)}</span><span class="main">${esc(r.value)}</span></span>${i === d.hit ? '<span class="tag">gilt jetzt</span>' : ''}</li>`;
    };
    this.shadowRoot.innerHTML = `<style>${STYLE}</style><ha-card style="--c:${COLORS[view]}">
      ${this._config.title ? `<div class="title">${esc(this._config.title)}</div>` : ''}
      ${this._rooms.length > 1 ? `<div class="rooms">${this._rooms.map((r, i) => `<button data-act="room" data-i="${i}" aria-pressed="${r === room}">${esc(r.name)}</button>`).join('')}</div>` : ''}
      ${views.length > 1 ? `<div class="views">${views.map(v => `<button data-act="view" data-v="${v}" aria-pressed="${v === view}"><ha-icon icon="${v === 'heating' ? 'local:temperature-increase' : 'local:lightbulb-3'}"></ha-icon>${v === 'heating' ? 'Heizung' : 'Licht'}</button>`).join('')}</div>` : ''}
      <ol>${d.rules.map(rule).join('')}</ol>
      <div class="result ${d.active ? 'on' : ''}"><span class="dot"><ha-icon icon="${d.icon}"></ha-icon></span><span class="txt"><span class="sub">${esc(d.name)}</span><span class="main">${esc(d.value)}</span>${d.note ? `<span class="sub">${esc(d.note)}</span>` : ''}</span></div>
      ${d.reset ? '<button class="reset" data-act="reset"><ha-icon icon="local:automatic"></ha-icon>Zurück zur Automatik</button>' : ''}
    </ha-card>`;
    const rooms = this.shadowRoot.querySelector('.rooms');
    if (rooms) rooms.scrollLeft = scroll;
  }
}

const STYLE = `
:host{display:block}
ha-card{display:block;background:var(--myhs-card-flat,var(--ha-card-background,var(--card-background-color)));border:none;padding:14px;color:var(--primary-text-color);overflow:hidden;--tile:color-mix(in srgb,var(--primary-text-color) 8%,transparent)}
button{font:inherit;color:inherit;border:0;background:var(--tile);cursor:pointer;-webkit-tap-highlight-color:transparent}
button:focus-visible{outline:2px solid rgb(var(--c));outline-offset:2px}
.title{font-size:15.5px;font-weight:600;margin-bottom:10px}
.rooms{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -14px 10px;padding:0 14px}
.rooms::-webkit-scrollbar{display:none}
.rooms button{flex:none;height:36px;padding:0 13px;border-radius:12px;font-size:14px}
.views{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px}
.views button{height:40px;border-radius:12px;font-size:14px;display:flex;align-items:center;justify-content:center;gap:8px;--mdc-icon-size:18px}
button[aria-pressed=true]{background:rgba(var(--c),.24);font-weight:600}
ol{list-style:none;margin:0;padding:0}
li{position:relative;display:flex;align-items:center;gap:12px;padding:7px 10px 7px 7px;border-radius:14px;margin-bottom:8px}
li::after{content:"";position:absolute;left:26px;top:calc(50% + 20px);height:calc(100% - 32px);width:2px;background:rgba(var(--c),.55)}
.dot{flex:none;width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--tile);--mdc-icon-size:21px}
.txt{display:flex;flex-direction:column;min-width:0;flex:1;line-height:1.3}
.sub{font-size:12.5px;color:var(--secondary-text-color)}
.main{font-size:15.5px;overflow-wrap:anywhere}
li.hit{background:rgba(var(--c),.18)}
li.hit .dot{background:rgba(var(--c),.28);color:rgb(var(--c))}
li.hit .main{font-weight:600}
li.below .dot,li.below .txt{opacity:.5}
li.below::after{background:var(--tile)}
li.hit::after{background:rgb(var(--c))}
.tag{flex:none;font-size:12px;color:var(--primary-text-color);background:rgba(var(--c),.28);padding:3px 8px;border-radius:8px}
.result{display:flex;align-items:center;gap:12px;padding:10px 10px 10px 7px;border-radius:14px;background:var(--tile)}
.result.on .dot{background:rgb(var(--c));color:#111}
.result .main{font-size:18px;font-weight:600}
.reset{width:100%;height:42px;margin-top:8px;border-radius:12px;font-size:14px;display:flex;align-items:center;justify-content:center;gap:8px;--mdc-icon-size:18px}
`;

if (!customElements.get('myhs-logic-card')) customElements.define('myhs-logic-card', MyhsLogicCard);
window.customCards = window.customCards || [];
if (!window.customCards.some(c => c.type === 'myhs-logic-card')) window.customCards.push({ type: 'myhs-logic-card', name: 'MYHS Logik', description: 'Zeigt je Raum, welche Regel gerade gilt. Findet die Räume selbst', preview: false });
})();
