/* Simulador de Matrix: qué suena, qué llega a cada salida, las líneas guía y el panel que explica.
   Usa las voces y la música del mapa del sonido (audio/LICENCIA.txt). Los datos de la grilla están en matrix.html. */

/* ============ DISPOSITIVOS QUE SE PUEDEN AGREGAR ============ s: qué suena por ahí */
const DEVI=[
 {n:"Microphone (High Definition Audio Device)",t:"WDM",b:"",s:"prod",nom:"Micrófono del productor",q:"el micrófono independiente del productor, enchufado atrás de la PC"},
 {n:"Microphone (USB Camera)",t:"WDM",b:"",s:"cam",nom:"Micrófono de la cámara",q:"el micrófono de una cámara web, puesto como ejemplo"},
 {n:"Microphone (High Definition Audio Device)",t:"MME",b:"",s:"prod",nom:"Micrófono del productor",q:"el micrófono del productor, conectado por MME"}];
/* los tres primeros son los de la compu del streaming, en su orden: WIN1, WIN2 y WIN3 */
const DEVO=[
 {n:"TeleStreaming (NVIDIA High Definition Audio)",t:"WDM",nom:"La tele",q:"la tele"},
 {n:"Headphones (High Definition Audio Device)",t:"WDM",nom:"Auriculares del productor",q:"los auriculares del productor"},
 {n:"Headphones (High Definition Audio Device)",t:"MME",nom:"Auriculares por MME",q:"los mismos auriculares, pero por MME, una conexión más vieja de Windows"},
 {n:"Speakers (USB Audio Device)",t:"WDM",nom:"Parlantes USB",q:"unos parlantes USB, puestos como ejemplo"}];

/* ============ QUÉ SUENA ============ */
const SUE={prod:1,loc:1,cam:1,mus:1,obs:1,win:1,efe:1},LV={prod:0,loc:0,cam:0,mus:0,win:0,efe:0};
const DEQ={prod:[6],loc:[0,1,2,3],cam:[4]},SEG=()=>performance.now()/1000;
let OYE="w2out",HAB=null,VZ=null,usada=-1,ultK="",EV={efe:{t:-99,d:1.6},win:{t:-99,d:.6}},prox={efe:SEG()+4,win:SEG()+9},m0=SEG(),nEfe=0;
const ent=i=>ENT[i],hay=e=>!!(e&&e.a),viva=e=>hay(e)&&!badD.has(e.id)&&!estado&&(e.id!=="vban1"||vbanOn&&vb1&&vbS.i[0]),sale=s=>hay(s)&&!badD.has(s.id)&&!estado&&(s.id!=="vbanO"||vbanOn&&vb1&&vbS.o[0]);
const mult=(i,o)=>Math.pow(10,gain[i][o]/20);
/* canales con sonido de cada entrada: por la Focusrite los conductores entran por el 1 */
const canales=e=>e.s==="loc"?[0]:[0,1];
/* cuánto llega de la fuente k al oído b de la salida o. Lo que sale por VAIO1 le llega a OBS, y OBS vuelve a entrar por VAIO2 */
/* la música ya suena en OBS, sin pasar por Matrix: vuelve a entrar con el resto por VAIO2 */
const enObs=(k,a)=>Math.max(k==="mus"&&SUE.mus?1:0,llega(SI.vaio1,k,a,1));
function llega(o,k,b,sinObs){if(!sale(SAL[o]))return 0;let g=0;
 ENT.forEach((e,i)=>{if(!viva(e))return;
  if(e.s===k&&SUE[k])for(const a of canales(e))if(on[e.p+a][SAL[o].p+b])g=Math.max(g,mult(i,o));
  if(e.s==="obs"&&SUE.obs&&!sinObs&&SAL[o].id!=="vaio1")for(let a=0;a<2;a++)if(on[e.p+a][SAL[o].p+b])g=Math.max(g,mult(i,o)*enObs(k,a))});
 return Math.min(g,1.8)}
const nivOut=(o,b)=>Math.min(1,Math.max(...Object.keys(LV).map(k=>LV[k]?LV[k]*llega(o,k,b):0)));
const nivIn=(i,a)=>{const e=ent(i);if(!viva(e)||a>1)return 0;if(e.s==="obs")return SUE.obs?Math.min(1,Math.max(...Object.keys(LV).map(k=>LV[k]?LV[k]*enObs(k,a):0))):0;return SUE[e.s]&&canales(e).includes(a)?LV[e.s]:0};

/* ---- sonido de verdad: se baja recién cuando se activa ---- */
let AU=null;
async function prende(){
 if(!AU){const c=new(window.AudioContext||window.webkitAudioContext)(),G=(v,to)=>{const g=c.createGain();g.gain.value=v;g.connect(to);return g};
  const lim=c.createDynamicsCompressor();lim.threshold.value=-9;lim.ratio.value=12;lim.connect(c.destination);const sal=G(0,lim),mg=c.createChannelMerger(2);mg.connect(sal);
  const ru=c.createBuffer(1,c.sampleRate*2,c.sampleRate),d=ru.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  AU={c,sal,ru,on:0,bus:{},oi:{}};for(const k in LV){const g=c.createGain();AU.bus[k]=g;AU.oi[k]=[0,1].map(b=>{const x=c.createGain();x.gain.value=0;g.connect(x);x.connect(mg,0,b);return x})}}
 AU.on=1;AU.c.resume();pintaOir();
 if(!AU.b){try{const baja=async f=>{const r=await fetch("audio/"+f+".mp3");if(!r.ok)throw Error(f);return AU.c.decodeAudioData(await r.arrayBuffer())};AU.b=await Promise.all([baja("voces"),baja("musica")])}catch(e){AU.on=0;pintaOir();return que("<b>No se pudo cargar el sonido.</b> Revisá la conexión y probá de nuevo.")}}
 if(!AU.on)return;musica();voz();ajusta()}
function calla(){if(!AU)return;AU.on=0;if(VZ)corta(VZ);if(AU.mu){corta(AU.mu);AU.mu=null}ajusta();pintaOir()}
const suena=()=>AU&&AU.on&&AU.b;
function corta(p){if(!p.s)return;const t=AU.c.currentTime;p.g.gain.cancelScheduledValues(t);p.g.gain.setTargetAtTime(0,t,.015);try{p.s.stop(t+.1)}catch(e){}p.s=null}
function toca(b,k,de,dur,lazo){const s=AU.c.createBufferSource(),g=AU.c.createGain(),t=AU.c.currentTime;s.buffer=b;s.connect(g);g.connect(AU.bus[k]);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+.015);if(lazo){s.loop=true;s.loopStart=.06;s.loopEnd=.06+MUSICA.largo;s.start(t,.06+de)}else s.start(t,de,dur);return{s,g}}
function musica(){if(suena()&&!AU.mu)AU.mu=toca(AU.b[1],"mus",(SEG()-m0)%MUSICA.largo,0,1)}
function voz(){if(!suena()||!VZ||VZ.s)return;const de=SEG()-VZ.t,n=VZ.f[2]/30;if(de<n-.2)Object.assign(VZ,toca(AU.b[0],VZ.k,VZ.f[1]/30+Math.max(0,de),n-Math.max(0,de)))}
function nota(f,t,d,tipo,v,k){const o=AU.c.createOscillator(),g=AU.c.createGain();o.type=tipo;o.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(AU.bus[k]);o.start(t);o.stop(t+d+.05)}
function ruido(t,d,v,f){const s=AU.c.createBufferSource(),b=AU.c.createBiquadFilter(),g=AU.c.createGain();s.buffer=AU.ru;b.type="bandpass";b.frequency.value=f;b.Q.value=.8;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(AU.bus.efe);s.start(t,Math.random());s.stop(t+d+.02)}
const EFES=[t=>{for(let i=0;i<70;i++)ruido(t+Math.random()*1.5,.05,.5*(1-i/110),1300+Math.random()*1300)},t=>{for(const [f,v] of [[1318,.3],[2637,.14],[3520,.07]])nota(f,t,1.6,"sine",v,"efe")},t=>{for(const f of [311,370,466])nota(f,t,.9,"sawtooth",.13,"efe")}];
function dispara(k){EV[k].t=SEG();if(!suena())return;const t=AU.c.currentTime+.02;if(k==="efe")EFES[nEfe++%EFES.length](t);else{nota(880,t,.35,"sine",.3,"win");nota(1175,t+.12,.5,"sine",.3,"win")}}
const VOL={prod:1,loc:1,cam:1,mus:.34,efe:.6,win:.6};
/* lleva un volumen a su valor. Los avisos y efectos cambian de golpe: mientras no suenan el navegador no actualiza su volumen,
   y si bajara de a poco se colaría el comienzo en un lugar desconectado */
