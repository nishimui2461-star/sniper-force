export const KEY='sf20.rebuild.settings.v1';
export const defaults=Object.freeze({quality:'standard',fps:60,sensitivity:1,adaptive:true});
export function normalize(raw={}){raw=raw||{};return {quality:['low','standard','high'].includes(raw.quality)?raw.quality:defaults.quality,fps:[30,60,120].includes(Number(raw.fps))?Number(raw.fps):60,sensitivity:Number.isFinite(Number(raw.sensitivity))?Math.min(2,Math.max(.5,Number(raw.sensitivity))):1,adaptive:typeof raw.adaptive==='boolean'?raw.adaptive:true};}
export function load(store){try{return normalize(JSON.parse(store.getItem(KEY)||'{}'));}catch{return {...defaults};}}
export function save(store,s){try{store.setItem(KEY,JSON.stringify(normalize(s)));return true;}catch{return false;}}
