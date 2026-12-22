import * as G from '../src/sim.js';
import {bot} from './bot.js';
const [level='grande',...l]=process.argv.slice(2);
for(const style of l.length?l:['calma','sentada','desvio','fuego','frio']){
  const s=G.newGame(level,null,11),t0=performance.now(),t=bot(s,style,420);
  console.log(style,JSON.stringify(t),'\n ',JSON.stringify(s.ended),'min',(s.time/60).toFixed(1),'miedos',s.stats.faced.length,'se fueron',s.stats.left.length,'caídas',s.stats.hurt.length,'detenciones',s.stats.arrested.length,'uni',s.uni.best.toFixed(2),'hechos',Object.keys(s.deeds).join(' '),'ms/paso',((performance.now()-t0)/s.tick).toFixed(2));
}