const volumenA=(p,v,t,ya)=>{if(p.va===v)return;const x=p.va||0;p.va=v;p.cancelScheduledValues(t);if(ya)p.setValueAtTime(v,t);else{p.setValueAtTime(x,t);p.setTargetAtTime(v,t,.03)}};
function ajusta(){if(!AU)return;const t=AU.c.currentTime,o=SI[OYE];for(const k in LV)for(const b of [0,1])volumenA(AU.oi[k][b].gain,VOL[k]*llega(o,k,b),t,k==="efe"||k==="win");volumenA(AU.sal.gain,AU.on?.95:0,t)}
/* el turno de hablar: se van alternando los micrófonos que están conectados y sonando */
const micros=()=>[...new Set(ENT.filter(e=>viva(e)&&DEQ[e.s]&&SUE[e.s]).map(e=>e.s))];
function habla(k){const ks=micros();if(!ks.length)return;if(!ks.includes(k)){const ot=ks.filter(x=>x!==ultK);k=HAB&&ks.includes(HAB)?HAB:ultK!=="loc"&&ks.includes("loc")?"loc":ot[Math.floor(Math.random()*ot.length)]||ks[0]}
 for(let j=1;j<=FRASES.length;j++){const x=(usada+j)%FRASES.length;if(DEQ[k].includes(FRASES[x][0])){usada=x;break}}
 VZ={k,f:FRASES[usada],t:SEG()};ultK=k;voz()}
/* que se escuche ya mismo esta entrada */
function resalta(k){if(!k||k==="obs")return;SUE[k]=1;if(DEQ[k]){HAB=k;if(!VZ||VZ.k!==k){if(VZ)corta(VZ);habla(k)}}else{HAB=null;if(k==="efe"||k==="win")dispara(k)}pintaSue();ajusta()}

/* ============ MEDIDORES ============ */
const COL=h=>h>.85?"#e33":h>.7?"#e2b21c":"#2fc24a";
function medidor(cv,A,B){const x=cv.getContext("2d"),n=A.length,m=B?2:1,R=14/m,w=30/n;x.clearRect(0,0,60,110);for(let k=0;k<m;k++)for(let c=0;c<n;c++){const v=(k?B:A)[c];for(let y=0;y<R;y++){const h=(y+1)/R;x.fillStyle=v>y/R+.02?COL(h):"#25282a";x.fillRect(c*w*2,(m===1?52-y*4:(k?52:24)-y*3.8)*2,(w-1)*2,m===1?6:5.2)}}}
const LM={};let ultT=0;
function late(){if(document.hidden)return;const t=SEG();
 if(VZ&&(t>VZ.t+VZ.f[2]/30+.3||!SUE[VZ.k]||!micros().includes(VZ.k))){corta(VZ);VZ=null}if(!VZ)habla();
 if(!$("#gridwin").classList.contains("on"))for(const k of ["efe","win"])if(t>prox[k]){prox[k]=t+(k==="efe"?7+Math.random()*4:12+Math.random()*6);if(SUE[k])dispara(k)}
 const m={prod:0,loc:0,cam:0,mus:SUE.mus?.14+.5*MUSICA.v[Math.floor((t-m0)*30)%MUSICA.v.length]/9:0};if(VZ)m[VZ.k]=(+VZ.f[3][Math.floor((t-VZ.t)*30)]||0)/9*.86;for(const k of ["efe","win"]){const d=t-EV[k].t;m[k]=SUE[k]&&d<EV[k].d?.8*(1-d/EV[k].d):0}
 for(const k in LV)LV[k]+=(m[k]-LV[k])*(m[k]>LV[k]?.8:.35);
 const I=ENT.map((e,i)=>[nivIn(i,0),nivIn(i,1)]),O=SAL.map((s,o)=>hay(s)?[nivOut(o,0),nivOut(o,1)]:[0,0]),lar=(v,n)=>Array.from({length:n},(_,k)=>v[k]||0);
 document.querySelectorAll("#dev .me").forEach(c=>{const id=c.dataset.m,i=EI[id],o=SI[id==="vban1"?"vbanO":id];if(i!=null&&o!=null)medidor(c,lar(I[i],ENT[i].c),lar(O[o],SAL[o].c));else medidor(c,i!=null?I[i]:O[o])});
 const gr=$("#gridwin").classList.contains("on"),G=gr&&!suena();if(gr){estela(t);medidas(t)}else if(TUR)cortaT();
 /* con la grilla abierta y sin audio, el panel acompaña lo que se ve pasar */
 const dT=TUR?t-TUR.t:-1,L=G?[0,1].map(b=>pulso(dT-(TUR?.co.get(SAL[SI[OYE]].p+b)??1e9))):O[SI[OYE]]||[0,0];document.querySelectorAll(".lr i").forEach(e=>e.style.clipPath=`inset(0 ${100-L[+e.dataset.b]*100}% 0 0)`);
 document.querySelectorAll("#sue [data-k]").forEach(b=>{const k=b.dataset.k,v=G?TUR&&ENT[TUR.i].s===k?pulso(dT):0:k==="obs"?Math.max(...O[SI.vaio1])*SUE.obs:LV[k];b.style.setProperty("--v",v.toFixed(2))});
 if(t-ultT>.3){ultT=t;const q=G?tocan():quienes(1),s=G?(q.length?"Le llegan: "+q.join(", "):"<b>No hay nada conectado a esta salida.</b>"):q.length?"Ahora te llega: "+q.join(", "):"<b>Ahora no te llega nada.</b> "+(conectadas(SI[OYE]).length?"Está conectado, pero en este momento nadie suena.":"No hay nada conectado a esta salida.");document.querySelectorAll(".lle").forEach(e=>{if(LM[e.id]!==s||e.dataset.n){LM[e.id]=s;e.innerHTML=s;delete e.dataset.n}})}}
const NK={prod:"el productor",loc:"los conductores",cam:"la cámara",mus:"la música",win:"un aviso de Windows",efe:"los efectos del sonidista"};
const tocan=()=>{const l=new Set,s=SAL[SI[OYE]];ENT.forEach((e,i)=>{if(viva(e)&&SUE[e.s])for(const a of e.id==="a128"&&TV.on?[0]:[0,1])if(on[e.p+a][s.p]||on[e.p+a][s.p+1])l.add(`<b style="color:${letra(i,a)}">${e.id==="a128"&&a?"el sonidista":e.s==="obs"?"OBS":NK[e.s]}</b>`)});return[...l]};
const quienes=()=>Object.keys(LV).filter(k=>LV[k]>.06&&Math.max(llega(SI[OYE],k,0),llega(SI[OYE],k,1))>.02).map(k=>`<b style="color:${TONO[k]}">${NK[k]}</b>`);
const cruza=(i,o)=>{for(let a=0;a<ENT[i].c;a++)for(let b=0;b<SAL[o].c;b++)if(on[ENT[i].p+a][SAL[o].p+b])return 1;return 0};
const conectadas=o=>ENT.map((e,i)=>i).filter(i=>hay(ENT[i])&&cruza(i,o)),destinos=i=>SAL.map((s,o)=>o).filter(o=>hay(SAL[o])&&cruza(i,o));
document.addEventListener("visibilitychange",()=>{if(!AU)return;if(document.hidden){if(VZ)corta(VZ);VZ=null;if(AU.mu){corta(AU.mu);AU.mu=null}}else if(AU.on){AU.c.resume();musica()}});

/* ---- el sonido viajando por la grilla, de a una fila por turno ----
   En reposo está todo quieto. En cada turno se enciende una fila, su sonido corre cuadrito por cuadrito, dobla en cada cruce
   conectado, sube por la columna y la salida se enciende. Recién cuando termina empieza la fila siguiente.
   Las estelas son tiras que solo se corren (transform), para que no pese. */
const PASO=30,VEL=400,COLA=330,SALE=.45,DURA=1.6;let PASA=0,TUR=null,ULT=-1,PEND=null,LIB=0,ANTES=null;
/* cuánto tarda la luz en recorrer una distancia, siempre a la misma velocidad */
const tarda=l=>l<=0?0:l/VEL;
/* un golpe de sonido: sube, y baja rebotando cada vez menos */
const pulso=d=>{if(d<0||d>DURA)return 0;if(d<.17)return Math.sin(d/.17*Math.PI/2);const x=(d-.17)/(DURA-.17);return Math.pow(1-x,1.5)*(.8+.2*Math.cos(x*20))};
const GOLPE=Array.from({length:41},(_,n)=>pulso(n/40*DURA));
const anima=(e,k,o)=>{const a=e.animate(k,{fill:"both",...o,duration:o.duration*1000,delay:o.delay*1000});TUR.an.push(a);return a};
function tira(ce,cl,x,y,l,de,k,d0){if(l<=0)return;const t=document.createElement("i"),v=cl==="v",e=v?"Y":"X",T=l+COLA,D=tarda(d0+T)-tarda(d0);t.className="este "+cl;t.style.cssText=`left:${x}px;top:${y}px;${v?"height":"width"}:${l}px;--k:${k}`;t.innerHTML="<b></b>";ce.append(t);
 const N=14;anima(t.firstChild,Array.from({length:N+1},(_,n)=>{const p=T*Math.pow(n/N,1.6);return{offset:Math.min(1,(tarda(d0+p)-tarda(d0))/D),transform:`translate${e}(${v?-p:p-COLA}px)`}}),{duration:D,delay:de})}
