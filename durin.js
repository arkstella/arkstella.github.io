/* Fan art of Durin by Alex Dai, drawn in layers. Every layer is a small mesh that bends in the browser.
   To tune: TURN = how far the head turns, LOOK = how far the pupils go, HAIR = how much the hair swings, SMILE = how far the mouth opens. */
document.querySelectorAll('.du').forEach(box=>{const TURN=92,LOOK=24,HAIR=1,SMILE=1,A={"w":2048,"h":1860,"r":{"hair":[0,0,837,961,1026,483,1994,2287],"body":[840,0,1185,652,0,1410,2962,1630],"face":[0,964,447,533,1482,948,1065,1269],"horn":[450,964,511,441,1562,117,1277,1103],"bang":[964,964,147,326,1653,1016,351,776],"bangL":[1114,964,208,307,1515,1060,496,732],"neck":[1325,964,285,293,1855,1704,712,733],"sweep":[0,1500,478,291,1679,857,1139,694],"lockR":[481,1500,150,266,2131,1284,356,634],"upR":[634,1500,248,113,1920,1475,400,182],"upL":[885,1500,138,103,1586,1696,222,166],"brR":[1026,1500,202,97,1868,1373,325,156],"whR":[1231,1500,146,85,1977,1504,235,137],"irR":[1380,1500,89,84,2022,1488,144,135],"whL":[1472,1500,108,81,1641,1713,174,131],"irL":[1583,1500,76,81,1673,1691,122,130],"loR":[1662,1500,113,77,2039,1533,183,124],"mO":[1778,1500,131,71,1883,1889,211,114],"loL":[1912,1500,81,71,1675,1778,130,114],"brL":[0,1794,92,66,1557,1608,148,107],"mC":[95,1794,121,56,1884,1903,195,90],"crL":[219,1794,79,46,1640,1679,128,75],"hiR":[301,1794,22,35,2083,1533,36,56],"hiL":[326,1794,22,32,1721,1734,36,52]},"mc":[-1.9,-1.3,-0.4,0.4,0.3,-0.5,-1.3,-1.7,-1.7,-1.4,-0.7,0.4,1.8,3.0,3.6,4.0,4.8,6.1,7.3,7.7,7.0,5.8,5.1,4.8,4.8],"mo":[-5.2,-4.5,-2.6,0.8,5.3,9.2,11.9,13.7,14.8,15.4,15.7,15.9,16.1,16.2,16.1,15.5,14.2,12.4,10.6,8.3,5.1,1.0,-2.5,-4.6,-5.5]};
const VW=3500,VH=2920,Y0=70,CX=2010,CY=1560,PX=2170,PY=2330;
const cv=box.querySelector('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)');
const gl=cv.getContext('webgl',{alpha:true,antialias:true,stencil:true,premultipliedAlpha:true});if(!gl)return;
/* the eyes are drawn at an angle: centre, tilt, upper lid edge, line where the lids meet (all in the eye's own frame) */
const frame2=(cx,cy,deg)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return{to:(x,y)=>[(x-cx)*c+(y-cy)*s,(y-cy)*c-(x-cx)*s],at:(u,v)=>[cx+u*c-v*s,cy+u*s+v*c]}};
const E={L:{f:frame2(1712,1770,-36),a:-95,b:108,t:[[-140,0],[-88,4],[-80,-2],[-60,-10],[-40,-18],[-20,-24],[0,-28],[17,-31],[40,-23],[60,-12],[80,-3],[108,11]],k:[[-140,0],[-88,6],[-80,14],[-60,36],[-50,48],[-40,57],[-20,62],[0,64],[20,63],[40,61],[60,60],[80,54],[108,38]]},
R:{f:frame2(2105,1565,-22),a:-170,b:155,t:[[-190,14],[-160,2],[-140,-12],[-120,-26],[-100,-38],[-85,-44],[-70,-49],[-40,-50],[-10,-46],[20,-40],[50,-33],[80,-24],[110,-13],[140,-3],[155,0],[215,-2]],k:[[-190,38],[-160,43],[-140,46],[-120,48],[-100,49],[-80,50],[-50,50],[-20,54],[10,57],[30,57],[50,53],[70,43],[85,32],[100,20],[120,12],[155,0],[215,-2]]}};
const MF=frame2(1988,1946,-23.5);
const at=(T,u)=>{if(u<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(u<=T[i][0]){const[a,p]=T[i-1],[b,q]=T[i];return p+(q-p)*(u-a)/(b-a)}return T[T.length-1][1]};
const row=(T,u)=>{const g=Math.max(0,Math.min(23.999,(u+120)/10)),i=g|0;return T[i]+(T[i+1]-T[i])*(g-i)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* layer: [name, extra depth, grid x, grid y, kind] in drawing order; 'k' is the eye opening, which hides what the lid covers */
const L=[['neck',0,10,16,'n'],['face',0,20,24],['mC',3,20,8,'m'],['mO',3,24,14,'m'],
['loL',0,14,12,'l'],['ckL',0,28,1,'k'],['whL',0,8,8,'w'],['irL',0,8,8,'i'],['hiL',0,2,2,'h'],['crL',1,12,10,'e'],['upL',1,40,34,'u'],['brL',1,10,8,'e'],
['loR',0,16,12,'l'],['ckR',0,32,1,'k'],['whR',0,8,8,'w'],['irR',0,8,8,'i'],['hiR',0,2,2,'h'],['upR',1,54,26,'u'],
['body',0,10,10,'y'],['brR',1,16,10,'e'],['hair',2,34,40,'a'],['lockR',10,14,22,'p'],['sweep',8,26,14,'p'],['bang',16,12,24,'p'],['bangL',14,14,22,'p'],['horn',-6,12,12]];
const ROOT={lockR:[0,1340,580,26],sweep:[1,1760,1060,13],bang:[0,1090,700,24],bangL:[0,1100,650,24]};
let prog,uS,uA,M=[],ready=0,on=0,raf=0,t0=0;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const build=im=>{prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;void main(){v=u;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}'));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D t;uniform float s,a;void main(){gl_FragColor=s>.5?vec4(1.):texture2D(t,v)*a;}'));
gl.bindAttribLocation(prog,0,'p');gl.bindAttribLocation(prog,1,'u');gl.linkProgram(prog);gl.useProgram(prog);uS=gl.getUniformLocation(prog,'s');uA=gl.getUniformLocation(prog,'a');
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
M=L.map(([n,z,nx,ny,k])=>{const e=n.slice(-1),q=E[e],[ax,ay,aw,ah,ox,oy,w,h]=k==='k'?[0,0,1,1,0,0,1,1]:A.r[n],P=[],U=[],I=[];
for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny;if(k==='k')P.push(q.a+(q.b-q.a)*u,v);else P.push(ox+u*w,oy+v*h);U.push((ax+u*aw)/A.w,(ay+v*ah)/A.h);if(i<nx&&j<ny){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
const vb=gl.createBuffer(),ub=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(U),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return{n,z,k,e,q,P,O:new Float32Array(P.length),vb,ub,ib,c:I.length,al:1}});ready=1};
/* state: head, pupils, two springs for the hair, lids (c), smile (sm) */
const S={x:0,y:0,tx:0,ty:0,px:0,py:0,h1:0,v1:0,h2:0,v2:0,c:0,sm:0,ts:0,sq:0};
const pose=t=>{const c=Math.min(1,S.c+S.sq*.3+S.sm*.07),op=cl(S.sm)*SMILE,rot=S.x*.05+Math.sin(t*.7)*.007,cr=Math.cos(rot),sr=Math.sin(rot),br=Math.sin(t*1.5)*7;
for(const m of M){const{P,O,k,z,q:Q,n}=m;if(n==='mC')m.al=1-smooth(.18,.45,op);if(n==='mO')m.al=smooth(.08,.35,op);
for(let i=0;i<P.length;i+=2){let x=P[i],y=P[i+1],bx,by;
/* 1. the layer's own movement */
if(k==='k'){const a=at(Q.t,x)-4,b=at(Q.k,x);[x,y]=Q.f.at(x,y?b+26:a+(b+2-a)*c)}
bx=x;by=y;
if(k==='u'){let[u,v]=Q.f.to(x,y);const a=at(Q.t,u),b=at(Q.k,u);v+=v>a?Math.max(0,b-v)*c:(b-a)*c;[x,y]=Q.f.at(u,v)}
else if(k==='l'){y-=S.sm*3+S.sq*6}
else if(k==='i'){x+=S.px*LOOK;y+=S.py*11}else if(k==='h'){x+=S.px*LOOK*.72;y+=S.py*8}
else if(k==='e'){y-=S.sm*7-S.c*5}
else if(k==='m'){let[u,v]=MF.to(x,y);const a=row(A.mc,u),b=row(A.mo,u);if(n==='mO')v=a+(b-a)*op+(v-b)*(.4+.6*op);u*=1+S.sm*.05;v-=(4+S.sm*6)*(u/100)*(u/100)-2;[x,y]=MF.at(u,v)}
else if(k==='a'){const dx=x-CX,dy=y-1450,r=Math.hypot(dx,dy),v=Math.max(0,(r-620)/700),w=v*v*HAIR;
x+=(S.h2*85+Math.sin(t*1.15+y*.0028)*13)*w;y+=(S.h2*(dx>0?-34:34)+Math.sin(t*1.35+x*.003)*9)*w;
const f=smooth(930,520,y)*smooth(1740,1670,x)*HAIR;x+=(S.h1*70+Math.sin(t*1.9)*9)*f}
else if(k==='p'){const[ax,o,l,a]=ROOT[n],v=Math.max(0,((ax?x:y)-o)/l),w=v*v*HAIR,s=(S.h1*a*1.7+Math.sin(t*1.3+o)*a*.24)*w;if(ax){y+=s;x+=s*.3}else{x+=s;y-=Math.abs(s)*.12}}
if(k==='y'){O[i]=x;O[i+1]=y+br*.45;continue}
if(k==='n'){const v=smooth(2350,1980,y);x+=S.x*56*v;y+=br*.45+S.y*14*v;O[i]=x;O[i+1]=y;continue}
/* 2. the head as a rounded form: the middle moves more than the edge */
const u=(bx-CX)/1080,w=(by-CY)/1080,q=Math.max(-.25,1-(u*u+w*w)*.85);x+=S.x*(TURN*q+z);y+=S.y*(TURN*.6*q+z*.6)+br;
/* 3. a small tilt around the neck */
const dx=x-PX,dy=y-PY;O[i]=PX+dx*cr-dy*sr;O[i+1]=PY+dx*sr+dy*cr}
for(let i=0;i<O.length;i+=2){O[i]/=VW;O[i+1]=(O[i+1]-Y0)/VH}}};
const draw=()=>{gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.stencilMask(255);gl.clear(gl.COLOR_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
for(const m of M){const k=m.k,mask=k==='k',inside=k==='w'||k==='i'||k==='h',id=m.e==='L'?1:2;if(mask){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.ALWAYS,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);gl.colorMask(false,false,false,false)}else if(inside){gl.stencilFunc(gl.EQUAL,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP)}else gl.disable(gl.STENCIL_TEST);
if(m.al<=0)continue;gl.uniform1f(uS,mask?1:0);gl.uniform1f(uA,m.al);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,m.O,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0);if(mask)gl.colorMask(true,true,true,true)}};
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2),w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}};
let last=-9,next=2,bl=-9,gx=0,gy=0,gt=0,near=0,ns=3;
const step=(t,dt)=>{/* nobody is pointing: he looks around by himself */
if(t-last>5){near=0;if(t>gt){gt=t+2+Math.random()*3;gx=(Math.random()-.5)*1.3;gy=(Math.random()-.5)*.8}S.tx=gx;S.ty=gy}
const f=1-Math.exp(-dt*5),g=1-Math.exp(-dt*13),ox=S.x;S.x+=(S.tx-S.x)*f;S.y+=(S.ty-S.y)*f;S.px+=(S.tx-S.px)*g;S.py+=(S.ty-S.py)*g;
const push=-(S.x-ox)/Math.max(dt,.004)*.32;S.v1+=((push-S.h1)*95-S.v1*9)*dt;S.h1+=S.v1*dt;S.v2+=((push-S.h2)*48-S.v2*5.5)*dt;S.h2+=S.v2*dt;S.h1=cl(S.h1,-1.3,1.3);S.h2=cl(S.h2,-1.3,1.3);
if(t>next){bl=t;next=t+(Math.random()<.18?.34:2.2+Math.random()*3.6)}const b=t-bl;S.c=b<.08?b/.08:b<.13?1:b<.3?1-(b-.13)/.17:0;
/* smile: on a click, when the cursor is close, and now and then by himself */
if(t>ns+3.2)ns=t+4+Math.random()*5;const a=t<S.ts?1:0,want=a||near||(t>ns?.8:0);S.sm+=(want-S.sm)*(1-Math.exp(-dt*5));S.sq+=(a-S.sq)*(1-Math.exp(-dt*9))};
const tick=n=>{raf=0;if(!on||document.hidden)return;n/=1000;const dt=Math.min(.033,t0?n-t0:.016);t0=n;step(n,dt);pose(n);fit();draw();raf=requestAnimationFrame(tick)};
const go=()=>{if(!ready||raf||!on)return;if(still.matches){S.sm=1;pose(0);fit();draw();return}t0=0;raf=requestAnimationFrame(tick)};
const aim=e=>{const r=cv.getBoundingClientRect();if(!r.width)return;const dx=e.clientX-r.left-r.width*.574,dy=e.clientY-r.top-r.height*.56;S.tx=cl(dx/Math.max(r.width*.55,innerWidth*.36),-1,1);S.ty=cl(dy/Math.max(r.height*.6,innerHeight*.45),-1,1);near=Math.hypot(dx,dy)<r.width*.2?1:0;last=performance.now()/1000};
addEventListener('pointermove',e=>{if(on)aim(e)},{passive:true});box.addEventListener('pointerdown',e=>{aim(e);S.ts=performance.now()/1000+1.4});
document.addEventListener('visibilitychange',go);addEventListener('resize',()=>{if(ready&&on&&still.matches){fit();draw()}});still.addEventListener('change',go);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=0;ready=0;box.classList.remove('du-on')});
let asked=0;const io=new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!asked){asked=1;const im=new Image;im.onload=()=>{build(im);box.classList.add('du-on');go()};im.src='img/durin-parts.webp'}else go()},{rootMargin:'120px'});io.observe(box);
box.duTest=(o,t=0)=>{io.disconnect();on=0;Object.assign(S,{x:0,y:0,px:0,py:0,h1:0,h2:0,c:0,sm:0,sq:0},o);pose(t);fit();draw();return cv.toDataURL()}});
