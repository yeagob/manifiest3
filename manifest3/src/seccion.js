export const FRENTE=6;
const haz=q=>({...q,sc:y=>1-(FRENTE-y)*q.m,pared:q.fachada+.02,muro:q.fachada+.25,luz:q.fachada+.3});
export const SECCIONES={
  estrecha:haz({fachada:-.3,bordillo:.62,arbol:-.1,m:.5/FRENTE,g:1,carril:null}),
  ancha:haz({fachada:-3.9,bordillo:-1.95,arbol:-2.45,m:.525/9.9,g:1.16,carril:[-1.63,.12]})
};
export const seccionDe=s=>SECCIONES[s.calle]||SECCIONES.estrecha;
