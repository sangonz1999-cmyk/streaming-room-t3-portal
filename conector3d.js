/* ============ LOS CONECTORES EN 3D ============
   Modelos de verdad, hechos con puntos y triángulos y dibujados con la placa de video: plug de 6,35 y XLR macho y hembra.
   Medidas en radios del cuerpo. El eje z sale del equipo hacia el cable; z = 0 es donde la ficha apoya en el equipo. */
const C3=(()=>{
const {sin,cos,sqrt,max,min,abs,PI,hypot}=Math,ss=(a,b,v)=>{const t=min(1,max(0,(v-a)/(b-a)));return t*t*(3-2*t)},mz=(a,b,t)=>a+(b-a)*t;
const nor=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],sum=(a,b,k=1)=>a.map((x,i)=>x+b[i]*k);
/* materiales: 0 níquel satinado · 1 metal pulido · 2 goma · 3 cable · 4 patas doradas · 5 plástico negro · 6 aro de color · 7 agujero */
/* redondea las esquinas de un perfil [z, radio] */
function redondo(p,b){const o=[p[0]];for(let i=1;i<p.length-1;i++){const [a,q,c]=[p[i-1],p[i],p[i+1]],la=hypot(q[0]-a[0],q[1]-a[1]),lc=hypot(c[0]-q[0],c[1]-q[1]),e=min(q[2]??b,la*.48,lc*.48),A=[q[0]+(a[0]-q[0])/la*e,q[1]+(a[1]-q[1])/la*e],B=[q[0]+(c[0]-q[0])/lc*e,q[1]+(c[1]-q[1])/lc*e];
 const nk=FINO<1?2:5;for(let k=0;k<=nk;k++){const t=k/nk,u=1-t;o.push([0,1].map(j=>u*u*A[j]+2*u*t*q[j]+t*t*B[j]))}}o.push(p.at(-1));return o}
/* una pieza de torno. o: b redondeo · n lados · f(z,ángulo,radio) para muescas y estrías · ao(z,r) sombra propia · c centro */
function torno(M,mat,p,o={}){const q=redondo(p,o.b??.05),L=[];for(let i=0;i<q.length;i++){L.push(q[i]);const s=q[i+1];if(s&&o.paso){const n=Math.ceil(hypot(s[0]-q[i][0],s[1]-q[i][1])/o.paso*FINO);for(let k=1;k<n;k++)L.push([mz(q[i][0],s[0],k/n),mz(q[i][1],s[1],k/n)])}}
 const N=FINO<1?o.fijo||max(16,Math.round((o.n||72)*.5)):o.n||72,f=o.f||((z,a,r)=>r),[cx,cy]=o.c||[0,0],base=M.p.length/3,pt=(i,j)=>{const [z,r]=L[i],a=j/N*2*PI,R=f(z,a,r);return [cx+cos(a)*R,cy+sin(a)*R,z]};
 for(let i=0;i<L.length;i++)for(let j=0;j<=N;j++){const e=.02,[z,r]=L[i],a=j/N*2*PI,P=pt(i,j),A=L[max(0,i-1)],B=L[min(L.length-1,i+1)],R=f(z,a,r),dr=(f(z,a+e,r)-f(z,a-e,r))/(2*e);
  const ta=[-sin(a)*R+cos(a)*dr,cos(a)*R+sin(a)*dr,0],Ra=f(A[0],a,A[1]),Rb=f(B[0],a,B[1]),tz=[cos(a)*(Rb-Ra),sin(a)*(Rb-Ra),B[0]-A[0]];
  let n=hypot(...ta)<1e-4?[0,0,-Math.sign(Rb-Ra||1)*1]:nor(cruz(ta,tz));M.p.push(...P);M.n.push(...n);M.m.push(mat);M.a.push(o.ao?o.ao(z,r,a):1)}
 for(let i=0;i<L.length-1;i++)for(let j=0;j<N;j++){const a=base+i*(N+1)+j,b=a+N+1;M.i.push(a,a+1,b,b,a+1,b+1)}}
/* una pieza de caja con las esquinas redondas. w, h: medio ancho y medio alto · q radio de la esquina · filas [z, cuánto se mete para adentro] · cy centro · tapa: cierra la primera fila */
function prisma(M,mat,w,h,q,filas,o={}){const C=[],n=FINO<1?4:7,cy=o.cy||0;q=min(q,w,h);for(const [x,y,a0] of [[w-q,h-q,0],[q-w,h-q,1],[q-w,q-h,2],[w-q,q-h,3]])for(let i=0;i<=n;i++){const a=(a0+i/n)*PI/2;C.push([x,y,cos(a),sin(a)])}
 const pt=([x,y,c,s],d)=>{const g=min(d,q),k=d-g;return [max(0,abs(x)-k)*Math.sign(x)+c*(q-g),max(0,abs(y)-k)*Math.sign(y)+s*(q-g)+cy]},N=C.length;
 for(let i=0;i<filas.length-1;i++){const [z0,d0]=filas[i],[z1,d1]=filas[i+1],b=M.p.length/3;
  for(const [z,d] of [[z0,d0],[z1,d1]])for(let j=0;j<=N;j++){const c=C[j%N];M.p.push(...pt(c,d),z);M.n.push(...nor([c[2]*(z1-z0),c[3]*(z1-z0),d1-d0]));M.m.push(mat);M.a.push(o.ao?o.ao(z,d):1)}
  for(let j=0;j<N;j++){const a=b+j,e=a+N+1;M.i.push(a,a+1,e,e,a+1,e+1)}}
 if(o.tapa){const [z,d]=filas[0],b=M.p.length/3;M.p.push(0,cy,z);M.n.push(0,0,-1);M.m.push(mat);M.a.push(o.ao?o.ao(z,d):1);for(let j=0;j<=N;j++){M.p.push(...pt(C[j%N],d),z);M.n.push(0,0,-1);M.m.push(mat);M.a.push(o.ao?o.ao(z,d):1)}for(let j=1;j<=N;j++)M.i.push(b,b+j+1,b+j)}}
/* un rectángulo plano: centro, medio lado, medio lado y para dónde mira */
function chapita(M,mat,c,u,v,n){const b=M.p.length/3;for(const [i,j] of [[-1,-1],[1,-1],[1,1],[-1,1]]){M.p.push(...c.map((x,k)=>x+u[k]*i+v[k]*j));M.n.push(...n);M.m.push(mat);M.a.push(1)}const k=cruz(u,v),d=k[0]*n[0]+k[1]*n[1]+k[2]*n[2]>0;M.i.push(...(d?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(x=>x+b))}
const anillos=(z0,z1,r0,r1,n,h)=>{const p=[];for(let i=0;i<n;i++){const a=i/n,b=(i+.6)/n,c=(i+.68)/n,d=(i+.93)/n,R=t=>mz(r0,r1,Math.pow(t,.85));p.push([mz(z0,z1,a),R(a)],[mz(z0,z1,b),R(b)],[mz(z0,z1,c),R(c)-h],[mz(z0,z1,d),R(d)-h])}return p};
let FINO=1; /* 1 = para verlo de cerca · .5 = con la mitad de lados, para cuando se ve chico */
/* cuánto mide la ficha hasta la punta de la goma: si el cable es fino, la goma se estira para llegar a su medida */
const finDe=(tipo,boca)=>tipo==="plug"?7.62:tipo==="jack"?8.7:tipo==="usb"?4.6:4.85+max(0,.45-boca)*3.2;
const nuevo=()=>({p:[],n:[],m:[],a:[],i:[]});
const HECHO={
 /* la salida del cable de los auriculares: una gomita fina, apenas más ancha que el cable, que nace de la copa */
 goma(_,boca){const M=nuevo(),B=boca?boca*1.24:.95;
  torno(M,8,[[-.6,.6],[-.6,1.42,.1],[.6,1.36,.08],...anillos(.75,2.95,1.33,B+.04,5,.08),[3.2,B,.08],[3.2,B*.6]],{b:.05,n:96,paso:.1,ao:z=>mz(.35,1,ss(-.2,1.1,z))});
  return {M,fin:3.15,rc:.5,nariz:.5}},
 /* plug de 6,35 mm: aros = 1 (mono) o 2 (estéreo, el de los auriculares) */
 plug(aros,boca){const M=nuevo(),B=boca?boca*1.22:.42,F=boca?finDe("plug",boca):7.62,r=.455,L=4.35,t=.46;
  /* punta: cabeza, cuello y cono */
  torno(M,1,[[-L,0],[-L+.02,.1],[-L+.42,.37,.09],[-L+.62,.37,.1],[-L+.86,.235,.12],[-L+1.0,r,.05],[-L+1.0+t*.35,r],[-L+1.0+t*.35,.2]],{b:.04,ao:(z,q)=>mz(.62,1,ss(.22,.4,q+(z<-L+.6?1:0)))});
  let z=-L+1.0+t*.35;const neg=.13,aro=.36;
  for(let k=0;k<aros;k++){torno(M,5,[[z,.2],[z,r-.004],[z+neg,r-.004],[z+neg,.2]],{b:.012});z+=neg;if(k<aros-1){torno(M,1,[[z,.2],[z,r],[z+aro,r],[z+aro,.2]],{b:.02});z+=aro}}
  torno(M,1,[[z,.2],[z,r],[-.3,r],[.05,r]],{b:.025,ao:q=>mz(.35,1,ss(-.32,-.85,q))});
  /* cuello y cuerpo satinado, con las dos muescas para agarrarlo */
  torno(M,0,[[-.34,.3],[-.34,.66],[0,.66],[.02,.66]],{b:.05,ao:z=>mz(.55,1,ss(0,-.15,z))});
  torno(M,0,[[0,.6],[0,.93,.1],[.5,.985],[3.3,1],[4.1,1],[4.1,.7]],{b:.05,n:144,paso:.07,f:(z,a,q)=>{if(z<1.35||q<.75)return q;const h=mz(1.02,.855,Math.pow(ss(1.35,3.7,z),.8)),c=abs(cos(a-.5));return min(q,h/max(c,.2))},ao:(z,q)=>mz(.6,1,ss(.6,.9,q))});
  /* aro estriado */
  torno(M,0,[[4.1,.7],[4.1,.9],[4.2,.9],[4.2,.7]],{b:.02,ao:()=>.35});
  torno(M,0,[[4.2,.7],[4.2,.99,.05],[5.35,.99,.05],[5.35,.6]],{b:.04,n:190,fijo:114,paso:.12,f:(z,a,q)=>{const e=ss(4.22,4.32,z)*(1-ss(5.22,5.33,z)),v=cos(a*38);return q-.055*e*(q>.8?(1-(v>0?Math.sqrt(v):0)):0)},ao:(z,q)=>mz(.5,1,ss(.8,.95,q))});
  /* goma con anillos */
  torno(M,2,[[5.33,.4],[5.33,.72],...anillos(5.45,F-.12,Math.max(.7,B+.1),B+.02,7,.075),[F,B],[F,B*.6]],{b:.03,ao:(z,q)=>mz(.55,1,ss(5.35,5.75,z))});
  return {M,fin:F-.12,rc:.3,nariz:L}},
 /* XLR. hembra: la que entra en una salida con patas */
 xlr(hembra,boca){const M=nuevo(),B=boca?boca*1.22:.47,F=boca?finDe("xlr",boca):4.85,L=hembra?1.35:1.75;
  if(hembra){
   torno(M,0,[[-L+.2,.6],[-L,.8],[-L,.95,.05],[.02,.95]],{b:.03,ao:z=>mz(.5,1,ss(.02,-.3,z))});
   torno(M,5,[[-L+.09,0],[-L+.09,.86],[-L+.3,.86]],{b:.03,n:96});
   for(let k=0;k<3;k++){const a=PI/2+k*2*PI/3+PI;const c=[cos(a)*.46,sin(a)*.46];torno(M,4,[[-L+.078,.115],[-L+.05,.15],[-L+.05,.185],[-L+.09,.2]],{b:.01,n:28,c});torno(M,7,[[-L+.07,0],[-L+.07,.125]],{n:24,c})}
  }else{
   /* caño abierto con las tres patas adentro */
   torno(M,0,[[-.25,.79],[-L+.03,.79],[-L,.82],[-L,.9],[-L+.04,.93],[.02,.93]],{b:.02,n:96,paso:.12,ao:(z,q)=>q<.81?mz(.05,.5,ss(-.7,-L,z)):mz(.5,1,ss(.02,-.3,z))});
   torno(M,5,[[-.35,0],[-.35,.8]],{b:.02,ao:(z,q)=>mz(.4,.12,ss(.4,.8,q))});
   for(let k=0;k<3;k++){const a=PI/2+k*2*PI/3+PI;torno(M,4,[[-L+.2,0],[-L+.21,.06],[-L+.33,.125],[-.35,.125]],{b:.05,n:28,c:[cos(a)*.44,sin(a)*.44],ao:z=>mz(.35,1,ss(-.35,-.9,z))})}
  }
  torno(M,0,[[0,.7],[0,1.0,.07],[.55,1.0],[.6,.965],[.72,.965],[.77,1],[2.25,1,.05],[2.25,.7]],{b:.025,n:144,paso:.07,f:(z,a,q)=>{if(z<.95||z>2.2||q<.9)return q;const h=mz(1.01,.93,ss(.95,1.15,z)*(1-ss(2.0,2.2,z)));return min(q,h/max(abs(cos(a-PI/2)),.2))},ao:(z,q)=>mz(.55,1,ss(.7,.95,q))*(z>.56&&z<.76?.7:1)});
  torno(M,6,[[2.25,.7],[2.25,.985,.05],[2.62,.985,.05],[2.62,.7]],{b:.03,n:96});
  torno(M,2,[[2.62,.7],[2.62,.95],[3.0,.9],...anillos(3.1,F-.1,.84,B+.03,boca&&F>5.2?8:6,.06),[F,B],[F,B*.6]],{b:.03,n:96,ao:z=>mz(.6,1,ss(2.62,2.85,z))});
  return {M,fin:F-.13,rc:.33,nariz:L}},
 /* jack de 3,5 mm, el común de los auriculares: punta dorada y corta, cuerpo negro liso y largo, y el refuerzo del cable en bloquecitos */
 jack(aros,boca){const M=nuevo(),B=boca?boca*1.15:.42,F=8.7,r=.48,L=4.05;
  torno(M,4,[[-L,0],[-L+.02,.12],[-L+.5,.4,.12],[-L+.7,.4,.08],[-L+.88,.3,.08],[-L+1,r,.04],[-L+1.22,r],[-L+1.22,.2]],{b:.04,ao:(z,q)=>mz(.7,1,ss(.2,.4,q+(z<-L+.6?1:0)))});
  let z=-L+1.22;const neg=.13,aro=.5;
  for(let k=0;k<aros;k++){torno(M,5,[[z,.2],[z,r-.006],[z+neg,r-.006],[z+neg,.2]],{b:.012});z+=neg;if(k<aros-1){torno(M,4,[[z,.2],[z,r],[z+aro,r],[z+aro,.2]],{b:.02});z+=aro}}
  torno(M,4,[[z,.2],[z,r],[-.42,r],[-.42,.62],[.05,.62]],{b:.03,ao:q=>mz(.5,1,ss(.02,-.3,q))});
  /* cuerpo liso, apenas más fino hacia el cable */
  torno(M,2,[[0,.5],[0,.95,.07],[.18,1,.1],[5.55,.9,.22],[5.8,.6,.1],[5.8,.4]],{b:.06,n:96,paso:.3,ao:(z,q)=>mz(.6,1,ss(.5,.9,q))});
  /* refuerzo: el cable grueso y cinco bloquecitos con cortes a los costados */
  torno(M,2,[[5.7,.44],[F-.2,.44],[F,B],[F,B*.6]],{b:.04,n:48,ao:()=>.45});
  for(let k=0;k<5;k++){const a=5.95+k*.54,q=.64-k*.028;torno(M,2,[[a,.4],[a,q],[a+.34,q-.012],[a+.34,.4]],{b:.05,n:64,f:(z,an,w)=>w<.5?w:w-.1*Math.pow(abs((k%2?sin:cos)(an)),10)})}
  return {M,fin:F-.12,rc:.27,nariz:L}},
 /* USB: c = 1 la chica (USB-C, la de la Focusrite), 2 la común (la de la PC). La vaina es de chapa y está hueca, con la lengüeta adentro */
 usb(c){const M=nuevo(),A=c!==1,[w,h,q]=A?[.86,.33,.05]:[.62,.2,.198],L=A?1.72:1.05,e=A?.05:.045;
  prisma(M,1,w,h,q,[[-.12,e],[-L+.02,e],[-L,e*.6],[-L,e*.3],[-L+.03,0],[.04,0]],{ao:(z,d)=>d>=e?mz(.45,.05,ss(-L,-L*.35,z)):mz(1,.5,ss(-.35,0,z))});
  prisma(M,5,w,h,q,[[-.13,h*.98],[-.13,e]],{tapa:1,ao:()=>.2});
  if(A){prisma(M,5,.72,.095,.02,[[-L+.12,.09],[-L+.12,0],[-.14,0]],{cy:.13,tapa:1,ao:z=>mz(1,.3,ss(-L,-.4,z))});
   for(const x of [-.51,-.18,.18,.51])chapita(M,4,[x,.033,-L+.62],[.075,0,0],[0,0,.42],[0,-1,0]);
   for(const k of [1,-1])for(const x of [-.4,.4])chapita(M,7,[x,k*(h+.004),-L+.72],[.13,0,0],[0,0,.13],[0,k,0])}
  else for(const k of [1,-1])for(let j=-3;j<=3;j++)chapita(M,4,[j*.13,k*(h-e-.004),-L+.3],[.035,0,0],[0,0,.2],[0,-k,0]);
  /* el cuerpo de goma, con los bordes redondeados y las rayas para agarrarlo */
  const W=A?1.1:.86,H=A?.56:.44,R=A?.2:.3,Z=A?2.95:2.7;
  prisma(M,2,W,H,R,[[0,H*.98],[0,.09],[.03,.035],[.1,0],[Z-.75,.02],[Z-.3,.1],[Z-.06,.2],[Z,.3],[Z,H*.98]],{ao:(z,d)=>z<.02?mz(1,.5,ss(.1,.4,d)):1});
  for(const k of [1,-1])for(let j=0;j<4;j++)prisma(M,2,W*.52,.022,.02,[[1+j*.27,.02],[1+j*.27,0],[1.12+j*.27,0],[1.12+j*.27,.02]],{cy:k*(H-.004)});
  torno(M,2,[[Z-.1,.3],[Z-.1,.46],...anillos(Z,4.5,.45,.34,6,.055),[4.6,.32],[4.6,.2]],{b:.03,n:64,ao:z=>mz(.5,1,ss(Z-.1,Z+.3,z))});
  return {M,fin:4.5,rc:.27,nariz:L}}};
const VS=`attribute vec3 p,n;attribute vec2 q;uniform mat3 R;uniform vec3 C;uniform vec4 V;uniform vec2 K;uniform float s;varying vec3 N,W;varying vec2 Q;varying vec3 O;
void main(){vec3 w=R*p*s+C;O=p;W=w;N=R*n;Q=q;float f=1./(1.-w.z/K.y);vec2 a=(w.xy*f)*V.xy+V.zw;gl_Position=vec4(a,-w.z/K.x,1.);}`;
/* el cable: q = [lugar en la curva, coseno, seno]; T0 a T3 la curva; la el largo recorrido en 9 puntos */
const VST=`attribute vec3 q;uniform vec3 T0,T1,T2,T3;uniform float rc,la[9];uniform vec4 V;uniform vec2 K;varying vec3 N,W;varying vec2 Q;varying vec3 O;
void main(){float t=q.x,u=1.-t;vec3 c=u*u*u*T0+3.*u*u*t*T1+3.*u*t*t*T2+t*t*t*T3,d=normalize(u*u*(T1-T0)+2.*u*t*(T2-T1)+t*t*(T3-T2)+vec3(1e-5));vec3 e=normalize(vec3(1.,0.,.1)-d*dot(vec3(1.,0.,.1),d)),f=cross(d,e);
N=e*q.y+f*q.z;vec3 w=c+N*rc;O=w;W=w;float k=min(t*8.,7.999);int i=int(k);float a=0.,b=0.;for(int j=0;j<8;j++)if(j==i){a=la[j];b=la[j+1];}Q=vec2(3.,mix(a,b,fract(k)));float z=1./(1.-w.z/K.y);gl_Position=vec4((w.xy*z)*V.xy+V.zw,-w.z/K.x,1.);}`;
const FS=`precision highp float;varying vec3 N,W;varying vec2 Q;varying vec3 O;uniform vec3 col,pl,luzC;uniform vec4 pul;uniform float op,corte;
float bx(vec3 d,float cx,float cu,float w,float h,float b){return smoothstep(w+b,w-b,abs(d.x-cx))*smoothstep(h+b,h-b,abs(d.y-cu));}
vec3 cielo(vec3 d,float ro){float b=.03+ro*.62;vec3 c=vec3(.03,.033,.042)+vec3(.12,.13,.155)*smoothstep(-.7,1.,d.y)+vec3(.05)*smoothstep(-.1,-1.,d.y);
 c+=vec3(2.5,2.45,2.35)*bx(d,-.52,.42,.2,.62,b);c+=vec3(1.05,1.15,1.35)*bx(d,.74,.05,.085,.8,b);c+=vec3(.95)*bx(d,.12,.9,.62,.13,b);c+=vec3(.35,.36,.4)*bx(d,.1,-.75,.5,.12,b);return c*mix(1.,.82,ro);}
float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
void main(){if(corte>.5&&dot(W,pl)<0.)discard;vec3 n=normalize(N);if(!gl_FrontFacing)n=-n;if(n.z<0.)n=normalize(vec3(n.xy,.02));float m=floor(Q.x+.5),ao=m>2.5&&m<3.5?mix(.35,1.,smoothstep(0.,.9,Q.y)):Q.y;vec3 v=vec3(0.,0.,1.),b=vec3(.7);float me=1.,ro=.3;
 if(m<.5){b=vec3(.56,.545,.52);ro=.3;vec2 g=vec2(atan(O.y,O.x)*42.,O.z*26.);n=normalize(n+(vec3(hs(floor(g)),hs(floor(g)+7.),hs(floor(g)+3.))-.5)*.035);}
 else if(m<1.5){b=vec3(.86,.845,.82);ro=.07;}else if(m<2.5){b=vec3(.02,.021,.024);me=0.;ro=.5;}else if(m<3.5){b=col*.3;me=0.;ro=.3;}else if(m<4.5){b=vec3(.95,.74,.36);ro=.16;}else if(m<5.5){b=vec3(.014);me=0.;ro=.28;}else if(m<6.5){b=col*.85;me=0.;ro=.22;}else if(m>7.5){b=vec3(.017,.017,.019);me=0.;ro=.85;}else{gl_FragColor=vec4(vec3(.008)*op,op);return;}
 vec3 L=normalize(vec3(-.55,.75,.75)),h=normalize(L+v);float nv=max(n.z,.03),nl=max(dot(n,L),0.),nh=max(dot(n,h),0.),a2=pow(ro,4.),D=a2/(3.1416*pow(nh*nh*(a2-1.)+1.,2.));
 vec3 r=reflect(-v,n);vec3 f0=mix(vec3(.042),b,me),F=f0+(1.-f0)*pow(1.-nv,5.)*mix(.5,1.,me);
 vec3 E=cielo(r,ro)*mix(ao,1.,.15);vec3 dif=b*(1.-me)*((.30+.22*n.y+.22*n.z)*ao+1.75*nl*mix(ao,1.,.4));
 if(m>2.5&&m<3.5&&pul.w>0.){float k=mod(Q.y+pul.x,5.2);k=min(k,5.2-k);float z=n.z*n.z,p=exp(-k*k*.8)*pul.y;dif=mix(dif,luzC*(.4+.6*nl+.45*z)*mix(ao,1.,.5),pul.w)+(luzC*(.5+1.3*z)+vec3(1.5)*z*z*z)*p*pul.w;}
 if(m>7.5){E*=.4;D*=.3;}vec3 c=dif+E*F+min(D*.25*nl/(nv*.8+.2),10.)*f0*ao*1.2;
 if(m<1.5)c+=vec3(1.,.96,.88)*pul.z*exp(-O.z*O.z*1.1)*(.25+.75*nl);
 c*=.95;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(.4545));gl_FragColor=vec4(c*op,op);}`;
/* sombra blanda sobre el equipo: la de una barra que se despega de a poco */
const VSS=`attribute vec2 p;uniform vec4 V,B;varying vec2 P;void main(){P=mix(B.xy,B.zw,p);gl_Position=vec4(P*V.xy+V.zw,.99,1.);}`;
const FSS=`precision highp float;varying vec2 P;uniform vec4 S;uniform vec4 T;void main(){vec2 d=S.zw-S.xy;float t=clamp(dot(P-S.xy,d)/max(dot(d,d),1e-4),0.,1.);float r=mix(T.x,T.y,t),b=mix(T.z,T.w,t);float q=length(P-S.xy-d*t);float a=smoothstep(r+b,r-b,q);gl_FragColor=vec4(0.,0.,0.,a*mix(.62,.2,clamp(b/(r*2.2),0.,1.)));}`;
/* ---- un dibujante por lienzo ---- */
function dibujante(cv){
 const g=cv.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:!!cv.guarda});if(!g)return null;
 const prog=(v,f)=>{const p=g.createProgram();for(const [t,s] of [[g.VERTEX_SHADER,v],[g.FRAGMENT_SHADER,f]]){const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(o));g.attachShader(p,o)}g.linkProgram(p);const u={};for(let i=0,n=g.getProgramParameter(p,g.ACTIVE_UNIFORMS);i<n;i++){const a=g.getActiveUniform(p,i).name;u[a]=g.getUniformLocation(p,a)}const at={};return {p,u,a:n=>at[n]??(at[n]=g.getAttribLocation(p,n))}};
 const A=prog(VS,FS),AT=prog(VST,FS),B=prog(VSS,FSS),buf=(d,t=g.ARRAY_BUFFER,u=g.STATIC_DRAW)=>{const b=g.createBuffer();g.bindBuffer(t,b);g.bufferData(t,d,u);return b},malla={};
 const cuad=buf(new Float32Array([0,0,1,0,0,1,1,1]));
 const pieza=(tipo,ar,fi=1,bo=0)=>{const k=tipo+ar+fi+"/"+bo;if(malla[k])return malla[k];FINO=fi;const {M,...o}=tipo==="goma"?HECHO.goma(0,bo):tipo==="plug"?HECHO.plug(ar||2,bo):tipo==="usb"?HECHO.usb(ar):tipo==="jack"?HECHO.jack(ar||2,bo):HECHO.xlr(tipo==="xlrh",bo);const q=new Float32Array(M.m.length*2);M.m.forEach((v,i)=>{q[i*2]=v;q[i*2+1]=M.a[i]});return malla[k]={...o,p:buf(new Float32Array(M.p)),n:buf(new Float32Array(M.n)),q:buf(q),i:buf(new Uint16Array(M.i),g.ELEMENT_ARRAY_BUFFER),c:M.i.length,v:M.p.length/3}};
 const liga=(b,l,n)=>{g.bindBuffer(g.ARRAY_BUFFER,b);g.enableVertexAttribArray(l);g.vertexAttribPointer(l,n,g.FLOAT,false,0,0)};
 /* tubo del cable: los puntos quedan fijos en la placa de video y ella misma los dobla; acá solo se calculan los 4 puntos de la curva */
 const NS=40,NL=12,TT=[],TI=[];for(let i=0;i<NS;i++)for(let j=0;j<=NL;j++)TT.push(Math.pow(i/(NS-1),1.5),cos(j/NL*2*PI),sin(j/NL*2*PI));for(let i=0;i<NS-1;i++)for(let j=0;j<NL;j++){const a=i*(NL+1)+j,b=a+NL+1;TI.push(a,b,a+1,b,b+1,a+1)}
 const tt=buf(new Float32Array(TT)),ti=buf(new Uint16Array(TI),g.ELEMENT_ARRAY_BUFFER),LA=new Float32Array(9);
 const largos=(P,rr)=>{let x=P[0][0],y=P[0][1],z=P[0][2],s=0;for(let i=1;i<=32;i++){const t=i/32,u=1-t,a=u*u*u,b=3*u*u*t,c=3*u*t*t,d=t*t*t,X=a*P[0][0]+b*P[1][0]+c*P[2][0]+d*P[3][0],Y=a*P[0][1]+b*P[1][1]+c*P[2][1]+d*P[3][1],Z=a*P[0][2]+b*P[1][2]+c*P[2][2]+d*P[3][2];s+=sqrt((X-x)**2+(Y-y)**2+(Z-z)**2);x=X;y=Y;z=Z;if(i%4===0)LA[i/4]=s/rr}};
 const lin={};const tono=c=>lin[c]||(lin[c]=[1,3,5].map(i=>Math.pow(parseInt(c.slice(i,i+2),16)/255,2.2)));
 /* L: lista de fichas {tipo, aros, x, y (en px del lienzo), r, eje:[x,y,z] hacia el cable, giro, corre:[x,y,z] en radios, hoja: normal del equipo, sale: adónde va el cable, col, luz, cable} */
 return {g,pinta(L,W,H,D){const w=Math.round(W*D),h=Math.round(H*D);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}g.viewport(0,0,w,h);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  for(const o of L){const r=o.r,V=[2/W,2/H,2*o.x/W-1,1-2*o.y/H],m=pieza(o.tipo,o.aros||0,r*D<34?.5:1,o.boca||0),z=nor(o.eje);let x=nor(cruz(abs(z[1])>.95?[0,0,1]:[0,1,0],z));let y=cruz(z,x);const c=cos(o.giro||0),s=sin(o.giro||0);[x,y]=[sum(x.map(v=>v*c),y,s),sum(y.map(v=>v*c),x,-s)];
   const Ce=(o.corre||[0,0,0]).map(v=>v*r),R=[...x,...y,...z],hoja=nor(o.hoja||z),pt=q=>sum(Ce,z,q*r);
   /* sombra */
   if(o.sombra!==0){g.useProgram(B.p);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.disable(g.DEPTH_TEST);const cae=q=>{const p=pt(q),a=max(0,(p[0]*hoja[0]+p[1]*hoja[1]+p[2]*hoja[2]));return [p[0]-hoja[0]*a+a*.42,p[1]-hoja[1]*a-a*.4,a]},a=cae(Ce.some(abs)?-m.nariz*.6:0),b=cae(m.fin*.8),l=r*3;
    if(o.plana){/* el equipo se ve de canto: solo la sombra de apoyo */const e=a[2]/r;g.uniform4f(B.u.S,-r*.35,-r*.06,r*.35,-r*.06);g.uniform4f(B.u.T,r*.42,r*.42,r*(.4+e*.2),r*(.4+e*.2));g.uniform4f(B.u.B,-l,-r*.55,l,r*.3)}
    else{g.uniform4f(B.u.S,a[0],a[1],b[0],b[1]);g.uniform4f(B.u.T,r,r*.75,r*.25+a[2]*.3,r*.25+b[2]*.3);g.uniform4f(B.u.B,min(a[0],b[0])-l,min(a[1],b[1])-l,max(a[0],b[0])+l,max(a[1],b[1])+l)}
    g.uniform4f(B.u.V,...V);g.bindBuffer(g.ARRAY_BUFFER,cuad);const lp=B.a("p");g.enableVertexAttribArray(lp);g.vertexAttribPointer(lp,2,g.FLOAT,false,0,0);g.drawArrays(g.TRIANGLE_STRIP,0,4)}
   g.enable(g.DEPTH_TEST);g.clear(g.DEPTH_BUFFER_BIT);g.disable(g.BLEND);const co=tono(o.col),lu=o.luz?tono(o.luz):co;
   const comun=P=>{g.useProgram(P.p);const U=P.u;g.uniform4f(U.V,...V);g.uniform2f(U.K,r*40,r*34);g.uniform3f(U.col,...co);g.uniform1f(U.op,1);g.uniform3f(U.luzC,...lu);g.uniform4f(U.pul,o.fase||0,o.pulso||0,o.brillo||0,o.nivel||0);return U};
   if(o.cable!==0){const U=comun(AT),q=pt(m.fin),S=o.sale,far=S[2]??1,la=(o.latigo||0)*r,P=[q,sum(q,z,r*2.6),[mz(q[0],S[0],.75)+la,mz(q[1],S[1],.45),max(q[2],r)*.6],[S[0],S[1],r*far]];P[1][0]-=la*.35;
    for(let i=0;i<4;i++)g.uniform3f(U["T"+i],P[i][0],P[i][1],P[i][2]);largos(P,r);g.uniform1fv(U["la[0]"],LA);g.uniform1f(U.rc,m.rc*r);g.uniform1f(U.corte,0);const lt=AT.a("q");liga(tt,lt,3);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ti);g.drawElements(g.TRIANGLES,TI.length,g.UNSIGNED_SHORT,0)}
   const U=comun(A),lp=A.a("p"),ln=A.a("n"),lq=A.a("q");g.uniform3f(U.pl,...hoja);g.uniform1f(U.corte,1);
   g.uniformMatrix3fv(U.R,false,R);g.uniform3f(U.C,...Ce);g.uniform1f(U.s,r);liga(m.p,lp,3);liga(m.n,ln,3);liga(m.q,lq,2);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.i);g.drawElements(g.TRIANGLES,m.c,g.UNSIGNED_SHORT,0)}},
  prepara(tipo,ar,D){for(const f of D)pieza(tipo,ar||0,f)}}}
