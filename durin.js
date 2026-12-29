/* Fan art of Durin by Alex Dai, drawn in layers. Every layer is a small mesh that bends in the browser.
   To tune: TURN = how far the head turns, LOOK = how far the pupils go, HAIR = how much the hair swings. FACES holds the expressions. */
document.querySelectorAll('.du').forEach(box=>{const TURN=92,LOOK=24,HAIR=1,A={"w":4096,"h":2637,"r":{"hair":[0,0,1121,1487,1295,483,1725,2287],"body":[1129,0,1629,897,0,1410,2962,1630],"face":[2766,0,692,825,1482,948,1065,1269],"side":[3466,0,410,730,1099,843,630,1123],"horn":[0,1495,702,607,1562,117,1277,1103],"cloth":[710,1495,1246,593,0,1345,3560,1695],"hornL":[1964,1495,234,544,1003,501,425,990],"bang":[2206,1495,228,504,1653,1016,351,776],"bangL":[2442,1495,322,476,1515,1060,496,732],"neck":[2772,1495,392,455,1855,1704,712,828],"sweep":[3172,1495,740,451,1679,857,1139,694],"lockR":[0,2110,231,412,2131,1284,356,634],"chok":[239,2110,470,327,2050,2050,470,327],"back":[717,2110,377,322,1806,1733,685,586],"blush":[1102,2110,399,216,1659,1580,725,392],"tuft":[1509,2110,229,190,1026,1058,352,292],"upR":[1746,2110,400,182,1920,1475,400,182],"upL":[2154,2110,222,166,1586,1696,222,166],"whR":[2384,2110,235,137,1977,1504,235,137],"irR":[2627,2110,144,135,2022,1488,144,135],"whL":[2779,2110,174,131,1641,1713,174,131],"irL":[2961,2110,122,130,1673,1691,122,130],"loR":[3091,2110,183,124,2039,1533,183,124],"brR":[3282,2110,310,118,1883,1373,310,118],"mO":[3600,2110,211,114,1883,1889,211,114],"loL":[3819,2110,130,114,1675,1778,130,114],"brL":[0,2530,148,107,1557,1608,148,107],"mC":[156,2530,195,90,1884,1903,195,90],"mS":[359,2530,73,81,1954,1914,73,81],"crL":[440,2530,128,75,1640,1679,128,75],"crR":[576,2530,320,62,1868,1467,320,62],"hiR":[904,2530,36,56,2083,1533,36,56],"hiL":[948,2530,36,52,1721,1734,36,52]},"mc":[-1.9,-1.3,-0.4,0.4,0.3,-0.5,-1.3,-1.7,-1.7,-1.4,-0.7,0.4,1.8,3.0,3.6,4.0,4.8,6.1,7.3,7.7,7.0,5.8,5.1,4.8,4.8],"mo":[-5.2,-4.5,-2.6,0.8,5.3,9.2,11.9,13.7,14.8,15.4,15.7,15.9,16.1,16.2,16.1,15.5,14.2,12.4,10.6,8.3,5.1,1.0,-2.5,-4.6,-5.5]};
const VW=3500,VH=2920,Y0=5,CX=2010,CY=1560,PX=2170,PY=2330,W=Math.PI/2;
/* op/oh/mw: mouth open, its height and width; mk: corners up (+) or down (-); c: lids closed; h: smiling closed eyes; w: eyes wide; ir: iris size; br: brows up; ba: brows angry (+) or sad (-); bl: blush; x,y,rz: head */
const Z={x:0,y:0,rz:0,px:0,py:0,cL:0,cR:0,hL:0,hR:0,w:0,ir:1,br:0,ba:0,op:0,oh:1,mw:1,mk:0,fl:0,bl:0,o:0};
const FACES={smile:{op:1,mk:.5,cL:.07,cR:.07,br:.3},happy:{op:1,oh:1.45,mk:1,hL:1,hR:1,br:.9,rz:-.035,y:-.25,bl:.45},wink:{op:1,oh:1.1,mk:1,hR:1,br:.5,rz:.05,x:.3},surprised:{o:1,fl:1,w:1,ir:.8,br:1.5,y:-.35},shy:{mk:.5,cL:.3,cR:.3,px:-.9,py:.6,x:-.5,y:.35,rz:-.045,ba:-.5,bl:1,br:.2},angry:{mk:-3.4,fl:1,mw:.86,cL:.17,cR:.17,ba:2,br:-1.1,y:.3,rz:.025,ir:.93},sad:{mk:-3,fl:1,mw:.8,cL:.36,cR:.36,ba:-1.9,py:.7,y:.55,x:-.2,rz:.045,br:.3},sleepy:{cL:.6,cR:.6,mk:-.3,fl:.5,y:.45,rz:.05,py:.5,br:.4},smirk:{op:.75,oh:.8,mk:1.2,cL:.36,cR:.3,ba:.45,x:.35,px:-.5,y:-.3,rz:-.05}};
const cv=box.querySelector('canvas'),still=matchMedia('(prefers-reduced-motion:reduce)'),opt={alpha:true,antialias:true,stencil:true,premultipliedAlpha:true};
const g2=cv.getContext('webgl2',opt),gl=g2||cv.getContext('webgl',opt);if(!gl)return;
/* the eyes are drawn at an angle: centre, tilt, upper lid edge, line where the lids meet (all in the eye's own frame) */
const frame2=(cx,cy,deg)=>{const a=deg*Math.PI/180,c=Math.cos(a),s=Math.sin(a);return{to:(x,y)=>[(x-cx)*c+(y-cy)*s,(y-cy)*c-(x-cx)*s],at:(u,v)=>[cx+u*c-v*s,cy+u*s+v*c]}};
const E={L:{f:frame2(1712,1770,-36),a:-95,b:108,s:1/80,ic:[24,6],t:[[-140,0],[-88,4],[-80,-2],[-60,-10],[-40,-18],[-20,-24],[0,-28],[17,-31],[40,-23],[60,-12],[80,-3],[108,11]],k:[[-140,0],[-88,6],[-80,14],[-60,36],[-50,48],[-40,57],[-20,62],[0,64],[20,63],[40,61],[60,60],[80,54],[108,38]]},
R:{f:frame2(2105,1565,-22),a:-170,b:155,s:-1/140,ic:[-5,-8],t:[[-190,14],[-160,2],[-140,-12],[-120,-26],[-100,-38],[-85,-44],[-70,-49],[-40,-50],[-10,-46],[20,-40],[50,-33],[80,-24],[110,-13],[140,-3],[155,0],[215,-2]],k:[[-190,38],[-160,43],[-140,46],[-120,48],[-100,49],[-80,50],[-50,50],[-20,54],[10,57],[30,57],[50,53],[70,43],[85,32],[100,20],[120,12],[155,0],[215,-2]]}};
const BR={L:frame2(1631,1661,-35),R:frame2(2040,1430,-19)},MF=frame2(1988,1946,-23.5);
const at=(T,u)=>{if(u<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(u<=T[i][0]){const[a,p]=T[i-1],[b,q]=T[i];return p+(q-p)*(u-a)/(b-a)}return T[T.length-1][1]};
const row=(T,u)=>{const g=Math.max(0,Math.min(23.999,(u+120)/10)),i=g|0;return T[i]+(T[i+1]-T[i])*(g-i)};
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
/* layer: [name, extra depth, grid x, grid y, kind] in drawing order; 'k' is the eye opening, which hides what the lid covers */
const L=[['cloth',0,6,6,'y'],['back',-14,10,10,'f'],['neck',0,12,20,'n'],['chok',0,14,14,'n'],['face',0,24,28,'f'],['blush',0,16,16,'z'],['mC',3,24,10,'m'],['mO',3,28,18,'m'],['mS',3,10,10,'o'],
['loL',0,16,14,'l'],['ckL',0,32,1,'k'],['whL',0,10,10,'w'],['irL',0,10,10,'i'],['hiL',0,2,2,'h'],['crL',1,16,14,'c'],['upL',1,44,38,'u'],['brL',1,14,12,'e'],
['loR',0,18,14,'l'],['ckR',0,36,1,'k'],['whR',0,10,10,'w'],['irR',0,10,10,'i'],['hiR',0,2,2,'h'],['crR',1,18,8,'c'],['upR',1,58,30,'u'],
['body',0,12,12,'y'],['brR',1,18,10,'e'],['hornL',-16,10,16,'f'],['hair',2,40,46,'a'],['tuft',4,14,14,'p'],['side',10,18,26,'p'],['lockR',10,16,26,'p'],['sweep',8,30,18,'p'],['bang',16,14,28,'p'],['bangL',14,16,26,'p'],['horn',-6,16,16,'f']];
/* where each strand is fixed: x, y, stiff part, length, swing in x, swing in y */
const ROOT={tuft:[1390,1080,60,330,-5,20],side:[1690,960,120,960,30,8],lockR:[2230,1330,60,560,26,-3],sweep:[1760,900,80,1080,4,14],bang:[1830,1070,60,680,24,-3],bangL:[1850,1090,60,660,24,-3]};
let prog,uS,uA,M=[],ready=0,on=0,raf=0,t0=0;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o};
const build=im=>{prog=gl.createProgram();gl.attachShader(prog,sh(gl.VERTEX_SHADER,'attribute vec2 p,u;varying vec2 v;void main(){v=u;gl_Position=vec4(p.x*2.-1.,1.-p.y*2.,0.,1.);}'));gl.attachShader(prog,sh(gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;uniform sampler2D t;uniform float s,a;void main(){gl_FragColor=s>.5?vec4(1.):texture2D(t,v,-.7)*a;}'));
gl.bindAttribLocation(prog,0,'p');gl.bindAttribLocation(prog,1,'u');gl.linkProgram(prog);gl.useProgram(prog);uS=gl.getUniformLocation(prog,'s');uA=gl.getUniformLocation(prog,'a');
gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);if(g2)gl.generateMipmap(gl.TEXTURE_2D);for(const[k,v]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,g2?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,v);
gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
M=L.map(([n,z,nx,ny,k])=>{const e=n.slice(-1),q=E[e],[ax,ay,aw,ah,ox,oy,w,h]=k==='k'?[0,0,1,1,0,0,1,1]:A.r[n],P=[],U=[],I=[];
for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const u=i/nx,v=j/ny;if(k==='k')P.push(q.a+(q.b-q.a)*u,v);else P.push(ox+u*w,oy+v*h);U.push((ax+u*aw)/A.w,(ay+v*ah)/A.h);if(i<nx&&j<ny){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
const vb=gl.createBuffer(),ub=gl.createBuffer(),ib=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,ub);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(U),gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(I),gl.STATIC_DRAW);return{n,z,k,e,q,P,O:new Float32Array(P.length),vb,ub,ib,c:I.length,al:1}});ready=1};
/* every slow movement repeats after 4 seconds, so a 4-second clip loops */
const S={...Z,h1:0,v1:0,h2:0,v2:0,tx:0,ty:0,fx:0,fy:0};
const pose=t=>{const op=cl(S.op),X=S.x,rot=X*.05+S.rz+Math.sin(t*W)*.007,cr=Math.cos(rot),sr=Math.sin(rot),br=Math.sin(t*W+1)*7;
const lid=(m,u)=>{const q=m.q,s=cl(u*q.s,-1.2,1.2),a=at(q.t,u),b=at(q.k,u),c=cl(S['c'+m.e]+S.ba*.13*s),h=S['h'+m.e],H=a+(b-a)*.3;let y=a+(b-a)*c-S.w*13*smooth(0,34,b-a);return[a,b,y+(H-y)*h,H,h]};
for(const m of M){const{P,O,k,z,n}=m,Q=m.q;m.al=n==='mC'?(1-smooth(.18,.45,op))*(1-smooth(.1,.4,S.o)):n==='mS'?smooth(.15,.45,S.o):n==='mO'?smooth(.08,.35,op):k==='z'?S.bl:k==='l'?1-smooth(.35,.8,S['h'+m.e]):1;
for(let i=0;i<P.length;i+=2){let x=P[i],y=P[i+1],bx,by;
/* 1. the layer's own movement */
if(k==='k'){const[a,b,l,H,h]=lid(m,x),lo=b+26+S.w*8;[x,y]=Q.f.at(x,y?lo+(H-4-lo)*h:l-4+smooth(.93,1,S['c'+m.e])*6)}
bx=x;by=y;
if(k==='u'){let[u,v]=Q.f.to(x,y);const[a,b,l]=lid(m,u),d=l-a;v+=v>a?(d>0?Math.min(d,Math.max(0,b-v)*(b-a>1?d/(b-a):0)):d*smooth(40,0,v-a)):d;[x,y]=Q.f.at(u,v)}
else if(k==='l'){let[u,v]=Q.f.to(x,y);const[,b,,H,h]=lid(m,u);v+=S.w*6-op*S.mk*3+(H-b)*h*.6;[x,y]=Q.f.at(u,v)}
else if(k==='w'||k==='i'||k==='h'){let[u,v]=Q.f.to(x,y);if(k==='w')v=8+(v-8)*(1+S.w*.3);else{const[a,b]=Q.ic,s=S.ir;u=a+(u-a)*s;v=b+(v-b)*s}[x,y]=Q.f.at(u,v);if(k==='i'){x+=S.px*LOOK;y+=S.py*11}else if(k==='h'){x+=S.px*LOOK*.72;y+=S.py*8}}
else if(k==='c'){y-=S.br*6+S.w*8-(S.cL+S.cR)*2.5-S.ba*3}
else if(k==='e'){const F=BR[m.e];let[u,v]=F.to(x,y);const s=cl(u*(m.e==='L'?1/60:-1/150),-1,1);v+=S.ba*(s*20+4)-S.br*17+(S.cL+S.cR)*2;if(S.ba>0)u+=S.ba*(m.e==='L'?6:-8);[x,y]=F.at(u,v)}
else if(k==='m'){let[u,v]=MF.to(x,y);const a0=row(A.mc,u),a=a0*(1-S.fl)+1.5*S.fl,b=row(A.mo,u);v=n==='mO'?a+(b*(1-S.fl*.6)+6*S.fl-a)*op+(v-b)*(.4+.6*op)*(1+(S.oh-1)*op):v-a0+a;u*=(1+op*.05)*S.mw;const r=u/100;v-=(4+S.mk*9)*r*r-S.mk*2.5;[x,y]=MF.at(u,v)}
else if(k==='o'){const s=.4+.75*S.o;x=1988+(x-1988)*s;y=1950+(y-1950)*s}
else if(k==='a'){const dx=x-CX,dy=y-1450,r=Math.hypot(dx,dy),v=Math.max(0,(r-620)/700),w=v*v*HAIR;
x+=(S.h2*85+Math.sin(t*W+y*.0028)*14)*w;y+=(S.h2*(dx>0?-34:34)+Math.sin(t*W+x*.003+1)*9)*w;
const f=smooth(930,520,y)*smooth(1740,1670,x)*HAIR;x+=(S.h1*70+Math.sin(t*W*2)*9)*f}
else if(k==='p'){const[rx,ry,r0,l,ax,ay]=ROOT[n],v=Math.max(0,(Math.hypot(x-rx,y-ry)-r0)/l),w=v*v*HAIR,s=(S.h1*1.7+Math.sin(t*W+rx*.01-v)*.26)*w;x+=s*ax;y+=s*ay}
if(k==='y'){O[i]=x;O[i+1]=y+br*.45;continue}
if(k==='n'){const v=smooth(2380,1980,y);x+=(X*56+S.rz*260)*v;y+=br*.45+S.y*14*v;O[i]=x;O[i+1]=y;continue}
/* 2. the head as a rounded form: the middle moves more than the edge */
const u=(bx-CX)/1080,w=(by-CY)/1080,q=Math.max(-.25,1-(u*u+w*w)*.85);x+=X*(TURN*q+z);y+=S.y*(TURN*.6*q+z*.6)+br;
/* 3. a small tilt around the neck */
const dx=x-PX,dy=y-PY;O[i]=PX+dx*cr-dy*sr;O[i+1]=PY+dx*sr+dy*cr}
for(let i=0;i<O.length;i+=2){O[i]/=VW;O[i+1]=(O[i+1]-Y0)/VH}}};
const draw=()=>{gl.viewport(0,0,cv.width,cv.height);gl.clearColor(0,0,0,0);gl.clearStencil(0);gl.stencilMask(255);gl.clear(gl.COLOR_BUFFER_BIT|gl.STENCIL_BUFFER_BIT);
for(const m of M){const k=m.k,mask=k==='k',inside=k==='w'||k==='i'||k==='h',id=m.e==='L'?1:2;if(mask){gl.enable(gl.STENCIL_TEST);gl.stencilFunc(gl.ALWAYS,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.REPLACE);gl.colorMask(false,false,false,false)}else if(inside){gl.stencilFunc(gl.EQUAL,id,255);gl.stencilOp(gl.KEEP,gl.KEEP,gl.KEEP)}else gl.disable(gl.STENCIL_TEST);
if(m.al>0){gl.uniform1f(uS,mask?1:0);gl.uniform1f(uA,m.al);gl.bindBuffer(gl.ARRAY_BUFFER,m.vb);gl.bufferData(gl.ARRAY_BUFFER,m.O,gl.DYNAMIC_DRAW);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,m.ub);gl.vertexAttribPointer(1,2,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,m.ib);gl.drawElements(gl.TRIANGLES,m.c,gl.UNSIGNED_SHORT,0)}if(mask)gl.colorMask(true,true,true,true)}};
const spring=(vel,dt)=>{const push=-vel*.32;S.v1+=((push-S.h1)*95-S.v1*9)*dt;S.h1+=S.v1*dt;S.v2+=((push-S.h2)*48-S.v2*5.5)*dt;S.h2+=S.v2*dt;S.h1=cl(S.h1,-1.3,1.3);S.h2=cl(S.h2,-1.3,1.3)};
const fit=()=>{const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3),w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}};
/* what he feels: a click shows the next face, the cursor close to him makes him smile, now and then he smiles by himself */
const SEQ=['happy','wink','surprised','shy','angry','sad','sleepy','smirk'],F={...Z},KEYS=Object.keys(Z);
let last=-9,next=2,bl=-9,gx=0,gy=0,gt=0,near=0,ns=3,si=0,face='',fu=0,lx=0,lrz=0;
const G={x:0,y:0,px:0,py:0};
const step=(t,dt)=>{if(t-last>5){near=0;if(t>gt){gt=t+2+Math.random()*3;gx=(Math.random()-.5)*1.3;gy=(Math.random()-.5)*.8}S.tx=gx;S.ty=gy}
const f=1-Math.exp(-dt*5),g=1-Math.exp(-dt*13),e=1-Math.exp(-dt*8);G.x+=(S.tx-G.x)*f;G.y+=(S.ty-G.y)*f;G.px+=(S.tx-G.px)*g;G.py+=(S.ty-G.py)*g;
if(t>ns+3.2)ns=t+4+Math.random()*5;const T=t<fu?FACES[face]:near||t>ns?FACES.smile:{};for(const k of KEYS)F[k]+=((k in T?T[k]:Z[k])-F[k])*e;
if(t>next){bl=t;next=t+(Math.random()<.18?.36:2.2+Math.random()*3.6)}const b=t-bl,c=b<.08?b/.08:b<.13?1:b<.32?1-(b-.13)/.19:0;
Object.assign(S,F);S.x=cl(G.x+F.x*.6,-1.1,1.1);S.y=cl(G.y+F.y*.6,-1.1,1.1);S.px=cl(G.px+F.px*.6,-1.1,1.1);S.py=cl(G.py+F.py*.6,-1.1,1.1);S.cL=Math.max(F.cL,c*(1-F.hL));S.cR=Math.max(F.cR,c*(1-F.hR));
spring((S.x-lx+(S.rz-lrz)*9)/Math.max(dt,.004),dt);lx=S.x;lrz=S.rz};
const tick=n=>{raf=0;if(!on||document.hidden)return;n/=1000;const dt=Math.min(.033,t0?n-t0:.016);t0=n;step(n,dt);pose(n);fit();draw();raf=requestAnimationFrame(tick)};
const go=()=>{if(!ready||raf||!on)return;if(still.matches){Object.assign(S,FACES.smile);pose(0);fit();draw();return}t0=0;raf=requestAnimationFrame(tick)};
const aim=e=>{const r=cv.getBoundingClientRect();if(!r.width)return;const dx=e.clientX-r.left-r.width*.574,dy=e.clientY-r.top-r.height*.59;S.tx=cl(dx/Math.max(r.width*.55,innerWidth*.36),-1,1);S.ty=cl(dy/Math.max(r.height*.6,innerHeight*.45),-1,1);near=Math.hypot(dx,dy)<r.width*.2?1:0;last=performance.now()/1000};
addEventListener('pointermove',e=>{if(on)aim(e)},{passive:true});box.addEventListener('click',e=>{aim(e);face=SEQ[si++%SEQ.length];fu=performance.now()/1000+2.4});
document.addEventListener('visibilitychange',go);addEventListener('resize',()=>{if(ready&&on&&still.matches){fit();draw()}});still.addEventListener('change',go);
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();on=0;ready=0;box.classList.remove('du-on')});
let asked=0;new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on&&!asked){asked=1;const im=new Image;im.onload=()=>{build(im);box.classList.add('du-on');go()};im.src='img/durin-parts.webp?v=2'}else go()},{rootMargin:'120px'}).observe(box);
});
