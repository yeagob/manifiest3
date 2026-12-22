export const stages = [
 {at:24, name:'CALLE DEL MERCADO', title:'Los puestos todavía están abiertos', text:'Algunos vecinos escuchan desde los puestos. ¿Qué hace la marcha?', options:[
 {title:'Parar a escuchar', hint:'+10 personas · +12 apoyo · −8 energía', effect:[10,-8,12], note:'Diez vecinos se unen después de contarte qué perderían.'},
 {title:'Repartir pancartas', hint:'+13 personas · +4 apoyo · −15 energía', effect:[13,-15,4], note:'Las pancartas llenan la calle. La cabecera acusa el esfuerzo.'},
 {title:'Hacer una pausa', hint:'+3 personas · +24 energía', effect:[3,24,0], note:'La gente se reagrupa antes de llegar al cruce.'}]},
 {at:48,name:'PUENTE DEL CANAL',title:'El grupo empieza a estirarse',text:'Desde la cabecera se oye mal a quienes se han quedado atrás.', options:[
 {title:'Ceder la voz a los de atrás',hint:'+6 personas · +17 apoyo · −10 energía',effect:[6,-10,17],note:'La consigna cambia. Ahora también se oye desde la cola.'},
 {title:'Marcar un ritmo común',hint:'+10 personas · +5 apoyo · −5 energía',effect:[10,-5,5],note:'La marcha encuentra un compás que más gente puede seguir.'},
 {title:'Esperar en el puente',hint:'+25 energía · +5 apoyo',effect:[0,25,5],note:'Quienes se habían rezagado vuelven a alcanzar al grupo.'}]},
 {at:72,name:'PLAZA DEL HUERTO',title:'La última esquina',text:'Ya se ve la plaza. Allí decidirán si el barrio tiene algo que decir.', options:[]}
];
export const GOAL = {people:28, trust:52, energy:15};
const clamp=(v,l,h)=>Math.max(l,Math.min(v,h));
export function start(){return {phase:'ready',stage:0,steps:0,people:8,energy:100,trust:20,pace:'walk',note:'',outcome:null};}
export function advance(s){
 if(s.phase!=='march')return s;
 const fast=s.pace==='fast'&&s.energy>=12;
 const steps=Math.min(stages[s.stage].at,s.steps+(fast?2:1));
 const delta=steps-s.steps; const energy=clamp(s.energy-(fast?1.8:.35)*delta,0,100);
 const trust=clamp(s.trust+(fast?-.12:.25)*delta,0,100);
 const people=Math.max(1,s.people-(fast&&energy<25&&Math.floor(steps/4)>Math.floor(s.steps/4)?1:0));
 const next={...s,steps,energy,trust,people,pace:energy<12?'walk':s.pace};
 if(steps<stages[s.stage].at)return next;
 if(s.stage<2)return {...next,phase:'choice'};
 const enoughPeople=people>=GOAL.people, enoughTrust=trust>=GOAL.trust, enoughEnergy=energy>=GOAL.energy;
 return {...next,phase:'end',outcome:enoughPeople&&enoughTrust&&enoughEnergy?'win':enoughPeople||enoughTrust?'partial':'fallback'};
}
export function act(s,type,index){
 if(type==='reset')return start();
 if(type==='start'&&s.phase==='ready')return {...s, phase:'march'};
 if(type==='choose'&&s.phase==='choice'){
   const item=stages[s.stage].options[index];if(!item)return s;
   const [people,energy,trust]=item.effect;
   return {...s,stage:s.stage+1,phase:'march',people:s.people+people,energy:clamp(s.energy+energy,0,100),trust:clamp(s.trust+trust,0,100),note:item.note};
 }
 if(type==='pace'&&['march'].includes(s.phase)&&['walk','fast'].includes(index))return {...s,pace:index==='fast'&&s.energy>=12?'fast':'walk'};
 return s;
}
