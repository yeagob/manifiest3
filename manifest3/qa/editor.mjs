import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {launch,sleep,root} from './cdp.mjs';
import {bundle} from '../build.mjs';
const out=path.join(root,'docs/capturas/editor'),tmp=path.join(os.tmpdir(),'manifest3-editor.html'),src=f=>fs.readFile(path.join(root,'src',f),'utf8');
const js='"use strict";(()=>{'+await bundle('editor.js')+';window.qa={lanzada:null,abrir(){M_editor_js.abrirEditor({jugar(doc,equipo,ctx){qa.lanzada={id:doc.id,equipo,ctx};qa.s=M_formato_js.empezar(doc,equipo,ctx?.carry)},cerrar(){qa.cerrado=true}})},fin:(c,k)=>M_editor_js.pasoTerminado(c,k,{ambient:50}),F:M_formato_js,B:M_biblioteca_js};qa.abrir();})();';
await fs.writeFile(tmp,'<!DOCTYPE html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>Editor</title><style>'+await src('style.css')+await src('editor.css')+'</style><body><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script></body></html>');
const p=await launch(1440,850),fallos=[];
const exige=(t,v)=>{console.log((v?'✓ ':'✗ ')+t);if(!v)fallos.push(t);};
const toca=async(q,n=0)=>{const r=await p.ev(`(()=>{const l=[...document.querySelectorAll(${JSON.stringify('#editor '+q)})].filter(b=>!b.disabled);const b=l.at(${n});if(!b)return null;b.scrollIntoView({block:'center',inline:'center'});const r=b.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);if(!r)throw Error('No está '+q);await p.click(...r);await sleep(60);};
const e=a=>'[data-e="'+a+'"]',doc=()=>p.ev('qa.B.manis.lista()[0]'),pon=(q,v)=>p.ev(`(()=>{const i=document.querySelector(${JSON.stringify('#editor '+q)});i.value=${JSON.stringify(v)};i.dispatchEvent(new Event('change',{bubbles:true}))})()`);
const chico=()=>p.ev(`(()=>{const l=[...document.querySelectorAll('#editor button,#editor input:not([type=checkbox]):not([hidden]),#editor select')].filter(b=>b.offsetParent&&!b.classList.contains('enlace')).map(b=>[b.getBoundingClientRect(),b.dataset.e||b.dataset.c||b.dataset.p]).filter(([r])=>r.height<43.5||r.width<30).map(([r,n])=>n+' '+Math.round(r.width)+'x'+Math.round(r.height));return l.concat(document.documentElement.scrollWidth>innerWidth?['desborda']:[],[...document.querySelectorAll('#editor main *')].filter(q=>!q.ownerSVGElement&&q.getBoundingClientRect().right>innerWidth+1).slice(0,3).map(q=>'fuera '+q.tagName+' '+(q.dataset.c||q.className)))})()`);
try{
  await p.send('Page.navigate',{url:pathToFileURL(tmp).href});await sleep(700);await p.ev('localStorage.clear()');await p.send('Page.reload');await sleep(700);
  exige('biblioteca vacía',await p.ev("!!document.querySelector('.vacio')"));
  await toca(e('nueva:varios'));let d=await doc();exige('se crea y se guarda',d?.equipos.length===3);
  
  await pon('[data-c="nivel.name"]','La marcha de la tinta');exige('cambia el nombre',(await doc()).nivel.name==='La marcha de la tinta');
  await toca(e('lema:barrio'));exige('cambia el lema',(await doc()).nivel.lema==='barrio');
  await toca(e('tab:bloques'));await toca(e('bloque:artistas'));d=await doc();exige('añade bloque antes de la cola',d.nivel.blocks.at(-2).kind==='artistas'&&d.nivel.blocks.at(-1).kind==='cola');
  await toca(e('persona:'+(d.nivel.blocks.length-2)+':olga'));await toca(e('kit:'+(d.nivel.blocks.length-2)+':ovni'));d=await doc();exige('gente y objetos propios',d.nivel.blocks.at(-2).named?.[0]==='olga'&&d.nivel.blocks.at(-2).kit?.[0]==='ovni');
  await p.shot(out+'/bloques.jpg');
  await toca('[data-c="nivel.blocks.'+(d.nivel.blocks.length-2)+'.n"]+[data-p="1"]');exige('más y menos personas',(await doc()).nivel.blocks.at(-2).n===71);
  await toca(e('deshacer'));exige('deshacer',(await doc()).nivel.blocks.at(-2).n===70);
  await toca(e('tab:ruta'));await p.shot(out+'/ruta.jpg');await toca(e('tramo'));d=await doc();exige('añade tramo',d.ruta.length===4&&d.ruta.at(-1).opts[0].id==='plaza'&&d.nivel.length===d.ruta.at(-1).to);
  await toca(e('opcion:2'));exige('añade alternativa',(await doc()).ruta[2].opts.length===2);
  await toca(e('tab:calle'));await toca(e('tool:puesto'));const antes=(await doc()).nivel.objects.length;await toca('.plano');d=await doc();exige('coloca tocando el plano',d.nivel.objects.length===antes+1);await p.shot(out+'/calle.jpg');
  await toca(e('tab:policia'));await toca('[data-c="@cordon"]');exige('pone cordón',(await doc()).nivel.cordon>0);
  await toca(e('tab:grupos'));await toca(e('grupo'));d=await doc();exige('grupo nuevo con bloque libre',d.equipos.length===4&&d.equipos[3].foco[0].startsWith('artistas')&&d.equipos[3].lead==='olga');
  await toca(e('objetivo:3'));await toca(e('tab:revisar'));exige('avisa de lo imposible',await p.ev("/Nadie de/.test(document.querySelector('.avisos').textContent)"));
  await toca(e('tab:grupos'));await pon('[data-c="equipos.3.objetivos.1.k"]','teatro');await p.shot(out+'/grupos.jpg');
  exige('queda lista',(await p.ev("document.querySelector('header p').textContent")).includes('Lista'));
  await toca(e('probar:grupo-4'));exige('se lanza con su grupo',await p.ev("qa.lanzada.equipo==='grupo-4'&&qa.s.ctrl==='olga'&&!document.querySelector('#editor')"));
  await p.ev('qa.abrir()');await toca(e('compartir:'+d.id));await sleep(300);const cod=await p.ev("document.querySelector('#ed-codigo').value");exige('da un código',cod.startsWith('MANI1.'));await toca(e('cierra'));
  await toca(e('importar'));await p.ev(`document.querySelector('#ed-codigo').value=${JSON.stringify(cod)}`);await toca(e('importa'));await sleep(300);exige('importa sin pisar la otra',await p.ev('qa.B.manis.lista().length===2'));
  await toca(e('importar'));await p.ev("document.querySelector('#ed-codigo').value='{\"formato\":1,\"nivel\":{\"name\":\"<img src=x onerror=qa.mal=1>\"}}'");await toca(e('importa'));await sleep(300);exige('lo que llega de fuera no se ejecuta',!await p.ev('qa.mal'));
  await toca(e('lugar:manis'));await toca(e('nueva:varios'));await toca(e('tab:ruta'));const m0=await doc();await toca(e('conMapa'));
  const mapa=async(x,y)=>{const r=await p.ev("(()=>{const l=document.querySelector('#ed-mapa .lienzo');l.scrollIntoView({block:'center'});const r=l.getBoundingClientRect();return [r.x,r.y,r.width,r.height]})()");await p.click(r[0]+r[2]*x,r[1]+r[3]*y);await sleep(120);};
  await mapa(.2,.3);exige('con un punto no cambia nada',!(await doc()).mapa);await mapa(.75,.7);let r=await doc();exige('marca la ruta en la ciudad',r.mapa?.ciudad==='valencia'&&r.ruta[0].opts[0].id!==m0.ruta[0].opts[0].id&&r.nivel.length===r.ruta.at(-1).to);
  await toca('#ed-mapa [data-p="sugerir"]');r=await doc();console.log('  desvíos',r.mapa.desvios?.length||0,'opciones',r.ruta.map(g=>g.opts.length).join());exige('el plano sigue en su sitio',await p.ev("!!document.querySelector('#ed-mapa .lienzo svg')"));
  await toca('#ed-mapa [data-p="mas"]');exige('los botones del plano no rompen el editor',!p.errors.length);
  await pon('[data-c="ruta.0.opts.0.name"]','Mi salida');const l0=(await doc()).mapa.largo;await toca('[data-c="@largoReal"]+[data-p="1"]');r=await doc();exige('cambia el largo y conserva el nombre',r.mapa.largo===l0+10&&r.ruta[0].opts[0].name==='Mi salida');
  await toca(e('deshacer'));exige('deshacer vuelve al largo anterior',(await doc()).mapa.largo===l0);exige('la ruta real se puede jugar',await p.ev("!qa.F.revisar(qa.B.manis.lista()[0]).some(a=>a.grave)"));
  await p.ev("document.querySelector('.nota')?.remove();document.querySelector('#editor main').scrollTop=90");await sleep(150);await p.shot(out+'/ruta-real.jpg');await p.size(390,844,true);await sleep(200);const mal=await chico();exige('móvil, ruta real'+(mal.length?': '+mal.slice(0,6).join(' | '):''),!mal.length);await p.ev("document.querySelector('#ed-mapa .lienzo').scrollIntoView({block:'end'})");await sleep(150);await p.shot(out+'/movil-ruta-real.jpg');await p.size(1440,850);await sleep(150);
  await toca(e('sinMapa'));exige('se puede dejar el mapa',!(await doc()).mapa);await toca(e('atras'));await toca(e('borrar:'+r.id));await toca(e('borrarSi:'+r.id));
  await toca(e('lugar:campanas'));await toca(e('nuevaCampana'));for(const i of [0,1])await toca('[data-e^="paso:c-"]',-1);const c=await p.ev('qa.B.campanas.lista()[0]');exige('campaña con dos manis',c.pasos.length===2);exige('una mani recién añadida no sale como cambiada',!await p.ev("!!document.querySelector('[data-e^=renueva]')"));
  await pon('[data-c="pasos.0.antes"]','La víspera, el barrio todavía duerme.');await sleep(4300);await p.shot(out+'/campana.jpg');
  await toca(e('jugarCampana'));const n=await p.ev("qa.lanzada.ctx&&qa.fin(qa.lanzada.ctx,'mision')");exige('al terminar pasa a la siguiente',n?.ctx.paso===1&&!!n.ctx.carry);exige('la última cierra la campaña',await p.ev("qa.fin({campana:'"+c.id+"',paso:1},'mision')===null"));
  await p.ev('qa.abrir()');await toca(e('lugar:manis'));await toca(e('editar:'+d.id));await p.ev("(()=>{const i=document.querySelector('[data-c=\"@fondo\"]');i.value=9000;i.dispatchEvent(new Event('input',{bubbles:true}));const t=performance.now();i.dispatchEvent(new Event('change',{bubbles:true}));qa.t=performance.now()-t})()");exige('nueve mil de fondo en menos de medio segundo',await p.ev('qa.t<500'));console.log('  ms',Math.round(await p.ev('qa.t')));await p.shot(out+'/diez-mil.jpg');
  await p.size(390,844,true);await p.ev("document.querySelector('[data-e=\"tab:grupos\"]').click()");await sleep(200);
  for(const t of ['mani','bloques','ruta','calle','policia','grupos','revisar']){await toca(e('tab:'+t));if(t==='bloques')await p.ev("document.querySelector('[data-e^=\"abre:batucada\"]').click()");await sleep(80);const l=await chico();exige('móvil, '+t+(l.length?': '+l.slice(0,6).join(' | '):''),!l.length);await p.ev("document.querySelector('#editor main').scrollTop=0;document.querySelector('.plano').scrollLeft=1e6");if(['bloques','grupos'].includes(t))await p.shot(out+'/movil-'+t+'.jpg');}
  await p.size(844,390,true);await sleep(150);exige('móvil tumbado deja sitio al panel',await p.ev("document.querySelector('#editor main').clientHeight>150"));
  exige('sin errores ni red',!p.errors.length&&!p.requests.length);if(p.errors.length)console.log(p.errors.slice(0,3));
}finally{await p.close();await fs.rm(tmp,{force:true});}
if(fallos.length){console.log(fallos.length+' fallos');process.exitCode=1;}