/* una gota: tres ondas que nacen en un punto, se agrandan y se van volviendo transparentes */
function gota(en,x,y,R,de,k,du=1.4,f=1){const h=[];for(let n=0;n<3;n++){const b=document.createElement("b");b.className="onda";b.style.cssText=`left:${x-R}px;top:${y-R}px;width:${2*R}px;height:${2*R}px;--k:${k}`;en.append(b);h.push(b);const o=f*[1,.7,.45][n];
 anima(b,[{transform:"scale(.03)",opacity:0},{offset:.07,opacity:o},{offset:.45,opacity:o*.5},{transform:"scale(1)",opacity:0}],{duration:du,delay:de+n*.17,easing:"cubic-bezier(.2,.65,.35,1)"})}return h}
/* la gota adentro de una fila o de una columna, y el borde que se expande hacia afuera */
function moja(e,x,y,R,de,k,sx,sy){if(!e)return;const a=document.createElement("u");a.className="agua";e.prepend(a);gota(a,x,y,R,de,k,1.7,1.35);
 for(const n of [0,1]){const b=document.createElement("u");b.className="borde";b.style.setProperty("--k",k);e.append(b);anima(b,[{transform:"scale(1)",opacity:0},{offset:.1,opacity:n?.5:.9},{transform:`scale(${sx},${sy})`,opacity:0}],{duration:1.4,delay:de+n*.22,easing:"cubic-bezier(.15,.6,.3,1)"})}
 anima(e,[{},{offset:.09,borderColor:`color-mix(in srgb,${k} 60%,#fff)`,backgroundColor:`color-mix(in srgb,${k} 58%,#000)`},{offset:.4,borderColor:k,backgroundColor:`color-mix(in srgb,${k} 26%,#000)`},{}],{duration:DURA,delay:de,easing:"ease-out",fill:"none"});
 const m=e.querySelector("i"),X=e.classList.contains("ff")?"X":"Y";if(m)TUR.an.push(m.animate(GOLPE.map(v=>({transform:`scale${X}(${v.toFixed(3)})`})),{duration:DURA*1000,delay:de*1000,pseudoElement:"::after"}))}
function cortaT(){if(TUR)TUR.an.forEach(a=>a.cancel());document.querySelectorAll("#g .este,#g .agua,#g .borde,#g .ce>.onda,#g .stop").forEach(e=>e.remove());TUR=null}
const desdeCero=()=>{cortaT();ULT=-1;PEND=null;LIB=0};
/* los cuadritos por donde pasa ahora el sonido de una entrada */
const pasan=(i,as)=>CEL.filter(q=>{if(+q.dataset.i!==i)return 0;const r=+q.dataset.r,c=+q.dataset.c,s=SAL[q.dataset.o];return as.includes(r-ENT[i].p)&&c-s.p<2&&on[r][c]&&sale(s)&&enFoco(i,+q.dataset.o)});
function turnos(y0,y1){const l=[];for(const e of ORD(ENT)){const i=ENT.indexOf(e);if(!viva(e)||!FG&&!SUE[e.s])continue;
 /* por la Focusrite entran dos cosas distintas: cada una va en su turno */
 for(const as of e.id!=="a128"?[[0,1]]:TV.on?[[0]]:[[0],[1]]){const y=(e.v+as[0])*PASO;if(y>y0&&y<y1&&pasan(i,as).length)l.push({i,as,n:e.v+as[0]})}}return l}
function estela(t){const ce=$("#g .ce"),g=$("#gs");if(!ce)return;if(typeof VIA!=="undefined"&&VIA.on){if(TUR)cortaT();return}const ya=new Set;on.forEach((f,r)=>f.forEach((v,c)=>{if(v)ya.add(r+","+c)}));
 /* si se conectó o se cortó algo, el próximo turno es de esa fila */
 if(ANTES){const m=[...ya].filter(x=>!ANTES.has(x)).concat([...ANTES].filter(x=>!ya.has(x)));if(m.length){const r=+m[0].split(",")[0];desdeCero();if(m.length<5)PEND=ENT.findIndex(e=>r>=e.p&&r<e.p+e.c)}}ANTES=ya;
 if(TUR&&t>TUR.fin){cortaT();LIB=t+.4}if(TUR||t<LIB)return;
 const sx=g.scrollLeft,sy=g.scrollTop,x1=sx+g.clientWidth-GX,y1=sy+g.clientHeight-GY,l=turnos(sy-15,y1);if(!l.length)return FG&&FG.i!=null&&FG.o!=null&&viva(ENT[FG.i])?frena(t,sx,x1):0;
 const T=(PEND!=null&&l.find(x=>x.i===PEND))||l.find(x=>x.n>ULT)||l[0];PEND=null;ULT=T.n;
 const k=tono(T.i,T.as[0]),filas=new Map,cols=new Map;TUR={...T,t,k,an:[],ce:new Map,co:new Map,fin:0};
 const blo=new Map;
 for(const q of pasan(T.i,T.as)){const x=q.offsetLeft-2,y=q.offsetTop-2;filas.set(y,Math.max(filas.get(y)||0,Math.min(x+PASO,x1)));if(x<sx-PASO||x>x1)continue;const l=x-sx+PASO/2,d=SALE+tarda(l);TUR.ce.set(q,d);(blo.get(q.dataset.o)||blo.set(q.dataset.o,[]).get(q.dataset.o)).push([x+PASO/2,y+PASO/2,d]);
  anima(q,[{},{offset:.13,backgroundColor:`color-mix(in srgb,${k} 90%,#fff)`,borderColor:"#fff"},{}],{duration:1.3,delay:d-.08,easing:"ease-out",fill:"none"});const c=+q.dataset.c;if(!cols.has(c)||cols.get(c)[1]<y)cols.set(c,[x,y,d,l])}
 for(const a of T.as)moja(document.querySelector(`.ff[data-r="${ENT[T.i].p+a}"]`),26,11,170,0,k,1.12,2);
 for(const [y,m] of filas)tira(ce,"h",sx,y,m-sx,SALE,k,0);
 /* en cada cruce cae una sola gota, en el medio de sus cuadritos */
 for(const L of blo.values()){const m=n=>L.reduce((s,p)=>s+p[n],0)/L.length;gota(ce,m(0),m(1),62,Math.min(...L.map(p=>p[2])),k,1.3,.9)}
 let fin=SALE+1;for(const [c,[x,y,d,l]] of cols){const u=d+tarda(l+Math.max(0,y-sy))-tarda(l);tira(ce,"v",x,0,y,d,k,l);TUR.co.set(c,u);moja(document.querySelector(`.cc[data-c="${c}"]`),11,MINI?92:146,MINI?110:165,u,k,2,1.1);fin=Math.max(fin,u+DURA+.5)}
 TUR.fin=t+fin;const s=ENT[T.i].s;if(s==="efe"||s==="win")dispara(s)}
/* un cruce cortado: el sonido sale de la fila, llega hasta ahí y no pasa */
function frena(t,sx,x1){const {i,o}=FG,q=CEL.find(q=>+q.dataset.r===(sel&&sel[0]>=ENT[i].p&&sel[0]<ENT[i].p+ENT[i].c?sel[0]:ENT[i].p)&&+q.dataset.c===SAL[o].p);if(!q)return;const ce=$("#g .ce"),a=Math.min(1,+q.dataset.r-ENT[i].p),x=q.offsetLeft-2,y=q.offsetTop-2,l=x-sx;if(l<-PASO||x>x1)return;
 const k=tono(i,a),d=SALE+tarda(l);TUR={i,as:[a],t,k,an:[],ce:new Map,co:new Map,fin:t+d+1.9};moja(document.querySelector(`.ff[data-r="${ENT[i].p+a}"]`),26,11,170,0,k,1.12,2);tira(ce,"h",sx,y,l,SALE,k,0);gota(ce,x+PASO/2,y+PASO/2,46,d,"#ff4d4d",1.3,.9);
 const b=document.createElement("b");b.className="stop";b.textContent="✕";b.style.cssText=`left:${x}px;top:${y}px`;ce.append(b);anima(b,[{opacity:0,transform:"scale(.2)"},{offset:.12,opacity:1,transform:"scale(1.15)"},{offset:.2,transform:"scale(1)"},{offset:.8,opacity:1},{opacity:0}],{duration:1.7,delay:d-.05})}