return {dibujante,HECHO,finDe}})();

/* ---------- las fichas de cada equipo ----------
   Por cada cable: [x, y] del agujero en la foto, radio del cuerpo, modelo y aros. En el mismo orden que ENCH */
const F3={placa:[[92,185,50,"xlrm"],[336,185,50,"xlrm"]],mixer:[...[0,1,2,3,4].map(i=>[96.4+i*123.6,105,31,"xlrm"]),[810.6,63.2,22,"plug",1]],mc4u:[[222.7,219.6,64,"xlrm"],[903,219.6,64,"xlrh"]],amp0:[...[135.5,225.3,314,403.3,494.3,855.3].map(x=>[x,14,25,"plug",2])]};
/* los micrófonos, en puntos del mapa: el de mesa tiene la entrada atrás, abajo del cuerpo, y el de mano en la punta */
for(let i=0;i<5;i++)F3["m"+i]=[[19.4,88.6,5.4,"xlrh"]];F3.mprod=F3.mcha=[[21,128.3,5.9,"xlrh"]];
/* cómo se ve cada equipo: hacia dónde sale el cable. La Focusrite se mira desde arriba, los mixers desde abajo y el amplificador tiene los agujeros en la tapa */
const V3={placa:{eje:[0,-.389,.921],lado:-1},mixer:{eje:[0,.352,.936],lado:1},mc4u:{eje:[0,.352,.936],lado:1},amp0:{eje:[0,.96,.28],lado:1,plana:1}};
for(let i=0;i<5;i++)V3["m"+i]={eje:[-.2,-.95,.24],lado:-1,plana:1,abajo:1};V3.mprod=V3.mcha={eje:[0,-.985,.17],lado:-1,plana:1,abajo:1};
/* la salida del cable de los auriculares no es una ficha: va fija abajo de la copa */
F3.goma=[[0,0,2.6,"goma"]];V3.goma={eje:[.075,-.99,.1],lado:-1,plana:1,abajo:1};
/* desenchufada: se da vuelta y muestra la punta */
function sueltaF(eq,tipo){const {lado:s,plana}=V3[eq],p=tipo==="plug";
 return plana?{eje:[.3,.85,-.36],corre:[.5,5,1.2],giro:.55}:p?{eje:[.24,.72*s,-.42],corre:[.5,4.5*s,4.5],giro:.55}:{eje:[.24,.6*s,-.6],corre:[.45,2.55*s,4.2],giro:.2}}
