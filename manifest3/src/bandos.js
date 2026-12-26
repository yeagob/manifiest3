import {tr} from './idioma.js';
import {CARTELES_BANDO} from './carteles.js';
import {boton} from './ficha.js';
import {ic} from './iconos.js';
export const BANDOS=tr({
  mani:{titulo:'Juega con la mani',texto:'Eli, su gente y una imprenta que nadie quiere perder.',iconos:['megafono','gente','barrio']},
  policia:{titulo:'Juega como la policía',texto:'La capitana Ferrer, su radio y las órdenes que llegan de arriba.',iconos:['radio','firme','orden']}
});
export const INTRO_POLICIA=[tr('La vieja imprenta de San Telmo es un edificio municipal. Hace años que cerró y hay gente dentro sin permiso.'),tr('Un banco la quiere comprar y alguien va a tener que vaciarla.'),tr('Antes habrá manis. Eres la capitana Ferrer y diriges desde la central, por radio.'),tr('Delegación ordena. Tú decides cómo se cumple.')];
export const bandosHtml=()=>'<canvas class="bn-fondo" aria-hidden="true"></canvas><h2>'+tr('¿Con quién sales a la calle?').replace(/\?$/,'<i>?</i>')+'<canvas aria-hidden="true"></canvas></h2><div class="bandos">'+Object.entries(BANDOS).map(([k,b])=>'<button data-a="bando:'+k+'" class="bando de-'+k+'"><span class="bn-cartel"><img src="'+CARTELES_BANDO[k]+'" alt=""><b>'+b.titulo+'</b></span><span class="bn-pie"><i>'+b.iconos.map(i=>ic(i)).join('')+'</i><span>'+b.texto+'</span></span></button>').join('')+'</div><button data-a="menu" class="bn-volver">'+tr('Volver')+'<canvas aria-hidden="true"></canvas></button>';
export const introHtml=(bando,texto,n,de)=>'<div class="intro de-'+bando+'"><div class="in-lamina" style="background-image:url('+CARTELES_BANDO[bando]+')"></div><p class="quote">'+texto+'</p><p class="in-puntos" aria-hidden="true">'+Array.from({length:de},(_,i)=>'<i class="'+(i<=n?'on':'')+'"></i>').join('')+'</p><div class="choices row">'+boton('introNext',tr('Seguir'))+boton('introSkip',tr('Saltar'),'','alt')+'</div></div>';
