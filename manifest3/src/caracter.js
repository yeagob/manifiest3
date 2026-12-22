import {who} from './gente.js';
import {clamp,has} from './nucleo.js';
const suerte=(p,k)=>(p.h*k%97)/96;
const uno=n=>clamp(n,0,1);
export function caracter(p){
  const c=who(p.id),teme=f=>c.fear===f?1:0,porGente=c.motive==='gente'?1:0;
  return {
    arrojo:uno(p.valor/100*.8+suerte(p,31)*.25-teme('charge')*.1-teme('police')*.1),
    compromiso:uno(p.activism/100*.8+suerte(p,19)*.25),
    cuidado:uno(.2+porGente*.3+suerte(p,57)*.35+(has(p,'orden')||p.b==='cola'?.25:0)),
    sociable:uno(.25+suerte(p,73)*.55+teme('alone')*.25-teme('crowd')*.25),
    expresivo:p.kid||teme('camera')||has(p,'tapado')?0:uno(.15+suerte(p,41)*.6+(c.age<32?.2:0)+(has(p,'directo')?.4:0)),
    juego:uno((p.kid?.6:c.age<30?.3:.12)+suerte(p,83)*.4+(p.b==='batucada'?.2:0)-teme('noise')*.3)
  };
}
export const presion=p=>p.fear/(20+p.valor*.6);
