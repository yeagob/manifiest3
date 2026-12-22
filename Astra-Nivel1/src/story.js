import {MAP, RULES, leader, followers, atMarket, journal, clamp, beginGait, finishGait, move, angleToward} from './route.js';

export const PHONES = [
  {from:'Taller de impresión', title:'Avisar al turno de tarde', text:'Lía, Leo y Ana saldrán de la imprenta. Os acompañarán hasta el Ayuntamiento.', button:'Llamar a tres compañeros', done:'El turno de tarde se une a la marcha.'},
  {from:'Radio del barrio', title:'Que se escuche la calle', text:'Una periodista del barrio quiere dar voz a la marcha. Si la invitas ahora, podrá contar cómo empezó todo.', button:'Invitar a la radio', done:'Radio San Telmo ya está en la calle.'},
  {from:'Asociación vecinal', title:'Una red de apoyo', text:'Dos voluntarios se ofrecen a recibir a quien necesite salir de la marcha. Su apoyo seguirá ahí al terminar.', button:'Aceptar la ayuda', done:'Dos vecinas han abierto el local de la asociación.'},
  {from:'Canal de la imprenta', title:'Emitir desde la plaza', text:'Las familias de la imprenta podrán ver qué sucede frente al Ayuntamiento. El vídeo quedará en el archivo del barrio.', button:'Empezar el directo', done:'El barrio os está viendo en directo.'}
];
export const sectors = ['La imprenta', 'El mercado', 'El cordón', 'El Ayuntamiento'];

export function narrative(){
  return {
    tension: 8, trust: 54, route: '', opening: 0, event: '', cinematic: false,
    codaTime: 0, signal: -1, rallySize: 0, affected: 0, companion: '', response: '',
    dancing: false, danced: false, painted: false, fire: false, argued: false,
    fireAt: -50, paintAt: -50, arguedAt: -50, calmAt: -50, careCount: 0,
    departures: 0, split: '', marketSeen: false, archive: 0, resolved: false
  };
}

export const acts = [
  {id:'dance', name:'Bailar', note:'La marcha baila al ritmo de la calle. Mejora el ambiente y consume energía.'},
  {id:'paint', name:'Hacer una pintada', note:'Un mural con la voz del taller. Sube la conciencia local y un poco la tensión.'},
  {id:'face', name:'Encararse con la policía', note:'Un cruce de gritos se hace noticia. Aumenta la tensión y alguien se marcha.'},
  {id:'fire', name:'Incendiar el decorado vacío', note:'El decorado del mercado se pierde. Dos personas abandonan la marcha y se rompe la confianza.'},
  {id:'care', name:'Hacer una pausa y escuchar', note:'Da un respiro a la gente. Baja la tensión y recupera energía.'}
];

export function unavailable(s, id){
  if(s.cinematic || s.over || s.event || s.opening > 0) return 'Ahora no.';
  if(s.rallied) return 'Baja las pancartas primero.';
  if(id === 'dance' && !s.dancing && leader(s).energy < 8) return 'Deja descansar al grupo.';
  if(id === 'paint' && s.painted) return 'El mural ya está firmado.';
  if(id === 'fire' && s.fire) return 'El decorado se ha perdido.';
  if((id === 'fire' || id === 'paint') && !atMarket(s)) return 'Solo en el mercado.';
  if(id === 'face' && s.argued) return 'Ya ha habido un enfrentamiento.';
  if(id === 'face' && s.route) return 'La escolta se ha retirado.';
  if(id === 'care' && s.time - s.calmAt < 12) return 'Espera ' + Math.ceil(12 - (s.time - s.calmAt)) + ' s.';
  return '';
}

function leave(s, n){
  let count = 0;
  for(const a of [...s.people].reverse()){
    if(count === n) break;
    if(!a.joined || a.id === s.controlled || a.id < 4) continue;
    a.joined = false;
    a.away = true;
    a.target = null;
    a.mode = 'leave';
    a.ox = a.x < 0 ? -10.7 : 10.7;
    a.oz = Math.min(MAP.south, a.z + 7);
    s.selected = s.selected.filter(id => id !== a.id);
    s.joinedCount--;
    s.departures++;
    count++;
  }
  return count;
}

function tension(s, value){
  s.tension = clamp(s.tension + value, 0, 100);
}

export function act(s, id){
  if(unavailable(s, id)) return false;
  switch(id){
    case 'dance':
      s.dancing = !s.dancing;
      s.danced = true;
      journal(s, s.dancing ? 'Marcos marca el paso. La calle se pone a bailar.' : 'La gente deja de bailar.', 'song');
      return true;
    case 'paint':
      s.painted = true;
      s.paintAt = s.time;
      s.awareness = clamp(s.awareness + 21, 0, 100);
      s.trust = clamp(s.trust + 8, 0, 100);
      tension(s, 8);
      journal(s, '«La tinta no se borra». El mural queda en el mercado.', 'art');
      return true;
    case 'face': {
      s.argued = true;
      s.arguedAt = s.time;
      tension(s, 23);
      s.trust = clamp(s.trust - 8, 0, 100);
      s.media = clamp(s.media + 12, 0, 100);
      const n = leave(s, 1);
      journal(s, 'Hay gritos y un empujón.' + (n ? ' Una persona decide volver a casa.' : ' El grupo se inquieta.'), 'shock');
      return true;
    }
    case 'fire': {
      s.fire = true;
      s.fireAt = s.time;
      tension(s, 35);
      s.trust = clamp(s.trust - 26, 0, 100);
      s.media = clamp(s.media + 20, 0, 100);
      const n = leave(s, 2);
      journal(s, 'El decorado se quema.' + (n ? ' Abandonos: ' + n + '.' : '') + ' El mercado queda en silencio.', 'shock');
      return true;
    }
    case 'care':
      s.calmAt = s.time;
      s.careCount++;
      s.beat = false;
      s.dancing = false;
      tension(s, -13);
      s.trust = clamp(s.trust + 9, 0, 100);
      for(const p of followers(s)){
        p.energy = clamp(p.energy + 16, 0, 100);
        p.mode = 'follow';
        p.target = null;
        p.approach = null;
      }
      journal(s, 'Compartís agua, nombres y un momento de calma.', 'join');
      return true;
    default: return false;
  }
}

