/* Original character by Alex Dai, drawn in layers. Every layer is a small mesh that bends in the browser.
   To tune: TURN = how far the head turns, LOOK = how far the pupils go, HAIR = how much the hair swings. */
(()=>{const TURN=44,LOOK=15,HAIR=1,A={"w":2048,"h":1564,"r":{"face":[0,0,907,875,28,97],"sL":[909,0,348,679,99,24],"sR":[1259,0,348,679,505,18],"bang":[1609,0,304,657,334,39],"base":[0,877,649,581,157,59],"sdL":[651,877,180,492,181,432],"sdR":[833,877,180,492,608,429],"neck":[1015,877,244,372,361,684],"upL":[1261,877,222,117,206,562],"upR":[1485,877,222,117,535,562],"loL":[1709,877,311,104,223,602],"loR":[0,1460,215,104,525,602],"nose":[217,1460,82,103,439,681],"irL":[301,1460,93,84,299,601],"irR":[396,1460,93,84,571,601],"whR":[491,1460,150,77,550,608],"mkR":[643,1460,150,77,550,608],"whL":[795,1460,149,76,263,609],"mkL":[946,1460,149,76,263,609],"hiL":[1097,1460,18,24,329,624],"hiR":[1117,1460,18,24,616,624],"mouth":[1137,1460,143,23,412,819]},"eye":{"L":{"x0":272,"x1":402,"t":[629.0,624.0,622.0,621.0,620.0,621.0,618.0,618.0,620.0,624.0,630.0,638.0,649.0],"b":[644.0,652.0,661.0,667.0,671.0,674.0,675.0,675.0,674.0,673.0,669.0,667.0,667.0]},"R":{"x0":559,"x1":690,"t":[650.0,639.0,631.0,624.0,620.0,618.0,617.0,620.0,620.0,620.0,622.0,624.0,629.0],"b":[666.0,667.0,668.0,673.0,674.0,675.0,675.0,674.0,672.0,668.0,662.0,653.0,644.0]}}};
const box=document.getElementById('oc');if(!box)return;const cv=box.querySelector('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)');
const gl=cv.getContext('webgl',{alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});if(!gl)return;
const VW=960,VH=1030,TOP=34,CX=482,CY=560;
/* layer: [name, extra depth, grid x, grid y, kind] in drawing order */
const L=[['neck',0,6,8,'n'],['face',0,22,22],['nose',5,6,6],['mouth',2,14,3,'m'],['mkL',0,12,5,'k'],['whL',0,12,5,'w'],['irL',0,6,6,'i'],['hiL',0,2,2,'h'],['mkR',0,12,5,'k'],['whR',0,12,5,'w'],['irR',0,6,6,'i'],['hiR',0,2,2,'h'],['loL',0,24,10,'l'],['loR',0,24,10,'l'],['upL',1,26,14,'u'],['upR',1,26,14,'u'],['sdL',2,8,22,'s'],['sdR',2,8,22,'s'],['base',1,18,18],['bang',6,14,24,'b'],['sL',4,14,24,'o'],['sR',4,14,24,'o']];
let prog,tex,uS,M=[],ready=0,on=0,raf=0,t0=0;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const build=im=>{prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;void main(){v=u;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}'));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float s;void main(){vec4 c=texture2D(t,v);if(s>.5&&c.a<.5)discard;gl_FragColor=c;}'));
gl.bindAttribLocation(prog,0,'p');gl.bindAttribLocation(prog,1,'u');gl.linkProgram(prog);gl.useProgram(prog);uS=gl.getUniformLocation(prog,'s');
tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
M=L.map(([n,z,nx,ny,k])=>{const[ax,ay,w,h,ox,oy]=A.r[n],P=[],U=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny;P.push(ox+u*w,oy+v*h);U.push((ax+u*w)/A.w,(ay+v*h)/A.h);if(i<nx&&j<ny){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
const vb=gl.createBuffer(),ub=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(U),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return{n,z,k,e:n.slice(-1),P,O:new Float32Array(P.length),vb,ub,ib,c:I.length,y0:oy,h,x0:ox,w}});ready=1};
/* state: where the head points, two springs for the hair, lids, smile */
const S={x:0,y:0,tx:0,ty:0,px:0,py:0,h1:0,v1:0,h2:0,v2:0,c:0,sm:0,ts:0,sq:0};
const lid=(e,x)=>{const q=A.eye[e],f=(x-q.x0)/(q.x1-q.x0);if(f<=0||f>=1){const o=f<=0?-f:f-1,i=f<=0?0:12,k=Math.max(0,1-o*2.2);return[q.t[i],q.t[i]+(q.b[i]-q.t[i])*k]}const g=f*12,i=Math.min(11,g|0),r=g-i;return[q.t[i]+(q.t[i+1]-q.t[i])*r,q.b[i]+(q.b[i+1]-q.b[i])*r]};
const smooth=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)};
const pose=t=>{const c=Math.min(1,S.c+S.sq*.38),rot=S.x*.045+Math.sin(t*.7)*.006,cr=Math.cos(rot),sr=Math.sin(rot),br=Math.sin(t*1.5)*2.2;
for(const m of M){const{P,O,k,z,e}=m;for(let i=0;i<P.length;i+=2){let x=P[i],y=P[i+1];
/* 1. the layer's own movement */
if(k==='u'||k==='l'){const[a,b]=lid(e,x);if(k==='u')y+=c*(b-a+3)*smooth(566,a-2,y);else if(y<(a+b)/2)y+=c*(b-a)*smooth(596,a,y)}
else if(k==='k'){const b=lid(e,x)[1]+4;y=b+(y-b)*(1-c)}
else if(k==='i'){x+=S.px*LOOK;y+=S.py*7}else if(k==='h'){x+=S.px*LOOK*.72;y+=S.py*5}
else if(k==='m'){const u=(x-CX)/72;x=CX+(x-CX)*(1+S.sm*.13);y+=S.sm*(5-13*u*u)}
else if(k==='b'){const v=Math.max(0,(y-150)/550);x+=(S.h1*20+Math.sin(t*1.3+x*.012)*2.4)*v*v*HAIR;y-=Math.abs(S.h1)*3*v}
else if(k==='o'){const v=Math.max(0,(y-70)/630),d=m.n==='sL'?-1:1;x+=(S.h2*30+Math.sin(t*1.1+d)*3.6)*v*v*HAIR;y+=S.h2*d*-7*v*v}
else if(k==='s'){const v=Math.max(0,(y-440)/480),d=e==='L'?-1:1;x+=(S.h2*38+Math.sin(t*1.45+d*1.3+v)*4.2)*v*v*HAIR}
if(k==='n'){const v=smooth(1010,760,y);x+=S.x*12*v;y+=br*.4;O[i]=x;O[i+1]=y;continue}
/* 2. the head as a rounded form: the middle moves more than the edge */
const u=(P[i]-CX)/470,w=(P[i+1]-CY)/600,q=Math.max(-.3,1-(u*u+w*w)*.95);x+=S.x*(TURN*q+z);y+=S.y*(TURN*.62*q+z*.6)+br;
/* 3. a small tilt around the neck */
const dx=x-CX,dy=y-985;O[i]=CX+dx*cr-dy*sr;O[i+1]=985+dx*sr+dy*cr}
for(let i=0;i<O.length;i+=2){O[i]/=VW;O[i+1]=(O[i+1]+TOP)/(VH+TOP)}}};
const draw=()=>{gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.stencilMask(255);gl.clear(gl.COLOR_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);gl.disable(gl.STENCIL_TEST);
for(const m of M){const k=m.k,mask=k==='k',inside=k==='w'||k==='i'||k==='h',id=m.e==='L'?1:2;if(mask){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.ALWAYS,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);gl.colorMask(false,false,false,false)}else if(inside){gl.stencilFunc(gl.EQUAL,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP)}else gl.disable(gl.STENCIL_TEST);
gl.uniform1f(uS,mask?1:0);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,m.O,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0);if(mask)gl.colorMask(true,true,true,true)}};
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}};
let last=-9,next=2,bl=-9,gx=0,gy=0,gt=0;
const step=(t,dt)=>{/* nobody is pointing: she looks around by herself */
if(t-last>5){if(t>gt){gt=t+2+Math.random()*3;gx=(Math.random()-.5)*1.3;gy=(Math.random()-.5)*.8}S.tx=gx;S.ty=gy}
const f=1-Math.exp(-dt*5.5),g=1-Math.exp(-dt*13),ox=S.x;S.x+=(S.tx-S.x)*f;S.y+=(S.ty-S.y)*f;S.px+=(S.tx-S.px)*g;S.py+=(S.ty-S.py)*g;
const push=-(S.x-ox)/Math.max(dt,.004)*.32;S.v1+=((push-S.h1)*95-S.v1*9)*dt;S.h1+=S.v1*dt;S.v2+=((push-S.h2)*48-S.v2*5.5)*dt;S.h2+=S.v2*dt;S.h1=Math.max(-1.3,Math.min(1.3,S.h1));S.h2=Math.max(-1.3,Math.min(1.3,S.h2));
if(t>next){bl=t;next=t+(Math.random()<.18?.32:2.2+Math.random()*3.6)}const b=t-bl;S.c=.95*(b<.075?b/.075:b<.12?1:b<.27?1-(b-.12)/.15:0);
const a=t<S.ts?1:0,j=1-Math.exp(-dt*9);S.sm+=(a-S.sm)*j;S.sq+=(a-S.sq)*j};
const frame=n=>{raf=0;if(!on||document.hidden)return;n/=1000;const dt=Math.min(.033,t0?n-t0:.016);t0=n;step(n,dt);pose(n);fit();draw();raf=requestAnimationFrame(frame)};
const go=()=>{if(!ready||raf||!on)return;if(still.matches){pose(0);fit();draw();return}t0=0;raf=requestAnimationFrame(frame)};
const aim=e=>{const r=cv.getBoundingClientRect();if(!r.width)return;const cl=v=>Math.max(-1,Math.min(1,v));S.tx=cl((e.clientX-r.left-r.width/2)/Math.max(r.width*.75,innerWidth*.36));S.ty=cl((e.clientY-r.top-r.height*.58)/Math.max(r.height*.7,innerHeight*.45));last=performance.now()/1000};
addEventListener('pointermove',e=>{if(on)aim(e)},{passive:true});box.addEventListener('pointerdown',e=>{aim(e);S.ts=performance.now()/1000+1.3});
document.addEventListener('visibilitychange',go);addEventListener('resize',()=>{if(ready&&on&&still.matches){fit();draw()}});still.addEventListener('change',go);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=0;ready=0;box.classList.remove('oc-on')});
let asked=0;new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!asked){asked=1;const im=new Image;im.onload=()=>{build(im);box.classList.add('oc-on');go()};im.src='img/oc-parts.webp'}else go()},{rootMargin:'120px'}).observe(box);
box.ocTest=(o,t=0)=>{on=0;Object.assign(S,o);pose(t);fit();draw();return cv.toDataURL()}})();
