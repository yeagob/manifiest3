import {tr} from '../src/idioma.js';

const LIMITE=40;
const FILA=`SELECT e.revision,e.clase,e.objetivo,e.valor,e.anterior,e.peticion,e.perfil,p.apodo
  FROM ordenes_mani e LEFT JOIN perfiles p ON p.id=e.perfil
  WHERE e.codigo=c.codigo AND e.jornada=?`;
const EVENTOS=`(SELECT json_group_array(json_object(
  'revision',revision,'clase',clase,'objetivo',objetivo,'valor',json(valor),'anterior',json(anterior),
  'apodo',apodo,'peticion',CASE WHEN perfil=? THEN peticion END))
  FROM (\#ORDEN#))`;

export function mapaCompartido(doc){
  return {
    zonas:doc.ruta.map(g=>g.opts.map(o=>o.name)),
    grupos:doc.equipos.map(e=>({id:e.id,nombre:e.name}))
  };
}

const campo=valor=>({valor,revision:0});
function inicial(mapa){
  return {
    marcha:[campo('seguir')],
    paso:mapa.zonas.map(()=>campo('libre')),
    ruta:mapa.zonas.map(()=>campo(0)),
    grupo:mapa.grupos.map(()=>campo(0))
  };
}

const acceso=`FROM convocatorias c
  LEFT JOIN asientos a ON a.codigo=c.codigo AND a.jornada=? AND a.perfil=? AND a.fuera=0
  LEFT JOIN ordenes_mani u ON u.codigo=c.codigo AND u.jornada=? AND u.revision=(
    SELECT MAX(revision) FROM ordenes_mani WHERE codigo=c.codigo AND jornada=u.jornada)
  WHERE c.codigo=? AND ? BETWEEN 1 AND c.jornada AND (a.perfil IS NOT NULL OR c.convoca=?)`;

async function leer(c,codigo,jornada,desde,conMapa){
  const yo=c.yo.id,primera=desde===undefined,conHistorial=desde!==null;
  const orden=primera?`${FILA} ORDER BY e.revision DESC LIMIT 12`:`${FILA} AND e.revision>? ORDER BY e.revision LIMIT ${LIMITE}`;
  const {filas:[q]}=await c.base.consultar(`SELECT c.fase,c.cerrada,c.jornada,c.vence,
    a.equipo,COALESCE(u.revision,0) AS revision,u.estado,
    CASE WHEN ? OR u.estado IS NULL THEN json_extract(c.resumen,?) END AS mapa,
    ${conHistorial?EVENTOS.replace('#ORDEN#',orden):"'[]'"} AS eventos
    ${acceso} AND json_type(c.resumen,?)='object'`,[
    conMapa,'$['+(jornada-1)+'].mapa',...(conHistorial?[yo,jornada,...(primera?[]:[desde])]:[]),
    jornada,yo,jornada,codigo,jornada,yo,'$['+(jornada-1)+'].mapa'
  ]);
  if(!q)return null;
  const mapa=q.mapa&&JSON.parse(q.mapa),eventos=JSON.parse(q.eventos);
  if(primera)eventos.reverse();
  return {
    revision:q.revision,estado:q.estado?JSON.parse(q.estado):inicial(mapa),
    ...(conMapa?{mapa}:{}),equipo:q.equipo,eventos,
    activa:q.jornada===jornada&&q.fase==='abierta'&&q.cerrada<jornada&&q.vence>c.ahora
  };
}

const ent=v=>Number.isSafeInteger(v)&&v>=0;
const errorAcceso={http:403,error:'sin-asiento',texto:tr('Elige un grupo para entrar en la mani compartida.')};
const errorJornada={http:409,error:'jornada-cerrada',texto:tr('Esa jornada ya está cerrada.')};
const errorInvalida={http:400,error:'orden-compartida',texto:tr('Esa orden no vale para esta mani.')};
const errorOcupada={http:409,error:'mani-ocupada',texto:tr('Acaban de cambiar la mani. Vuelve a intentar la orden.')};

export async function leerMani(c,codigo,{jornada,desde}){
  if(!ent(jornada)||!jornada||desde!==undefined&&!ent(desde))throw errorInvalida;
  const lectura=await leer(c,codigo,jornada,desde,desde===undefined);
  if(!lectura)throw errorAcceso;
  return lectura;
}

async function recibo(c,codigo,jornada,id){
  const {filas:[q]}=await c.base.consultar(`SELECT revision,clase,objetivo,valor FROM ordenes_mani
    WHERE codigo=? AND jornada=? AND perfil=? AND peticion=?`,[codigo,jornada,c.yo.id,id]);
  return q;
}