const C3G={cv:null,d:null,mal:false};
function gl3(){if(C3G.mal)return null;if(!C3G.d){try{const cv=C3G.cv=document.createElement("canvas");cv.className="c3";cv.setAttribute("aria-hidden","true");C3G.d=C3.dibujante(cv);cv.addEventListener("webglcontextlost",()=>{C3G.d=null;cv.remove()})}catch(e){C3G.d=null}if(!C3G.d)C3G.mal=true}return C3G.d}
/* ---- el movimiento de la ficha ----
   Salir: se la tira, resiste, zafa de golpe y se da vuelta. Entrar: se acomoda frente al agujero, entra, hace tope, busca la muesca y un empujón más la traba.
   Devuelve sa: cuánto está afuera (0 = enchufada, 1 = la punta recién salió) · gi: cuánto se dio vuelta · tu: giro buscando la muesca · la: sacudón del cable · br: destello */
const ENCAJA=770,ZAFA=190;
const ssf=(a,b,v)=>{const t=lim((v-a)/(b-a));return t*t*(3-2*t)},tramo=(a,b,v)=>lim((v-a)/(b-a)),resorte=(t,f,am)=>t<0?0:Math.exp(-t/am)*Math.sin(t/f);
function gesto(m,T){
 if(m){const t=T-ZAFA,s=t<0?.05*ssf(0,ZAFA*.8,T):.05+.95*(1-Math.pow(1-tramo(0,300,t),3));
  return {sa:s,gi:t<0?0:ssf(130,720,t)+resorte(t-560,75,150)*.05,tu:t<0?Math.sin(T/17)*.022*ssf(0,60,T):0,la:resorte(t,70,230)*.9,br:0,fin:T>1500}}
 const t=T-ENCAJA,s=T<340?1:T<600?1-.8*(1-Math.pow(1-tramo(340,600,T),2)):T<ENCAJA-60?.2-.012*Math.sin((T-600)/18):t<0?.19*(1-Math.pow(tramo(-60,0,t),2)):0;
 return {sa:s+(t>=0?resorte(t,26,60)*-.035:0),gi:1-ssf(0,390,T),tu:T>600&&t<0?.13*Math.sin(tramo(600,ENCAJA-60,T)*Math.PI*2):0,la:t<0?0:resorte(t,55,170)*-.8,br:t<0?0:Math.exp(-t/170)*ssf(0,25,t),fin:t>900}}