/* qué fila y qué columnas están encendidas en este momento */
function medidas(t){if(typeof VIA!=="undefined"&&VIA.on)return;const d=TUR?t-TUR.t:-1;
 /* con algo elegido, también se encienden los casilleros: primero el que manda y después cada uno que recibe */
 if(TUR&&FG||PASA){const p=new Set;if(TUR&&FG){if(d<1)p.add(ENT[TUR.i].id);for(const s of SAL){const u=TUR.co.get(s.p)??TUR.co.get(s.p+1)??(TUR.co.size&&FG.o==null&&sale(s)&&TUR.as.some(a=>on[ENT[TUR.i].p+a][s.p]||on[ENT[TUR.i].p+a][s.p+1])?Math.max(...TUR.co.values()):null);if(u!=null&&d>=u&&d<u+1.1)p.add(s.id==="vbanO"?"vban1":s.id)}}PASA=p.size;
  document.querySelectorAll("#dev .sl").forEach(e=>{const v=p.has(e.dataset.d);if(v)e.style.setProperty("--pa",TUR.k);e.classList.toggle("pasa",v)})}
 document.querySelectorAll(".ff i").forEach(e=>{const [i,a]=e.dataset.m.split(",");e.parentNode.classList.toggle("viv",!!TUR&&TUR.i===+i&&TUR.as.includes(+a)&&d<DURA*.5)});
 document.querySelectorAll(".gp").forEach(p=>{const s=SAL[p.dataset.o],u=TUR&&(TUR.co.get(s.p)??TUR.co.get(s.p+1)),v=u!=null&&d>=u;if(v)p.style.setProperty("--q",TUR.k);p.classList.toggle("oye",v)});
 document.querySelectorAll(".cc").forEach(p=>{const u=TUR?.co.get(+p.dataset.c),v=u!=null&&d>=u&&d<u+DURA*.5;if(v)p.style.setProperty("--q",TUR.k);p.classList.toggle("viv",v)})}

/* ============ PANEL ============ */
let BT=[],FOCO=null;
/* t: título, p: qué es, en una o dos frases, b: botones [texto, qué hace, clase], g: el tutorial animado que muestra lo mismo, si existe
   mas: la parte técnica. Solo aparece si se pide, con el botón "Más información". Ahí van también los botones que no son el principal */
function ficha(t,p,b=[],g,mas){const G=$("#inf"),ab=GLO.masT===t&&$("#glo").classList.contains("on")&&!!G.querySelector(".mas.on"),h=g&&typeof REC==="object"&&!TV.on&&REC.find(r=>r.id===g);if(h)b=[...b,[h.t,()=>abre(g),"gv"]];BT=b;GLO.masT=t;
 const pr=mas?b.findIndex(x=>/\bgo\b/.test(x[2]||"")):-1,bo=l=>l.map(n=>`<button data-b="${n}" class="${b[n][2]||""}">${b[n][0]}</button>`).join(""),to=b.map((x,n)=>n),de=to.filter(n=>n!==pr);
 G.innerHTML=`<h3>${t}</h3><div class="tx">${p}</div>`+(mas?`<div class="ab">${bo(pr<0?[]:[pr])}<button class="qm" data-mas="1" aria-expanded="${ab}">${ab?"Menos":"Más información"}</button></div><div class="mas${ab?" on":""}"><div class="tx">${mas}</div>${de.length?`<div class="ab">${bo(de)}</div>`:""}</div>`:b.length?`<div class="ab">${bo(to)}</div>`:"");G.scrollTop=0;GLO.abre()}
/* el globo: la explicación sale pegada a lo que se tocó. El ancla se busca cada vez, porque la pantalla se vuelve a dibujar */
const GLO={de:null,ya:0,
 ancla(el){if(!el)return;sinGru();const c=el.closest(".sl,.gf,.gp,.sc button,#pr div,.ce [data-r]")||el,d=c.dataset;
  this.de=c.matches(".sl")?()=>$(`.sl[data-d="${d.d}"]`):c.matches(".ce [data-r]")?()=>CEL.find(x=>x.dataset.r===d.r&&x.dataset.c===d.c):c.matches(".gf")?()=>$(`.gf[data-i="${d.i}"]`):c.matches(".gp")?()=>$(`.gp[data-o="${d.o}"]`):()=>c},
 /* solo si alguien tocó algo: lo que cambia por su cuenta no abre nada */
 abre(){if(TV.on||!this.de||document.querySelector("#pvr.on"))return;this.ya=1;const g=$("#glo"),n=!g.classList.contains("on");g.classList.add("on");this.ubica();if(n)g.animate([{opacity:0,scale:.86},{opacity:1,scale:1.02,offset:.7},{scale:1}],{duration:240,easing:"ease-out"})},
 cierra(){$("#glo").classList.remove("on");sinGru();puente(null)},
 ubica(){const g=$("#glo");if(!g.classList.contains("on"))return;const el=this.de&&this.de();if(!el||!el.isConnected)return this.cierra();
  const v=(el.closest("#pa,#pb")||$("#esc")).getBoundingClientRect(),q=el.getBoundingClientRect(),W=innerWidth,H=innerHeight,m=8,tab=el.matches(".sc button"),w=(g.style.width=tab?`min(360px,${W-q.right-16}px)`:"",g.offsetWidth),h=g.offsetHeight,sep=el.dataset.r?30:14;
  const r={l:Math.max(q.left,v.left),t:Math.max(q.top,v.top),r:Math.min(q.right,v.right),b:Math.min(q.bottom,v.bottom)};if(r.r<=r.l||r.b<=r.t)return this.cierra();
  const L=(a,b,c)=>Math.max(b,Math.min(c,a)),cx=(r.l+r.r)/2,cy=(r.t+r.b)/2,x0=tab?r.r+8:L(cx-w/2,m,W-w-m),y0=L(cy-h/2,m,H-h-m);
  const op=[["ab",x0,r.b+sep],["ar",x0,r.t-h-sep],["de",r.r+sep,y0],["iz",r.l-w-sep,y0]],[lado,x,y]=op.find(([,x,y])=>x>=m&&y>=m&&x+w<=W-m&&y+h<=H-m)||["no",x0,cy<H/2?H-h-m:m];
  g.dataset.l=lado;g.style.left=x+"px";g.style.top=y+"px";g.style.setProperty("--fx",L(cx-x,20,w-20)+"px");g.style.setProperty("--fy",L(cy-y,20,h-20)+"px");g.style.transformOrigin=`${L(cx-x,0,w)}px ${L(cy-y,0,h)}px`}};
const lis=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" y "+a[a.length-1];
const minu=n=>/^(Focusrite|OBS|VBAN)/.test(n)?n:n[0].toLowerCase()+n.slice(1);
function pintaOir(){const op=SAL.filter(hay);if(!op.some(s=>s.id===OYE))OYE=(op[0]||SAL[0]).id;const s=AU&&AU.on;
 $("#oir").innerHTML=`<h4>Estás escuchando lo que sale por</h4><select id="osel" aria-label="Salida que estás escuchando">${op.map(s=>`<option value="${s.id}"${s.id===OYE?" selected":""}>${s.nom}</option>`).join("")}</select>${LR}<p class="lle" id="lle1" data-n="1"></p><button id="bSon" class="${s?"":"go"}">${s?"Silenciar":"🔊 Activar el sonido"}</button>`;
 const d=document.querySelector("#dice [data-v=son]");if(d)d.textContent=s?"🔊":"🔇";const n=document.querySelector("#dice .oq");if(n)n.textContent=SAL[SI[OYE]].nom}
