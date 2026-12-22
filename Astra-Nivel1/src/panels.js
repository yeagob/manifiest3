import {acts, unavailable, newspaper, sectors, PHONES, phase, leader, standing, inSquare, atMarket, MAP, RULES, clamp} from './sim.js';

export const esc = s => String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k]);
export const icon = n => '<svg aria-hidden="true"><use href="#i-'+n+'"/></svg>';
export const action = (name,label,css='') => '<button class="cut '+css+'" data-act="'+name+'">'+label+icon('arrow')+'</button>';
export const timeString = t => Math.max(0,Math.floor(t/60)).toString().padStart(2,'0')+':'+Math.floor(Math.max(0,t)%60).toString().padStart(2,'0');

const heading = (section,title) => '<div class="sectionTag">'+section+'</div><h2 id="modalHeading">'+title+'</h2>';
const response = (id,name,note,css='',disabled=false) =>
  '<button class="cut response '+css+'" data-act="'+id+'" '+(disabled?'disabled':'')+'><strong>'+name+'</strong><small>'+note+'</small></button>';

export function phonePanel(s){
  const n=phase(s),info=PHONES[n],used=s.contacts[n];
  const next=['La radio te espera en la avenida.','La asociación vecinal te escribirá al llegar al cordón.','Podrás iniciar un directo al llegar a la plaza.','Este es el último contacto de la marcha.'];
  return '<div class="eyebrow">MÓVIL &nbsp; / &nbsp; '+sectors[n]+'</div><h2 id="modalHeading">'+info.title+'</h2>'+
    '<div class="phoneText"><b>'+info.from+'</b><p>'+(used?info.done:info.text)+'</p></div>'+
    '<p class="caller">'+next[n]+'</p>'+(used?action('close','Volver a la marcha'):action('call',info.button));
}

export function actsPanel(s){
  const lines=acts.map(item=>{
    const reason=unavailable(s,item.id);
    const label=item.id==='dance'&&s.dancing?'Dejar de bailar':item.name;
    return response('act_'+item.id,label,reason||item.note,item.id==='dance'||item.id==='care'?'':'secondary',!!reason);
  }).join('');
  return heading('La marcha / '+(atMarket(s)?'El mercado':sectors[phase(s)]),'Acciones')+
    '<div class="ledger"><b>'+s.joinedCount+' personas</b><span>Confianza '+Math.round(s.trust)+'</span><span>Tensión '+Math.round(s.tension)+'</span></div>'+
    '<div class="actionsList">'+lines+'</div>'+action('close','Volver','secondary');
}

export function confirmPanel(id){
  const info=acts.find(a=>a.id===id);
  return heading('Decisión de la marcha',info.name)+
    '<p>'+info.note+'</p><p>Esta decisión queda en la historia del barrio.</p>'+
    response('yes_'+id,'Confirmar','Asumir las consecuencias','danger')+action('actions','Cambiar de idea','secondary');
}

export function encounter(s){
  if(s.event==='line'){
    return heading('03 / La avenida','El cordón')+
      '<p>La escolta se detiene. Al otro lado de la fila está el Ayuntamiento. «Venimos de la imprenta. Solo queremos que nos escuchen».</p>'+
      response('line_quiet','Pedir paso en silencio','Eli habla por el grupo. La gente espera con las manos en alto.')+
      response('line_shout','Encararse','La indignación estalla. El grupo se expone a perder apoyos.','secondary');
  }
  const who=esc(s.companion);
  return heading('04 / Unos minutos después','¿Y ahora?')+
    '<p>'+who+' tiembla en mitad de la plaza. Alguien te pide que guardes constancia de lo que acaba de pasar.</p>'+
    response('end_friend','Acompañar a '+who,(s.contacts[1]||s.contacts[3])?'Hay otras voces para contar lo que pasó.':'Sin la grabación, quedarán vuestras palabras.')+
    response('end_record','Guardar el testimonio',s.contacts[2]?'La asociación puede acompañar a '+who+'.':who+' tendrá que volver sin compañía.','secondary');
}

export function ending(s){
  const newspaperName='<div class="newsstamp"><span>San Telmo</span><span>Edición de mañana</span></div><div class="newspaper">La Voz del Barrio</div>';
  if(!s.won){
    return newspaperName+'<h2 id="modalHeading">El turno se acaba</h2><p>La imprenta cierra por hoy. Todavía puedes llegar a la plaza y sostener la protesta.</p>'+
      action('extra','Seguir sin límite de tiempo')+action('restart','Volver a empezar','secondary')+action('menu','Portada','secondary');
  }
  const n=newspaper(s);
  return newspaperName+'<h2 id="modalHeading">'+esc(n.testimony)+'</h2>'+
    '<p>'+esc(n.picture)+' '+esc(n.proof)+'</p>'+
    '<p class="eyewitness">'+esc(n.friend)+'</p>'+
    '<div class="report"><span>'+s.departures+' abandonos</span><span>'+s.affected+' sin apoyo</span><span>Confianza '+Math.round(s.trust)+'/100</span></div>'+
    '<p class="lastWord">'+esc(n.market)+'<br>Hoy cerraban una imprenta. Ahora hay un barrio entero que exige respuestas.</p>'+
    '<p class="lastWord"><b>Aquí empieza Manifiest.</b></p>'+
    action('restart','Otra marcha')+action('menu','Portada','secondary');
}