/* pone las fichas sobre la foto f (de W x H puntos) y las mantiene dibujadas. caja: hasta dónde se ve.
   L: [{k: cable, eq, n: lugar en F3, afuera: ()=>1 o 0, luz: t=>[nivel, color], entra, trabo: qué hacer al encajar}] */
let MUEVE3=false; /* hay una ficha entrando o saliendo: ahí también el celular dibuja todos los cuadros */
let D3=0; /* puntos por pixel con los que se dibuja: baja solo si el aparato no llega */
function pon3(f,caja,W,H,L){
 const d=gl3();if(!d)return false;const cont=$(".ench",f),cv=C3G.cv;cont.append(cv);
 for(const o of L){const [x,y,r,tipo,aros]=o.pos||F3[o.eq][o.n];Object.assign(o,{x,y,r,tipo,aros,v:V3[o.eq],s:sueltaF(o.eq,tipo),m:o.afuera()?1:0,T:1e4,sa:0,gi:0,fz:Math.random()*6,niv:0,col3:o.col});o.sa=o.gi=o.m;o.nar={plug:4.5,xlrm:2.4,xlrh:2}[tipo]}
 const tope=lim(devicePixelRatio||1,1.5,2);if(!D3||D3>tope)D3=tope;let clave="",ult=0,lentos=0,vistos=0;
 const mx=(u,v,h)=>[u[0]+(v[0]-u[0])*h,u[1]+(v[1]-u[1])*h,u[2]+(v[2]-u[2])*h];
 cada.push((t,dt)=>{
  if(!cv.isConnected||C3G.d!==d)return;
  let vivo=false,mueve=false,nac=false;const q=quieto||document.documentElement.classList.contains("quieto");
  for(const o of L){const m=o.afuera()?1:0;
   if(o.m!==m){o.m=m;o.T=0;o.a=[o.sa,o.gi];o.hizo=false;if(via.ya||q){o.T=1e4}}
   if(o.T<9e3){const T0=o.T;o.T+=Math.min(dt,50);const g=gesto(m,o.T),h=ssf(0,150,o.T);o.sa=o.a[0]+(g.sa-o.a[0])*h;o.gi=o.a[1]+(g.gi-o.a[1])*h;o.tu=g.tu;o.la=g.la;o.br=g.br;mueve=true;
    if(m?T0<ZAFA&&o.T>=ZAFA:T0<ENCAJA&&o.T>=ENCAJA)nac=o;if(g.fin)o.T=1e4}
   if(o.T>=9e3&&!(o.sa===m&&o.gi===m&&!o.la&&!o.br&&!o.tu)){o.sa=o.gi=m;o.tu=o.la=o.br=0;vivo=true;if(!m&&!o.hizo&&(q||via.ya))nac=o}
   if(m&&!q)vivo=true;
   if(o.luz){const [n,c]=o.luz(t);o.niv+=(n-o.niv)*(1-Math.exp(-dt/70));if(o.niv<.02&&n<.02)o.niv=0;if(c)o.col3=c;if(o.niv||o.habia)vivo=true;o.habia=o.niv>0}}
  MUEVE3=mueve;
  if(nac){nac.hizo=true;if(nac.m)chasquido(0);else{chasquido(1);nac.trabo?.();if(!q)f.animate?.([{translate:"0 0"},{translate:`0 ${-nac.v.lado*-1.6}px`,offset:.25},{translate:`0 ${-nac.v.lado*.5}px`,offset:.6},{translate:"0 0"}],{duration:210,easing:"ease-out"})}}
  /* los colores de la voz y el vaivén van a 30 por segundo; el movimiento de la ficha, a todo lo que da la pantalla */
  if(!mueve&&vivo&&t-ult<30&&ZK===1)return;
  const a=f.getBoundingClientRect(),b=caja.getBoundingClientRect();if(!a.width||!b.width)return;
  const k=a.width/f.offsetWidth,e=a.width/W,c=[a.left,a.top,a.width,b.left,b.top,b.width,b.height].map(v=>v.toFixed(1)).join();if(c===clave&&!vivo&&!mueve)return;
  if(c!==clave){clave=c;cv.style.left=(b.left-a.left)/k+"px";cv.style.top=(b.top-a.top)/k+"px";cv.style.width=b.width/k+"px";cv.style.height=b.height/k+"px"}
  if(dt<100&&mueve){vistos++;if(dt>24)lentos++;if(vistos>=24){if(lentos>12&&D3>1)D3=Math.max(1,D3-.5);vistos=lentos=0}}
  ult=t;const ox=a.left-b.left,oy=a.top-b.top;
  d.pinta(L.map(o=>{const X=ox+o.x*e,Y=oy+o.y*e,r=o.r*e,s=o.v.lado,gi=o.gi,bal=q?0:Math.max(0,gi),w=t/1000+o.fz;
   const eje=mx(o.v.eje,o.s.eje,gi),ap=o.nar*o.sa,cor=mx([o.v.eje[0]*ap,o.v.eje[1]*ap,o.v.eje[2]*ap],o.s.corre,gi);
   eje[0]+=Math.sin(w*.9)*.09*bal;eje[1]+=Math.cos(w*.7)*.05*bal;cor[1]+=Math.sin(w*1.3)*.13*bal;cor[0]+=Math.cos(w*.8)*.06*bal;
   const largo=s>0?Y+r*4:b.height-Y+r*4;
   return {tipo:o.tipo,aros:o.aros,x:X,y:Y,r:r*(1-(o.v.plana?.1:.2)*gi),eje,hoja:o.v.eje,giro:o.s.giro*gi+(o.tu||0)+Math.sin(w*.6)*.22*bal,corre:cor,plana:o.v.plana,sale:[(((o.n||0)*7)%5-2)*.35*r,s*largo,1.4],col:o.col,luz:o.col3,nivel:Math.min(.92,o.niv),pulso:Math.min(1,o.niv*1.2),fase:(o.entra?1:-1)*t*.0105%5.2,latigo:o.la,brillo:o.br}}),b.width,b.height,D3)});
 return true}
