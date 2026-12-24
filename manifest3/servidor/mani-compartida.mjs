import {reunir,slots} from '../src/gente.js';

const MAX_EVENTOS=32,AUSENCIA=12000;
const entero=n=>Number.isSafeInteger(n)&&n>=0;

export function mapaCompartido(doc){
  const bloques=doc.nivel.blocks.filter(b=>!b.off&&!b.wait);
  reunir(bloques);
  let x=doc.nivel.start;
  const zonas=bloques.map(b=>{
    const len=slots(b).len,centro=x-len/2;
    x-=len+.8;
    return {id:b.id,centro};
  });
  return {
    inicio:doc.nivel.start,fin:doc.ruta.at(-1).to,zonas,
    grupos:doc.equipos.map(e=>({id:e.id,zona:Math.max(0,zonas.findIndex(z=>e.foco.includes(z.id)))})),
    tramos:doc.ruta.map(g=>({x:g.x,opciones:g.opts.map(o=>o.id)}))
  };
}

function inicial(mapa){
  return {avance:0,marcha:'seguir',ruta:mapa.tramos.map(g=>g.opciones[0]),jugadores:[],eventos:[],vigentes:{},hasta:0};
}

function avanzar(s,mapa,ms){
  if(ms>AUSENCIA||s.marcha==='fin')return;
  const previo=s.avance;
  if(s.marcha==='seguir')s.avance=Math.min(mapa.fin-mapa.inicio,s.avance+ms*.001);
  for(const p of s.jugadores){
    const dx=mapa.zonas[p.zona].centro+previo-p.x;
    p.x+=s.avance-previo+Math.sign(dx)*Math.min(Math.abs(dx),ms*.0035);
  }
  if(mapa.inicio+s.avance>=mapa.fin)s.marcha='fin';
}

function aplicar(s,mapa,p,orden,revision,fecha,ausente){
  const {id,clase,objetivo,valor,base}=orden;
  const evento={id,clase,objetivo,valor,revision,fecha,autor:p.perfil};
  const ambito=clase==='zona'?'zona:'+p.equipo:clase+':'+objetivo;
  const tarde=ausente||base<s.hasta||base<p.turno||base>=revision||s.marcha==='fin'||
    clase==='ruta'&&mapa.tramos[objetivo].x<=mapa.inicio+s.avance;
  if(tarde)evento.rechazada=true;
  else{
    const previa=s.vigentes[ambito];
    if(previa){
      evento.sustituye=previa.revision;
      for(const q of [...s.eventos,...s.jugadores.map(j=>j.ultima)])if(q?.revision===previa.revision)q.sustituida=revision;
    }
    s.vigentes[ambito]=evento;
    if(clase==='marcha')s.marcha=valor;
    if(clase==='zona')p.zona=valor;
    if(clase==='ruta')s.ruta[objetivo]=mapa.tramos[objetivo].opciones[valor];
  }
  p.numero++;
  p.ultima=evento;
  s.eventos.push(evento);
  if(s.eventos.length>MAX_EVENTOS)s.hasta=s.eventos.shift().revision;
}

function valida(o,mapa){
  if(!o||typeof o.id!=='string'||!entero(o.base)||!entero(o.objetivo))return false;
  if(o.clase==='marcha')return o.objetivo===0&&['seguir','parar'].includes(o.valor);
  if(o.clase==='zona')return o.objetivo===0&&entero(o.valor)&&o.valor<mapa.zonas.length;
  return o.clase==='ruta'&&entero(o.valor)&&mapa.tramos[o.objetivo]?.opciones.length>1&&o.valor<mapa.tramos[o.objetivo].opciones.length;
}

const LEER=`SELECT c.fase,c.cerrada,c.vence,a.equipo,a.fecha AS asiento,
  json_extract(c.resumen,'$['||(c.jornada-1)||'].mapa') AS mapa,
  m.revision,m.fecha,m.estado,
  (SELECT json_group_array(json_object('perfil',p.id,'apodo',p.apodo,'equipo',b.equipo,'asiento',b.fecha))
   FROM asientos b JOIN perfiles p ON p.id=b.perfil
   WHERE b.codigo=c.codigo AND b.jornada=c.jornada AND b.fuera=0) AS gente
  FROM convocatorias c
  LEFT JOIN asientos a ON a.codigo=c.codigo AND a.jornada=c.jornada AND a.perfil=? AND a.fuera=0
  LEFT JOIN instantaneas m ON m.codigo=c.codigo AND m.jornada=c.jornada
  WHERE c.codigo=? AND c.jornada=?`;
