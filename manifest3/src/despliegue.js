import {tr,region} from './idioma.js';
import {LEVELS} from './levels.js';
import {LIDERES} from './agentes.js';
import {column,total,clamp} from './nucleo.js';
import {boton,esc} from './ficha.js';
import {planoSvg} from './plano.js';
import {RUTAS} from './rutas.js';
import {UNIDADES,DOTACION,VEHICULOS,TOPE,ESCUADRON,tallas,recursos,saneaPlan,planPara,libre,piezas,plazasDe} from './fuerza.js';
import {lugaresDe,xDe,esCruce,cruceDe,cerrada,dondeVa,estimar,noPuedeIr} from './traslados.js';
import {enMapa} from './viajes.js';
import {nombreLugar,enumera} from './mando.js';
const VIENEN={cabeza:tr('en la pancarta de cabeza'),sindicato:tr('del sindicato, con su camión'),vecindario:tr('del vecindario'),batucada:tr('de la batucada'),instituto:tr('del instituto')};
const CLASES=Object.keys(UNIDADES),COCHES=Object.keys(VEHICULOS).filter(t=>t!=='celular'),AZUL='#2d5b80',ROJO='#b7392f',TINTA='#25201f',CREMA='#efe2bd';
export const duracion=t=>(t=Math.round(t))<60?tr('{n} s',{n:t}):t%60?tr('{m} min {n} s',{m:Math.floor(t/60),n:t%60}):tr('{n} min',{n:t/60});
const distanciaTexto=m=>m<950?tr('{n} m',{n:Math.round(m/10)*10}):tr('{n} km',{n:new Intl.NumberFormat(region(),{maximumFractionDigits:1}).format(m/1000)});
export function mapaBase(s,W,H){
  const L=LEVELS[s.level],b=column(s)[0];
  return planoSvg(RUTAS[s.level],{ciudad:L.ciudad||'valencia',eleccion:s.route,x:b?Math.round(b.x/4)*4:L.start,W,H,letras:true,fin:{x:L.plaza.x,to:L.plaza.to,rotulo:tr('LA PLAZA')}});
}
export function mapaEncima(s,base,{grupos,elegido='',plan=false}){
  const caja=/viewBox="([^"]+)"/.exec(base)?.[1];if(!caja)return '';const [cx,cy,w,h]=caja.split(' ').map(Number),W=+/ width="(\d+)"/.exec(base)[1],k=w/W,u=n=>+(n*k).toFixed(1),m=s.mando,dentro=(x,y,a,b)=>[clamp(x,cx+u(a),cx+w-u(a)),clamp(y,cy+u(b),cy+h-u(b))];let q='';
  const en=(l,g=grupos.filter(g=>g.lugar===l))=>g.reduce((n,g)=>n+(plan?g.n:s.cops.filter(c=>c.equipo===g.id&&!c.fuera&&!c.herido).length),0),texto=(x,y,t,c,z=11)=>'<text x="'+x.toFixed(1)+'" y="'+(y+u(z*.36)).toFixed(1)+'" font-size="'+u(z)+'" style="text-anchor:middle;font-weight:800" fill="'+c+'">'+t+'</text>';
  const linea=(l,c,g,r='')=>'<path d="M'+l.map(p=>p.join(' ')).join('L')+'" fill="none" stroke="'+c+'" stroke-width="'+u(g)+'" stroke-linejoin="round" stroke-linecap="round"'+(r?' stroke-dasharray="'+r+'"':'')+'/>';
  const suyo=grupos.find(g=>g.id===elegido);
  m.salidas.forEach((c,i)=>{const [x,y]=enMapa(s,c.x),n=en('cruce:'+i),mala=m.prohibidas.includes(i),d=c.lado==='frente'?1:-1,[px,py]=dentro(x+u(17)*(i%2?1:-1),y+u(8)*d,13,13);
    q+='<g data-a="turno:sitio:cruce:'+i+'"><circle cx="'+px.toFixed(1)+'" cy="'+py.toFixed(1)+'" r="'+u(10)+'" fill="'+(n?AZUL:mala?ROJO:CREMA)+'" stroke="'+(suyo?.lugar==='cruce:'+i?'#e3b75c':TINTA)+'" stroke-width="'+u(suyo?.lugar==='cruce:'+i?4:2)+'"/>'+texto(px,py,n||i+1,n||mala?CREMA:TINTA)+'</g>';});
  const puesto=(l,dx,dy)=>{const [x,y]=enMapa(s,clamp(xDe(s,l),0,1e4)),n=en(l),[px,py]=dentro(x+u(dx),y+u(dy),17,12);q+='<g data-a="turno:sitio:'+l+'"><rect x="'+(px-u(14)).toFixed(1)+'" y="'+(py-u(9)).toFixed(1)+'" width="'+u(28)+'" height="'+u(18)+'" fill="'+AZUL+'" stroke="'+(suyo?.lugar===l?'#e3b75c':CREMA)+'" stroke-width="'+u(suyo?.lugar===l?4:2)+'"/>'+texto(px,py,n,CREMA)+'</g>';};
  puesto('detras',-24,10);puesto('delante',-34,6);puesto('reserva',36,14);
  for(const g of grupos)if(g.viaje){const [x,y]=dondeVa(g);q+=linea(g.viaje.linea,g.id===elegido?'#e3b75c':AZUL,4,u(7)+' '+u(6))+'<rect x="'+(x-u(9)).toFixed(1)+'" y="'+(y-u(6)).toFixed(1)+'" width="'+u(18)+'" height="'+u(12)+'" fill="'+TINTA+'" stroke="'+CREMA+'" stroke-width="'+u(1.5)+'"/><circle cx="'+x.toFixed(1)+'" cy="'+(y-u(6)).toFixed(1)+'" r="'+u(3)+'" fill="#4aa3ff"/>';}
  return '<svg class="encima" viewBox="'+caja+'" aria-hidden="true">'+q+'</svg>';
}
const mas=(a,t,rotulo,no)=>'<button data-a="'+a+'" aria-label="'+rotulo+'"'+(no?' disabled':'')+'>'+t+'</button>';
const chapa=(a,on,t,nota='',no=false)=>'<button data-a="'+a+'" class="'+(on?'on':'')+'" aria-pressed="'+!!on+'"'+(no?' disabled':'')+'>'+t+(nota?'<small>'+nota+'</small>':'')+'</button>';
function editor(s,plan,g,L){
  const m=s.mando,T=tallas(m.gente,m.max),otras=new Set(plan.grupos.filter(q=>q!==g&&esCruce(q.lugar)).map(q=>q.lugar)),queda=n=>n?tr('quedan {n}',{n}):tr('no quedan');
  return '<div class="de-editor"><div class="de-fila"><b>'+tr('Cuántos')+'</b><span class="de-pasos">'+[-T.salto,-T.paso].map(d=>mas('turno:g:n:'+d,'−'+(d<-1?-d:''),tr('Quitar {n}',{n:-d}),g.n<=T.min)).join('')+'<output>'+g.n+'</output>'+[T.paso,T.salto].map(d=>mas('turno:g:n:'+d,'+'+(d>1?d:''),tr('Poner {n}',{n:d}),!L.unidad[g.unidad]||g.n>=T.max)).join('')+'</span><span class="de-chapas">'+CLASES.map(u=>chapa('turno:g:unidad:'+u,g.unidad===u,UNIDADES[u].name,g.unidad===u?'':queda(L.unidad[u]),g.unidad!==u&&L.unidad[u]<T.min)).join('')+'</span></div>'+
    '<div class="de-fila"><b>'+tr('Dónde')+'</b><span class="de-chapas">'+lugaresDe(s).map(l=>{const c=cruceDe(s,l),i=c?+l.slice(6):-1,lleno=c&&g.lugar!==l&&!otras.has(l)&&otras.size>=m.salidas.length-1;return chapa('turno:g:lugar:'+l,g.lugar===l,c?(i+1)+'. '+esc(c.name):nombreLugar(s,l),lleno?tr('tiene que quedar una libre'):c?m.prohibidas.includes(i)?tr('prohibida'):tr('permitida'):({detras:tr('sigue a la mani'),delante:tr('cierra la plaza'),reserva:tr('descansa y releva')})[l],lleno);}).join('')+'</span></div>'+
    '<div class="de-fila"><b>'+tr('Equipo')+'</b><span class="de-chapas">'+Object.keys(DOTACION).map(k=>{const on=g.dotacion.includes(k),puede=UNIDADES[g.unidad].puede.includes(k),falta=Math.ceil(g.n/DOTACION[k].cada);return chapa('turno:g:dota:'+k,on,DOTACION[k].name,!puede?tr('solo antidisturbios'):on?piezas(g,k)+'/'+g.n:queda(L.dotacion[k]),!on&&(!puede||L.dotacion[k]<falta));}).join('')+'</span></div>'+
    '<div class="de-fila"><b>'+tr('Vehículos')+'<small>'+tr('Caben {a} de {n}',{a:Math.min(g.n,plazasDe(g)),n:g.n})+'</small></b><span class="de-coches">'+COCHES.map(t=>{const n=g.vehiculos[t]||0;return n||L.vehiculos[t]?'<span><small>'+VEHICULOS[t].name+' · '+tr('{n} plazas',{n:VEHICULOS[t].plazas})+'</small><span class="de-pasos">'+mas('turno:g:coche:'+t+':-1','−',tr('Quitar: {a}',{a:VEHICULOS[t].name}),!n)+'<output>'+n+'</output>'+mas('turno:g:coche:'+t+':1','+',tr('Poner: {a}',{a:VEHICULOS[t].name}),!L.vehiculos[t])+'</span></span>':'';}).join('')+'</span></div>'+
    '<div class="de-fila"><button data-a="turno:g:borra" class="de-borra">'+(T.min>=ESCUADRON?tr('Deshacer este escuadrón'):tr('Deshacer este grupo'))+'</button></div></div>';
}
export function despliegueHtml(s,plan,elegido,cara){
  const m=s.mando,L=libre(plan,m.gente,m.max),R=recursos(m.gente,m.max),T=tallas(m.gente,m.max),grande=T.min>=ESCUADRON,base=mapaBase(s,560,250),grandes=column(s).reduce((o,b)=>{o[b.kind]=(o[b.kind]||0)+b.n;return o;},{}),pocos=column(s).length<8,abiertas=m.prohibidas.filter(i=>!plan.grupos.some(g=>g.lugar==='cruce:'+i));
  return '<h2>'+tr('¿Dónde pones a tu gente?')+'</h2><p>'+tr('Eres la capitana Ferrer. Bajan {n} personas hacia la plaza de la Vila y tienes {a} agentes.',{n:new Intl.NumberFormat(region()).format(total(s)),a:new Intl.NumberFormat(region()).format(R.agentes)})+' '+tr('Delegación prohíbe {calles}.',{calles:'<b>'+esc(enumera(m.prohibidas.map(i=>m.salidas[i].name)))+'</b>'})+'</p>'+
    '<div class="tu-plan"><div class="tu-plano">'+base+mapaEncima(s,base,{grupos:plan.grupos,elegido,plan:true})+'</div><div class="tu-saber"><h3>'+tr('En el mapa')+'</h3><p><span><i class="de-punto azul"></i>'+tr('Con policía, y cuántos agentes')+'</span><span><i class="de-punto rojo"></i>'+tr('Prohibida y sin cerrar')+'</span><span><i class="de-punto"></i>'+tr('Por ahí puede salir la gente')+'</span></p>'+(pocos?'<h3>'+tr('Quién viene')+'</h3><p>'+Object.entries(grandes).map(([k,n])=>'<span><b>'+n+'</b> '+esc(VIENEN[k]||k)+'</span>').join('')+'</p>':'')+'<h3>'+tr('Sin repartir')+'</h3><p>'+CLASES.map(u=>'<span><b>'+L.unidad[u]+'</b> '+UNIDADES[u].name.toLowerCase()+'</span>').join('')+COCHES.filter(t=>L.vehiculos[t]).map(t=>'<span><b>'+L.vehiculos[t]+'</b> '+VEHICULOS[t][L.vehiculos[t]===1?'name':'varios'].toLowerCase()+'</span>').join('')+'</p></div></div>'+
    '<div class="de-cabecera"><h3>'+(grande?tr('{n} escuadrones',{n:plan.grupos.length}):tr('{n} grupos',{n:plan.grupos.length}))+'</h3><span class="de-chapas">'+chapa('turno:g:nuevo',false,grande?tr('Crear un escuadrón'):tr('Crear un grupo'),grande?tr('de {n} como mínimo',{n:T.min}):'',plan.grupos.length>=TOPE.grupos||Math.max(...Object.values(L.unidad))<T.min)+chapa('turno:g:auto',false,tr('Reparto recomendado'))+chapa('turno:g:vacia',false,tr('Empezar de cero'),'',!plan.grupos.length)+'</span></div>'+
    '<div class="de-grupos">'+plan.grupos.map(g=>'<button data-a="turno:ficha:'+g.id+'" class="de-grupo'+(elegido===g.id?' on':'')+'" aria-expanded="'+(elegido===g.id)+'"><img src="'+cara('m'+Object.keys(LIDERES).indexOf(g.id)*6)+'" alt=""><span><b>'+LIDERES[g.id]+'</b><small>'+g.n+' '+UNIDADES[g.unidad].name.toLowerCase()+'</small><small>'+(esCruce(g.lugar)?tr('Cierra {calle}',{calle:esc(nombreLugar(s,g.lugar))}):nombreLugar(s,g.lugar))+'</small></span></button>'+(elegido===g.id?editor(s,plan,g,L):'')).join('')+'</div>'+
    '<p class="tu-pista">'+(!plan.grupos.length?tr('Crea un grupo para empezar.'):Math.max(...Object.values(L.unidad))>=T.min?tr('Aún queda gente sin repartir. Quien no tenga grupo no sale a la calle.'):abiertas.length?tr('Hay calles prohibidas sin cerrar. La gente se irá por ellas.'):tr('Pulsa un grupo para cambiarlo. Con vehículos suficientes llega antes a otro sitio.'))+'</p>'+
    '<div class="choices row pie">'+boton('turno:empieza',tr('Empezar el turno'),'','',!plan.grupos.length)+boton('menu',tr('Volver a la portada'),'','alt')+'</div>';
}
export function cambiaPlan(s,plan,id,op,...a){
  const m=s.mando,L=libre(plan,m.gente,m.max),T=tallas(m.gente,m.max),p=structuredClone(plan),g=p.grupos.find(g=>g.id===id),arreglo=q=>saneaPlan({...q,vacio:true},m.gente,m.salidas.length,m.max);
  if(op==='auto')return {plan:planPara(m.gente,m.prohibidas,m.max),id:''};
  if(op==='vacia')return {plan:{grupos:[]},id:''};
  if(op==='nuevo'){const unidad=L.unidad.normal>=L.unidad.antidisturbios?'normal':'antidisturbios',n=Math.min(L.unidad[unidad],T.min>=ESCUADRON?T.min:6),q=Object.keys(LIDERES).find(k=>!p.grupos.some(g=>g.id===k));if(n<T.min||!q)return {plan,id};p.grupos.push({id:q,unidad,n,lugar:'reserva',dotacion:unidad==='normal'?['porra']:['casco','escudo','porra'],vehiculos:{}});return {plan:arreglo(p),id:q};}
  if(!g)return {plan,id};
  if(op==='borra'){p.grupos.splice(p.grupos.indexOf(g),1);return {plan:arreglo(p),id:''};}
  if(op==='n')g.n=clamp(g.n+ +a[0],T.min,Math.min(T.max,g.n+L.unidad[g.unidad]));
  else if(op==='unidad'&&g.unidad!==a[0]&&L.unidad[a[0]]>=T.min){g.n=Math.min(g.n,L.unidad[a[0]]);g.unidad=a[0];g.dotacion=a[0]==='normal'?['porra']:['casco','escudo','porra'];}
  else if(op==='lugar')g.lugar=a.join(':');
  else if(op==='dota')g.dotacion=g.dotacion.includes(a[0])?g.dotacion.filter(k=>k!==a[0]):[...g.dotacion,a[0]];
  else if(op==='coche')g.vehiculos[a[0]]=Math.max(0,(g.vehiculos[a[0]]||0)+ +a[1]);
  return {plan:arreglo(p),id};
}
export function destinosHtml(s,e){
  return lugaresDe(s).map(l=>{const no=noPuedeIr(s,e,l),q=no?null:estimar(s,e,l),i=+l.slice(6),c=esCruce(l);
    return '<button data-a="turno:sitio:'+l+'"'+(no?' disabled':'')+'><b>'+(c?(i+1)+'. '+esc(nombreLugar(s,l)):nombreLugar(s,l))+'</b><small>'+(no||(q.cerca?tr('Al lado, andando'):(q.andando?tr('Andando'):q.tandas>1?tr('En {n} tandas',{n:q.tandas}):tr('En vehículo'))+' · '+distanciaTexto(q.metros)+' · '+duracion(Math.max(5,Math.round(q.segundos/5)*5))))+(c?'<br>'+(cerrada(s,i)?tr('Cerrada'):s.mando.prohibidas.includes(i)?tr('Prohibida y abierta'):tr('Se puede salir')):'')+'</small></button>';}).join('');
}