/* el "clac": se siente en el celular y, si el sonido está activado, se escucha. 1 = trabó, 0 = zafó */
function chasquido(si){navigator.vibrate?.(si?[16,26,10]:9);if(!AU||!AU.on)return;const t=AU.c.currentTime+.005,a=AU.sal;ruido(t,.018,si?.5:.25,3200,a,1.2);if(si){ruido(t+.028,.03,.7,1500,a,1.6);nota(190,t+.028,.07,"triangle",.22,a)}}
/* deja los modelos listos mientras la página está tranquila, así la primera vez no se traba */
{const L=[["xlrm",0],["plug",2],["plug",1],["xlrh",0]],cu=window.requestIdleCallback?f=>requestIdleCallback(f,{timeout:4000}):f=>setTimeout(f,200);
 const sigue=()=>{const x=L.shift(),d=x&&gl3();if(!d)return;d.prepara(x[0],x[1],CEL&&innerWidth<620?[.5]:[.5,1]);cu(sigue)};setTimeout(()=>cu(sigue),1500)}
/* la ficha quieta, sin cable, para el mapa. Devuelve el lienzo y sus medidas en radios */
let c3m=null;
/* una ficha suelta, derecha y con la punta a la vista. d: para dónde apunta la punta en la pantalla ([0,1] abajo, [1,0] a la derecha…).
   Devuelve el lienzo, dónde queda su centro, por dónde le entra el cable (sale) y dónde termina la punta */
