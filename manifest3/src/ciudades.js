import {CIUDAD as valencia} from './ciudad-valencia.js';
import {CIUDAD as madrid} from './ciudad-madrid.js';
import {CIUDAD as barcelona} from './ciudad-barcelona.js';
export const CIUDADES={valencia,madrid,barcelona};
export const MAPAS={
  gatos:{ciudad:'valencia',puntos:[[-614,554],[-96,45],[420,-466]],largo:92},
  vispera:{ciudad:'valencia',puntos:[[640,560],[540,-148]],largo:86},
  papel:{ciudad:'valencia',puntos:[[-431,-217],[-46,-380],[420,-466]],largo:230},
  compas:{ciudad:'valencia',puntos:[[-177,357],[85,317],[540,-148],[420,-466]],largo:230},
  cordon:{ciudad:'valencia',puntos:[[230,150],[540,-148],[420,-466]],largo:142},
  turno:{ciudad:'valencia',puntos:[[230,150],[540,-148],[420,-466]],largo:142},
  diezmil:{ciudad:'barcelona',puntos:[[-881,85],[-300,-163],[-98,-263],[671,538],[574,669]],largo:262},
  diezmilmadrid:{ciudad:'madrid',puntos:[[443,560],[443,280],[167,-279],[-144,-334],[-361,-330]],largo:262},
  desalojo:{ciudad:'valencia',puntos:[[-431,-217],[230,150],[420,-466]],largo:142},
  leccion:{ciudad:'valencia',puntos:[[-431,281],[-177,357],[-96,45],[300,-60],[540,-148],[420,-466]],largo:230},
  corro:{ciudad:'valencia',puntos:[[-96,45],[300,-60],[540,-148],[420,-466]],largo:230},
  cuidar:{ciudad:'valencia',puntos:[[-700,-100],[-431,-217],[-46,-380],[420,-466]],largo:230},
  directo:{ciudad:'valencia',puntos:[[-614,554],[-431,281],[85,317],[540,-148],[420,-466]],largo:230},
  tapadas:{ciudad:'valencia',puntos:[[-700,300],[-431,281],[-96,45],[-46,-380],[420,-466]],largo:230},
  grande:{ciudad:'valencia',puntos:[[-614,554],[-431,281],[-431,-217],[-192,-168],[-96,45],[85,317],[540,-148],[420,-466]],desvios:[[[-431,281],[-177,357],[-96,45]],[[-96,45],[-46,-380],[540,-148]],[[-96,45],[58,29],[300,-60],[540,-148]]],largo:262}
};
export const listaCiudades=()=>Object.values(CIUDADES).map(c=>({id:c.id,nombre:c.nombre}));
export const CREDITO='© OpenStreetMap';
export const CREDITO_URL='https://www.openstreetmap.org/copyright';
