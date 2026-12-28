/* ============ EL RECORRIDO DEL SONIDO ============
   Como la cámara de la guía de conexiones: la vista se acerca a cada parte y viaja a la siguiente, siempre detrás del sonido.
   Sale del casillero, entra a su fila, llega al cuadrito prendido, sube por la columna y termina en el casillero que lo recibe.
   No se dibuja nada encima: cada parte se enciende cuando llega el sonido y una tarjeta cuenta qué pasa. */
const VIA=(()=>{
const CAN=x=>x==="vbanO"?"vban1":x,NOMS=id=>SLO.find(s=>s[0]===CAN(id))[1],E=$("#esc"),CU=$("#cuer");
let on1=false,paso=0,P=[],auto=false,raf=0,reloj=0,lista=false,turno=0,C={x:0,y:0,k:1};
/* por la Focusrite entran dos voces distintas: cada una tiene su camino */
const partes=i=>ENT[i].id==="a128"?[[0],[1]]:[[0,1]];
const prendidos=(i,as,o)=>CEL.filter(q=>+q.dataset.i===i&&+q.dataset.o===o&&as.includes(q.dataset.r-ENT[i].p)&&q.dataset.c-SAL[o].p<2&&on[q.dataset.r][q.dataset.c]);
const cuadros=r=>{const q=prendidos(r.i,r.as,r.o);return q.length?q:CEL.filter(c=>+c.dataset.r===ENT[r.i].p+r.as[0]&&+c.dataset.o===r.o&&c.dataset.c-SAL[r.o].p<2)};
const rutasDe=i=>viva(ENT[i])?partes(i).flatMap(as=>SAL.map((s,o)=>({i,as,o})).filter(r=>sale(SAL[r.o])&&prendidos(i,as,r.o).length)).sort((a,b)=>a.as[0]-b.as[0]||SAL[a.o].v-SAL[b.o].v):[];
const llegan=o=>ORD(ENT).flatMap(e=>rutasDe(ENT.indexOf(e))).filter(r=>r.o===o);
const buscar=p=>p.i==null&&p.o==null?[]:p.i!=null?rutasDe(p.i).filter(r=>p.o==null||!p.x||r.o===p.o):llegan(p.o);

/* ---- paso a paso ---- */
const DESDE={mus:"En la PC suena la música, y entra a Matrix por este casillero.",obs:"OBS envía su sonido a Matrix por este casillero.",win:"Windows hace sonar un aviso, y entra a Matrix por este casillero.",efe:"El sonidista toca un efecto en su notebook. El sonido llega por la red a este casillero.",prod:"El productor habla en su micrófono, que está enchufado a la PC.",cam:"El micrófono de la cámara escucha la sala."};
const desde=r=>ENT[r.i].s==="loc"?r.as[0]?"El sonidista habla. La Focusrite envía su voz a este casillero.":"Los conductores hablan. La Focusrite envía sus voces a este casillero.":DESDE[ENT[r.i].s]||"El sonido entra a Matrix por este casillero.";
const que1=r=>ENT[r.i].s==="loc"?r.as[0]?"la voz del sonidista":"las voces de los conductores":VIENE[ENT[r.i].s]?.[1]||"el sonido",Lle=t=>/^(los|las)/.test(t)?"Llegan":"Llega",para=o=>{const a=aQ(SAL[o]);return /^el /.test(a)?"al "+a.slice(3):"a "+a};
function detalle(r){const e=NOMS(ENT[r.i].id),s=NOMS(SAL[r.o].id),f=ENT[r.i].id==="a128"?` ${r.as[0]+1}`:"";
 const l=[{r,e:['a'],n:`Entra por ${e}`,t:desde(r)},{r,e:['f'],n:"Pasa a la grilla",t:`Cada sonido que entra tiene su fila. Esta es la fila${f} de ${e}.`}];
 if(r.no)return[...l,{r,e:['x'],n:"Acá se corta",t:`El cuadrito está apagado, así que el sonido no llega ${para(r.o)}.`}];
 return[...l,{r,e:['x'],n:"Llega al cuadrito prendido",t:`Corre por la fila hasta acá. Este cuadrito une la fila con ${aQ(SAL[r.o])}.`},{r,e:['c'],n:"Sube por la columna",t:`Cada columna es un lugar al que se envía sonido. Esta es la de ${s}.`},{r,e:['b'],n:`Sale por ${s}`,t:`Desde este casillero, el sonido va ${para(r.o)}.`}]}
function pasosDe(p){const l=buscar(p);if(!l.length)return p.x?detalle({i:p.i,as:[0],o:p.o,no:1}):[];
 if(p.i!=null||l.length===1)return[...detalle(l[0]),...l.slice(1).map((r,n)=>{const otro=r.as[0]!==l[n].as[0];return{r,e:otro?['a','f','x','c','b']:['x','c','b'],n:otro?`Por la otra fila, ${que1(r)}`:`También va ${para(r.o)}`,t:otro?`Entra por el mismo casillero, pero en la fila 2. Va ${para(r.o)}.`:`Corre por la misma fila hasta otro cuadrito prendido, y sube a ${NOMS(SAL[r.o].id)}.`}})];
 return l.map(r=>({r,e:['a','f','x','c'],n:`${Lle(que1(r))} ${que1(r)}`,t:`Entra por ${NOMS(ENT[r.i].id)}, corre por su fila y sube a ${NOMS(SAL[r.o].id)}.`}))}
const hayP=p=>buscar(p).length>0;
function tarjeta(){const p=P[paso],u=paso===P.length-1,v=$("#via");v.style.setProperty("--k",tono(p.r.i,p.r.as[0]));
 v.innerHTML=`<button class="x" data-v="x" aria-label="Cerrar">✕</button><div class="tx"><small>${P.map((_,n)=>`<i class="${n<paso?"ya":n===paso?"es":""}"></i>`).join("")}</small><h3>${p.n}</h3><p aria-live="polite">${p.t}</p></div><div class="bo">${u?"":`<button data-v="a">${auto?"Pausar":"Automático"}</button>`}${paso?'<button data-v="-1">Anterior</button>':""}${u?'<button data-v="0">Verlo otra vez</button><button class="go" data-v="x">Listo</button>':`<button class="go${lista?" sigue":""}" data-v="1">Siguiente</button>`}</div>`}

/* ---- la cámara ---- */
/* qué se mira en cada parte: a, casillero de entrada · f, fila · x, cuadrito · c, columna · b, casillero de salida */
const cas=id=>$(`#dev .sl[data-d="${CAN(id)}"]`),filas=r=>r.as.map(a=>$(`.ff[data-r="${ENT[r.i].p+a}"]`)),numF=r=>r.as.map(a=>$(`.fn[data-r="${ENT[r.i].p+a}"]`)),cols=r=>[0,1].map(b=>$(`.cc[data-c="${SAL[r.o].p+b}"]`));
const MIRA={a:r=>[cas(ENT[r.i].id)],f:r=>[...filas(r),...numF(r)],x:r=>[...cuadros(r),...(FOR===ANGOSTA?numF(r):filas(r))],c:r=>[...cols(r),...cuadros(r)],b:r=>[cas(SAL[r.o].id)]};
const pone=()=>{E.style.transform=C.k===1&&!C.x&&!C.y?"":`translate(${C.x}px,${C.y}px) scale(${C.k})`};
/* se mide con la vista sin mover; de paso calcula hasta dónde hay que correr cada ventana */
function encuadre(e,r){const g=$("#gs"),w=$("#pa"),s0=[g.scrollLeft,g.scrollTop,w.scrollTop];E.style.transform="none";
 const q=cuadros(r)[0];if(q&&"fxc".includes(e)){const an=g.clientWidth-GX,al=g.clientHeight-GY,x=q.offsetLeft,y=q.offsetTop;if(e!=="f"&&(x<g.scrollLeft+6||x+66>g.scrollLeft+an))g.scrollLeft=Math.max(0,x-an*.3);if(y<g.scrollTop||y+66>g.scrollTop+al)g.scrollTop=Math.max(0,y-Math.max(0,(al-66)/2))}
 if("ab".includes(e)){const c=MIRA[e](r)[0].getBoundingClientRect(),W=w.getBoundingClientRect();if(c.top<W.top+6||c.bottom>W.bottom-6)w.scrollTop+=(c.top+c.bottom-W.top-W.bottom)/2}
 const s1=[g.scrollLeft,g.scrollTop,w.scrollTop],B=E.getBoundingClientRect(),R=MIRA[e](r).map(x=>x.getBoundingClientRect()),l=Math.min(...R.map(x=>x.left))-B.left,t=Math.min(...R.map(x=>x.top))-B.top,X=Math.max(...R.map(x=>x.right))-B.left,Y=Math.max(...R.map(x=>x.bottom))-B.top;
 const v=$("#via").getBoundingClientRect(),K=CU.getBoundingClientRect(),W=B.width,H=B.height,h=v.top>K.top+40?Math.max(120,v.top-K.top-10):H,m=innerWidth<700?26:50,k=Math.max(1,Math.min(innerWidth<700?2.1:2.7,(W-2*m)/(X-l),(h-2*m)/(Y-t)));
 let x=W/2-(l+X)/2*k,y=h/2-(t+Y)/2*k;x=Math.max(W-W*k,Math.min(0,x));y=Math.max(h-H*k,Math.min(0,y));
 g.scrollLeft=s0[0];g.scrollTop=s0[1];w.scrollTop=s0[2];pone();return{x,y,k,s0,s1}}
const suave=u=>u<.5?4*u*u*u:1-Math.pow(-2*u+2,3)/2;
/* viaja de una vista a otra: se aleja un poco en el medio, para que se entienda de dónde a dónde va */
function viaja(D,listo){cancelAnimationFrame(raf);const g=$("#gs"),w=$("#pa"),W=E.offsetWidth,H=E.offsetHeight,c=q=>[(W/2-q.x)/q.k,(H/2-q.y)/q.k],a={...C},A=c(a),B=c(D),dis=Math.hypot(B[0]-A[0],B[1]-A[1])/Math.hypot(W,H),T=Math.min(1700,650+dis*2100),bajo=Math.min(.62,dis*1.15),t0=performance.now(),corre=D.s0&&D.s0.some((v,n)=>v!==D.s1[n]);
 const f=()=>{const u=Math.min(1,(performance.now()-t0)/T),e=suave(u),k=Math.max(1,Math.exp(Math.log(a.k)*(1-e)+Math.log(D.k)*e)*(1-bajo*Math.sin(Math.PI*e)));if(u<1){const x=A[0]+(B[0]-A[0])*e,y=A[1]+(B[1]-A[1])*e;C={k,x:W/2-x*k,y:H/2-y*k};C.x=Math.max(W-W*k,Math.min(0,C.x));C.y=Math.max(Math.min(D.y,H-H*k),Math.min(0,C.y))}else C={x:D.x,y:D.y,k:D.k};
  if(corre){const m=n=>D.s0[n]+(D.s1[n]-D.s0[n])*e;g.scrollLeft=m(0);g.scrollTop=m(1);w.scrollTop=m(2)}pone();if(u<1)raf=requestAnimationFrame(f);else listo&&listo()};f()}

/* ---- lo que se enciende ---- */
const PRE=new Set;/* lo que ya recorrió este camino */
function apaga(){document.querySelectorAll(".lleg,.va1").forEach(e=>e.classList.remove("lleg","va1"));document.querySelectorAll(".gp.oye").forEach(e=>e.classList.remove("oye"));document.querySelectorAll("#dev .sl.pasa").forEach(e=>e.classList.remove("pasa"));PRE.clear()}
const golpe=(l,s=1.05)=>l.forEach(e=>e.animate([{scale:1},{scale:s},{scale:1}],{duration:460,easing:"ease-out"}));
/* prende una parte; los cuadritos del camino se encienden de a uno, en orden */
function prende1(e,r,ya){const k=tono(r.i,r.as[0]),q=cuadros(r);
 if(e==="a"||e==="b"){const c=cas(e==="a"?ENT[r.i].id:SAL[r.o].id);c.style.setProperty("--pa",k);c.classList.add("pasa");if(!ya)golpe([c],1.03);return 0}
 if(e==="f"){filas(r).forEach(f=>f.classList.add("lleg"));if(!ya)golpe(filas(r),1.02);return 0}
 if(e==="x"){const c0=Math.min(...q.map(x=>x.offsetLeft)),l=CEL.filter(x=>r.as.includes(x.dataset.r-ENT[r.i].p)&&+x.dataset.i===r.i&&x.offsetLeft<c0).sort((a,b)=>a.offsetLeft-b.offsetLeft);return onda(l,x=>x.offsetLeft,ya,()=>{if(r.no)return;q.forEach(x=>x.classList.add("lleg"));if(!ya)golpe(q,1.16)})}
 const y0=Math.min(...q.map(x=>x.offsetTop)),cs=new Set(q.map(x=>x.dataset.c)),l=CEL.filter(x=>cs.has(x.dataset.c)&&x.offsetTop<y0).sort((a,b)=>b.offsetTop-a.offsetTop);
 return onda(l,x=>-x.offsetTop,ya,()=>{const g=$(`.gp[data-o="${r.o}"]`);g.style.setProperty("--q",k);g.classList.add("oye","lleg");cols(r).forEach(c=>{c.style.setProperty("--k",k);c.classList.add("lleg")});if(!ya)golpe(cols(r),1.02)},k)}
function onda(l,de,ya,fin,k){const g=[...new Set(l.map(de))],ms=Math.min(75,620/Math.max(1,g.length)),n=turno;l.forEach(x=>{const f=()=>{if(n!==turno)return;if(k)x.style.setProperty("--v",k);else x.style.removeProperty("--v");x.classList.add("va1")};ya?f():setTimeout(f,g.indexOf(de(x))*ms)});const T=ya?0:g.length*ms;ya?fin():setTimeout(()=>{if(n===turno)fin()},T);return T}
const cruz=r=>{const q=cuadros(r)[0];if(!q||$("#g .ce .corte"))return;const b=document.createElement("b");b.className="corte";b.textContent="✕";b.style.left=q.offsetLeft-1+"px";b.style.top=q.offsetTop-1+"px";$("#g .ce").append(b);b.animate([{scale:.2,opacity:0},{scale:1.25,opacity:1,offset:.7},{scale:1}],{duration:380})};
const sincruz=()=>document.querySelectorAll("#g .corte").forEach(e=>e.remove());
const sueno=r=>{const s=ENT[r.i].s;if((s==="efe"||s==="win")&&!r.no)dispara(s)};

/* ---- la tarjeta y los pasos ---- */
function tarjeta(){const p=P[paso],u=paso===P.length-1,v=$("#via");v.style.setProperty("--k",tono(p.r.i,p.r.as[0]));
 v.innerHTML=`<button class="x" data-v="x" aria-label="Cerrar">✕</button><div class="tx"><small>${P.map((_,n)=>`<i class="${n<paso?"ya":n===paso?"es":""}"></i>`).join("")}</small><h3>${p.n}</h3><p aria-live="polite">${p.t}</p></div><div class="bo">${u?"":`<button data-v="a">${auto?"Pausar":"Automático"}</button>`}${paso?'<button data-v="-1">Anterior</button>':""}${u?'<button data-v="0">Verlo otra vez</button><button class="go" data-v="x">Listo</button>':`<button class="go${lista?" sigue":""}" data-v="1">Siguiente</button>`}</div>`}
const TODAS=["a","f","x","c","b"];
function muestra(){const p=P[paso],r=p.r,n=++turno,t0=performance.now();clearTimeout(reloj);lista=false;enfocaG({i:r.i,o:r.o});apaga();sincruz();
 /* lo que el sonido ya recorrió queda encendido */
 for(const e of TODAS.slice(0,TODAS.indexOf(p.e[0])))prende1(e,r,1);if(p.e[0]==="a")sueno(r);
 const sig=m=>{if(n!==turno)return;const e=p.e[m];if(!e){lista=true;document.querySelector("#via .go")?.classList.add("sigue");if(auto&&paso<P.length-1)reloj=setTimeout(()=>va(1),Math.max(700,1200+P[paso].t.split(" ").length*300-(performance.now()-t0)));else if(auto){auto=false;tarjeta()}return}
  viaja(encuadre(e,r),()=>{if(n!==turno)return;const T=prende1(e,r);if(r.no&&e==="x")setTimeout(()=>{if(n===turno)cruz(r)},T);reloj=setTimeout(()=>sig(m+1),T+(p.e.length>1?650:350))})};sig(0)}
function va(d){const n=d===0?0:paso+d;if(n<0||n>=P.length)return;if(d===0)auto=true;paso=n;lista=false;tarjeta();muestra()}
function pasos(p){const l=pasosDe(p);if(!l.length||TV.on)return;puente(null);if(!$("#gridwin").classList.contains("on"))abreGrid();GLO.cierra();sel=null;pintaG();P=l;on1=true;auto=true;paso=0;lista=false;$("#via").classList.add("on");document.body.classList.add("viaja");marca(null);tarjeta();turno++;const n=turno;setTimeout(()=>{if(n===turno)muestra()},90)}
function cierra(ya){if(!on1)return;on1=false;auto=false;turno++;clearTimeout(reloj);apaga();sincruz();$("#via").classList.remove("on");enfocaG(null);const fin=()=>{C={x:0,y:0,k:1};pone();document.body.classList.remove("viaja")};if(ya){cancelAnimationFrame(raf);fin()}else viaja({x:0,y:0,k:1},fin)}
document.body.insertAdjacentHTML("beforeend",'<div id="via" role="dialog" aria-label="Recorrido del sonido"></div>');CU.before($("#via"));
$("#via").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const v=b.dataset.v;if(v==="x")return cierra();if(v==="a"){auto=!auto;clearTimeout(reloj);if(auto&&lista)return va(1);if(!auto&&!lista){tarjeta();return}return tarjeta()}if(v!=="0")auto=auto&&v==="1";va(+v)});
addEventListener("keydown",e=>{if(!on1||e.ctrlKey||e.target.closest("input"))return;if(e.key==="Escape")return cierra();const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){e.preventDefault();va(d)}});
/* si se gira el celular o cambia la ventana, se vuelve a encuadrar */
let gira=0;addEventListener("resize",()=>{if(!on1)return;clearTimeout(gira);gira=setTimeout(()=>{if(on1)muestra()},220)});
return{pasos,cierra,get on(){return on1},get modo(){return on1?"pasos":""},boton:p=>buscar(p).length||p.x?[["Seguir el recorrido",()=>setTimeout(()=>pasos(p)),"go rec"]]:[]}})();