export function helpPanel(){
  const controls=[
    ['WASD / flechas','Camina o pulsa el suelo. Mayús acelera.'],
    ['E · Hablar','Habla con quien esté más cerca o toca a un vecino. Puede traer a una amiga.'],
    ['Q · Música','La batucada suma gente y consume energía. Cuando falte energía, deja descansar al grupo.'],
    ['B · Bailar','Las personas de la marcha bailan. Funciona con o sin batucada.'],
    ['X · Acciones','Escucha al grupo o elige cómo expresarte. En el mercado también puedes pintar o cambiar el destino del decorado.'],
    ['M · Móvil','Hay un contacto distinto en cada tramo. Las llamadas son parte de la ficción.'],
    ['Tab · Táctica','Arrastra para seleccionar. Pulsa el suelo para dar una orden. Sin selección va toda la marcha.'],
    ['Mapa','Usa la rueda para acercarte y el minimapa para centrarte. Doble clic en un compañero para llevarlo.'],
    ['R / F','Reagrupa con R. En la plaza, F alza las pancartas. No te muevas durante 8 segundos.'],
    ['Esc / 2 / J','Pausa, velocidad doble y diario.']
  ].map(([k,t])=>'<li><b>'+k+'</b>'+t+'</li>').join('');
  return heading('Guía de bolsillo','Cómo marchar')+
    '<p>El Ayuntamiento está al norte. Allí, mantén a 10 personas quietas con las pancartas en alto durante 8 segundos.</p>'+
    '<ul class="keys">'+controls+'</ul>'+action('close','Entendido');
}

export function logPanel(s){
  const entries=s.news.map(e=>'<li><time>'+timeString(e.time)+'</time>'+esc(e.text)+'</li>').join('');
  return heading('Objetivo y diario','El primer día')+
    '<p>Reúne a diez personas. Atravesad el mercado, llegad hasta el cordón y protestad durante ocho segundos frente al Ayuntamiento.</p>'+
    '<div class="ledger"><span>Confianza '+Math.round(s.trust)+'/100</span><span>Abandonos '+s.departures+'</span></div>'+
    '<ul class="journal">'+entries+'</ul>'+action('close','Volver');
}

export function brief(s, over, touch){
  const a=leader(s),n=s.joinedCount,still=standing(s).length;
  let goal,guide,percent;
  if(s.rallied){
    goal=still>=RULES.goal?'Pancartas arriba · '+Math.max(0,Math.ceil(RULES.hold-s.hold))+' s':'En la plaza · '+still+' / 10 en pie';
    percent=100*s.hold/RULES.hold;
    guide='Mantén la posición. La marcha se está reuniendo.';
  }else if(n<RULES.goal){
    goal='Suma gente · '+n+' / 10';percent=n*10;
    guide=over?'Pulsa el suelo para mover la marcha. Usa Calle para hablar.':s.beat?'Acércate a la gente. El ritmo atrae al barrio.':touch?'Toca a alguien con +, o usa Música.':'WASD o clic para caminar · E para hablar · Q para tocar';
  }else if(inSquare(a)){
    goal='Alza las pancartas';percent=100;
    guide=touch?'Pulsa Protestar y mantén la posición.':'F · Protestar. El grupo se reunirá a tu alrededor.';
  }else{
    const to=s.route?MAP.centre:MAP.barrier;
    goal=(s.route?'Ayuntamiento':'Llega al cordón')+' · '+Math.round(Math.hypot(a.x,a.z-to))+' m';
    percent=100*clamp((MAP.start-a.z)/(MAP.start-to),0,.98);
    guide=over?'Pulsa la plaza dorada del Ayuntamiento para enviar al grupo.':
      touch?'Toca el suelo o usa Táctica para dirigir la marcha.':'Avanza con W o ↑. Tab abre la vista táctica.';
    if(atMarket(s)){
      if(!s.painted&&!s.fire) guide=(touch?'Acciones':'X · Acciones')+' · Puedes dejar tu huella en el mercado.';
      else if(!s.split) guide='A la izquierda, libros. A la derecha, música. Los dos caminos llegan al Ayuntamiento.';
    }
    if(!s.route&&a.z<=13&&!s.contacts[2]) guide='La asociación vecinal te ha escrito. Mira el móvil.';
  }
  if(over&&!s.rallied&&s.selected.length)guide=s.selected.length+' seleccionados · Pulsa el suelo para moverlos o reagrupa a todos.';
  const i=phase(s);
  return {goal,guide,percent,sector:'0'+(i+1)+' / '+(i===1&&atMarket(s)?'El mercado':i===1?'La avenida':sectors[i])};
}

export function cut(s, preview){
  if(s.event||s.over) return null;
  if(s.opening)return ['La avenida',s.route==='quiet'?'La fila se abre en silencio.':'El cordón se rompe entre gritos.'];
  if(s.cinematic){
    const t=s.codaTime;
    return ['Plaza del Ayuntamiento',
      t<1.65?'Ocho segundos en silencio.':t<3.3?'La policía avanza. Se oyen golpes secos.':
      t<5.2?'El gas borra las caras.':t<7.3?'Las pancartas caen al suelo.':'Alguien llama a '+s.companion+'.'];
  }
  if(preview==='paint')return ['Mercado de San Telmo','«La tinta no se borra».'];
  if(preview==='fire')return ['Mercado de San Telmo','El decorado arde. Parte del grupo se marcha.'];
  if(preview==='face')return ['La escolta','Suben las voces. La confianza se resiente.'];
  return null;
}