import * as T from 'three';
export const lit=()=>new T.MeshStandardMaterial({roughness:1,metalness:0,flatShading:true});
const cache=new Map();
export function shape(key){
 if(cache.has(key))return cache.get(key);
 let g;
 switch(key){
  case 'box':g=new T.BoxGeometry();break;
  case 'can':g=new T.CylinderGeometry(.5,.5,1,10);break;
  case 'roof':g=new T.CylinderGeometry(.001,.68,1,4,1,false,Math.PI*.25);break;
  case 'leaf':g=new T.DodecahedronGeometry(.57,0);break;
  case 'hat':g=new T.CylinderGeometry(.4,.55,1,8);break;
  case 'ring':g=new T.RingGeometry(.39,.5,40).rotateX(-Math.PI/2);break;
  case 'circle':g=new T.CircleGeometry(.5,24).rotateX(-Math.PI/2);break;
  default:throw Error('Forma desconocida: '+key);
 }
 cache.set(key,g);return g;
}
export class Batch {
 constructor(root){this.root=root;this.rows=new Map();}
 push(key,x,y,z,w,h,d,color,ry=0,rx=0,rz=0){
  if(!this.rows.has(key))this.rows.set(key,[]);
  this.rows.get(key).push([x,y,z,w,h,d,color,ry,rx,rz]);
 }
 box(...args){this.push('box',...args);}
 cyl(...args){this.push('can',...args);}
 bake(cast=true){
  const mat=lit(),obj=new T.Object3D(),cc=new T.Color();
  for(const [key,rows] of this.rows){
   const m=new T.InstancedMesh(shape(key),mat,rows.length);
   for(let i=0;i<rows.length;i++){
    const [x,y,z,w,h,d,color,ry,rx,rz]=rows[i];obj.position.set(x,y,z);obj.scale.set(w,h,d);
    obj.rotation.set(rx,ry,rz,'YXZ');obj.updateMatrix();m.setMatrixAt(i,obj.matrix);m.setColorAt(i,cc.set(color));
   }
   m.castShadow=cast;m.receiveShadow=true;m.computeBoundingSphere();this.root.add(m);
  }
  this.rows.clear();
 }
}
export function spriteMap(w,h,paint,anis=4){
 const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');paint(c,w,h);
 const map=new T.CanvasTexture(cv);map.colorSpace=T.SRGBColorSpace;map.anisotropy=anis;return map;
}
const boards=new Map();
export function sign(root,words,x,y,z,w,h,base='#1e3840',ink='#fff0c7',rotation=0,tip=0,ground=false){
 const key=words+base+ink+(w/h).toFixed(2);
 if(!boards.has(key)){
  const map=spriteMap(512,Math.max(64,Math.round(512*h/w)),(c,W,H)=>{
   c.fillStyle=base;c.fillRect(0,0,W,H);c.fillStyle=ink;c.textAlign='center';c.textBaseline='middle';
   const lines=words.split('|');c.font='bold '+Math.floor(H*.75/lines.length)+'px Impact, Arial Narrow, Arial';
   lines.forEach((s,i)=>c.fillText(s,W/2,H*((i+.52)/lines.length),W*.91));
  });
  const mat=new T.MeshBasicMaterial({map,side:T.DoubleSide});
  boards.set(key,mat);
 }
 const mesh=new T.Mesh(new T.PlaneGeometry(w,h),boards.get(key));mesh.position.set(x,y,z);
 mesh.rotation.set(ground?-Math.PI/2:0,rotation,tip,'YXZ');root.add(mesh);return mesh;
}
export function seeded(seed=360){
 let state=seed>>>0;
 return ()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296;};
}
export function disc(root,key,color,opacity=1){
 const obj=new T.Mesh(shape(key),new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide}));
 root.add(obj);return obj;
}
export function paletteChoice(array,r){return array[Math.floor(r()*array.length)];}
