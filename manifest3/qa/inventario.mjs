import assert from 'node:assert/strict';
import {launch,sleep} from './cdp.mjs';
const out=process.argv[2]||'qa/inventario',solo=process.argv[3];
const PC=[1280,760,false],V=[390,844,true],H=[844,390,true];
const cerca=`const S=qa.s,L=()=>qa.lead(S),G=i=>S.people.find(p=>p.id===i),pon=(p,x,y)=>{p.x=p.ox=x;p.y=p.oy=y;p.ord='sola';p.stay=true;p.tx=null;};`;
const en=(p,x)=>p.ev('(()=>{'+cerca+x+'})()');
async function empieza(p,m){await p.open(process.env.PAGINA||'Jugar.html');await p.until('window.qa&&!!qa.s&&qa.modo==="menu"',30000);await p.ev(`qa.mision('${m}',null)`);await sleep(600);await p.press('ans:0');await sleep(700);}
const PRUEBAS={
  async inventario(p,n){
    await empieza(p,'papel');await p.ev("qa.P.accion('ficha:'+qa.s.ctrl)");await sleep(500);
    const k=await en(p,"return L().items.find(k=>!['dni','movil','camara','poema'].includes(k))");await p.press('obj:'+await p.ev('qa.s.ctrl')+'|'+k);await sleep(400);await p.shot(out+'/inventario-'+n+'.jpg');
    assert.equal(await p.ev("document.querySelectorAll('#modal [data-a^=\"dar:\"]').length"),0,'sigue la lista de dar');return k;
  },
  async arrastrar(p,n){
    const dedo=n!=='pc',toca=(type,x,y)=>p.send('Input.dispatchTouchEvent',{type,touchPoints:type==='touchEnd'?[]:[{x,y,id:0}]});
    const baja=(x,y)=>dedo?toca('touchStart',x,y):p.mouse('mousePressed',x,y),mueve=(x,y)=>dedo?toca('touchMove',x,y):p.mouse('mouseMoved',x,y),sube=(x,y)=>dedo?toca('touchEnd',x,y):p.mouse('mouseReleased',x,y);
    const centro=q=>p.ev(`(()=>{const e=document.querySelector('${q}');if(!e?.offsetParent)return null;const r=e.getBoundingClientRect();return [r.x+r.width/2,r.y+r.height/2]})()`);
    const lleva=async(de,a,foto)=>{await baja(...de);const c=await a(0);for(let i=1;i<=6;i++){await mueve(de[0]+(c[0]-de[0])*i/6,de[1]+(c[1]-de[1])*i/6);await sleep(40);}const d=await a(1);await mueve(...d);await sleep(250);if(foto)await p.shot(out+'/'+foto+'-'+n+'.jpg');await sube(...d);await sleep(400);};
    if(dedo)await p.send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5});
    await empieza(p,'papel');await sleep(6000);const k=await en(p,"return L().items.find(k=>!['dni','movil','camara','poema'].includes(k))");
    const id=await en(p,`const g=[...document.querySelectorAll('#yo .gente [data-a]')].map(b=>b.dataset.a.slice(6));return g.find(i=>{const q=G(i);return !q.items.includes('${k}')&&q.items.length<5;})`);assert.ok(id,'nadie a quien dar');
    const obj='.lleva [data-a$="|'+k+'"]',cara='#yo .gente [data-a="tocar:'+id+'"]',tiene=i=>en(p,`return G('${i}').items.includes('${k}')`),yo=await p.ev('qa.s.ctrl');
    const hasta=async i=>i?await centro(cara):(await centro(cara))||[innerX,innerY];const [innerX,innerY]=await p.ev('[innerWidth/2,innerHeight/2]');
    await lleva(await centro(obj),hasta,'arrastrar');assert.equal(await p.ev('qa.modal'),'dar','no pide confirmación');assert.ok(!await tiene(id),'se pasa sin confirmar');await p.shot(out+'/confirmar-'+n+'.jpg');
    await p.press('close');await sleep(300);assert.ok(await tiene(yo),'al decir que no, se pierde');
    await lleva(await centro(obj),hasta);await p.press('dar:'+k+'|'+id);await sleep(400);assert.ok(await tiene(id)&&!await tiene(yo),'no se ha pasado');assert.equal(await p.ev('qa.modal'),'');
    const otro=await en(p,`const a=L();a.items.push('panfleto');a.cant.panfleto=3;qa.P.pintar();return a.items.includes('panfleto')`);assert.ok(otro);await sleep(300);const pan='.lleva [data-a$="|panfleto"]';
    await lleva(await centro(pan),async()=>[innerX,8]);assert.equal(await p.ev('qa.modal'),'','soltar en el vacío no debe preguntar');assert.ok(await en(p,"return L().items.includes('panfleto')"));
    const c=await centro(pan);await baja(...c);await sleep(40);await sube(...c);await sleep(400);assert.equal(await p.ev('qa.modal'),'ficha','tocar ya no abre la ficha');await p.ev('qa.P.cerrar()');await sleep(200);
    const calle=await p.ev(`(()=>{const s=qa.s;for(const q of s.people){if(q.role!=='mani'||q.id===s.ctrl)continue;const [X,Y]=qa.escena.pantalla(q.x,q.y);for(const dy of [30,50,70]){const y=Y-dy;if(X<10||X>innerWidth-10||y<0||document.elementFromPoint(X,y)?.id!=='stage')continue;const h=qa.escena.tocar(s,X,y);if(h?.k==='persona'&&h.p.id!==s.ctrl)return [X,y,h.p.id];}}return null})()`);assert.ok(calle,'nadie en la calle');
    await lleva(await centro(pan),async()=>calle.slice(0,2),'arrastrar-calle');const m=await p.ev('qa.modal'),x=await p.ev("document.querySelector('#arrastre span').textContent");assert.ok(m==='dar'||x,'ni pregunta ni explica');return k+' a '+id+' · calle: '+(m||x);
  },
  async dni(p,n){
    await empieza(p,'papel');const id=await en(p,"return S.people.find(p=>p.b===L().b&&p.items.includes('dni')&&p.id!==S.ctrl).id");
    await p.ev(`qa.P.accion('ficha:${id}')`);await sleep(600);await p.shot(out+'/dni-'+n+'.jpg');
    assert.ok(await p.ev("!!document.querySelector('.dni-doc')"),'aún no es el documento nuevo');
    await p.ev("document.querySelector('.dni-toque').click()");await sleep(900);await p.shot(out+'/dni-dorso-'+n+'.jpg');
    await p.press('ficha:'+id);await sleep(400);assert.equal(await p.ev('qa.modal'),'ficha');return id;
  },
  async piedra(p,n){
    await empieza(p,'tapadas');const junto=()=>en(p,"const o=S.objects.find(o=>o.k==='escombros');pon(L(),o.x+.8,o.y+.5);const c=S.people.find(q=>q.role==='calle'&&!q.no);pon(c,o.x+2.5,o.y+.5);c.talkAt=-99;for(const q of S.people)if(q!==c&&Math.abs(q.x-o.x)<5)q.talkAt=S.time;qa.v.mira=null;");await junto();await sleep(1200);await p.shot(out+'/piedra-antes-'+n+'.jpg');
    await junto();assert.ok(await p.ev("qa.hacer('hablar')"),'no recoge');await sleep(500);assert.ok(await en(p,"return L().items.includes('piedra')"),'sin piedra');await p.shot(out+'/piedra-'+n+'.jpg');return 'recogida';
  },
  async infiltrado(p,n){
    await empieza(p,'tapadas');const id=await p.ev('qa.s.infil.id');const r=[];let visto=false;
    for(let i=0;i<14&&!await p.ev('qa.s.infil.found');i++){
      await p.until(`qa.s.people.find(p=>p.id==='${id}').v<2.2`,6000);
      await en(p,`const q=G('${id}'),a=L();for(const o of S.people)if(o!==q&&o!==a&&Math.abs(o.x-q.x)<3)o.talkAt=S.time;q.talkAt=-99;pon(a,q.x-.4,q.y);`);await p.ev("qa.hacer('hablar')");
      await p.until("qa.s.ev?.k==='charla'",4000);await sleep(300);const e=await p.ev("qa.s.ev.id+' '+(qa.s.infil.vistas[qa.s.infil.id]||[]).length");r.push(e);const c=+e.split(' ')[1];
      if(c===2&&!visto){visto=true;await p.shot(out+'/infiltrado-pistas-'+n+'.jpg');}
      if(c>=3){await p.shot(out+'/infiltrado-senalar-'+n+'.jpg');await p.press('ans:2');}
      else {await p.press('ans:'+(i%2?0:1));await sleep(250);if(await p.ev("qa.s.ev?.k==='pista'")){if(!i)await p.shot(out+'/infiltrado-fijarse-'+n+'.jpg');await p.press('ans:0');}}
      await sleep(300);
    }
    assert.ok(await p.ev('qa.s.infil.found'),'no se descubre: '+r);await sleep(700);await p.shot(out+'/infiltrado-se-va-'+n+'.jpg');return r.length+' charlas';
  },
  async trato(p,n){
    await empieza(p,'papel');const q=await en(p,"const a=L(),q=S.people.find(p=>p.role==='calle'||p.b!==a.b&&p.role==='mani'),r=S.people.filter(p=>p.role==='mani'&&p.b===a.b).find(p=>qa.lead&&p.id!==a.id);const c=S.people.filter(p=>p.role==='mani'&&p.b!==a.b&&p.id.includes('.')&&!p.kid)[0];const o=S.people.filter(p=>p!==c&&p!==a);pon(a,c.x-.8,c.y);for(const p of o)if(Math.abs(p.x-c.x)<4)p.talkAt=S.time;return c.id");
    await sleep(300);await p.ev("qa.hacer('hablar')");await sleep(1300);await p.shot(out+'/trato-'+n+'.jpg');return q+' '+await p.ev("JSON.stringify({ev:qa.s.ev,voz:qa.s.speech.map(b=>b.text)})");
  }
};
const plan=[['inventario','pc',PC],['inventario','vertical',V],['arrastrar','pc',PC],['arrastrar','vertical',V],['arrastrar','horizontal',H],['dni','pc',PC],['dni','vertical',V],['dni','horizontal',H],['piedra','pc',PC],['infiltrado','pc',PC],['infiltrado','vertical',V],['trato','pc',PC]].filter(q=>!solo||q[0]===solo);
async function una([k,n,[w,h,m]]){
  const p=await launch(w,h);try{await p.size(w,h,m);const r=await PRUEBAS[k](p,n);assert.deepEqual(p.errors,[]);return k+' '+n+' bien: '+r;}catch(e){process.exitCode=1;await p.shot(out+'/falla-'+k+'-'+n+'.jpg').catch(()=>{});return k+' '+n+' FALLA: '+e.message.slice(0,300)+' '+p.errors.join('|').slice(0,300);}finally{await p.close();}
}
const cola=[...plan];await Promise.all([1,2,3].map(async()=>{while(cola.length)console.log(await una(cola.shift()));}));