function lienzo3(){if(c3m&&(!c3m.d||c3m.d.g.isContextLost()))c3m=null;if(!c3m){const cv=document.createElement("canvas");cv.guarda=1;c3m={cv,d:C3.dibujante(cv)}}clearTimeout(c3m.t);c3m.t=setTimeout(()=>{c3m?.d?.g.getExtension("WEBGL_lose_context")?.loseContext();c3m=null},3000);return c3m.d?c3m:null}
function selloC(tipo,aros,col,pr,boca,d=[0,1]){const m=lienzo3();if(!m)return null;const fin=C3.finDe(tipo,boca),pl=tipo==="plug"||tipo==="jack",us=tipo==="usb",cs=pl?.93:us?.9:.82,sn=Math.sqrt(1-cs*cs),eje=[-d[0]*cs,d[1]*cs,-sn],N={plug:4.4,jack:4.2,usb:aros===1?1.05:1.8}[tipo]||1.8,Z=7,f=z=>1/(1-z/34),mg=1.4,
 en=q=>{const k=f(Z+eje[2]*q)*q;return [eje[0]*k,-eje[1]*k]},A=en(-N),B=en(fin),S=en(fin-.45),l=[0,1].map(j=>Math.min(A[j],B[j])-1.5-mg),h=[0,1].map(j=>Math.max(A[j],B[j])+1.5+mg),iz=-l[0],arr=-l[1],an=h[0]-l[0],alto=h[1]-l[1],w=Math.round(an*pr),H=Math.round(alto*pr);
 m.d.pinta([{tipo,aros,x:iz*pr,y:arr*pr,r:pr,eje,giro:pl?.55:us&&d[0]?1.571:0,corre:[0,0,Z],hoja:[0,0,1],sombra:0,cable:0,boca,col}],w,H,1);
 const c=document.createElement("canvas");c.width=w;c.height=H;const x=c.getContext("2d");/* apoyada: la sombra queda pegada a la ficha */x.shadowColor="#000b";x.shadowBlur=.7*pr;x.shadowOffsetX=.22*pr;x.shadowOffsetY=.45*pr;x.drawImage(m.cv,0,0,w,H,0,0,w,H);
 return {c,an,iz,arr,alto,sale:S,dir:[-d[0],-d[1]],tip:A}}
