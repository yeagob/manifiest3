export const TABLAS=[
  `CREATE TABLE IF NOT EXISTS perfiles(id TEXT PRIMARY KEY,clave TEXT NOT NULL UNIQUE,apodo TEXT NOT NULL,cara TEXT NOT NULL,color TEXT NOT NULL,lema TEXT NOT NULL,manis BIGINT NOT NULL DEFAULT 0,creado BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS publicaciones(codigo TEXT PRIMARY KEY,autor TEXT,creada BIGINT NOT NULL,doc TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS convocatorias(codigo TEXT PRIMARY KEY,convoca TEXT,name TEXT NOT NULL,tipo TEXT NOT NULL,fase TEXT NOT NULL,jornada BIGINT NOT NULL,jornadas BIGINT NOT NULL,cerrada BIGINT NOT NULL DEFAULT 0,plazo BIGINT NOT NULL,vence BIGINT NOT NULL,creada BIGINT NOT NULL,resumen TEXT NOT NULL,doc TEXT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS asientos(codigo TEXT NOT NULL,jornada BIGINT NOT NULL,equipo TEXT NOT NULL,perfil TEXT,fuera BIGINT NOT NULL DEFAULT 0,fecha BIGINT NOT NULL,PRIMARY KEY(codigo,jornada,equipo),UNIQUE(codigo,jornada,perfil))`,
  `CREATE TABLE IF NOT EXISTS jugadas(codigo TEXT NOT NULL,jornada BIGINT NOT NULL,equipo TEXT NOT NULL,perfil TEXT,fecha BIGINT NOT NULL,resultado TEXT NOT NULL,PRIMARY KEY(codigo,jornada,equipo))`,
  `CREATE TABLE IF NOT EXISTS cierres(codigo TEXT NOT NULL,jornada BIGINT NOT NULL,fecha BIGINT NOT NULL,cierre TEXT NOT NULL,PRIMARY KEY(codigo,jornada))`,
  `CREATE TABLE IF NOT EXISTS tablon(id TEXT PRIMARY KEY,codigo TEXT NOT NULL,perfil TEXT,frase TEXT NOT NULL,fecha BIGINT NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS uso(perfil TEXT NOT NULL,clase TEXT NOT NULL,ventana BIGINT NOT NULL,cuenta BIGINT NOT NULL,PRIMARY KEY(perfil,clase))`,
  `CREATE TABLE IF NOT EXISTS opiniones(id TEXT PRIMARY KEY,fecha BIGINT NOT NULL,opinion TEXT NOT NULL,problema TEXT NOT NULL,donde TEXT NOT NULL,version TEXT NOT NULL,idioma TEXT NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS opiniones_fecha ON opiniones(fecha)`,
  `CREATE INDEX IF NOT EXISTS publicaciones_autor ON publicaciones(autor)`,
  `CREATE INDEX IF NOT EXISTS convocatorias_convoca ON convocatorias(convoca)`,
  `CREATE INDEX IF NOT EXISTS asientos_perfil ON asientos(perfil)`,
  `CREATE INDEX IF NOT EXISTS jugadas_perfil ON jugadas(perfil)`,
  `CREATE INDEX IF NOT EXISTS tablon_codigo ON tablon(codigo,fecha)`,
  `CREATE INDEX IF NOT EXISTS tablon_perfil ON tablon(perfil)`
];
const listas=new WeakMap();
export function preparar(base){
  let p=listas.get(base);
  if(!p){
    p=base.varias(TABLAS.map(sql=>[sql,[]]));
    listas.set(base,p);
    p.catch(()=>listas.delete(base));
  }
  return p;
}
