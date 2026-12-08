/* SHWM Animated Weather Card 1.0.0 RC3 | Smart Home With Me */
(() => {
  'use strict';
  const TAG = 'shwm-weather-card';
  if (customElements.get(TAG)) return;
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const num = v => typeof v === 'number' && Number.isFinite(v);
  const time = r => Date.parse(r?.datetime);
  const dictionaries = {
    pl: {hourly:'Najbliższe 24 godziny', daily:'Najbliższe dni', humidity:'Wilgotność',pressure:'Ciśnienie',wind:'Wiatr',gust:'Porywy',visibility:'Widzialność',cloud:'Zachmurzenie',rain:'Ryzyko opadów',bearing:'Kierunek wiatru',updated:'Aktualizacja prognozy',agreement:'Zgodność modeli jutro',high:'Wysoka',medium:'Umiarkowana',low:'Niska',single:'Jedna rodzina',unconfirmed:'Niepotwierdzona',unknown:'Brak danych',missing:'Encja pogody niedostępna',waiting:'Oczekiwanie na prognozę…',empty:'Brak dostępnej prognozy',now:'Teraz',max:'Maks.',min:'Min.',precip:'Opady',today:'Dziś',tomorrow:'Jutro',source:'Dane prognostyczne', model:'Model pogodowy'},
    en: {hourly:'Next 24 hours',daily:'Upcoming days',humidity:'Humidity',pressure:'Pressure',wind:'Wind',gust:'Gusts',visibility:'Visibility',cloud:'Cloud cover',rain:'Precipitation chance',bearing:'Wind direction',updated:'Forecast updated',agreement:'Model agreement tomorrow',high:'High',medium:'Moderate',low:'Low',single:'Single model family',unconfirmed:'Unconfirmed',unknown:'No data',missing:'Weather entity unavailable',waiting:'Waiting for forecast…',empty:'Forecast unavailable',now:'Now',max:'High',min:'Low',precip:'Precipitation',today:'Today',tomorrow:'Tomorrow',source:'Forecast data',model:'Weather model'}
  };
  const conditions = {
    sunny:['Słonecznie','Sunny'],'clear-night':['Bezchmurnie','Clear night'],partlycloudy:['Częściowe zachmurzenie','Partly cloudy'],cloudy:['Pochmurno','Cloudy'],fog:['Mgła','Fog'],hail:['Grad','Hail'],lightning:['Burza','Thunderstorm'],'lightning-rainy':['Burza z deszczem','Thunderstorms'],pouring:['Ulewny deszcz','Heavy rain'],rainy:['Deszcz','Rain'],snowy:['Śnieg','Snow'],'snowy-rainy':['Śnieg z deszczem','Sleet'],windy:['Wietrznie','Windy'],'windy-variant':['Wietrznie i pochmurno','Windy and cloudy'],exceptional:['Nietypowe warunki','Exceptional']
  };
  function icon(condition, animated=false) {
    const sun = '<g class="sun"><circle cx="39" cy="26" r="11" fill="#FFC45C"/><g stroke="#FFC45C" stroke-width="2.5" stroke-linecap="round"><path d="M39 7v5m0 28v5M20 26h5m28 0h5M26 13l4 4m18 18 4 4M26 39l4-4m18-18 4-4"/></g></g>';
    const moon = '<path d="M42 8a19 19 0 1 0 17 28A18 18 0 0 1 42 8Z" fill="#B0BFF0"/>';
    const cloud = '<g class="cloud"><path d="M17 38a13 13 0 0 1 12-17 17 17 0 0 1 30 9 10 10 0 0 1-2 20H22a12 12 0 0 1-5-12Z" fill="var(--shwm-cloud-back,#94AAC4)"/><path d="M15 44a11 11 0 0 1 12-11 13 13 0 0 1 24 6 9 9 0 0 1 2 17H16a10 10 0 0 1-1-12Z" fill="var(--shwm-cloud,#C6D5E5)"/></g>';
    const rain = '<g class="rain" stroke="#54A9F6" stroke-width="3" stroke-linecap="round"><path d="M25 57l-4 9m15-9-4 9m15-9-4 9"/></g>';
    const snow = '<g class="snow" fill="#8DBCE9"><circle cx="22" cy="62" r="3"/><circle cx="36" cy="67" r="3"/><circle cx="50" cy="62" r="3"/></g>';
    const fog = '<g class="mist" stroke="var(--secondary-text-color,#9ba9b5)" stroke-width="2.5" stroke-linecap="round"><path d="M12 52h47M20 59h44M13 66h42"/></g>';
    const wind = '<g class="mist" fill="none" stroke="#80A8C8" stroke-width="3" stroke-linecap="round"><path d="M10 30h43c14 0 11-16 0-12M10 41h54c12 0 12 15 0 15M10 52h31"/></g>';
    let art;
    switch(condition){case 'sunny':art=sun;break;case 'clear-night':art=moon;break;case 'partlycloudy':art=sun+cloud;break;case 'cloudy':art=cloud;break;case 'rainy':case 'pouring':art=cloud+rain;break;case 'snowy':case 'hail':art=cloud+snow;break;case 'snowy-rainy':art=cloud+rain+snow;break;case 'lightning':case 'lightning-rainy':art=cloud+(condition==='lightning-rainy'?rain:'')+'<path class="bolt" d="M37 43 26 59h10l-4 14 19-21H40l6-9Z" fill="#FFC45C"/>';break;case 'fog':art=cloud+fog;break;case 'windy':art=wind;break;case 'windy-variant':art=cloud+fog;break;default:art='<circle cx="38" cy="37" r="20" fill="none" stroke="currentColor" stroke-opacity=".35"/><text x="38" y="46" text-anchor="middle" font-size="24" fill="currentColor">?</text>';}
    return `<svg class="weather-icon ${animated?'animate':''}" viewBox="0 0 76 76" aria-hidden="true">${art}</svg>`;
  }
  const CSS = `
    :host{display:block;--shwm-accent:var(--primary-color,#428acb);font-variant-numeric:tabular-nums;color:var(--primary-text-color);}
    *{box-sizing:border-box} ha-card{overflow:hidden;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color);}
    .body{padding:18px;display:grid;gap:18px}.hero{display:flex;align-items:center;gap:14px;min-width:0}.hero .weather-icon{width:102px;height:102px;flex-shrink:0}.name{font-size:13px;font-weight:600;color:var(--secondary-text-color);overflow-wrap:anywhere}.temp{font-size:44px;line-height:1.13;font-weight:500;letter-spacing:-2px;white-space:nowrap}.condition{font-size:15px;line-height:1.4}.hero-info{min-width:0}.section-title{font-size:14px;font-weight:600;display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;gap:6px}.metric-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:7px}.metric{display:flex;align-items:center;gap:8px;min-width:0;padding:9px 8px;border-radius:12px;background:color-mix(in srgb,var(--primary-text-color) 4%,transparent);}.metric ha-icon{--mdc-icon-size:20px;flex-shrink:0;color:var(--shwm-accent)}.metric-label{font-size:11px;color:var(--secondary-text-color);line-height:1.3}.metric-value{font-size:14px;font-weight:600;line-height:1.3;overflow-wrap:anywhere}.section{border-top:1px solid var(--divider-color,rgba(127,127,127,.2));padding-top:15px;min-width:0}.hour-scroll{overflow-x:auto;scrollbar-width:thin;padding-bottom:5px;max-width:100%;}.hour-track{display:block;min-width:100%;width:var(--track-width);}.chart{display:block;width:100%;height:100px;overflow:visible}.chart text{fill:var(--primary-text-color);font-size:11px;font-weight:600}.chart .gridline{stroke:var(--divider-color,#999);stroke-opacity:.55}.chart .line{stroke:var(--shwm-accent);stroke-width:2.5;stroke-linecap:round;stroke-linejoin:round;fill:none}.chart .point{fill:var(--shwm-accent)}.hours{display:grid;grid-template-columns:repeat(var(--count),minmax(0,1fr));}.hour,.day{display:flex;flex-direction:column;align-items:center;gap:4px;text-align:center;min-width:0}.hour{font-size:11px}.hour .weather-icon{width:34px;height:34px}.hour-time{color:var(--secondary-text-color);white-space:nowrap}.rain{color:var(--shwm-accent)}.prob{font-size:11px;white-space:nowrap;color:var(--shwm-accent)}.forecast-wind{display:flex;align-items:center;justify-content:center;gap:2px;white-space:nowrap;font-size:10px;line-height:1.35;color:var(--secondary-text-color)}.forecast-wind ha-icon{--mdc-icon-size:12px;color:var(--shwm-accent)}.days{display:grid;grid-template-columns:repeat(auto-fit,minmax(76px,1fr));gap:4px}.day{padding:8px 2px;background:color-mix(in srgb,var(--primary-text-color) 3%,transparent);border-radius:11px;font-size:12px}.day .weather-icon{width:48px;height:48px}.day-name{font-weight:600;white-space:nowrap}.range{white-space:nowrap;font-size:13px;font-weight:600}.low{color:var(--secondary-text-color);font-weight:400}.foot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:5px 12px;color:var(--secondary-text-color);font-size:11px;line-height:1.4}.notice{font-size:13px;color:var(--secondary-text-color);padding:8px 0}.weather-icon{display:block;overflow:visible}.animate .sun{transform-origin:39px 26px;animation:rotate 24s linear infinite}.animate .cloud{animation:drift 5s ease-in-out infinite}.animate .rain,.animate .snow{animation:fall 1.5s linear infinite}.animate .mist{animation:drift 4s ease-in-out infinite}.animate .bolt{animation:flash 4s ease-in-out infinite}@keyframes rotate{to{transform:rotate(360deg)}}@keyframes drift{50%{transform:translateX(3px)}}@keyframes fall{0%{transform:translateY(-3px);opacity:.2}35%{opacity:1}100%{transform:translateY(4px);opacity:.2}}@keyframes flash{0%,80%,100%{opacity:1}85%,95%{opacity:.35}}@media(prefers-reduced-motion:reduce){.animate *{animation:none!important}}@media(max-width:420px){.body{padding:14px;gap:14px}.hero .weather-icon{width:83px;height:83px}.temp{font-size:38px}.metric-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
  `;
  class SHWMWeatherCard extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this.shadowRoot.innerHTML='<style>'+CSS+'</style><ha-card><div class="body"></div></ha-card>';this._body=this.shadowRoot.querySelector('.body');this._forecasts={};this._subscriptions=[];this._generation=0;this._errors={};this._signature='';}
    setConfig(config){if(!config || typeof config.entity!=='string'||!/^weather\.[a-z0-9_]+$/.test(config.entity))throw new Error('Specify a weather entity (entity: weather.pogodynka)');this._config={name:'',language:'auto',animated:true,show_hourly:true,show_daily:true,show_details:true,show_consensus:true,show_forecast_wind:true,hourly_hours:24,daily_days:5,...config};this._stop();this._signature='';this._render();this._sync();}
    set hass(hass){this._hass=hass;this._sync();this._render();}
    connectedCallback(){this._sync();this._render();}
    disconnectedCallback(){this._stop();}
    getCardSize(){return 9;}
    getGridOptions(){return {columns:12,min_columns:6,rows:'auto',min_rows:4};}
    static getStubConfig(hass){return {entity:Object.keys(hass?.states||{}).find(k=>k.startsWith('weather.'))||'weather.pogodynka'};}
    _stop(){this._generation++;for(const unsub of this._subscriptions.splice(0)){try{Promise.resolve(unsub()).catch(()=>{});}catch{}}this._key=null;this._forecasts={};this._errors={};if(this._retry){clearTimeout(this._retry);this._retry=null;}}
    _sync(){const h=this._hass,c=this._config;if(!this.isConnected||!h||!c)return;const entity=h.states?.[c.entity];if(!entity||['unavailable','unknown'].includes(entity.state)){if(this._key)this._stop();return;}const conn=h.connection;if(!conn?.subscribeMessage)return;const flags=Number(entity.attributes?.supported_features)||0;const key=`${c.entity}|${flags}|${c.show_hourly}|${c.show_daily}`;if(key===this._key&&conn===this._connection)return;this._stop();this._key=key;this._connection=conn;const generation=this._generation;for(const [kind,bit,show] of [['hourly',2,c.show_hourly],['daily',1,c.show_daily]]){if(!show)continue;if(flags&&!(flags&bit)){this._errors[kind]=true;continue;}Promise.resolve().then(()=>conn.subscribeMessage(event=>{if(generation!==this._generation||!this.isConnected)return;this._forecasts[kind]=Array.isArray(event?.forecast)?event.forecast:[];delete this._errors[kind];this._render();},{type:'weather/subscribe_forecast',entity_id:c.entity,forecast_type:kind})).then(unsub=>{if(generation!==this._generation||!this.isConnected){try{Promise.resolve(unsub()).catch(()=>{});}catch{}}else this._subscriptions.push(unsub);}).catch(()=>{if(generation!==this._generation)return;this._errors[kind]=true;this._render();if(!this._retry)this._retry=setTimeout(()=>{this._retry=null;if(generation!==this._generation||!this.isConnected)return;this._key=null;this._sync();},60000);});}}
    _render(){const c=this._config,h=this._hass;if(!c||!h)return;const entity=h.states?.[c.entity], a=entity?.attributes||{}, lang=(c.language==='auto'?(h.locale?.language||h.language||'en'):c.language).toLowerCase().startsWith('pl')?'pl':'en', d=dictionaries[lang], locale=lang==='pl'?'pl-PL':'en-GB';const zone=h.config?.time_zone;const dateFormat=(t,opts)=>{try{return new Intl.DateTimeFormat(locale,{...opts,timeZone:zone}).format(t);}catch{return new Intl.DateTimeFormat(locale,opts).format(t);}};const format=(v,dec=1)=>num(v)?new Intl.NumberFormat(locale,{maximumFractionDigits:dec}).format(v):'—';const unit=a.temperature_unit||h.config?.unit_system?.temperature||'°C';const cn=v=>conditions[v]?.[lang==='pl'?0:1]||d.unknown;const title=c.name||a.friendly_name||c.entity;const good=entity&&!['unknown','unavailable'].includes(entity.state);const clean=(kind)=> (this._forecasts[kind]||[]).filter(r=>r&&num(r.temperature)&&Number.isFinite(time(r))).sort((a,b)=>time(a)-time(b));const hours=clean('hourly').filter(r=>time(r)>=Date.now()-3600000).slice(0,Math.max(1,Math.min(24,Number(c.hourly_hours)||24)));const days=clean('daily').slice(0,Math.max(1,Math.min(7,Number(c.daily_days)||5)));const diag=c.forecast_sensor&&h.states?.[c.forecast_sensor];const da=diag?.attributes||{};const fresh=diag&&!['unknown','unavailable'].includes(diag.state)&&Date.parse(da.valid_until)>Date.now();const upcoming=hours[0];const forecastWind=r=>{if(c.show_forecast_wind===false)return '';const u=a.wind_speed_unit||h.config?.unit_system?.wind_speed||'km/h';const part=(v,i,label)=>num(v)?`<span class="forecast-wind" title="${esc(label)}" aria-label="${esc(label+': '+format(v)+' '+u)}"><ha-icon icon="${i}"></ha-icon>${esc(format(v))} ${esc(u)}</span>`:'';return part(r.wind_speed,'mdi:weather-windy',d.wind)+part(r.wind_gust_speed,'mdi:weather-windy-variant',d.gust);};const signature=JSON.stringify([c,lang,zone,good,entity?.state,a,hours,days,this._errors,!!fresh,fresh?da.updated:null,fresh?da.days:null]);if(signature===this._signature)return;this._signature=signature;const scroll=this._body.querySelector('.hour-scroll')?.scrollLeft||0;
      if(!good){this._body.innerHTML=`<div class="name">${esc(title)}</div><div class="notice">${esc(d.missing)}</div>`;return;}
      const metric=(symbol,label,val)=>`<div class="metric"><ha-icon icon="mdi:${symbol}"></ha-icon><div><div class="metric-label">${esc(label)}</div><div class="metric-value">${esc(val)}</div></div></div>`;
      const value=(v,u='')=>num(v)?`${format(v)}${u?' '+u:''}`:null;let bearing=null;if(num(a.wind_bearing)){const names=lang==='pl'?['N','NE','E','SE','S','SW','W','NW']:['N','NE','E','SE','S','SW','W','NW'];bearing=`${names[Math.round(a.wind_bearing/45)%8]} · ${format(a.wind_bearing,0)}°`;}else if(typeof a.wind_bearing==='string'&&a.wind_bearing)bearing=a.wind_bearing;
      const metrics=[['water-percent',d.humidity,value(a.humidity,'%')],['gauge',d.pressure,value(a.pressure,a.pressure_unit||'')],['weather-windy',d.wind,value(a.wind_speed,a.wind_speed_unit||'')],['windsock',d.gust,value(a.wind_gust_speed,a.wind_speed_unit||'')],['compass-outline',d.bearing,bearing],['eye-outline',d.visibility,value(a.visibility,a.visibility_unit||'')],['cloud-outline',d.cloud,value(a.cloud_coverage,'%')],['umbrella-outline',d.rain,value(upcoming?.precipitation_probability,'%')]].filter(x=>x[2]!==null);
      let html=`<div class="hero">${icon(entity.state,c.animated)}<div class="hero-info"><div class="name">${esc(title)}</div><div class="temp">${esc(format(a.temperature))}${num(a.temperature)?esc(unit):''}</div><div class="condition">${esc(cn(entity.state))}</div></div></div>`;
      if(c.show_details&&metrics.length)html+=`<div class="metric-grid">${metrics.map(x=>metric(...x)).join('')}</div>`;
      const absent=k=>`<div class="notice">${esc(this._errors[k]||Object.hasOwn(this._forecasts,k)?d.empty:d.waiting)}</div>`;
      if(c.show_hourly){html+=`<div class="section"><div class="section-title">${esc((Number(c.hourly_hours)||24)===24?d.hourly:lang==='pl'?'Prognoza godzinowa':'Hourly forecast')}</div>`;if(!hours.length)html+=absent('hourly');else{const w=hours.length*60,temps=hours.map(r=>r.temperature),lo=Math.min(...temps),hi=Math.max(...temps),span=Math.max(hi-lo,1);const points=hours.map((r,i)=>[i*60+30,70-(r.temperature-lo)/span*40]);const line=points.map(p=>p.join(',')).join(' ');const area=`M30 90 L${points.map(p=>p.join(' ')).join(' L')} L${points.at(-1)[0]} 90 Z`;html+=`<div class="hour-scroll" tabindex="0" aria-label="${esc(d.hourly)}"><div class="hour-track" style="--track-width:${w}px;--count:${hours.length}"><svg class="chart" viewBox="0 0 ${w} 100" preserveAspectRatio="none" role="img" aria-label="${esc(d.hourly)}"><path d="M0 90 H${w}" class="gridline"/><path d="${area}" fill="var(--shwm-accent)" opacity=".09"/><polyline points="${line}" class="line"/>${points.map(([x,y],i)=>`<circle class="point" cx="${x}" cy="${y}" r="2.5"/><text x="${x}" y="${y-10}" text-anchor="middle">${esc(format(temps[i]))}°</text>`).join('')}</svg><div class="hours">${hours.map(r=>`<div class="hour"><span class="hour-time">${esc(dateFormat(time(r),{hour:'2-digit',minute:'2-digit',hourCycle:'h23'}))}</span>${icon(r.condition)}<span class="prob" title="${esc(cn(r.condition))}">${num(r.precipitation_probability)?'💧 '+esc(format(r.precipitation_probability,0))+'%':'—'}</span>${num(r.precipitation)?`<span class="hour-time">${esc(format(r.precipitation))} ${esc(a.precipitation_unit||'mm')}</span>`:''}${forecastWind(r)}</div>`).join('')}</div></div></div>`;}html+='</div>';}
      if(c.show_daily){html+=`<div class="section"><div class="section-title">${esc(d.daily)}</div>`;if(!days.length)html+=absent('daily');else html+=`<div class="days">${days.map(r=>`<div class="day" title="${esc(cn(r.condition))}"><span class="day-name">${esc(dateFormat(time(r),{weekday:'short'}))}</span>${icon(r.condition)}<span class="range">${esc(format(r.temperature))}° <span class="low">${num(r.templow)?esc(format(r.templow))+'°':'—'}</span></span><span class="prob">${num(r.precipitation_probability)?'💧 '+esc(format(r.precipitation_probability,0))+'%':'—'}</span>${forecastWind(r)}</div>`).join('')}</div>`;html+='</div>';}
      if(fresh){const tomorrow=da.days?.[1];const agreement=tomorrow?.agreement;let txt=agreement?(d[agreement]||d.unknown):d.unknown;const dt=Date.parse(da.updated);html+=`<div class="foot">${Number.isFinite(dt)?`<span>${esc(d.updated)}: ${esc(dateFormat(dt,{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}))}</span>`:''}${c.show_consensus?`<span>${esc(d.agreement)}: ${esc(txt)}</span>`:''}</div>`;}
      this._body.innerHTML=html;const next=this._body.querySelector('.hour-scroll');if(next)next.scrollLeft=scroll;
    }
  }
  customElements.define(TAG,SHWMWeatherCard);
  window.customCards=window.customCards||[];window.customCards.push({type:TAG,name:'SHWM Animated Weather Card',description:'Animated weather, hourly chart and daily forecast. No external dependencies.'});

  // Native Lovelace badge, distributed in the same HACS resource as the card.
  const BADGE = 'shwm-weather-badge';
  class SHWMWeatherBadge extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'});
      this.shadowRoot.innerHTML = '<style>'+CSS+
        ':host{display:inline-flex;max-width:100%;vertical-align:middle}'+
        '.pill{display:flex;align-items:center;gap:6px;max-width:100%;min-height:36px;padding:3px 11px 3px 5px;border:1px solid var(--divider-color,rgba(127,127,127,.25));border-radius:999px;background:var(--ha-card-background,var(--card-background-color,#fff));color:var(--primary-text-color);font:inherit;font-size:12px;cursor:pointer;touch-action:manipulation;white-space:nowrap}'+
        '.pill:focus-visible,.close:focus-visible{outline:2px solid var(--primary-color,#428acb);outline-offset:2px}.pill:disabled{cursor:default}.pill .weather-icon{width:29px;height:29px;flex-shrink:0}.values{display:flex;align-items:center;gap:7px;min-width:0;flex-wrap:wrap;text-align:left}.value{display:inline-flex;align-items:center;gap:3px}.value ha-icon{--mdc-icon-size:15px;color:var(--secondary-text-color)}.current-temp{font-weight:600}.extra{color:var(--secondary-text-color)}'+
        'dialog{padding:0;border:1px solid var(--divider-color,#888);border-radius:16px;background:var(--card-background-color,#fff);color:var(--primary-text-color);width:min(560px,calc(100vw - 24px));max-width:calc(100vw - 24px);max-height:calc(100dvh - 32px);overflow:auto;box-shadow:0 12px 48px #0005}dialog::backdrop{background:rgba(0,0,0,.52)}.dialog-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;gap:12px;position:sticky;top:0;z-index:1;background:var(--card-background-color,#fff);border-bottom:1px solid var(--divider-color,#8884);font-weight:600}.close{border:0;background:transparent;color:inherit;font:inherit;font-size:24px;min-width:40px;min-height:40px;border-radius:20px;cursor:pointer}.popup-body{padding:8px}'+
        '</style><button class="pill" type="button"></button><dialog aria-labelledby="shwm-popup-title"><div class="dialog-head"><span id="shwm-popup-title"></span><button class="close" type="button" autofocus>×</button></div><div class="popup-body"></div></dialog>';
      this._button=this.shadowRoot.querySelector('.pill');
      this._dialog=this.shadowRoot.querySelector('dialog');
      this._popupBody=this.shadowRoot.querySelector('.popup-body');
      this._closeButton=this.shadowRoot.querySelector('.close');
      this._button.addEventListener('click',e=>this._click(e));
      this._button.addEventListener('pointerdown',e=>this._pointerDown(e));
      this._button.addEventListener('pointermove',e=>{if(this._pointer&&Math.hypot(e.clientX-this._pointer.x,e.clientY-this._pointer.y)>10)this._clearHold();});
      for(const event of ['pointerup','pointercancel','pointerleave','lostpointercapture'])this._button.addEventListener(event,()=>this._clearHold());
      this._button.addEventListener('contextmenu',e=>{if(this._action('hold_action','more-info')==='none'||this.preview)return;e.preventDefault();this._clearHold();if(this._held)return;this._held=true;this._perform('hold_action','more-info');});
      this._closeButton.addEventListener('click',()=>this._close());
      this._dialog.addEventListener('click',e=>{if(e.target===this._dialog)this._close();});
      this._dialog.addEventListener('cancel',e=>{e.preventDefault();this._close();});
      this._dialog.addEventListener('close',()=>this._disposePopup());
    }
    static getStubConfig(hass) {
      return {entity:Object.keys(hass?.states||{}).find(k=>k.startsWith('weather.'))||'weather.pogodynka'};
    }
    setConfig(config) {
      if(!config||typeof config.entity!=='string'||!/^weather\.[a-z0-9_]+$/.test(config.entity))throw new Error('Specify a weather entity');
      this._clearHold();this._clearClick();this._close();
      this._config={language:'auto',animated:true,show_temperature:true,show_condition:false,show_humidity:false,show_pressure:false,show_wind:false,show_tomorrow:false,...config};
      this._signature='';this._render();
    }
    set hass(hass) {this._hass=hass;if(this._popupCard)this._popupCard.hass=hass;this._render();}
    connectedCallback(){this._render();}
    disconnectedCallback(){this._clearHold();this._clearClick();this._close();}
    _language(){const c=this._config||{},h=this._hass;return String(c.language==='auto'?(h?.locale?.language||h?.language||'en'):c.language||'en').toLowerCase().startsWith('pl')?'pl':'en';}
    _action(key,fallback){return this._config?.[key]?.action||fallback;}
    _clearHold(){if(this._holdTimer)clearTimeout(this._holdTimer);this._holdTimer=null;this._pointer=null;}
    _clearClick(){if(this._clickTimer)clearTimeout(this._clickTimer);this._clickTimer=null;}
    _pointerDown(e){
      this._clearHold();this._held=false;
      if(e.button!==0||this.preview||this._action('hold_action','more-info')==='none')return;
      this._pointer={x:e.clientX,y:e.clientY};
      this._holdTimer=setTimeout(()=>{this._holdTimer=null;this._held=true;this._clearClick();this._perform('hold_action','more-info');},550);
    }
    _click(e){
      if(this.preview)return;
      if(this._held){this._held=false;return;}
      if(e.detail===0){this._clearClick();this._perform('tap_action','popup');return;}
      if(this._action('double_tap_action','none')==='none'){this._perform('tap_action','popup');return;}
      if(this._clickTimer){this._clearClick();this._perform('double_tap_action','none');}
      else this._clickTimer=setTimeout(()=>{this._clickTimer=null;this._perform('tap_action','popup');},275);
    }
    _perform(key,fallback){
      if(!this.isConnected||this.preview||!this._config)return;
      const action=this._action(key,fallback),options=this._config[key]||{};
      if(action==='popup')this._open();
      else if(action==='more-info')this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this._config.entity},bubbles:true,composed:true}));
      else if(action==='navigate'&&typeof options.navigation_path==='string'&&/^\/(?![\/\\])/.test(options.navigation_path)&&!options.navigation_path.includes('\\')){
        history.pushState(null,'',options.navigation_path);
        window.dispatchEvent(new CustomEvent('location-changed',{detail:{replace:false}}));
      }
    }
    _open(){
      if(this._dialog.open||!this._hass)return;
      if(typeof this._dialog.showModal!=='function'){this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:this._config.entity},bubbles:true,composed:true}));return;}
      const c=this._config,entity=this._hass.states?.[c.entity];
      const card=document.createElement(TAG);
      card.setConfig({...c.popup_card,entity:c.entity,forecast_sensor:c.forecast_sensor,language:c.language,animated:c.animated,name:c.name||entity?.attributes?.friendly_name||''});
      this._popupCard=card;
      this._popupBody.replaceChildren(card);
      card.hass=this._hass;
      this.shadowRoot.querySelector('#shwm-popup-title').textContent=c.name||entity?.attributes?.friendly_name||(this._language()==='pl'?'Pogoda':'Weather');
      this._closeButton.setAttribute('aria-label',this._language()==='pl'?'Zamknij':'Close');
      try{this._dialog.showModal();}catch{this._disposePopup();this.dispatchEvent(new CustomEvent('hass-more-info',{detail:{entityId:c.entity},bubbles:true,composed:true}));}
    }
    _close(){if(this._dialog.open)this._dialog.close();this._disposePopup();}
    _disposePopup(){if(!this._popupCard)return;this._popupBody.replaceChildren();this._popupCard=null;if(this.isConnected)this._button.focus({preventScroll:true});}
    _render(){
      const c=this._config,h=this._hass;if(!c||!h)return;
      const lang=this._language(),d=dictionaries[lang],pl=lang==='pl',e=h.states?.[c.entity],a=e?.attributes||{},good=!!e&&!['unknown','unavailable'].includes(e.state);
      const format=(v,unit='')=>num(v)?new Intl.NumberFormat(pl?'pl-PL':'en-GB',{maximumFractionDigits:1}).format(v)+unit:'—';
      const unit=a.temperature_unit||h.config?.unit_system?.temperature||'°C';
      const condition=good?(conditions[e.state]?.[pl?0:1]||d.unknown):d.missing;
      const diag=c.forecast_sensor&&h.states?.[c.forecast_sensor],da=diag?.attributes||{};
      const fresh=diag&&!['unknown','unavailable'].includes(diag.state)&&Date.parse(da.valid_until)>Date.now();
      let tomorrow=null;
      if(fresh){
        const dateFormat=new Intl.DateTimeFormat('en-CA',{timeZone:h.config?.time_zone||undefined,year:'numeric',month:'2-digit',day:'2-digit'});
        const parts=dateFormat.formatToParts(new Date());
        const day=parts.find(x=>x.type==='year').value+'-'+parts.find(x=>x.type==='month').value+'-'+parts.find(x=>x.type==='day').value;
        const next=new Date(Date.parse(day+'T00:00:00Z')+86400000).toISOString().slice(0,10);
        const t=da.days?.find(x=>x.date===next)?.mean;
        if(num(t))tomorrow=unit==='°F'?t*9/5+32:unit==='K'?t+273.15:t;
      }
      const signature=JSON.stringify([c,lang,good,e?.state,a.temperature,a.humidity,a.pressure,a.wind_speed,unit,a.pressure_unit,a.wind_speed_unit,tomorrow]);
      if(signature===this._signature)return;this._signature=signature;
      const metric=(iconName,label,value)=>'<span class="value extra" title="'+esc(label)+'"><ha-icon icon="'+esc(iconName)+'"></ha-icon>'+esc(value)+'</span>';
      const content=[];
      if(c.show_temperature)content.push('<span class="value current-temp">'+esc(good?format(a.temperature,unit):'—')+'</span>');
      if(c.show_condition||!good)content.push('<span class="extra">'+esc(condition)+'</span>');
      if(good&&c.show_humidity)content.push(metric('mdi:water-percent',d.humidity,format(a.humidity,'%')));
      if(good&&c.show_pressure)content.push(metric('mdi:gauge',d.pressure,format(a.pressure,' '+(a.pressure_unit||'hPa'))));
      if(good&&c.show_wind)content.push(metric('mdi:weather-windy',d.wind,format(a.wind_speed,' '+(a.wind_speed_unit||'km/h'))));
      if(good&&c.show_tomorrow)content.push('<span class="extra">'+esc(d.tomorrow)+': '+esc(format(tomorrow,unit))+'</span>');
      this._button.innerHTML=icon(good?e.state:'unknown',c.animated===true)+'<span class="values">'+content.join('')+'</span>';
      const label=[c.name||a.friendly_name||c.entity,condition,good&&num(a.temperature)?format(a.temperature,unit):''].filter(Boolean).join(', ');
      this._button.setAttribute('aria-label',label);
      this._button.setAttribute('title',label);
      if(this._action('tap_action','popup')==='popup')this._button.setAttribute('aria-haspopup','dialog');else this._button.removeAttribute('aria-haspopup');
    }
  }
  if(!customElements.get(BADGE)){
    customElements.define(BADGE,SHWMWeatherBadge);
    window.customBadges=window.customBadges||[];
    window.customBadges.push({type:BADGE,name:'SHWM Weather Badge',description:'Animated current weather with optional metrics and full forecast popup.',preview:true,documentationURL:'https://github.com/smarthomewithme/shwm-weather-advisor'});
  }

})();