const LR='<div class="lr"><span>Oído izq.</span><u><i data-b="0"></i></u><span>Oído der.</span><u><i data-b="1"></i></u></div>';
function pintaSue(){const v=new Set,f=ENT.filter(e=>hay(e)&&e.s&&!v.has(e.s)&&v.add(e.s));$("#sue").innerHTML="<h4>Qué está sonando</h4><p>Tocá uno para apagarlo o prenderlo.</p>"+f.map(e=>`<button data-k="${e.s}" aria-pressed="${!!SUE[e.s]}" style="--k:${TONO[e.s]}"><b></b><span>${e.nom}</span><em>${SUE[e.s]?"suena":"apagado"}</em></button>`).join("")}
function escucha(id){OYE=id;pintaOir();ajusta()}
function armaPanel(){
 $("#glo").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||TV.on)return;if(b.dataset.mas){const m=$("#inf .mas"),v=m.classList.toggle("on");b.textContent=v?"Menos":"Más información";b.setAttribute("aria-expanded",v);$("#inf").scrollTop=0;return GLO.ubica()}if(!b.dataset.b)return GLO.cierra();GLO.ya=0;BT[b.dataset.b][1](e);if(!GLO.ya)GLO.cierra()});
 addEventListener("pointerdown",e=>{if(!e.target.closest("#glo,#esc"))GLO.cierra()},true);
 $("#esc").addEventListener("click",e=>{if(TV.on||!e.isTrusted&&document.querySelector("#pvr.on"))return;GLO.ya=0;GLO.ancla(e.target)},true);$("#esc").addEventListener("click",()=>{if(!GLO.ya)GLO.cierra()});
 addEventListener("keydown",e=>{if(e.key==="Escape")GLO.cierra()});addEventListener("resize",()=>GLO.ubica());document.addEventListener("scroll",e=>{if(e.target.id!=="inf")GLO.ubica()},true);
 $("#pan").addEventListener("click",e=>{const b=e.target.closest("button");if(!b||TV.on)return;if(b.id==="bSon")AU&&AU.on?calla():prende();else if(b.dataset.k){const k=b.dataset.k;SUE[k]=SUE[k]?0:1;if(SUE[k])resalta(k);else if(HAB===k)HAB=null;pintaSue();ajusta()}});
 $("#pan").addEventListener("change",e=>{if(e.target.id==="osel"){escucha(e.target.value);if(!AU||!AU.on)prende()}});
 setInterval(late,50)}

/* ---- ficha de un cruce de la grilla ---- */
function oidos(i,o){const e=ENT[i],s=SAL[o];return[0,1].map(b=>canales(e).some(a=>on[e.p+a][s.p+b]))}
function fichaCruce(r,c){const t=CEL.find(x=>+x.dataset.r===r&&+x.dataset.c===c);if(!t)return;const i=+t.dataset.i,o=+t.dataset.o,e=ENT[i],s=SAL[o],a=r-e.p,b=c-s.p,v=on[r][c],[L,R]=oidos(i,o);
 let p="";
 if(a>1||b>1)p="En la sala se usan solo los canales 1 y 2. Por este no viaja sonido.";
 else p+=!v&&L&&R?"Este cuadrito quedó cortado, pero el sonido sigue pasando por el otro canal.":L&&R?"Conectado. Se escucha de los dos lados.":L?"Se escucha solo del lado izquierdo.":R?"Se escucha solo del lado derecho.":"Sin conectar. Este sonido no llega ahí.";
 if(e.s==="obs"&&s.id==="vaio1"&&(L||R))p="<b>Cuidado:</b> OBS está recibiendo su propio sonido, y eso hace eco. Conviene cortarlo.";
 if((L||R)&&gain[i][o])p+=` Está a ${gain[i][o]>0?"+":""}${gain[i][o]} dB.`;
 const mas=a>1||b>1?ren("Para qué están:","Los equipos virtuales traen 8 canales, para llevar varios sonidos sin mezclarlos."):ren("I y D:",`Son los oídos izquierdo y derecho. Si se prende uno solo, se escucha de un lado.${e.id==="a128"?" En la Focusrite, además, la fila 1 trae a los conductores y la 2, al sonidista.":""}`)+ren("dB:","Es el volumen de esta unión sola. Bajarlo acá no cambia lo que escuchan los demás. En 0 el sonido pasa como llega, y con −6 baja a la mitad.")+(e.s==="obs"&&s.id!=="vaio1"?ren("OBS:","Por acá se oye lo mismo que recibe OBS, o sea lo que está conectado a la salida VAIO1."):"");
 const tod=x=>()=>{cruce(i,o,x);if(!x)for(let q=0;q<e.c;q++)for(let w=0;w<s.c;w++)on[e.p+q][s.p+w]=0;pinta();if(x)oirCruce(i,o);fichaCruce(r,c)};
 ficha(`<i class="pu" style="--k:${tono(i,a)}"></i>${e.id==="a128"?"Conductores y sonidista":e.nom} → ${minu(s.nom)}`,p,[...(L&&R?[]:[["Conectar los dos lados",tod(1),"go"]]),...VIA.boton({i,o,x:1}),...(L||R?[["Cortar todo",tod(0)],["− 3 dB",()=>{cambia(i,o,-3);fichaCruce(r,c)}],["+ 3 dB",()=>{cambia(i,o,3);fichaCruce(r,c)}]]:[])],L&&R?"bajar-app":L||R?"un-lado":"conectar",mas)}
function oirCruce(i,o){escucha(SAL[o].id);resalta(ENT[i].s);ajusta()}

/* ---- líneas punteadas de la grilla: de la entrada al cuadrito y del cuadrito a la salida ---- */
function guia(){const v=$(".gu"),av=$(".av");if(!v)return;const t=sel&&CEL.find(x=>+x.dataset.r===sel[0]&&+x.dataset.c===sel[1]);if(!t){v.innerHTML="";av.style.display="none";return}
 const x=t.offsetLeft+14,y=t.offsetTop+14,c=on[sel[0]][sel[1]],i=+t.dataset.i,o=+t.dataset.o,a=sel[0]-ENT[i].p;
 v.innerHTML=`<path class="${c?"si":""}" style="--k:${tono(i,a)}" d="M0 ${y}H${Math.max(0,x-15)}M${x} ${Math.max(0,y-15)}V0"/>`;
 av.innerHTML=`<b>${ENT[i].nom} → ${minu(SAL[o].nom)}</b><u class="${c?"si":""}">${c?"Conectado, "+fmt(gain[i][o]).replace("0dB","0")+" dB":"Sin conectar"} · clic para ${c?"cortar":"conectar"}</u>`;
 av.style.display=TV.on?"none":"block";const g=$("#gs"),vx=g.scrollLeft+g.clientWidth-GX,vy=g.scrollTop+g.clientHeight-GY,w=av.offsetWidth,h=av.offsetHeight;av.style.left=(x+22+w>vx&&x-22-w>g.scrollLeft?x-22-w:x+22)+"px";av.style.top=(y+20+h>vy&&y-20-h>g.scrollTop?y-20-h:y+20)+"px"}
/* ---- líneas de la ventana principal: a dónde va lo que tocaste ---- */
function lineas(){const v=$("#lin");if(!FOCO||!FOCO.id){v.innerHTML="";return}const id=FOCO.id,cas=x=>SLO.find(s=>s[0]===(x==="vbanO"?"vban1":x)),C=(x,sal,abajo)=>{const s=cas(x);return[s[2]+s[4]*(sal?.6:.4),s[3]+(abajo?71:0)]},L=[];
 const i=EI[id],o=SI[id==="vban1"?"vbanO":id];if(i!=null&&viva(ENT[i]))for(const d of destinos(i))L.push([id,SAL[d].id,tono(i)]);if(o!=null&&hay(SAL[o])&&(i==null||!hay(ENT[i])))for(const e of conectadas(o))if(viva(ENT[e]))L.push([ENT[e].id,SAL[o].id,tono(e)]);
 v.innerHTML=L.map(([a,b,q])=>{const d=cas(b)[3]>cas(a)[3]?1:cas(b)[3]<cas(a)[3]?-1:0,[x,y]=C(a,0,d>0),[X,Y]=C(b,1,d<=0&&d!==0),k=d?Math.max(14,Math.abs(Y-y)*.5)*d:-22;return `<path style="--k:${q}" d="M${x} ${y}C${x} ${y+k} ${X} ${Y-(d?k:22)} ${X} ${Y}"/><circle style="--k:${q}" cx="${X}" cy="${Y}" r="5"/>`}).join("")}
function marca(id){FOCO=id?{id}:null;document.querySelectorAll("#dev .sl").forEach(e=>e.classList.toggle("toc",e.dataset.d===id));lineas()}