function confirmar(q,orden){
  if(q.clase!==orden.clase||q.objetivo!==orden.objetivo||JSON.parse(q.valor)!==orden.valor){
    throw {http:409,error:'peticion-repetida',texto:tr('Ese identificador pertenece a otra orden.')};
  }
  return {revision:q.revision};
}

function validar(copia,{clase,objetivo,valor}){
  const {estado,mapa,equipo}=copia,anterior=estado[clase][objetivo];
  if(!anterior)throw errorInvalida;
  if(clase==='marcha'&&!['seguir','parar'].includes(valor)||clase==='paso'&&!['libre','cerrado'].includes(valor)||
    clase==='ruta'&&(!ent(valor)||valor>=mapa.zonas[objetivo].length)||clase==='grupo'&&(!ent(valor)||valor>=mapa.zonas.length))throw errorInvalida;
  if(!equipo||clase==='grupo'&&mapa.grupos[objetivo].id!==equipo){
    throw {http:403,error:'sin-grupo',texto:tr('Solo puedes mover el grupo que llevas.')};
  }
  if(clase==='grupo'){
    if(estado.marcha[0].valor==='parar')throw {http:409,error:'marcha-parada',texto:tr('La mani está parada. Reanuda la marcha para mover un grupo.')};
    if(estado.paso[valor].valor==='cerrado')throw {http:409,error:'paso-cerrado',texto:tr('Esa zona tiene el paso cerrado.')};
    if(Math.abs(anterior.valor-valor)>1)throw {http:409,error:'fuera-de-zona',texto:tr('Tu grupo solo puede ir a una zona contigua.')};
  }
  return anterior.valor;
}

export async function ordenarMani(c,codigo,{jornada,id,clase,objetivo,valor}){
  if(!ent(jornada)||!jornada||typeof id!=='string'||!/^[a-z0-9-]{16,64}$/.test(id)||
    !['marcha','paso','ruta','grupo'].includes(clase)||!ent(objetivo))throw errorInvalida;
  const orden={clase,objetivo,valor},yo=c.yo.id;
  for(let intento=0;intento<12;intento++){
    const anterior=await recibo(c,codigo,jornada,id);
    if(anterior)return confirmar(anterior,orden);
    const copia=await leer(c,codigo,jornada,null,true);
    if(!copia)throw errorAcceso;
    if(!copia.activa)throw errorJornada;
    let previo;
    try{previo=validar(copia,orden);}catch(e){
      const aceptada=await recibo(c,codigo,jornada,id);
      if(aceptada)return confirmar(aceptada,orden);
      throw e;
    }
    const revision=copia.revision+1;
    copia.estado[clase][objetivo]={valor,revision};
    const {cambios}=await c.base.consultar(`INSERT INTO ordenes_mani(
      codigo,jornada,revision,perfil,peticion,clase,objetivo,valor,anterior,estado)
      SELECT c.codigo,c.jornada,?,p.id,?,?,?,?,?,?,? FROM convocatorias c
      JOIN asientos a ON a.codigo=c.codigo AND a.jornada=c.jornada AND a.fuera=0 AND a.equipo=?
      JOIN perfiles p ON p.id=a.perfil
      WHERE c.codigo=? AND c.jornada=? AND c.fase='abierta' AND c.cerrada<c.jornada AND c.vence>? AND p.id=?
      AND COALESCE((SELECT MAX(revision) FROM ordenes_mani WHERE codigo=c.codigo AND jornada=c.jornada),0)=?
      ON CONFLICT DO NOTHING`,[revision,id,clase,objetivo,JSON.stringify(valor),JSON.stringify(previo),JSON.stringify(copia.estado),
      copia.equipo,codigo,jornada,c.ahora,yo,copia.revision]);
    if(cambios)return {revision};
  }
  const ultima=await recibo(c,codigo,jornada,id);
  if(ultima)return confirmar(ultima,orden);
  throw errorOcupada;
}

export async function avanzarMani(c,codigo,jornada,convocante=null){
  return c.base.consultar(`UPDATE convocatorias SET
    cerrada=jornada, fase=CASE WHEN jornada=jornadas THEN 'terminada' ELSE fase END,
    vence=CASE WHEN jornada=jornadas THEN vence ELSE ?+plazo END,
    jornada=CASE WHEN jornada=jornadas THEN jornada ELSE jornada+1 END
    WHERE codigo=? AND jornada=? AND fase='abierta'
      AND (vence<=? OR convoca=?)`,[c.ahora,codigo,jornada,c.ahora,convocante]);
}