function sello3(eq,n,col,pr,boca,su){
 if(C3G.mal)return null;try{if(!c3m){const cv=document.createElement("canvas");cv.guarda=1;c3m={cv,d:C3.dibujante(cv)}}if(!c3m.d||c3m.d.g.isContextLost()){c3m=null;C3G.mal=!C3G.d;return null}
 const [,,,tipo,aros]=F3[eq][n],v=V3[eq],pl=v.plana,an=v.abajo?5.2:8,mg=v.abajo||pl?0:1.2,sa=su?(tipo==="plug"?4.35:1.8)+.7:0,arr=(v.abajo?1:pl?9.2:(v.lado>0?4.2:1.8)+mg)+(v.lado>0?sa:0),aba=(v.abajo?6.4:pl?.8:(v.lado>0?1.8:4.2)+mg)+(v.lado>0?0:sa),w=Math.round(an*pr),h=Math.round((arr+aba)*pr);
 c3m.d.pinta([{tipo,aros,x:w/2,y:arr*pr,r:pr,eje:v.eje,corre:su?[0,v.lado*sa*.92,sa*.4]:[0,0,0],hoja:su?[0,0,1]:v.eje,plana:pl,sombra:v.abajo||su?0:1,cable:0,boca,col}],w,h,1);
 const c=document.createElement("canvas");c.width=w;c.height=h;const cx=c.getContext("2d");cx.drawImage(c3m.cv,0,0);
 /* la sombra se va apagando antes del borde de la imagen, así no se ve cortada */
 if(!v.abajo){cx.globalCompositeOperation="destination-in";const des=(x1,y1,f)=>{const G=cx.createLinearGradient(0,0,x1,y1);G.addColorStop(0,"#0000");G.addColorStop(f,"#000");G.addColorStop(1-f,"#000");G.addColorStop(1,"#0000");cx.fillStyle=G;cx.fillRect(0,0,w,h)};des(w,0,2/an);if(mg)des(0,h,mg/(arr+aba))}
 /* cuando el mapa ya tiene todas, se suelta la memoria de video */clearTimeout(c3m.t);c3m.t=setTimeout(()=>{c3m?.d?.g.getExtension('WEBGL_lose_context')?.loseContext();c3m=null},3000);return {c,arr,alto:arr+aba,an}}catch(e){return null}}