/* ============ AGREGAR, CAMBIAR Y SACAR DISPOSITIVOS ============ */
const lado0=id=>/out/.test(id)?[SAL,DEVO,SI]:[ENT,DEVI,EI];
function pone(id,d){const [L,,X]=lado0(id),e=L[X[id]];Object.assign(e,d?{a:d.n,b:d.b||"",t:d.t,s:d.s,q:d.q,nom:d.nom}:{a:"",b:"",t:"",s:"",q:"",nom:""})}
function limpiaCruces(id){const [L,,X]=lado0(id),e=L[X[id]];for(let k=0;k<e.c;k++)for(let j=0;j<(L===ENT?NC:NF);j++)L===ENT?on[e.p+k][j]=0:on[j][e.p+k]=0}
function elige(id,n){const [L,D,X]=lado0(id),d=D[n],e=L[X[id]],nuevo=!hay(e);pone(id,d);badD.delete(id);armaGrid();pinta();pintaSue();pintaOir();ajusta();marca(id);
 const en=L===ENT;ficha(`Agregaste: ${minu(d.nom)}`,nuevo?`Ya tiene su ${en?"fila":"columna"} en la grilla. Todavía no está conectado con nada.`:"Tomó el lugar del anterior, con las mismas conexiones.",[["Conectarlo en la grilla",()=>verGrilla(id),"go"],["Sacarlo",()=>saca(id)]],"agregar");if(en)resalta(d.s)}
function saca(id){const [L,,X]=lado0(id),e=L[X[id]],n=e.nom,en=L===ENT;limpiaCruces(id);pone(id);badD.delete(id);sel=null;armaGrid();pinta();pintaSue();pintaOir();ajusta();marca(id);
 ficha(`Sacaste: ${minu(n)}`,`${e.d} quedó libre y se cortaron sus conexiones.`,[["Agregar otro",ev=>abreSel(id),"go"]])}
function abreSel(id){const r=document.querySelector(`.sl[data-d="${id}"]`).getBoundingClientRect();$("#vban").classList.remove("on");selector(id,r.left+20,r.top+r.height*.75);que(`<b>Elegí ${/out/.test(id)?"una salida":"un micrófono o una entrada"} de la lista.</b> Es la misma lista que muestra el programa con Ctrl + clic.`)}
function verGrilla(id){abreGrid();const i=EI[id],o=SI[id];if(i!=null&&hay(ENT[i]))sel=[ENT[i].p,SAL[SI[i===EI.a128?"a128":"w2out"]].p];else if(o!=null)sel=[ENT[EI.a128].p,SAL[o].p];pintaG();const t=sel&&CEL.find(x=>+x.dataset.r===sel[0]&&+x.dataset.c===sel[1]);if(t){GLO.ancla(t);$("#gs").scrollTo({left:Math.max(0,t.offsetLeft-200),top:Math.max(0,t.offsetTop-120)});guia();fichaCruce(...sel);puente({i:+t.dataset.i,o:+t.dataset.o,x:1})}}

/* ============ FICHAS DE LA VENTANA PRINCIPAL ============ */
/* [título, qué es, la parte técnica] */
const PZ={
 ".f:not(.f+.f)":["48000 Hz","Cuántas veces por segundo se mide el sonido.","Todos los equipos y OBS tienen que usar el mismo número. Si uno trabaja a 44100 y otro a 48000, hay que convertir el sonido en el camino, y eso suma retraso o puede hacer ruidos."],
 ".f+.f":["Tamaño del buffer","El sonido viaja en tandas. Este número es el tamaño de cada una.","Con tandas chicas hay menos retraso, pero la PC trabaja más. Si no llega a preparar una a tiempo, el sonido se corta. Una tanda de 512 a 48000 Hz son unos 11 milisegundos."],
 ".ch":["Canales","Son los caminos de sonido que tiene este equipo. Dos canales son izquierdo y derecho.","Los virtuales tienen 8, para poder llevar varios sonidos sin mezclarlos. En la sala se usan solo los dos primeros."],
 ".me":["Medidor","Se mueve cuando pasa sonido.","Verde está bien, amarillo es fuerte y rojo es demasiado: ahí el sonido se rompe. Si está quieto, no llega nada, y el problema está antes de Matrix."],
 ".st":["Stream1","Es el nombre del envío por la red.","Tiene que estar escrito igual en las dos computadoras. VBAN los reconoce por ese nombre, así que con una letra distinta no llega nada."]};
/* ============ CÓMO SE EXPLICA CADA COSA ============
   Nadie necesita leer esto para usar Matrix: es para el que tiene curiosidad. Al tocar sale qué es, en una o dos frases.
   En "Más información" va lo que vale la pena saber: cómo funciona por dentro, con qué se relaciona y qué pasa si se cambia. */
const ren=(t,x,c="")=>`<span class="rg ${c}">${t?`<b>${t}</b> `:""}${x}</span>`;
/* s de la entrada: [qué recibe, cómo se nombra ese sonido] */
const VIENE={loc:["las voces de los conductores y del sonidista, que entran por la Focusrite","las voces"],mus:["la música, los videos y los efectos que suenan en la PC","la música de la PC"],obs:["el sonido de OBS","el sonido de OBS"],win:["los avisos de Windows","los avisos de Windows"],efe:["el sonido que envía la notebook del sonidista","los efectos del sonidista"],prod:["la voz del productor","la voz del productor"],cam:["lo que escucha el micrófono de la cámara","el sonido de la cámara"]};
/* nombre de la salida: a quién le llega */
const LLEGA={"Auriculares de los conductores":"los auriculares de los conductores","La tele":"la tele","Auriculares del productor":"los auriculares del productor","Auriculares por MME":"los auriculares del productor, por MME","Parlantes USB":"los parlantes USB","Lo que recibe OBS":"OBS","Auriculares del sonidista":"los auriculares del sonidista"},aQ=s=>LLEGA[s.nom]||"un cable virtual que no se usa en la sala";
/* casillero: [título, qué es, la parte técnica] */
const USO={a128:["Focusrite","Es la placa de sonido de la sala. Por acá entran las voces y sale el sonido a los auriculares de los conductores.","Usa ASIO, que se saltea el mezclador de Windows. Por eso el sonido tarda menos."],vaio1:["música y OBS","Es un cable virtual. Trae la música y los videos de la PC, y le lleva el sonido a OBS.","Para mandar un programa por acá, en el mezclador de volumen de Windows se elige VBMatrix In 1. La entrada y la salida son dos caminos separados. Que la música entre por acá no significa que llegue a OBS: para eso hay que unirlas en la grilla."],vaio2:["sonido de OBS","Es un cable virtual que trae el sonido de OBS, para poder escucharlo en la sala.","En el mezclador de volumen de Windows, OBS sale por VBMatrix In 2. Si este sonido vuelve a entrar en OBS, da vueltas y se escucha con eco. Por eso no se une con la salida VAIO1."],vaio3:["avisos de Windows","Es un cable virtual que trae los avisos de Windows y todo lo que no tenga una salida elegida.","En Windows es la salida general, VBMatrix In 3. Como estos sonidos vienen por su propio camino, se puede elegir quién los escucha. Así un aviso no sale en el vivo."],vban1:["notebook del sonidista","Une la PC con la notebook del sonidista a través de la red.","Las dos computadoras tienen que estar en la misma red y usar el mismo nombre de envío."],
 "Micrófono del productor":["","Es el micrófono del productor, enchufado directo a la PC.","Como no pasa por la Focusrite, las perillas de la placa no lo cambian. Su volumen se ajusta en Windows o en la grilla."],"Micrófono de la cámara":["","Es el micrófono de una cámara web, puesto como ejemplo.","Windows lo muestra separado de la imagen, así que se puede usar uno sin el otro."],"La tele":["","Es el sonido de la tele de la sala.","Viaja por el mismo cable que la imagen. Por eso Windows lo muestra con el nombre de la placa de video, NVIDIA."],"Auriculares del productor":["","Son los auriculares con los que escucha el productor.","Lo que se une con esta salida lo escucha solo el productor. No cambia lo que sale en el vivo."],"Auriculares por MME":["","Son los mismos auriculares del productor, conectados por MME.","Windows ofrece el mismo equipo por más de un camino. MME es el más viejo: anda con casi todo, pero el sonido llega más tarde."],"Parlantes USB":["","Son unos parlantes USB, puestos como ejemplo.","Un equipo USB trae su propia placa de sonido adentro. Por eso aparece como un dispositivo nuevo al enchufarlo."]};
