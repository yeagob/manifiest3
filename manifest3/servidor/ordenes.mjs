import {mapaCompartido,sincronizar,avanzarMani} from './mani-compartida.mjs';
import {createHash,randomInt} from 'node:crypto';
import {validar,sanearCampana,revisarCampana,bloqueDe,nombreBloque} from '../src/formato.js';
import {validar as validarPerfil,revisarApodo,FRASES} from '../src/perfil.js';
import {limpiarResultado,limpiarCarry,cerrarJornada} from '../src/huellas.js';
import {maniDe} from '../src/manis.js';
import {tr} from '../src/idioma.js';
const KB=1024,HORA=3600000,LETRAS='ABCDEFGHJKMNPQRSTVWXYZ',CIFRAS='abcdefghjkmnpqrstvwxyz23456789';
export const TOPES={resultado:60*KB,doc:64*KB,campana:256*KB};
const CLASES={pulso:{ventana:HORA,max:1200},todo:{ventana:HORA,max:900},crear:{ventana:24*HORA,max:40},frase:{ventana:HORA,max:60}};
export class Fallo extends Error{
  constructor(http,error,texto){super(texto);this.http=http;this.error=error;this.texto=texto;}
}
const no=(http,error,texto)=>{throw new Fallo(http,error,texto);};
const sha=t=>createHash('sha256').update(t).digest('hex');
export const resumenDeClave=clave=>sha(clave);
const azar=(n,letras)=>Array.from({length:n},()=>letras[randomInt(letras.length)]).join('');
const pesa=v=>Buffer.byteLength(JSON.stringify(v)??'');
const esObjeto=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const semillaDe=(codigo,jornada)=>parseInt(sha(codigo+':'+jornada).slice(0,8),16)%2147483646+1;
const persona=f=>({id:f.id,apodo:f.apodo,cara:f.cara,color:f.color,lema:f.lema,manis:f.manis});
const DE_PERSONA='p.id,p.apodo,p.cara,p.color,p.lema,p.manis';
function codigoDe(v,largo,texto){
  const c=typeof v==='string'?v.trim().toUpperCase():'';
  if(c.length!==largo||[...c].some(l=>!LETRAS.includes(l)))no(404,'no-existe',texto);
  return c;
}
const SIN_CONVOCATORIA=tr('No hay ninguna convocatoria con ese código.'),SIN_PUBLICACION=tr('No hay ninguna mani publicada con ese código.');
const deConvocatoria=v=>codigoDe(v,5,SIN_CONVOCATORIA),dePublicacion=v=>codigoDe(v,7,SIN_PUBLICACION);
export async function identificar(c,clase){
  if(!c.clave)return null;
  const {ventana,max}=CLASES[clase],tramo=Math.floor(c.ahora/ventana);
  const [,{filas:[p]}]=await c.base.varias([
    ['INSERT INTO uso(perfil,clase,ventana,cuenta) SELECT id,?,?,1 FROM perfiles WHERE clave=? ON CONFLICT(perfil,clase) DO UPDATE SET cuenta=CASE WHEN uso.ventana=excluded.ventana THEN uso.cuenta+1 ELSE 1 END,ventana=excluded.ventana',[clase,tramo,c.clave]],
    ['SELECT '+DE_PERSONA+',u.cuenta FROM perfiles p LEFT JOIN uso u ON u.perfil=p.id AND u.clase=? WHERE p.clave=?',[clase,c.clave]]
  ]);
  if(p?.cuenta>max)no(429,'demasiadas',tr('Has hecho demasiadas peticiones. Espera un rato y vuelve a intentarlo.'));
  return p?persona(p):null;
}
const vista=(codigos,entera=true)=>{
  const en='('+codigos.map(()=>'?').join(',')+')';
  return [
    ['SELECT c.codigo,c.name,c.tipo,c.fase,c.jornada,c.jornadas,c.cerrada,c.vence,c.resumen,'+DE_PERSONA+' FROM convocatorias c LEFT JOIN perfiles p ON p.id=c.convoca WHERE c.codigo IN'+en,codigos],
    ['SELECT a.codigo,a.jornada,a.equipo,j.fecha AS jugada,'+(entera?'CASE WHEN a.jornada=c.jornada THEN j.resultado END':'NULL')+' AS resultado,'+DE_PERSONA+' FROM convocatorias c JOIN asientos a ON a.codigo=c.codigo LEFT JOIN jugadas j ON j.codigo=a.codigo AND j.jornada=a.jornada AND j.equipo=a.equipo LEFT JOIN perfiles p ON p.id=a.perfil WHERE c.codigo IN'+en+' ORDER BY a.jornada,a.fecha',codigos],
    ['SELECT codigo,jornada,fecha,cierre FROM cierres WHERE codigo IN'+en+' ORDER BY jornada',codigos],
    ...(entera?[['SELECT t.frase,t.fecha,'+DE_PERSONA+' FROM tablon t LEFT JOIN perfiles p ON p.id=t.perfil WHERE t.codigo=? ORDER BY t.fecha DESC,t.id LIMIT 40',codigos]]:[])
  ];
};
function montar([conv,asientos,cierres,tablon],yo,codigo=conv.filas[0].codigo){
  const suyo=f=>f.codigo===codigo,c=conv.filas.find(suyo),jornadas=JSON.parse(c.resumen),gente=new Map();
  const quien=f=>{if(f.id&&!gente.has(f.id))gente.set(f.id,persona(f));return f.id??null;};
  const convoca=quien(c),puestos=asientos.filas.filter(suyo).map(a=>({...a,de:quien(a)}));
  const puesto=(jornada,equipo)=>puestos.find(a=>a.jornada===jornada&&a.equipo===equipo);
  const equipos=jornadas[c.jornada-1].equipos.map(e=>{
    const a=puesto(c.jornada,e.id);
    return {...e,de:a?.de??null,jugado:jugado(a),resultado:yo&&a?.resultado?JSON.parse(a.resultado):null};
  });
  const frases=yo&&tablon?tablon.filas.map(t=>({de:quien(t),frase:t.frase,fecha:t.fecha})).reverse():[];
  const portadas=yo?cierres.filas.filter(suyo).map(q=>{
    const {carry,...cierre}=JSON.parse(q.cierre);
    return {...cierre,jornada:q.jornada,fecha:q.fecha,name:jornadas[q.jornada-1].name,equipos:cierre.equipos.map(e=>({...e,de:puesto(q.jornada,e.equipo)?.de??null}))};
  }):[];
  return {compartida:!!jornadas[c.jornada-1].mapa,codigo:c.codigo,name:c.name,tipo:c.tipo,fase:c.fase,jornada:c.jornada,jornadas:c.jornadas,vence:c.vence,convoca,yo:yo?.id??null,equipos,gente:[...gente.values()],tablon:frases,cierres:portadas};
}
async function partida(c,codigo,jornada){
  const [conv,jugadas,previo]=await c.base.varias([
    ['SELECT doc,plazo FROM convocatorias WHERE codigo=?',[codigo]],
    ['SELECT equipo,resultado FROM jugadas WHERE codigo=? AND jornada=? ORDER BY fecha,equipo',[codigo,jornada]],
    ['SELECT cierre FROM cierres WHERE codigo=? AND jornada=?',[codigo,jornada-1]]
  ]);
  const todo=JSON.parse(conv.filas[0].doc),antes=previo.filas[0];
  return {
    doc:todo.tipo==='campana'?todo.pasos[jornada-1].mani:todo,
    plazo:conv.filas[0].plazo,
    huellas:jugadas.filas.map(j=>({equipo:j.equipo,resultado:JSON.parse(j.resultado)})),
    carry:antes&&todo.arrastra!==false?limpiarCarry(JSON.parse(antes.cierre).carry):null
  };
}
async function completar(c,codigo,jornada){
  const {doc,plazo,huellas,carry}=await partida(c,codigo,jornada);
  if(!huellas.length){
    await c.base.consultar("UPDATE convocatorias SET fase='caducada' WHERE codigo=? AND jornada=? AND cerrada=? AND fase='abierta' AND NOT EXISTS(SELECT 1 FROM jugadas WHERE codigo=? AND jornada=?)",[codigo,jornada,jornada,codigo,jornada]);
    return;
  }
  await c.base.varias([
    ['INSERT INTO cierres(codigo,jornada,fecha,cierre) VALUES(?,?,?,?) ON CONFLICT DO NOTHING',[codigo,jornada,c.ahora,JSON.stringify(cerrarJornada(doc,huellas,carry))]],
    ['UPDATE perfiles SET manis=(SELECT COUNT(*) FROM jugadas j JOIN cierres q ON q.codigo=j.codigo AND q.jornada=j.jornada WHERE j.perfil=perfiles.id) WHERE id IN(SELECT perfil FROM jugadas WHERE codigo=? AND jornada=?)',[codigo,jornada]],
    ["UPDATE convocatorias SET fase=CASE WHEN jornada>=jornadas THEN 'terminada' ELSE fase END,vence=CASE WHEN jornada>=jornadas THEN vence ELSE ? END,jornada=CASE WHEN jornada>=jornadas THEN jornada ELSE jornada+1 END WHERE codigo=? AND jornada=? AND cerrada=? AND fase='abierta' AND EXISTS(SELECT 1 FROM cierres WHERE codigo=? AND jornada=?)",[c.ahora+plazo,codigo,jornada,jornada,codigo,jornada]]
  ]);
}
const jugado=a=>a?.jugada!=null;
async function alDia(c,codigo,r){
  const q=r[0].filas[0];
  if(!q)no(404,'no-existe',SIN_CONVOCATORIA);
  if(q.fase!=='abierta')return r;
  if(JSON.parse(q.resumen)[q.jornada-1].mapa){
    if(q.vence>c.ahora)return r;
    await avanzarMani(c,codigo,q.jornada);
    return c.base.varias(vista([codigo]));
  }
  const equipos=JSON.parse(q.resumen)[q.jornada-1].equipos.length,hechas=r[1].filas.filter(a=>a.jornada===q.jornada&&jugado(a)).length;
  if(q.cerrada<q.jornada&&q.vence>c.ahora&&hechas<equipos)return r;
  if(q.cerrada<q.jornada)await c.base.consultar("UPDATE convocatorias SET cerrada=jornada WHERE codigo=? AND jornada=? AND fase='abierta' AND (vence<=? OR (SELECT COUNT(*) FROM jugadas WHERE codigo=? AND jornada=?)>=?)",[codigo,q.jornada,c.ahora,codigo,q.jornada,equipos]);
  await completar(c,codigo,q.jornada);
  return c.base.varias(vista([codigo]));
}
const leer=async(c,codigo)=>alDia(c,codigo,await c.base.varias(vista([codigo])));
async function escribir(c,codigo,consultas){
  const r=await c.base.varias([...consultas,...vista([codigo])]);
  return {cambios:r[0].cambios,r:await alDia(c,codigo,r.slice(consultas.length))};
}
const respuesta=(c,r)=>({convocatoria:montar(r,c.yo)});
const mio=(r,yo,jornada=r[0].filas[0].jornada)=>r[1].filas.find(a=>a.id===yo.id&&a.jornada===jornada);
function abierta(r){
  const q=r[0].filas[0];
  if(q.fase==='terminada')no(409,'terminada',tr('Esta convocatoria ya ha terminado.'));
  if(q.fase==='caducada')no(409,'caducada',tr('El plazo se acabó sin que jugara nadie. Hay que convocar otra vez.'));
  return q;
}
function repasar(raw,varias){
  if(!esObjeto(raw))no(400,'mani-mala',tr('Esa mani no se puede leer.'));
  const campana=raw.tipo==='campana',tope=campana?TOPES.campana:TOPES.doc;
  const medir=d=>{if(pesa(d)>tope)no(413,'mani-grande',campana?tr('La campaña ocupa demasiado.'):tr('La mani ocupa demasiado.'));};
  medir(raw);
  let doc,aviso;
  if(campana){
    doc=sanearCampana(raw);
    aviso=revisarCampana(doc)[0]?.text;
    if(varias&&!aviso)for(const p of doc.pasos){
      const mal=validar(p.mani).avisos.find(a=>a.grave);
      if(mal){aviso=p.mani.nivel.name+': '+mal.text;break;}
    }
  }else{
    const v=validar(raw);doc=v.doc;aviso=v.avisos.find(a=>a.grave)?.text;
  }
  if(aviso)no(400,'mani-mala',aviso);
  medir(doc);
  return doc;
}
async function elegida(c,mani){
  if(!esObjeto(mani))no(400,'sin-mani',tr('Elige qué mani quieres convocar.'));
  if(typeof mani.id==='string'){
    const doc=maniDe(mani.id);
    if(!doc)no(404,'no-existe',tr('Esa mani no está en el juego.'));
    return validar(doc).doc;
  }
  if(mani.codigo!==undefined){
    const {filas:[p]}=await c.base.consultar('SELECT doc FROM publicaciones WHERE codigo=?',[dePublicacion(mani.codigo)]);
    if(!p)no(404,'no-existe',SIN_PUBLICACION);
    return repasar(JSON.parse(p.doc),true);
  }
  return repasar(mani.doc,true);
}
async function conCodigo(largo,guardar){
  for(let i=0;i<8;i++){const codigo=azar(largo,LETRAS);if((await guardar(codigo)).cambios)return codigo;}
  throw Error('No queda ningún código libre');
}
const ficha=doc=>({name:doc.nivel.name,equipos:doc.equipos.map(e=>({id:e.id,name:e.name,bloques:e.foco.map(f=>nombreBloque(bloqueDe(doc,f))),objetivos:e.objetivos}))});
function falloMani(tipo){
  if(tipo==='asiento')no(403,'sin-asiento',tr('Elige un grupo antes de jugar.'));
  if(tipo==='cerrada')no(409,'jornada-cerrada',tr('Esa jornada acaba de cerrarse. Elige grupo en la siguiente.'));
  if(tipo==='modo')no(409,'modo',tr('La convocatoria usa otro modo de juego.'));
  if(tipo==='repetida')no(409,'repetida',tr('La orden ya ha cambiado. Actualizando la mani…'));
  if(tipo==='ocupada')no(503,'ocupada',tr('La mani está ocupada. Volvemos a intentarlo…'));
  no(400,'orden-mani',tr('Esa orden no vale para esta mani.'));
}
export const ORDENES={
  perfil:{clase:'todo',libre:true,async hacer(c,{perfil}){
    if(!c.clave)no(401,'sin-clave',tr('Falta la clave de tu perfil.'));
    const p=validarPerfil(perfil),mal=revisarApodo(esObjeto(perfil)?perfil.apodo:'');
    if(mal||!p.apodo)no(400,'apodo',mal||tr('Ese apodo no se puede usar.'));
    if(!c.yo)c.nuevoPerfil();
    const [,{filas:[q]}]=await c.base.varias([
      ['INSERT INTO perfiles(id,clave,apodo,cara,color,lema,manis,creado) VALUES(?,?,?,?,?,?,0,?) ON CONFLICT(clave) DO UPDATE SET apodo=excluded.apodo,cara=excluded.cara,color=excluded.color,lema=excluded.lema',[azar(12,CIFRAS),c.clave,p.apodo,p.cara,p.color,p.lema,c.ahora]],
      ['SELECT '+DE_PERSONA+' FROM perfiles p WHERE p.clave=?',[c.clave]]
    ]);
    return {perfil:persona(q)};
  }},
  yo:{clase:'todo',async hacer(c){
    const id=c.yo.id,[compania,mias]=await c.base.varias([
      ['SELECT '+DE_PERSONA+',COUNT(*) AS veces FROM jugadas m JOIN cierres q ON q.codigo=m.codigo AND q.jornada=m.jornada JOIN jugadas o ON o.codigo=m.codigo AND o.jornada=m.jornada AND o.perfil<>m.perfil JOIN perfiles p ON p.id=o.perfil WHERE m.perfil=? GROUP BY '+DE_PERSONA+' ORDER BY veces DESC,p.apodo LIMIT 200',[id]],
      ['SELECT codigo FROM convocatorias WHERE codigo IN(SELECT codigo FROM asientos WHERE perfil=? AND fuera=0 UNION SELECT codigo FROM convocatorias WHERE convoca=?) ORDER BY creada DESC LIMIT 30',[id,id]]
    ]);
    const codigos=mias.filas.map(f=>f.codigo),r=codigos.length?await c.base.varias(vista(codigos,false)):[];
    return {perfil:c.yo,compania:compania.filas.map(f=>({...persona(f),veces:f.veces})),convocatorias:codigos.map(q=>montar(r,c.yo,q))};
  }},
  convocar:{clase:'crear',async hacer(c,{mani,plazo,compartida}){
    if(typeof plazo!=='number'||!(plazo>=1&&plazo<=336))no(400,'plazo',tr('El plazo tiene que estar entre 1 hora y 14 días.'));
    const doc=await elegida(c,mani),campana=doc.tipo==='campana',fichas=(campana?doc.pasos.map(p=>p.mani):[doc]).map(d=>compartida===true?{...ficha(d),mapa:mapaCompartido(d)}:ficha(d)),ms=Math.round(plazo*HORA);
    const codigo=await conCodigo(5,q=>c.base.consultar("INSERT INTO convocatorias(codigo,convoca,name,tipo,fase,jornada,jornadas,cerrada,plazo,vence,creada,resumen,doc) VALUES(?,?,?,?,'abierta',1,?,0,?,?,?,?,?) ON CONFLICT DO NOTHING",[q,c.yo.id,campana?doc.name:doc.nivel.name,campana?'campana':'mani',fichas.length,ms,c.ahora+ms,c.ahora,JSON.stringify(fichas),JSON.stringify(doc)]));
    return respuesta(c,await leer(c,codigo));
  }},
  ver:{clase:'todo',libre:true,async hacer(c,{codigo}){return respuesta(c,await leer(c,deConvocatoria(codigo)));}},
  sentarse:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),r=await leer(c,codigo),q=abierta(r),puesto=mio(r,c.yo);
    const equipo=JSON.parse(q.resumen)[q.jornada-1].equipos.find(e=>e.id===d.equipo)?.id;
    if(!equipo)no(404,'sin-grupo',tr('Ese grupo no está en esta mani.'));
    if(puesto?.equipo===equipo)return respuesta(c,r);
    if(puesto)no(409,'ya-tienes-grupo',jugado(puesto)?tr('Ya has jugado esta jornada.'):tr('Ya llevas otro grupo. Suéltalo antes de elegir este.'));
    const w=await escribir(c,codigo,[["INSERT INTO asientos(codigo,jornada,equipo,perfil,fuera,fecha) SELECT codigo,jornada,?,?,0,? FROM convocatorias WHERE codigo=? AND jornada=? AND cerrada<jornada AND fase='abierta' AND vence>? AND EXISTS(SELECT 1 FROM perfiles WHERE id=?) ON CONFLICT DO NOTHING",[equipo,c.yo.id,c.ahora,codigo,q.jornada,c.ahora,c.yo.id]]]);
    const nuevo=mio(w.r,c.yo,q.jornada);
    if(w.cambios||nuevo?.equipo===equipo)return respuesta(c,w.r);
    if(abierta(w.r).jornada!==q.jornada)no(409,'jornada-cerrada',tr('Esa jornada acaba de cerrarse. Elige grupo en la siguiente.'));
    if(nuevo)no(409,'ya-tienes-grupo',tr('Ya llevas otro grupo. Suéltalo antes de elegir este.'));
    no(409,'ocupado',tr('Ese grupo ya lo lleva otra persona.'));
  }},
  levantarse:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),r=await leer(c,codigo),q=abierta(r);
    if(!mio(r,c.yo))return respuesta(c,r);
    const w=await escribir(c,codigo,[['DELETE FROM asientos WHERE codigo=? AND jornada=? AND perfil=? AND NOT EXISTS(SELECT 1 FROM jugadas j WHERE j.codigo=asientos.codigo AND j.jornada=asientos.jornada AND j.equipo=asientos.equipo)',[codigo,q.jornada,c.yo.id]]]);
    if(jugado(mio(w.r,c.yo,q.jornada)))no(409,'ya-jugado',tr('Ya has jugado con este grupo y no se puede soltar.'));
    return respuesta(c,w.r);
  }},
  jugar:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),r=await leer(c,codigo),{jornada}=abierta(r),puesto=mio(r,c.yo);
    if(!puesto)no(403,'sin-asiento',tr('Elige un grupo antes de jugar.'));
    if(jugado(puesto))no(409,'ya-jugado',tr('Ya has jugado esta jornada.'));
    const {doc,huellas,carry}=await partida(c,codigo,jornada);
    if(JSON.parse(r[0].filas[0].resumen)[jornada-1].mapa){
      const foto=await sincronizar(c,codigo,{jornada},falloMani);
      return {doc,equipo:puesto.equipo,semilla:semillaDe(codigo,jornada),jornada,foto};
    }
    return {doc,equipo:puesto.equipo,semilla:semillaDe(codigo,jornada),huellas,carry,jornada};
  }},
  pulso:{clase:'pulso',async hacer(c,d){return sincronizar(c,deConvocatoria(d.codigo),d,falloMani);}},
  entregar:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),jornada=d.jornada;
    if(!Number.isInteger(jornada)||jornada<1)no(400,'jornada',tr('Falta decir de qué jornada es el resultado.'));
    if(!esObjeto(d.resultado))no(400,'resultado',tr('Ese resultado no se puede leer.'));
    if(pesa(d.resultado)>TOPES.resultado)no(413,'resultado-grande',tr('El resultado ocupa demasiado.'));
    const r=await leer(c,codigo),q=r[0].filas[0],puesto=mio(r,c.yo,jornada);
    if(JSON.parse(q.resumen)[q.jornada-1].mapa)falloMani('modo');
    if(jugado(puesto))return respuesta(c,r);
    const tarde=()=>no(409,'fuera-de-plazo',tr('El plazo de esa jornada ya se ha cerrado y el resultado no se puede entregar.'));
    if(q.fase!=='abierta'||jornada<q.jornada)tarde();
    if(jornada>q.jornada)no(400,'jornada',tr('Esa jornada todavía no ha empezado.'));
    if(!puesto)no(403,'sin-asiento',tr('No llevas ningún grupo en esta jornada.'));
    const {doc}=await partida(c,codigo,jornada),limpio=limpiarResultado(d.resultado,doc,puesto.equipo);
    if(!limpio)no(400,'resultado',tr('Ese resultado no se puede leer.'));
    const w=await escribir(c,codigo,[
      ["INSERT INTO jugadas(codigo,jornada,equipo,perfil,fecha,resultado) SELECT a.codigo,a.jornada,a.equipo,a.perfil,?,? FROM asientos a JOIN convocatorias c ON c.codigo=a.codigo AND c.jornada=a.jornada WHERE a.codigo=? AND a.jornada=? AND a.equipo=? AND a.perfil=? AND c.fase='abierta' AND c.cerrada<c.jornada AND c.vence>? ON CONFLICT DO NOTHING",[c.ahora,JSON.stringify(limpio),codigo,jornada,puesto.equipo,c.yo.id,c.ahora]]
    ]);
    if(w.cambios||jugado(mio(w.r,c.yo,jornada)))return respuesta(c,w.r);
    if(w.r[0].filas[0].fase!=='abierta'||w.r[0].filas[0].jornada!==jornada)tarde();
    no(403,'sin-asiento',tr('No llevas ningún grupo en esta jornada.'));
  }},
  cerrar:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),r=await leer(c,codigo),q=r[0].filas[0];
    if(q.id!==c.yo.id)no(403,'no-convocas',tr('Solo puede cerrar la jornada quien la ha convocado.'));
    if(q.fase!=='abierta')return respuesta(c,r);
    if(JSON.parse(q.resumen)[q.jornada-1].mapa){
      await avanzarMani(c,codigo,q.jornada,c.yo.id);
      return respuesta(c,await leer(c,codigo));
    }
    const w=await escribir(c,codigo,[["UPDATE convocatorias SET cerrada=jornada WHERE codigo=? AND jornada=? AND convoca=? AND cerrada<jornada AND fase='abierta' AND EXISTS(SELECT 1 FROM jugadas WHERE codigo=? AND jornada=?)",[codigo,q.jornada,c.yo.id,codigo,q.jornada]]]);
    const n=w.r[0].filas[0];
    if(!w.cambios&&n.fase==='abierta'&&n.jornada===q.jornada)no(409,'sin-jugadas',tr('Todavía no ha jugado nadie. No hay nada que cerrar.'));
    return respuesta(c,w.r);
  }},
  frase:{clase:'frase',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo);
    if(!FRASES.some(f=>f.id===d.frase))no(400,'frase',tr('Esa frase no está en la lista.'));
    const w=await escribir(c,codigo,[['INSERT INTO tablon(id,codigo,perfil,frase,fecha) SELECT ?,c.codigo,p.id,?,? FROM convocatorias c JOIN perfiles p ON p.id=? WHERE c.codigo=? AND (c.convoca=p.id OR EXISTS(SELECT 1 FROM asientos a WHERE a.codigo=c.codigo AND a.perfil=p.id AND a.fuera=0)) ON CONFLICT DO NOTHING',[azar(16,CIFRAS),d.frase,c.ahora,c.yo.id,codigo]]]);
    if(!w.cambios)no(403,'sin-asiento',tr('Elige un grupo antes de escribir en el tablón.'));
    return respuesta(c,w.r);
  }},
  salir:{clase:'todo',async hacer(c,d){
    const codigo=deConvocatoria(d.codigo),yo=c.yo.id;
    await c.base.varias([
      ['DELETE FROM asientos WHERE codigo=? AND perfil=? AND NOT EXISTS(SELECT 1 FROM jugadas j WHERE j.codigo=asientos.codigo AND j.jornada=asientos.jornada AND j.equipo=asientos.equipo)',[codigo,yo]],
      ['UPDATE asientos SET fuera=1 WHERE codigo=? AND perfil=?',[codigo,yo]],
      ['UPDATE convocatorias SET convoca=NULL WHERE codigo=? AND convoca=?',[codigo,yo]]
    ]);
    return {};
  }},
  publicar:{clase:'crear',async hacer(c,{doc}){
    const texto=JSON.stringify(repasar(doc,false));
    return {codigo:await conCodigo(7,q=>c.base.consultar('INSERT INTO publicaciones(codigo,autor,creada,doc) VALUES(?,?,?,?) ON CONFLICT DO NOTHING',[q,c.yo.id,c.ahora,texto]))};
  }},
  abrir:{clase:'todo',libre:true,async hacer(c,d){
    const {filas:[p]}=await c.base.consultar('SELECT u.doc,p.apodo FROM publicaciones u LEFT JOIN perfiles p ON p.id=u.autor WHERE u.codigo=?',[dePublicacion(d.codigo)]);
    if(!p)no(404,'no-existe',SIN_PUBLICACION);
    return {doc:JSON.parse(p.doc),autor:p.apodo??''};
  }},
  borrarme:{clase:'todo',async hacer(c){
    const yo=c.yo.id;
    for(let i=0;i<4;i++){
      const r=await c.base.varias([
        ['DELETE FROM asientos WHERE perfil=? AND NOT EXISTS(SELECT 1 FROM jugadas j WHERE j.codigo=asientos.codigo AND j.jornada=asientos.jornada AND j.equipo=asientos.equipo)',[yo]],
        ['UPDATE asientos SET perfil=NULL WHERE perfil=?',[yo]],
        ['UPDATE jugadas SET perfil=NULL WHERE perfil=?',[yo]],
        ['UPDATE tablon SET perfil=NULL WHERE perfil=?',[yo]],
        ['UPDATE convocatorias SET convoca=NULL WHERE convoca=?',[yo]],
        ['UPDATE publicaciones SET autor=NULL WHERE autor=?',[yo]],
        ['DELETE FROM uso WHERE perfil=?',[yo]],
        ['DELETE FROM perfiles WHERE id=? AND NOT EXISTS(SELECT 1 FROM asientos WHERE perfil=?) AND NOT EXISTS(SELECT 1 FROM jugadas WHERE perfil=?)',[yo,yo,yo]],
        ['SELECT COUNT(*) AS quedan FROM perfiles WHERE id=?',[yo]]
      ]);
      if(!r[8].filas[0].quedan)return {};
    }
    throw Error('El perfil no se deja borrar');
  }}
};
