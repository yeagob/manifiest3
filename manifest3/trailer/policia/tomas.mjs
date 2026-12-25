import {TOMAS as IMPRENTA} from '../tomas.mjs';
import {CALLE} from './tomas-calle.mjs';
import {ACCION} from './tomas-accion.mjs';
const {cierre,llena,diez,quemar}=IMPRENTA;
export const TOMAS={cierre:{...cierre,dur:4.5,toma:{...cierre.toma,cerrada:true}},llena:{...llena,dur:5.1},diez,quemar,...CALLE,...ACCION,franja:{...CALLE.sola,dur:10.3}};