const usoDe=(id,x)=>USO[id]||[x.nom,...(USO[x.nom]||["","",""]).slice(1)];
const txE=i=>{const d=destinos(i);return ren("Entrada:",`Recibe ${VIENE[ENT[i].s][0]}. ${d.length?`Ese sonido llega ${lis(d.map(o=>"a "+aQ(SAL[o])))}.`:"Por ahora no llega a nadie, porque no está conectado en la grilla."}`,"en")};
const txS=o=>{const s=SAL[o],c=conectadas(o);return ren("Salida:",c.length?`Envía ${lis(c.map(i=>VIENE[ENT[i].s][1]))} a ${aQ(s)}${s.id==="vbanO"?", a través de la red":""}.`:LLEGA[s.nom]?`Envía sonido a ${aQ(s)}. Ahora no se escucha nada, porque no tiene ninguna entrada conectada en la grilla.`:"Está libre. En la sala no se usa.","sa")};
const SECX={"ASIO Devices":["Son las placas de sonido que usan ASIO, la conexión con menos retraso. En la sala es la Focusrite.",ren("Cómo funciona:","Windows mezcla el sonido de todos los programas antes de mandarlo a los parlantes, y eso lleva tiempo. ASIO se saltea ese paso y habla directo con la placa.")+ren("Por qué importa:","Los conductores se escuchan a sí mismos mientras hablan. Con retraso, su propia voz los confunde.")],
 "Windows Devices":["Son los dispositivos de audio conectados directamente a la PC, como micrófonos, auriculares y otros equipos."+ren("IN:","envían audio a la PC.","en")+ren("OUT:","reciben audio desde la PC.","sa"),ren("En la grilla:","Los IN aparecen como filas y los OUT, como columnas.")+ren("Cómo se conectan:","Windows ofrece cada equipo por varios caminos. WDM tiene poco retraso, y MME anda con casi todo pero tarda más.")+ren("Si uno se desconecta:","Su casillero queda en rojo y deja de pasar sonido hasta reiniciar el audio.")],
 VAIO:["Son cables virtuales. Llevan el sonido de un programa a otro adentro de la PC.",ren("Cómo funciona:","Para Windows, cada VAIO es un parlante y un micrófono más. Un programa manda su sonido a ese parlante y Matrix lo recibe como una fila de la grilla.")+ren("Al revés:","Lo que Matrix manda a una columna VAIO, otro programa lo toma como si fuera un micrófono. Así recibe OBS las voces.")],
 "VBAN Streams":["Llevan sonido de una computadora a otra por la red, sin un cable de audio. En la sala unen la PC con la notebook del sonidista.",ren("Cómo funciona:","El sonido viaja cortado en paquetes muy chicos, uno detrás del otro. Si la red está cargada, algunos se pierden y se escuchan cortes.")+ren("Qué tiene que coincidir:","El nombre del envío, el puerto y la dirección IP de cada computadora.")],
 "Virtual ASIO":["Conectan Matrix con programas para hacer música. En la sala no se usan.",ren("Cómo funciona:","Muchos de esos programas solo trabajan con placas ASIO. Matrix se les presenta como si fuera una, y así puede recibir y mandar su sonido.")]};
/* las etiquetas de cada casillero (ASIO, WDM, MME, KS): [en pocas palabras, qué es, la parte técnica] */
const ETI={ASIO:["la conexión de las placas de sonido","Es la conexión de las placas de sonido, la que tiene menos retraso.","Se saltea el mezclador de Windows y habla directo con la placa. La usa la Focusrite."],WDM:["la conexión rápida de Windows","Es la conexión de Windows con poco retraso.","Es la que conviene para la tele, los auriculares y los micrófonos enchufados a la PC."],MME:["la conexión más vieja de Windows","Es la conexión más vieja de Windows.","Anda con casi todos los equipos, pero el sonido llega más tarde. Sirve cuando WDM no funciona."],KS:["la conexión más directa de Windows","Es la conexión más directa de Windows.","Tiene muy poco retraso, pero no anda con todos los equipos."]};
const VBM=["Página oficial de Matrix ↗",()=>{GLO.ya=1;open("https://vb-audio.com/Matrix/","_blank","noopener")}];
function fichaEti(id,cl,t){const sl=SLO.find(x=>x[0]===id),n=sl[1],vol=["Ver qué es "+n,()=>{GLO.ancla(document.querySelector(`.sl[data-d="${id}"]`));fichaCas(id)}],W=dW(id);marca(id);const pu=`<i class="pu" style="--k:${COLE[id]?COLE[id][0]:"#8e9293"}"></i>`;
if(cl==="m")return ficha("Master","Marca qué equipo lleva el ritmo. Los demás se acomodan a su velocidad.",[vol,VBM],"",ren("Por qué hace falta:","Cada equipo tiene su propio reloj y nunca van exactamente iguales. Si nadie manda, de a poco se desfasan y aparecen cortes o chasquidos.")+ren("Cómo se ve:","El amarillo fuerte es el que manda. En este ejemplo es CLOCK."));
 if(cl==="v")return ficha("Online","Celeste es prendido y gris es apagado.",[vol,VBM],"",ren("",`Apagado, el casillero deja de recibir y mandar sonido, pero no se pierde lo que estaba conectado.`)+(/^vban/.test(id)?ren("Para cambiarlo:","Ctrl + clic en la etiqueta."):""));
 if(ETI[t])return ficha(pu+t,ETI[t][1],[vol,...(W?[["Cambiar",()=>abreSel(id)]]:[]),VBM],"",ren("",ETI[t][2])+ren("Las otras:",Object.keys(ETI).filter(k=>k!==t).map(k=>`<b>${k}</b>, ${ETI[k][0]}`).join(". ")+"."));
 const li=W||id[0]==="a";ficha(`${pu}Etiqueta${li?" vacía":" de color"}`,li?`Muestra cómo está conectado el equipo. ${n} está libre, por eso no dice nada.`:"Es un color para reconocer el casillero de un vistazo.",[vol,...(W?[["Agregar dispositivo",()=>abreSel(id)]]:[]),VBM],"",li?ren("Puede decir:",Object.keys(ETI).map(k=>`<b>${k}</b>, ${ETI[k][0]}`).join(". ")+"."):ren("",`${n} es una conexión virtual, así que no usa ASIO, WDM ni MME. El color lo elige cada uno.`))}
/* una pestaña de la izquierda: explica el grupo, ilumina sus casilleros y deja entrar a los que están en uso */
function fichaGru(n){const [c,re]=GRU[n],D=$("#dev"),ve=id=>()=>{GLO.ancla(document.querySelector(`.sl[data-d="${id}"]`));fichaCas(id)},us=SLO.filter(([id])=>id!=="clk"&&re.test(id)&&(ENT.some(e=>e.id===id&&hay(e))||SAL.some(e=>e.id===id&&hay(e)))),li=[/in$/,/out$/].map(x=>SLO.find(([id])=>re.test(id)&&dW(id)&&x.test(id)&&!us.some(u=>u[0]===id))).filter(Boolean);
 ficha(`<i class="pu" style="--k:${c}"></i>${n}`,SECX[n][0],[...us.map(([id,t])=>{const e=ENT.find(e=>e.id===id&&hay(e)),s=SAL.find(e=>e.id===(id==="vban1"?"vbanO":id)&&hay(e));return [`${t}, ${minu(usoDe(id,e||s)[0])}`,ve(id)]}),...li.map(l=>[/in$/.test(l[0])?"Agregar un micrófono":"Agregar una salida",()=>abreSel(l[0])])],"",SECX[n][1]+(us.length?ren("En uso ahora:","tocá uno para ver qué hace."):""));
 D.classList.add("gsel");D.querySelectorAll(".sl").forEach(e=>e.classList.toggle("gon",re.test(e.dataset.d)))}
