import {CIUDAD as valencia} from './ciudad-valencia.js';
import {CIUDAD as madrid} from './ciudad-madrid.js';
import {CIUDAD as barcelona} from './ciudad-barcelona.js';
export const CIUDADES={valencia,madrid,barcelona};
export const MAPAS={
  grande:{ciudad:'valencia',puntos:[[-614,554],[-431,281],[-431,-217],[-192,-168],[-96,45],[85,317],[540,-148],[420,-466]],desvios:[[[-431,281],[-177,357],[-96,45]],[[-96,45],[-46,-380],[540,-148]],[[-96,45],[58,29],[300,-60],[540,-148]]],largo:262}
};
export const listaCiudades=()=>Object.values(CIUDADES).map(c=>({id:c.id,nombre:c.nombre}));
export const CREDITO='© OpenStreetMap';
export const CREDITO_URL='https://www.openstreetmap.org/copyright';
