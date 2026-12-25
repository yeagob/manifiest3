const VS=`attribute vec2 q;attribute vec4 m;attribute vec2 p;attribute vec4 r;attribute vec4 t;attribute vec4 k;uniform vec2 s;varying vec2 u;varying vec4 c;varying vec3 g;
void main(){vec2 w=vec2(m.x*q.x+m.z*q.y,m.y*q.x+m.w*q.y)+p;gl_Position=vec4(w.x*s.x-1.,s.y<0.?-1.-w.y*s.y:1.-w.y*s.y,0.,1.);u=mix(r.xy,r.zw,q);c=t;g=vec3(k.x*255.,k.y,k.z);}`;
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;varying vec4 c;varying vec3 g;uniform sampler2D a0;uniform sampler2D a1;uniform sampler2D a2;uniform sampler2D a3;uniform sampler2D a4;
void main(){vec4 x;if(g.x<.5)x=texture2D(a0,u);else if(g.x<1.5)x=texture2D(a1,u);else if(g.x<2.5)x=texture2D(a2,u);else if(g.x<3.5)x=texture2D(a3,u);else x=texture2D(a4,u);
gl_FragColor=vec4(mix(x.rgb*c.rgb,c.rgb*x.a,g.y),x.a*(1.-g.z))*c.a;}`;
const VM=`attribute vec2 p;attribute vec2 v;attribute vec4 t;attribute vec4 k;uniform vec2 s;varying vec2 u;varying vec4 c;varying vec2 g;
void main(){gl_Position=vec4(p.x*s.x-1.,s.y<0.?-1.-p.y*s.y:1.-p.y*s.y,0.,1.);u=v;c=t;g=k.xy;}`;
const FM=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;varying vec4 c;varying vec2 g;uniform sampler2D a0;uniform sampler2D a1;
void main(){float a=g.x>0.?(g.y<.5?texture2D(a0,u).a:texture2D(a1,u).a)*g.x:0.;gl_FragColor=vec4(mix(c.rgb,vec3(.145,.125,.122),a),1.)*c.a;}`;
const VP=`attribute vec3 p;attribute vec2 v;uniform vec2 s;varying vec2 u;
void main(){vec2 q=vec2(p.x*s.x-1.,s.y<0.?-1.-p.y*s.y:1.-p.y*s.y);gl_Position=vec4(q*p.z,0.,p.z);u=v;}`;
const FP=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;uniform sampler2D a;uniform vec4 c;void main(){vec4 x=texture2D(a,u);gl_FragColor=vec4(mix(x.rgb,c.rgb*x.a,c.a),x.a);}`;
const VC=`attribute vec3 p;attribute vec2 v;attribute vec4 t;uniform vec2 s;varying vec2 u;varying vec4 c;
void main(){vec2 q=vec2(p.x*s.x-1.,s.y<0.?-1.-p.y*s.y:1.-p.y*s.y);gl_Position=vec4(q*p.z,0.,p.z);u=v;c=t;}`;
const FC=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;varying vec4 c;uniform sampler2D a;void main(){vec4 x=texture2D(a,u);gl_FragColor=vec4(mix(x.rgb*c.rgb,c.rgb*x.a,c.a),x.a);}`;
const FT=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;uniform sampler2D a;uniform vec4 c;uniform vec3 t;void main(){vec4 x=texture2D(a,u);vec3 q=x.rgb/max(x.a,.004);float k=smoothstep(.9,.98,min(q.r,min(q.g,q.b)));gl_FragColor=vec4(mix(mix(x.rgb*t,x.rgb*vec3(.93,.88,.78),k),c.rgb*x.a,c.a),x.a);}`;
const FR=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 u;uniform sampler2D a;uniform vec4 c;uniform vec4 b;uniform vec2 r;
float roce(vec2 m){float x=0.;for(int i=0;i<12;i++){float g=float(i)*.5236;x=max(x,texture2D(a,u+vec2(cos(g),sin(g))*m).a);}return x;}
void main(){vec4 x=texture2D(a,u);float d=max(x.a,max(roce(r),roce(r*.55))),s=max(d,roce(r*1.55)*b.a);vec4 q=vec4(c.rgb,1.)*d;q=q+vec4(b.rgb,1.)*(s-d);gl_FragColor=q*(1.-x.a)+x*c.a;}`;
export const MAXS=16000;
export const MAXV=12000;
export const MAXC=6000;
export const SUELTA=4;
export function crearGL(cv,{suave=false}={}){
  const o={alpha:false,antialias:suave,depth:false,stencil:false,powerPreference:'high-performance'};
  const two=cv.getContext('webgl2',o),gl=two||cv.getContext('webgl',o)||cv.getContext('experimental-webgl',o);if(!gl)return null;
  const af=gl.getExtension('EXT_texture_filter_anisotropic')||gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic'),ext=two?null:gl.getExtension('ANGLE_instanced_arrays');if(!two&&!ext)return null;
  const div=(i,n)=>two?gl.vertexAttribDivisor(i,n):ext.vertexAttribDivisorANGLE(i,n),inst=n=>two?gl.drawArraysInstanced(gl.TRIANGLE_STRIP,0,4,n):ext.drawArraysInstancedANGLE(gl.TRIANGLE_STRIP,0,4,n);
  const prog=(v,f,at)=>{const p=gl.createProgram();for(const [k,t] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const s=gl.createShader(k);gl.shaderSource(s,t);gl.compileShader(s);gl.attachShader(p,s);}at.forEach((a,i)=>gl.bindAttribLocation(p,i,a));gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost())throw Error(gl.getProgramInfoLog(p)||'WebGL');return p;};
  const S=prog(VS,FS,['q','m','p','r','t','k']),M=prog(VM,FM,['p','v','t','k']),L=prog(VP,FP,['p','v']),K=prog(VP,FR,['p','v']),T=prog(VP,FT,['p','v']),Q=prog(VC,FC,['p','v','t']),sQ=gl.getUniformLocation(Q,'s'),sT=gl.getUniformLocation(T,'s'),cT=gl.getUniformLocation(T,'c'),tT=gl.getUniformLocation(T,'t'),sK=gl.getUniformLocation(K,'s'),cK=gl.getUniformLocation(K,'c'),bK=gl.getUniformLocation(K,'b'),rK=gl.getUniformLocation(K,'r'),bufL=gl.createBuffer(),lb=new Float32Array(20),sL=gl.getUniformLocation(L,'s'),cL=gl.getUniformLocation(L,'c'),sS=gl.getUniformLocation(S,'s'),sM=gl.getUniformLocation(M,'s');
  gl.useProgram(S);for(let i=0;i<5;i++)gl.uniform1i(gl.getUniformLocation(S,'a'+i),i);
  gl.useProgram(M);gl.uniform1i(gl.getUniformLocation(M,'a0'),5);gl.uniform1i(gl.getUniformLocation(M,'a1'),6);
  for(const p of [L,K,T,Q]){gl.useProgram(p);gl.uniform1i(gl.getUniformLocation(p,'a'),7);}
  const quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
  const sb=new ArrayBuffer(MAXS*40),F=new Float32Array(sb),U=new Uint32Array(sb),H=new Uint16Array(sb),B=new Uint8Array(sb),bufS=gl.createBuffer();
  const mb=new ArrayBuffer(MAXV*24),MF=new Float32Array(mb),MU=new Uint32Array(mb),bufM=gl.createBuffer();
  const cb=new ArrayBuffer(MAXC*24),CF=new Float32Array(cb),CU=new Uint32Array(cb),bufC=gl.createBuffer();
  let n=0,nv=0,nc=0,hojaC=null,mode=0,W=1,HH=1,flip=1,destino=null,hueco=null,fija=null;const info={piezas:0,lotes:0,mb:0};
  gl.disable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
  const blank=gl.createTexture();for(let i=0;i<7;i++){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,blank);}gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4));
  function useS(){
    gl.useProgram(S);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);div(0,0);gl.bindBuffer(gl.ARRAY_BUFFER,bufS);
    for(let i=1;i<6;i++)gl.enableVertexAttribArray(i);gl.vertexAttribPointer(1,4,gl.FLOAT,false,40,0);gl.vertexAttribPointer(2,2,gl.FLOAT,false,40,16);gl.vertexAttribPointer(3,4,gl.UNSIGNED_SHORT,true,40,24);gl.vertexAttribPointer(4,4,gl.UNSIGNED_BYTE,true,40,32);gl.vertexAttribPointer(5,4,gl.UNSIGNED_BYTE,true,40,36);for(let i=1;i<6;i++)div(i,1);
  }
  function useM(){
    gl.useProgram(M);gl.bindBuffer(gl.ARRAY_BUFFER,bufM);for(let i=0;i<4;i++){gl.enableVertexAttribArray(i);div(i,0);}for(let i=4;i<6;i++)gl.disableVertexAttribArray(i);
    gl.vertexAttribPointer(0,2,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,8);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,24,16);gl.vertexAttribPointer(3,4,gl.UNSIGNED_BYTE,true,24,20);
  }
  function volcar(){
    if(n){if(mode!==1){useS();mode=1;}gl.bufferData(gl.ARRAY_BUFFER,two?B:B.subarray(0,n*40),gl.STREAM_DRAW,...(two?[0,n*40]:[]));inst(n);info.piezas+=n;info.lotes++;n=0;}
    if(nv){if(mode!==2){useM();mode=2;}gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(mb,0,nv*24),gl.STREAM_DRAW);gl.drawArrays(gl.TRIANGLES,0,nv);info.lotes++;nv=0;}
    if(nc){
      gl.useProgram(Q);gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,hojaC.t);gl.bindBuffer(gl.ARRAY_BUFFER,bufC);gl.bufferData(gl.ARRAY_BUFFER,new Uint8Array(cb,0,nc*24),gl.STREAM_DRAW);for(let i=0;i<6;i++)i<3?gl.enableVertexAttribArray(i):gl.disableVertexAttribArray(i);for(let i=0;i<3;i++)div(i,0);
      gl.vertexAttribPointer(0,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,24,12);gl.vertexAttribPointer(2,4,gl.UNSIGNED_BYTE,true,24,20);gl.drawArrays(gl.TRIANGLES,0,nc);mode=0;info.lotes++;nc=0;
    }
  }
  const abgr=(c,al)=>((al*255+.5|0)<<24|(c&255)<<16|c&0xff00|c>>>16)>>>0;
  function pieza(P,a,b,c,d,e,f,tint,al,flat,suma=0){
    if(nv||nc||n>=MAXS)volcar();const i=n*10,w=P.w,h=P.h;
    F[i]=a*w;F[i+1]=b*w;F[i+2]=c*h;F[i+3]=d*h;F[i+4]=e-a*P.ox-c*P.oy;F[i+5]=f-b*P.ox-d*P.oy;
    H[i*2+12]=P.u0*65535;H[i*2+13]=P.v0*65535;H[i*2+14]=P.u1*65535;H[i*2+15]=P.v1*65535;U[i+8]=al===1?(0xff000000|(tint&255)<<16|tint&0xff00|tint>>>16)>>>0:abgr(tint,al);U[i+9]=P.pag|(flat?255:0)<<8|(suma?255:0)<<16;n++;
  }
  function vert(x,y,u,v,col,k){const i=nv*6;MF[i]=x;MF[i+1]=y;MF[i+2]=u;MF[i+3]=v;MU[i+4]=col;MU[i+5]=k;nv++;}
  function tri(x0,y0,x1,y1,x2,y2,c,al=1){if(n||nc||nv>MAXV-6)volcar();const q=abgr(c,al);vert(x0,y0,0,0,q,0);vert(x1,y1,0,0,q,0);vert(x2,y2,0,0,q,0);}
  function cuad(p,c,al=1,uv=null,trama=0,cual=0){
    if(n||nc||nv>MAXV-6)volcar();const q=abgr(c,al),k=uv?(trama*255|0)|(cual?255:0)<<8:0;
    for(const i of [0,1,2,0,2,3])vert(p[i*2],p[i*2+1],uv?uv[i*2]:0,uv?uv[i*2+1]:0,q,k);
  }
  function carton(q,a,b,d,c,plano,dx,dy){
    if(n||nv||nc>MAXC-3||nc&&hojaC!==q)volcar();hojaC=q;const t=((plano?255:0)<<24|(c&255)<<16|c&0xff00|c>>>16)>>>0;
    for(const p of [a,b,d]){const i=nc*6;CF[i]=p[0]+dx;CF[i+1]=p[1]+dy;CF[i+2]=p[2];CF[i+3]=p[3];CF[i+4]=p[4];CU[i+5]=t;nc++;}
  }
  function lienzo(q,pts,col=0,m=0){
    volcar();gl.useProgram(L);gl.uniform4f(cL,(col>>16)/255,(col>>8&255)/255,(col&255)/255,m);cuatro(q,pts);
  }
  function tintado(q,pts,tinte,col=0,m=0){
    volcar();gl.useProgram(T);gl.uniform4f(cT,(col>>16)/255,(col>>8&255)/255,(col&255)/255,m);gl.uniform3f(tT,(tinte>>16)/255,(tinte>>8&255)/255,(tinte&255)/255);cuatro(q,pts);
  }
  function cuatro(q,pts){
    mode=0;for(let i=0;i<20;i++)lb[i]=pts[i];gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,q.t);gl.bindBuffer(gl.ARRAY_BUFFER,bufL);gl.bufferData(gl.ARRAY_BUFFER,lb,gl.STREAM_DRAW);
    for(let i=0;i<6;i++)i<2?gl.enableVertexAttribArray(i):gl.disableVertexAttribArray(i);div(0,0);div(1,0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(1,2,gl.FLOAT,false,20,12);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);info.lotes++;
  }
  const escala=(p,l,w,h,f)=>{gl.useProgram(p);gl.uniform2f(l,2/w,f*2/h);};
  function silueta(x,y,w,h,k,grosor,color,borde,dentro,f){
    const lado=Math.min(1024,gl.getParameter(gl.MAX_TEXTURE_SIZE)),e=Math.min(1,lado/w,lado/h),a=Math.ceil(w*e),b=Math.ceil(h*e);volcar();
    if(!hueco){const t=textura(lado,lado,{mip:false}),fb=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t.t,0);hueco={t,fb};}
    gl.bindFramebuffer(gl.FRAMEBUFFER,hueco.fb);gl.viewport(0,0,a,b);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);escala(S,sS,a,b,-1);mode=0;f(e);volcar();
    gl.bindFramebuffer(gl.FRAMEBUFFER,destino);gl.viewport(0,0,W,HH);escala(S,sS,W,HH,flip);escala(K,sK,W,HH,flip);
    const c=n=>[(n>>16)/255,(n>>8&255)/255,(n&255)/255];gl.uniform4f(cK,...c(color),dentro);gl.uniform4f(bK,...c(borde),k);gl.uniform2f(rK,grosor*e/lado,grosor*e/lado);
    const u=a/lado,v=b/lado;cuatro(hueco.t,[x,y,1,0,0,x+w,y,1,u,0,x,y+h,1,0,v,x+w,y+h,1,u,v]);
  }
  function textura(w,h,{mip=true,repite=false}={}){
    const t=gl.createTexture();gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    const e=repite?gl.REPEAT:gl.CLAMP_TO_EDGE;gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,e);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,e);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,mip?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
    if(af&&mip)gl.texParameterf(gl.TEXTURE_2D,af.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(8,gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
    const q={t,w,h,mip,mb:w*h*4*(mip?1.33:1)/1048576};info.mb+=q.mb;return q;
  }
  function subir(q,img,x=0,y=0){gl.activeTexture(gl.TEXTURE7);gl.bindTexture(gl.TEXTURE_2D,q.t);gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,gl.RGBA,gl.UNSIGNED_BYTE,img);if(q.mip)gl.generateMipmap(gl.TEXTURE_2D);}
  function borrar(q){gl.deleteTexture(q.t);info.mb-=q.mb;}
  function poner(i,q){volcar();gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,q.t);}
  function suelta(q,f){poner(SUELTA,q);f();if(fija){volcar();gl.activeTexture(gl.TEXTURE0+SUELTA);gl.bindTexture(gl.TEXTURE_2D,fija.t);}}
  function fijar(q){fija=q;poner(SUELTA,q);}
  function empezar(w,h){W=w;HH=h;info.piezas=info.lotes=0;gl.viewport(0,0,w,h);for(const [p,s] of [[S,sS],[M,sM],[L,sL],[T,sT],[Q,sQ]]){gl.useProgram(p);gl.uniform2f(s,2/w,flip*2/h);}mode=0;gl.clearColor(.2,.17,.17,1);gl.clear(gl.COLOR_BUFFER_BIT);}
  function aparte(w,h,f){
    const t=textura(w,h,{mip:false}),b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t.t,0);flip=-1;destino=b;
    const d=new Uint8ClampedArray(w*h*4);try{f();volcar();gl.readPixels(0,0,w,h,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(d.buffer));}finally{flip=1;destino=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.deleteFramebuffer(b);borrar(t);}
    for(let i=3;i<d.length;i+=4)d[i]=255;return new ImageData(d,w,h);
  }
  return {gl,info,carton,lienzo,tintado,silueta,pieza,tri,cuad,volcar,textura,subir,borrar,poner,suelta,fijar,empezar,aparte,dos:!!two,max:gl.getParameter(gl.MAX_TEXTURE_SIZE)};
}
export const num=h=>parseInt(h.slice(1),16);
export const tono=(n,k)=>{const f=v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k)));return f(n>>16)<<16|f(n>>8&255)<<8|f(n&255);};
export const mezcla=(a,b,t)=>{const f=q=>Math.round((a>>q&255)+((b>>q&255)-(a>>q&255))*t);return f(16)<<16|f(8)<<8|f(0);};