const sinGru=()=>$("#dev").classList.remove("gsel");
function fichaCas(id,pz){const i=EI[id],o=SI[id==="vban1"?"vbanO":id],e=i!=null&&hay(ENT[i])?ENT[i]:null,s=o!=null&&hay(SAL[o])?SAL[o]:null,sl=SLO.find(x=>x[0]===id),W=dW(id),en=/in$/.test(id);marca(id);puente({i:e?i:null,o:s&&(!e||conectadas(o).length)?o:null});let t,p,b=[],mas="";
 /* si se tocó un detalle, se explica solo ese detalle */
 if(PZ[pz]&&(e||s||id==="clk"))return ficha(PZ[pz][0],PZ[pz][1],[["Ver qué es "+sl[1],()=>{GLO.ancla(document.querySelector(`.sl[data-d="${id}"]`));fichaCas(id)}]],"",PZ[pz][2]);
 if(e||s){b.push(...VIA.boton(e&&destinos(i).length?{i}:{o}));const u=usoDe(id,e||s);t=`${sl[1]}: ${minu(u[0])}`;p=u[1]+((!e||!destinos(i).length)&&(!s||!conectadas(o).length)?" Ahora no está conectado con nada.":"");mas=ren("",u[2])+(e?txE(i):"")+(s?txS(o):"");
  if(badD.has(id))p="<b>Está en rojo</b> porque Matrix no lo encuentra, así que no pasa sonido. Se arregla reiniciando el audio desde el menú.";
  if(e&&e.s)b.push(["Escuchar solo esto",()=>{for(const k in SUE)SUE[k]=k===e.s||k==="obs"?1:0;const d=destinos(i);if(d.length)escucha(SAL[d[0]].id);if(e.s==="obs")for(const k in SUE)SUE[k]=1;resalta(e.s);pintaSue();if(!AU||!AU.on)prende();que(d.length?`<b>Suena solo ${minu(e.nom)}.</b> Para volver a oír el resto, prendelos en “Qué está sonando”.`:"<b>No se escucha porque no está conectado con ninguna salida.</b> Conectalo en la grilla.")}]);
  if(s&&!e)b.push(["Escuchar lo que sale",()=>{escucha(s.id);if(!AU||!AU.on)prende()}]);
  if(e&&s&&conectadas(o).length)b.push(["Ver la salida",()=>{GLO.ya=1;puente({o})}]);
  b.push(["Ver en la grilla",()=>verGrilla(e?id:s.id)]);if(W)b.push(["Cambiar",()=>abreSel(id)],["Sacar",()=>saca(id)]);
  if(id==="vban1")b.push(["Apagar",()=>{vb1=0;pinta();ajusta();fichaCas(id)}]);if(id==="vban1"&&!(vbanOn&&vb1)){p="Está apagado. El sonidista no escucha nada y sus efectos no llegan a la PC.";mas=ren("",USO.vban1[1]+" "+USO.vban1[2]);b=[["Prender",()=>{vbanOn=vb1=1;pinta();ajusta();fichaCas(id)},"go"]]}}
 else{t=W?`${sl[1]}: libre`:id==="clk"?"El reloj":id==="vaio4"?"VAIO4: vacío":`${sl[1]}: sin usar`;p=W?(en?"Es un lugar libre para agregar un micrófono.":"Es un lugar libre para agregar auriculares, parlantes o una tele."):id==="clk"?"Es el reloj de Matrix. Marca la velocidad a la que trabaja todo el sonido.":id==="vaio4"?EXP.vaio4:id[0]==="a"?EXP.a128:SECX[gruDe(id)][0].replace(/En la sala unen.*/,"Este está libre.");mas=id==="clk"?ren("",PZ[".f:not(.f+.f)"][2]):SECX[gruDe(id)][1];if(W)b=[["Agregar dispositivo",()=>abreSel(id),"go"]]}
 ficha(t,p,b,badD.has(id)?"reiniciar":!e&&!s?(W?"agregar":""):{vban1:"laptop-wifi",vaio1:"bajar-app",vaio2:"sonidista",a128:"un-lado"}[id]||"conectar",mas)}
const MENX={"Restart Audio Engine":"Reinicia el sonido de Matrix. Es lo primero que conviene probar cuando algo no anda.","Auto Restart Audio Engine (Master Device)":"Hace que el motor se reinicie solo si el dispositivo principal se desconecta y vuelve.","Load Settings...":"Carga una configuración completa que se guardó antes en un archivo.","Load Settings on Startup:":"El archivo que se carga cada vez que se abre Matrix.","Save Settings...":"Guarda toda la configuración en un archivo. Sirve como copia de seguridad.","Load Grid Settings only...":"Carga solo las conexiones de la grilla, sin tocar los dispositivos.","Save Grid Settings only...":"Guarda solo las conexiones de la grilla.","Reset Grid Settings only...":"Corta todas las conexiones de la grilla.","Reset Settings (Re-Initialization)":"Vuelve todo a como estaba al principio.","System Tray":"Manda el programa al lado del reloj de Windows cuando se minimiza.","Run on Windows Startup":"Abre Matrix solo cuando prende la PC.","Show App On Startup":"Muestra la ventana al arrancar, en vez de abrirse escondido.","Open Matrix View On Startup":"Abre también la grilla al arrancar.","Set as Always Visible":"Deja la ventana siempre por encima de las demás.","Limit Remote Gain to 0 dBfs":"Evita que otro programa suba el volumen por encima de 0.","Log / CLI...":"Un registro de lo que va haciendo el programa. Sirve para buscar errores.","Settings...":"Las opciones generales del programa.","M.I.D.I. Mapping...":"Para manejar Matrix con una botonera o un controlador MIDI.","VBAN Chat Room... (VB-Audio Network)":"Un chat por la red local entre computadoras que usan VBAN.","Shut Down Matrix":"Cierra el programa por completo. Se corta todo el sonido que pasa por él.","About Box / License...":"La versión del programa y su licencia.","Online Help / Support...":"Abre la ayuda en internet."};
/* cada columna de la ventana VBAN: [desde qué x, qué es] */
const VBX={i:[[12,"On","Prende o apaga este envío. Sin el On en color no llega nada."],[57,"Stream Name","Es el nombre del envío. Tiene que estar escrito igual en las dos computadoras. Si cambia una letra, no se encuentran."],[202,"IP Address From","La dirección de la computadora que manda el sonido. La de acá es un ejemplo."],[347,"Info","Muestra los datos de lo que está llegando."],[417,"SamplerRate","La velocidad del sonido que llega. Conviene 48000 Hz en las dos computadoras."],[527,"Ch","Cuántos canales llegan. Dos son izquierdo y derecho."],[567,"Format","La calidad de cada muestra. PCM 16 bits alcanza para esto."],[717,"Net Quality","Cuánto margen se deja por si la red falla. Más rápido es menos retraso; más lento aguanta mejor una red floja."],[807,"Destination","A dónde va lo que llega. Matrix quiere decir que aparece en la grilla."],[897,"Errors","Si hay problemas con la red, se prenden acá."]],
 o:[[12,"On","Prende o apaga este envío. Sin el On en color no sale nada."],[57,"Source","De dónde sale el sonido que se manda."],[147,"Stream Name","Es el nombre del envío. En la otra computadora tiene que estar escrito igual."],[292,"IP Address To","La dirección de la computadora que lo va a recibir. La de acá es un ejemplo."],[437,"Info","Muestra los datos de lo que se está mandando."],[507,"SamplerRate","La velocidad del sonido que se manda."],[617,"Ch","Cuántos canales se mandan."],[657,"Format","La calidad de cada muestra."],[807,"Net Quality","Cuánto margen se deja por si la red falla."],[897,"Errors","Si hay problemas con la red, se prenden acá."]]};
function fichaVban(q){const x=parseFloat(q.style.left),y=parseFloat(q.style.top);if(y>=135&&y<375||y>=415){const l=y<375?"i":"o",f=VBX[l].filter(v=>v[0]<=x+8).pop()||VBX[l][0];return ficha(f[1],f[2],[],/Errors|Quality|IP|Name/.test(f[1])?"falla-wifi":"laptop-wifi",(f[3]?ren("",f[3]):"")+(l==="i"?ren("Esta lista:","es lo que llega desde la notebook del sonidista.","en"):ren("Esta lista:","es lo que sale hacia los auriculares del sonidista.","sa")))}
 if(/6980|UDP/.test(q.textContent))return ficha("UDP Port","Es la puerta por la que entra y sale el sonido de la red.",[],"","Una computadora recibe muchas cosas por la red al mismo tiempo, y el puerto separa cuál es para cada programa. VBAN usa el 6980 y tiene que ser igual en las dos.");
 ficha("Ventana de VBAN","Acá se configura el sonido que viaja por la red. Arriba está lo que llega y abajo, lo que sale.",[],"laptop-wifi",SECX["VBAN Streams"][1])}
/* foto de cómo está todo, para volver después de un tutorial o guardarlo en un preset */
const foto=()=>JSON.stringify({on,gain,badD:[...badD],vbanOn,vb1,vbS,d:[...ENT,...SAL].filter(e=>/^w/.test(e.id)).map(e=>[e.id,e.a,e.t])});
function repone(f){f=JSON.parse(f);on=f.on;gain=f.gain;badD=new Set(f.badD);vbanOn=f.vbanOn;vb1=f.vb1;vbS=f.vbS;estado="";for(const [id,a,t] of f.d)pone(id,lado0(id)[1].find(d=>d.n===a&&d.t===t));sel=null;armaGrid();pinta();pintaSue();pintaOir();ajusta()}
const PRES={};
function fichaPreset(n){const t="Preset "+String(n+1).padStart(2,"0");ficha(t,PRES[n]?"Este lugar guarda una grilla armada. Se puede cargar para volver a dejarla igual.":"Un lugar vacío para guardar la grilla como está ahora y recuperarla después.",[...(PRES[n]?[["Cargar",()=>{repone(PRES[n]);que("<b>Listo.</b> La grilla volvió a como la habías guardado.")},"go"]]:[]),["Guardar acá",()=>{PRES[n]=foto();$("#pr").children[n].lastChild.textContent=" - Mi grilla";fichaPreset(n)},PRES[n]?"":"go"]])}
