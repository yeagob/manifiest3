import {IDIOMAS} from '../src/idioma.js';
import {DIRECCION,REPOSITORIO} from '../src/compartir.js';
export const PRESENTACION={
  es:{
    titulo:'Manifiest! El juego de manifestaciones, gratis y en tu navegador',
    descripcion:'Lleva una mani de papel por las calles del barrio: canta, reparte panfletos, convence a la gente y salva la imprenta. Gratis, en móvil y ordenador.',
    social:'MANIFIEST! La imprenta no se cierra',
    invita:'Una mani de papel en la que cada persona tiene su historia. Reúne a tu gente, sal a cantar y salva la imprenta del barrio. Gratis y sin instalar nada.',
    imagen:'Una manifestación de personajes de papel recortado avanza por la calle detrás de una pancarta que dice «La imprenta no se cierra».',
    lema:'Una mani de papel. Mil historias.',
    genero:['Simulación','Estrategia','Aventura'],
    sinGuiones:'Para jugar hace falta activar JavaScript en el navegador.'
  },
  en:{
    titulo:'Manifiest! The protest march game, free in your browser',
    descripcion:'Lead a paper march through the streets: chant, hand out leaflets, win people over and save the neighbourhood print shop. Free, on phone and computer.',
    social:'MANIFIEST! The press stays open',
    invita:'A paper march where every person has their own story. Gather your people, take your chants to the street and save the local print shop. Free, nothing to install.',
    imagen:'A march of paper cut-out characters comes down the street behind a banner that reads “The press stays open”.',
    lema:'One paper march. A thousand stories.',
    genero:['Simulation','Strategy','Adventure'],
    sinGuiones:'You need to turn on JavaScript in your browser to play.'
  }
};
export const ICONOS=[['icono-48.png',48],['icono-192.png',192],['icono-512.png',512]],COLOR='#25201f';
const esc=t=>String(t).replace(/[&<>"]/g,q=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[q]);
const LENGUAS=Object.keys(IDIOMAS),direccion=k=>DIRECCION+'/'+k;
export const miniatura=k=>'miniatura-'+k+'.jpg';
export function cabecera(k,enlace=direccion(k)){
  const p=PRESENTACION[k],region=q=>IDIOMAS[q].region.replace('-','_'),imagen=DIRECCION+'/'+miniatura(k);
  const nombre=(n,v)=>'<meta name="'+n+'" content="'+esc(v)+'">',propiedad=(n,v)=>'<meta property="'+n+'" content="'+esc(v)+'">',alterna=(q,u)=>'<link rel="alternate" hreflang="'+q+'" href="'+u+'">';
  const ficha={'@context':'https://schema.org','@type':['VideoGame','WebApplication'],name:'Manifiest!',url:enlace,description:p.descripcion,image:imagen,inLanguage:LENGUAS,genre:p.genero,gamePlatform:'Web browser',applicationCategory:'GameApplication',operatingSystem:'Any',playMode:['SinglePlayer','MultiPlayer'],isAccessibleForFree:true,license:'https://www.gnu.org/licenses/gpl-3.0.html',sameAs:REPOSITORIO,offers:{'@type':'Offer',price:0,priceCurrency:'EUR'}};
  return [
    '<title'+LENGUAS.map(q=>' data-'+q+'="'+esc(PRESENTACION[q].titulo)+'"').join('')+'>'+esc(p.titulo)+'</title>',nombre('description',p.descripcion),'<link rel="canonical" href="'+enlace+'">',...LENGUAS.map(q=>alterna(q,direccion(q))),alterna('x-default',DIRECCION+'/'),
    propiedad('og:type','website'),propiedad('og:site_name','Manifiest!'),propiedad('og:url',enlace),propiedad('og:title',p.social),propiedad('og:description',p.invita),
    propiedad('og:image',imagen),propiedad('og:image:type','image/jpeg'),propiedad('og:image:width',1200),propiedad('og:image:height',630),propiedad('og:image:alt',p.imagen),
    propiedad('og:locale',region(k)),...LENGUAS.filter(q=>q!==k).map(q=>propiedad('og:locale:alternate',region(q))),
    nombre('twitter:card','summary_large_image'),nombre('twitter:title',p.social),nombre('twitter:description',p.invita),nombre('twitter:image',imagen),nombre('twitter:image:alt',p.imagen),
    ...ICONOS.map(([f,n])=>'<link rel="icon" type="image/png" sizes="'+n+'x'+n+'" href="/'+f+'">'),'<link rel="apple-touch-icon" href="/icono-180.png">',nombre('apple-mobile-web-app-title','Manifiest!'),'<link rel="manifest" href="/manifiesto-'+k+'.webmanifest">',
    '<script type="application/ld+json">'+JSON.stringify(ficha).replace(/</g,'\\u003c')+'</script>'
  ].join('\n');
}
export const manifiesto=k=>({name:'Manifiest!',short_name:'Manifiest!',description:PRESENTACION[k].descripcion,lang:k,start_url:'/'+k,scope:'/',display:'standalone',background_color:COLOR,theme_color:COLOR,categories:['games'],icons:[...ICONOS.map(([f,n])=>({src:'/'+f,sizes:n+'x'+n,type:'image/png'})),{src:'/icono-recortable.png',sizes:'512x512',type:'image/png',purpose:'maskable'}]});
export function pagina(juego,k,enlace,compania=true){
  const p=PRESENTACION[k],marca='<title>MANIFIEST!</title>',raiz='<html lang="es">',cuerpo='<body>';
  for(const q of [marca,raiz,cuerpo])if(!juego.includes(q))throw Error('Al juego le falta '+q);
  return juego.replace(raiz,()=>'<html lang="'+k+'"'+(compania?'':' data-compania="no"')+'>').replace(marca,()=>cabecera(k,enlace)).replace(cuerpo,()=>cuerpo+'<noscript><h1>Manifiest!</h1><p>'+esc(p.invita)+'</p><p>'+esc(p.sinGuiones)+'</p></noscript>');
}
export const robots=()=>'User-agent: *\nDisallow: /api/\n\nSitemap: '+DIRECCION+'/sitemap.xml\n';
export function mapaDelSitio(){
  const alternas=[...LENGUAS.map(k=>[k,direccion(k)]),['x-default',DIRECCION+'/']].map(([k,u])=>'<xhtml:link rel="alternate" hreflang="'+k+'" href="'+u+'"/>').join('');
  return '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'+[DIRECCION+'/',...LENGUAS.map(direccion)].map(u=>'<url><loc>'+u+'</loc>'+alternas+'</url>').join('\n')+'\n</urlset>\n';
}