// The barrier is one authored civic encounter, not a physical combat simulator.
export function resolveLine(s, path){
  if(s.event !== 'line' || !['quiet', 'shout'].includes(path)) return false;
  s.event = '';
  s.route = path;
  s.opening = RULES.opening;
  s.beat = false;
  s.dancing = false;
  if(path === 'quiet'){
    tension(s, -7);
    s.trust = clamp(s.trust + 14, 0, 100);
    journal(s, 'Se hace un silencio. Una agente escucha a Eli. La fila se abre.', 'phase');
  } else {
    tension(s, 24);
    s.trust = clamp(s.trust - 12, 0, 100);
    s.media = clamp(s.media + 12, 0, 100);
    s.arguedAt = s.time;
    const n = leave(s, 1);
    journal(s, 'Un forcejeo rompe el cordón.' + (n ? ' Una persona se retira.' : ' Nadie queda atrás.'), 'shock');
  }
  return true;
}

export function startDispersal(s){
  s.cinematic = true;
  s.dancing = false;
  s.beat = false;
  s.codaTime = 0;
  s.rallySize = followers(s).filter(a => a.mode === 'protest').length;
  s.affected = Math.max(1, Math.min(7, 3 + Math.floor(s.tension / 19) - (s.contacts[2] ? 2 : 0) - (s.careCount ? 1 : 0)));
  const companion = followers(s).find(a => a.id !== s.controlled && a.mode === 'protest') || followers(s)[1];
  s.companion = companion.name;
  s.companionId = companion.id;
  s.selected = [];
  for(const a of s.people){
    a.exitX = clamp(a.x + (a.id % 2 ? 1 : -1) * (2 + a.id % 5), MAP.left, MAP.right);
    a.exitZ = Math.min(MAP.south, a.z + 12 + a.id % 12);
    a.approach = null;
    a.target = null;
  }
  journal(s, 'La plaza estaba quieta.', 'hush');
}

export function runDispersal(s, dt){
  const before = s.codaTime;
  s.codaTime += dt;
  const t = s.codaTime;
  for(const beat of [1.65, 3.3, 5.2]){
    if(before < beat && t >= beat){
      s.signal = t;
      journal(s, beat === 1.65 ? 'La policía disuelve la concentración.' : beat === 3.3 ? 'La plaza se llena de niebla.' : 'Las pancartas caen al suelo.', 'shock');
    }
  }
  for(const p of s.people){
    beginGait(p);
    if(t > 1.85 + (p.id % 8) * .145){
      p.sign = false;
      p.mode = 'scatter';
      if(p.id === s.companionId){
        p.mode = 'shaken';
        p.angle = angleToward(p.angle, Math.PI, 5 * dt);
      } else if(p.id === s.controlled){
        p.angle = angleToward(p.angle, Math.PI * .72, 4 * dt);
      } else {
        move(p, p.exitX, p.exitZ, 2.9 + (p.id % 5) * .38, dt, MAP.north);
      }
    }
    finishGait(p, dt);
  }
  if(t >= RULES.coda) s.event = 'aftermath';
}

export function aftermath(s, choice){
  if(s.event !== 'aftermath' || !['friend', 'record'].includes(choice)) return false;
  s.event = '';
  s.response = choice;
  s.archive = (s.contacts[1] ? 1 : 0) + (s.contacts[3] ? 1 : 0) + (choice === 'record' ? 1 : 0);
  if(choice === 'friend'){
    s.affected = Math.max(0, s.affected - 1);
    s.trust = clamp(s.trust + 16, 0, 100);
  } else {
    s.media = clamp(s.media + 22, 0, 100);
  }
  s.resolved = true;
  s.cinematic = false;
  s.over = true;
  s.won = true;
  return true;
}

export function newspaper(s){
  const testimony = s.archive >= 2 ? 'Todo el barrio lo vio' : s.response === 'friend' ? 'Volvimos a buscarnos' : 'La foto que quedó';
  const picture = s.route === 'quiet'
    ? 'El cordón se abrió sin forcejeos. La policía dispersó a ' + s.rallySize + ' personas que ya estaban quietas.'
    : 'Hubo un forcejeo en el cordón. Más tarde, la policía dispersó a ' + s.rallySize + ' personas que ya estaban quietas.';
  const proof = s.archive > 1 ? 'Quedaron varias versiones independientes de lo ocurrido.' : s.archive === 1 ? 'Alguien consiguió guardar un testimonio.' : 'Aún no hay imágenes. El barrio tendrá que contarlo.';
  const friend = s.response === 'friend' ? 'Acompañaste a ' + s.companion + ' a casa.' : s.contacts[2] ? 'Las vecinas acogieron a ' + s.companion + ' mientras guardabas la grabación.' : s.companion + ' volvió sin compañía mientras guardabas la grabación.';
  const market = s.fire ? 'Mañana también habrá que reparar el decorado del mercado.' : s.painted ? 'Al amanecer, la gente se cita junto al mural.' : s.danced ? 'Mañana os reuniréis en el quiosco donde bailasteis.' : 'Mañana os reuniréis en la imprenta.';
  return {testimony, picture, proof, friend, market};
}