const GUARDAR=`INSERT INTO instantaneas(codigo,jornada,revision,fecha,estado)
  SELECT c.codigo,c.jornada,?,?,? FROM convocatorias c
  JOIN asientos a ON a.codigo=c.codigo AND a.jornada=c.jornada
  JOIN perfiles p ON p.id=a.perfil
  WHERE c.codigo=? AND c.jornada=? AND c.fase='abierta' AND c.cerrada<c.jornada AND c.vence>?
    AND a.perfil=? AND a.equipo=? AND a.fecha=? AND a.fuera=0
  ON CONFLICT(codigo,jornada) DO UPDATE SET revision=excluded.revision,fecha=excluded.fecha,estado=excluded.estado
  WHERE instantaneas.revision=excluded.revision-1`;

function salida(s,gente,yo,desde,revision,fecha,servidor){
  const apodo=id=>gente.find(q=>q.perfil===id)?.apodo;
  const autor=e=>e&&{...e,apodo:apodo(e.autor)};
  const jugadores=s.jugadores.map(p=>({equipo:p.equipo,apodo:apodo(p.perfil),x:p.x,y:p.y,zona:p.zona,
    fecha:p.fecha,revision:p.revision,conectado:servidor-p.fecha<=AUSENCIA,ultima:autor(p.ultima)}));
  return {revision,fecha,servidor,avance:s.avance,marcha:s.marcha,ruta:s.ruta,jugadores,
    vigentes:Object.values(s.vigentes).map(autor),eventos:s.eventos.filter(e=>e.revision>desde).map(autor),
    resincronizada:desde<s.hasta||desde>revision,siguiente:yo.turno+':'+(yo.numero+1)};
}

export async function sincronizar(c,codigo,{jornada,desde=0,orden,observar},no){
  if(!entero(jornada)||!jornada||!entero(desde))no('orden');
  for(let intento=0;intento<12;intento++){
    const {filas:[q]}=await c.base.consultar(LEER,[c.yo.id,codigo,jornada]);
    if(!q||q.fase!=='abierta'||q.cerrada>=jornada||q.vence<=c.ahora)no('cerrada');
    if(!q.equipo)no('asiento');
    if(!q.mapa)no('modo');
    const mapa=JSON.parse(q.mapa),gente=JSON.parse(q.gente);
    const s=q.estado?JSON.parse(q.estado):inicial(mapa),revision=(q.revision||0)+1,fecha=Math.max(q.fecha||0,c.ahora);
    s.jugadores=s.jugadores.filter(p=>gente.some(g=>g.equipo===p.equipo&&g.perfil===p.perfil&&g.asiento===p.asiento));
    let yo=s.jugadores.find(p=>p.perfil===c.yo.id);
    if(observar===true&&yo&&orden===undefined)return salida(s,gente,yo,desde,q.revision,q.fecha,c.ahora);
    if(orden!==undefined){
      if(!valida(orden,mapa)||!yo)no('orden');
      if(yo.ultima?.id===orden.id){
        if(['clase','objetivo','valor'].some(k=>yo.ultima[k]!==orden[k]))no('repetida');
        return salida(s,gente,yo,desde,q.revision,q.fecha,c.ahora);
      }
      if(orden.id!==yo.turno+':'+(yo.numero+1))no('repetida');
    }
    avanzar(s,mapa,fecha-(q.fecha??fecha));
    if(!yo){
      const indice=mapa.grupos.findIndex(g=>g.id===q.equipo),zona=mapa.grupos[indice].zona;
      yo={perfil:c.yo.id,equipo:q.equipo,asiento:q.asiento,turno:revision,numero:0,zona,x:mapa.zonas[zona].centro+s.avance,y:1.2+indice*.53};
      s.jugadores.push(yo);
    }
    if(orden)aplicar(s,mapa,yo,orden,revision,fecha,fecha-yo.fecha>AUSENCIA);
    Object.assign(yo,{revision,fecha});
    const {cambios}=await c.base.consultar(GUARDAR,[revision,fecha,JSON.stringify(s),codigo,jornada,fecha,c.yo.id,q.equipo,q.asiento]);
    if(cambios)return salida(s,gente,yo,desde,revision,fecha,c.ahora);
  }
  no('ocupada');
}

export async function avanzarMani(c,codigo,jornada,convocante=null){
  return c.base.consultar(`UPDATE convocatorias SET
    cerrada=jornada, fase=CASE WHEN jornada=jornadas THEN 'terminada' ELSE fase END,
    vence=CASE WHEN jornada=jornadas THEN vence ELSE ?+plazo END,
    jornada=CASE WHEN jornada=jornadas THEN jornada ELSE jornada+1 END
    WHERE codigo=? AND jornada=? AND fase='abierta'
      AND (vence<=? OR convoca=?)`,[c.ahora,codigo,jornada,c.ahora,convocante]);
}
