import {EN} from './en.js';
const CLAVE='manifest3:idioma';
export const IDIOMAS={es:{nombre:'Castellano',region:'es-ES'},en:{nombre:'English',region:'en-GB'}};
const CATALOGOS={es:{},en:EN};
const valido=k=>Object.hasOwn(IDIOMAS,k);
const guardado=()=>{try{return JSON.parse(globalThis.localStorage?.getItem(CLAVE)??'null');}catch{return null;}};
const CERCANOS=['ca','gl','eu'];
const enCamino=ruta=>/^\/([a-z]{2})\/?$/.exec(ruta||'')?.[1];
export const delEnlace=({pathname,search}={})=>[new URLSearchParams(search||'').get('lang')?.toLowerCase().slice(0,2),enCamino(pathname)].find(k=>k&&valido(k))||'';
export function delNavegador(lista){
  const l=(lista||[]).map(q=>q.toLowerCase().split('-')[0]);
  return l.length?l.find(valido)||(l.some(k=>CERCANOS.includes(k))?'es':'en'):'es';
}
export const elegir=(enlace,suyo,lista)=>delEnlace(enlace)||(valido(suyo)?suyo:delNavegador(lista));
export function conIdioma(enlace,k){const u=new URL(enlace);if(valido(enCamino(u.pathname)))u.pathname='/';u.searchParams.set('lang',k);u.hash='';return u.href;}
let actual=elegir(globalThis.location,guardado(),globalThis.document&&globalThis.navigator?.languages);
export const idioma=()=>actual;
export const region=()=>IDIOMAS[actual].region;
export function ponerIdioma(k){if(!valido(k))return false;actual=k;try{localStorage.setItem(CLAVE,JSON.stringify(k));return true;}catch{return false;}}
export const esTexto=q=>!/^<(?:path|circle|ellipse)/.test(q)&&/[A-Za-zÁÉÍÓÚÑÜáéíóúñü]{2}/.test(q)&&(/[ÁÉÍÓÚÑÜáéíóúñü¿¡«…]/.test(q)||/^[^a-z]*[A-Z]/.test(q)||/\s/.test(q));
const poner=(q,datos)=>datos?q.replace(/\{(\w+)\}/g,(m,k)=>datos[k]??m):q;
function recorrer(o,cambia,vistos=new Set()){
  if(!o||typeof o!=='object'||vistos.has(o))return o;vistos.add(o);
  for(const k of Object.keys(o)){const q=o[k];if(typeof q==='string'){if(esTexto(q))o[k]=cambia(q);}else recorrer(q,cambia,vistos);}
  return o;
}
export function tr(q,datos){
  const c=CATALOGOS[actual];if(typeof q==='string')return poner(Object.hasOwn(c,q)?c[q]:q,datos);
  return actual==='es'?q:recorrer(q,t=>Object.hasOwn(c,t)?c[t]:t);
}
export function trasladar(o,de,a=actual){
  if(!valido(de)||de===a)return o;const llega=CATALOGOS[a],vuelta=new Map(Object.entries(CATALOGOS[de]).map(([k,q])=>[q,k]));
  return recorrer(o,t=>{const k=vuelta.get(t)??t;return Object.hasOwn(llega,k)?llega[k]:k;});
}
export function traducirPagina(raiz=document){
  document.documentElement.lang=actual;const titulo=document.querySelector('title')?.dataset[actual];if(titulo)document.title=titulo;
  for(const e of raiz.querySelectorAll('[aria-label],[title]'))for(const a of ['aria-label','title'])if(e.hasAttribute(a))e.setAttribute(a,tr(e.getAttribute(a)));
  for(const e of raiz.querySelectorAll('[data-tr]'))e.textContent=tr(e.textContent);
}
