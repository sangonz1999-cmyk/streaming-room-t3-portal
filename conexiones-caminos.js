/* ============ CONECTAR ============
   Lo mismo que hace Matrix, dibujado como caminos: a la izquierda lo que suena, a la derecha quién escucha.
   Se elige un sonido y se ve solo su camino. Los datos y los textos comunes están en conexiones-matrix.js. */
const CAM=(()=>{
/* los dibujos llevan nombres propios: si no, dependen de los de la pestaña Matrix */
const icoC=e=>icoM(e).replace(/(id="|url\(#)/g,"$1c-");
const MX={v:null,sel:null,g:-1,d:-1,ok:0,ant:0,h:MXI.map(()=>new Float32Array(120)),q:new Int8Array(120).fill(-1),k:0,X:[],lar:[]};
function armaM(){const v=MX.v=document.createElement("section");v.id="cami";v.setAttribute("aria-label","Conectar sonidos con personas");
 v.innerHTML=`<div class="gr"><div class="pl"></div><canvas></canvas><div class="esq"><b>Qué suena</b><b>Matrix</b><b>Quién escucha</b></div>${MXO.map((o,c)=>`<button class="sa" data-c="${c}" style="--c:${c}">${icoC(o)}<span class="nm"><b>${o.n}</b><small></small><em>${o.p}</em></span><span class="es"></span></button>`).join("")}${MXI.map((e,r)=>`<button class="en" data-r="${r}" style="--r:${r};--k:${e.c}">${icoC(e)}<span class="nm"><b>${e.n}</b><small>${e.d}</small><em>${e.p}</em></span></button>${MXO.map((o,c)=>`<button class="cr" data-r="${r}" data-c="${c}" style="--r:${r};--c:${c};--k:${e.c}"><s><i></i><i></i><i></i><i></i></s></button>`).join("")}`).join("")}</div>
 <div class="pie2"><p class="di" aria-live="polite"></p><div class="bo"><button class="bot" data-a="guia">Mostrame cómo funciona</button><button class="bot g" data-a="des">Desafíos</button><button class="bot g" data-a="prog" aria-pressed="false">Verlo como el programa</button></div></div>`;
 document.body.append(v);v.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  if(b.dataset.a)return ACM[b.dataset.a]();if(MX.g>=0)return;const {r,c}=b.dataset;
  if(r!=null&&c!=null)cruzaM(+r,+c);
  else if(c!=null&&MX.sel&&MX.sel.r!=null)cruzaM(MX.sel.r,+c); /* sonido elegido y después alguien de arriba: se conecta o se corta */
  else eligeM(r!=null?{r:+r}:{c:+c})})}

function cuentaM(c){const l=directo(c),n=r=>minM(MXI[r].f);if(!l.length)return `<b>${MXO[c].f}: nada.</b> No tiene ningún sonido conectado.`;
 const o=c!==1&&l.includes(4)?directo(1).filter(r=>r!==4&&!l.includes(r)):[];
 return `<b>${MXO[c].f}:</b> ${lisM(l.map(n))}.${o.length?` Adentro de OBS también ${o.length>1||MXI[o[0]].pl?"vienen":"viene"} ${lisM(o.map(n))}.`:""}`}
function cruzaM(r,c){const v=S.cx[r][c]=+!S.cx[r][c],e=MXI[r],b=$(`.cr[data-r="${r}"][data-c="${c}"]`,MX.v); if(v){suenaM(r);MX.via={r,c,t:performance.now()}}else MX.via=null;OIDO=MXO[c].o; /* se escucha lo que le llega a esa persona */
 cambia();const m=malM();if(MX.d>=0&&!MX.ok)return desM();
 diceM(`<b>${e.f} ${v?"ahora":"ya no"} le${c?"":"s"} llega${e.pl?"n":""} ${MXO[c].a}.</b> ${m}`,m)}
function diceM(t,mal){const p=$(".di",MX.v);p.className="di"+(mal?" mal":"");p.innerHTML=`<span>${t}</span>`+(MX.d<0&&otraM()?' <button data-a="vuelve">Dejarlo como en la sala</button>':"");pintaM()}
/* hace sonar una entrada para que se la vea viajar */
function suenaM(r){VIVO.fijo=null;S.charla=0;if(r===1){S.charla=1;MX.ant=performance.now()}else if(r===3)dispara("Aplausos");else if(r===5)aviso()}
function eligeM(s){if(s.c!=null){MX.sel=s;OIDO=MXO[s.c].o;ajusta();return MX.d>=0?pintaM():diceM(cuentaM(s.c)+(AU&&AU.on?" Lo estás oyendo.":""))}
 MX.sel=s;suenaM(s.r);ajusta();if(MX.d>=0)return pintaM();const e=MXI[s.r];diceM(`<b>${e.f}.</b> ${e.q}`)}
const INIM="<b>Elegí un sonido</b> a la izquierda y seguí la luz. A la derecha, tocá quién lo tiene que escuchar.";
function pintaM(){if(!MX.v)return;const {sel:s,v}=MX,pr=v.classList.contains("prog"),el=!!s&&s.r!=null;v.classList.toggle("con",!!s);v.classList.toggle("eleg",el&&!pr);if(el)v.style.setProperty("--e",s.r?MXI[s.r].c:TV[VIVO.quien]||MXI[0].c);
 $$(".cr",v).forEach(b=>{const r=+b.dataset.r,c=+b.dataset.c,o=!!S.cx[r][c],e=MXI[r];b.classList.toggle("on",o);b.classList.toggle("lu",!!s&&(s.r==null||s.r===r)&&(s.c==null||s.c===c));b.setAttribute("aria-pressed",o);b.setAttribute("aria-label",`${e.f} ${MXO[c].a}: ${o?"conectado":"cortado"}`)});
 $$(".en",v).forEach((b,r)=>{b.classList.toggle("eli",el&&s.r===r);b.classList.toggle("lu",!!s&&(s.r===r||s.r==null&&!!S.cx[r][s.c]))});
 $$(".sa",v).forEach((b,c)=>{const o=el&&!!S.cx[s.r][c],l=directo(c);b.classList.toggle("eli",!!s&&!el&&s.c===c);b.classList.toggle("lu",o||!!s&&!el&&s.c===c);
  $(".es",b).textContent=!el?"":o?"Conectado":MX.g>=0?"Cortado":"Conectar";$("small",b).textContent=l.length?"Escucha "+lisM(l.map(r=>r>3?MXI[r].n:minM(MXI[r].n))):"No escucha nada";
  if(el&&!pr){b.setAttribute("aria-pressed",o);b.setAttribute("aria-label",`${MXI[s.r].f} ${MXO[c].a}: ${o?"conectado":"cortado"}`)}else{b.removeAttribute("aria-pressed");b.removeAttribute("aria-label")}})}

/* ---- la explicación, paso por paso ---- */
const PAM=[
 {n:"Matrix reparte los sonidos",t:"Es un programa que está adentro de la PC. Todos los sonidos de la sala pasan por acá, y acá se decide quién escucha cada uno."},
 {n:"A la izquierda, lo que suena",t:"Seguí la luz: las voces entran a Matrix y les llegan a los locutores y al público. El cable cambia de color según quién habla.",s:{r:0}},
 {n:"A la derecha, quién escucha",t:"A los locutores les llegan todos estos sonidos juntos en sus auriculares.",s:{c:0}},
 {n:"Conectado, pasa",t:"Si la luz llega hasta la otra punta, esa persona lo escucha. Esta lleva la música a los locutores.",s:{r:2,c:0}},
 {n:"Cortado, no pasa",t:"El camino a los locutores quedó en puntitos: dejan de oír la música, y a los demás les sigue llegando.",s:{r:2},x:[[2,0,0]]},
 {n:"Hablar en privado",t:"El micrófono del productor está conectado solo con los locutores. El camino al público está cortado, así que nadie más se entera.",s:{r:1}},
 {n:"OBS sale y vuelve a entrar",t:"Lo que recibe OBS va al vivo y además vuelve a Matrix por la línea blanca de puntos. Por eso el sonidista escucha lo mismo que el público.",s:{r:4}},
 {n:"En el programa es una grilla",t:"Los sonidos a la izquierda y los que escuchan, arriba. Cada cruce son cuatro cuadritos: lado izquierdo y derecho del que entra y del que sale. Los conectados están en gris y se ponen verdes cuando pasa sonido.",pr:1}];
function pasoM(i){if(i<0)return;const p=PAM[i];if(!p)return finM();MX.g=i;S.cx=baseM();for(const [r,c,v] of p.x||[])S.cx[r][c]=v;MX.sel=p.s||null;progM(!!p.pr);MX.v.classList.add("gui");if(p.s&&p.s.r!=null)suenaM(p.s.r);cambia();pintaM();
 tarjeta({k:i,N:PAM.length,n:p.n,t:p.t,x:finM,b:[...(i?[["Anterior",()=>pasoM(i-1)]]:[]),i<PAM.length-1?["Siguiente",()=>pasoM(i+1),1]:["Probarlo yo",finM,1]]});midaM()}
function finM(){MX.g=-1;MX.sel={r:0};tar.hidden=true;MX.v.classList.remove("gui");progM(false);S.cx=baseM();S.charla=0;cambia();diceM(INIM);midaM()}
/* la tarjeta no tapa la grilla: se le deja lugar */
const midaM=()=>{MX.v.style.setProperty("--ta",tar.hidden?"0px":acostado()?tar.offsetWidth+14+"px":tar.offsetHeight+22+"px");MX.v.classList.toggle("lado",!tar.hidden&&acostado())};

/* ---- desafíos ---- */
function arrancaM(i){MX.d=i;MX.ok=0;MX.sel={r:0};S.cx=baseM();S.charla=0;const d=MXD[i];for(const [r,c,v] of d.r||[])S.cx[r][c]=v;cambia();desM()}
function desM(pista){const d=MXD[MX.d],q=baseM();for(const [r,c,v] of d.v||[])q[r][c]=v;const mal=[];q.forEach((f,r)=>f.forEach((v,c)=>{if(v!==S.cx[r][c])mal.push([r,c])}));const [r,c]=(d.r||d.v)[0],falta=mal.some(m=>m[0]===r&&m[1]===c);
 const p=$(".di",MX.v);if(!mal.length){MX.ok=1;p.className="di bien";p.innerHTML=`<span><b>¡Eso!</b> ${d.f}</span> <button data-a="${MX.d<MXD.length-1?"sig":"fin"}">${MX.d<MXD.length-1?"Siguiente desafío":"Terminar"}</button>`}
 else{p.className="di mal";if(pista)MX.sel={r};p.innerHTML=`<span><b>Desafío ${MX.d+1} de ${MXD.length}.</b> ${falta?d.t:"Eso ya está, pero cambiaste otra conexión que estaba bien. Fijate cuál."}${pista?` <b>Pista:</b> es una conexión de ${MXI[r].n}.`:""}</span>${pista?"":falta?' <button data-a="pista">Una pista</button>':' <button data-a="otra">Empezar de nuevo</button>'} <button data-a="fin">Salir</button>`}
 pintaM()}
const progM=v=>{MX.v.classList.toggle("prog",v);const b=$("[data-a=prog]",MX.v);b.setAttribute("aria-pressed",v);b.textContent=v?"Volver a los caminos":"Verlo como el programa"};
const ACM={guia:()=>{MX.d=-1;pasoM(0)},des:()=>{progM(false);arrancaM(0)},sig:()=>arrancaM(MX.d+1),otra:()=>arrancaM(MX.d),pista:()=>desM(1),fin:()=>{MX.d=-1;S.cx=baseM();cambia();diceM(INIM)},vuelve:()=>{S.cx=baseM();cambia();diceM(INIM)},
 prog:()=>{const v=!MX.v.classList.contains("prog");progM(v);MX.sel=v?null:{r:0};pintaM();if(MX.d<0)diceM(v?'Así es la grilla de verdad: cada cruce son cuatro cuadritos, para los lados izquierdo y derecho. En gris, conectado; en verde, pasando sonido. <a href="matrix.html">Abrir el Matrix completo</a>':INIM)}};

/* ---- entrar ---- */
function entraM(){if(!MX.v)armaM();pestana("cam");pone("");actual=null;S=nuevoEstado();OIDO="aire";ajusta();Object.assign(MX,{sel:{r:0},via:null,g:-1,d:-1,ok:0,ant:performance.now()});
 MX.v.classList.remove("gui");progM(false);ponMenu("caminos",true);hash("conectar");midaM();diceM(INIM);vivos.push(latidoM);cada.push(dibujaM)}

/* ---- los cables ---- */
const colaM=(r,ms)=>{const a=lim(ms/TIC,0,117),j=Math.floor(a),f=a-j,h=MX.h[r];return h[(MX.k-j+240)%120]*(1-f)+h[(MX.k-j-1+240)%120]*f};
let turM=0;
function latidoM(t){
 /* cada tanto suena un efecto, un aviso o habla el productor: así se ve moverse a todas las filas */
 if(MX.g<0&&!MX.sel&&t-MX.ant>5200){MX.ant=t;const k=turM++%3;S.charla=0;if(k===0)dispara("Campana");else if(k===1)S.charla=1;else aviso()}
 else if(S.charla&&!MX.sel&&t-MX.ant>4200)S.charla=0;
 if(MX.sel&&MX.sel.r!=null&&t-MX.ant>4000){MX.ant=t;if(MX.sel.r===3)dispara("Aplausos");else if(MX.sel.r===5)aviso()}
 const k=MX.k=(MX.k+1)%120,x=S.cx;MX.q[k]=VIVO.quien;MX.h[0][k]=Math.max(...VIVO.v,VIVO.p);MX.h[1][k]=VIVO.cha;MX.h[2][k]=VIVO.mus;MX.h[3][k]=VIVO.efe;MX.h[5][k]=VIVO.win;
 MX.h[4][k]=.9*Math.max(...[0,1,2,3,5].map(r=>x[r][1]?colaM(r,900):0));
 $$(".en i",MX.v).forEach((e,r)=>e.style.setProperty("--l",lim(MX.h[r][k]).toFixed(2)));
 const tono0=TV[VIVO.quien]||MXI[0].c;if(MX.sel&&MX.sel.r===0)MX.v.style.setProperty("--e",tono0);if(MX.t0!==tono0){MX.t0=tono0;$$('[data-r="0"]',MX.v).forEach(e=>e.style.setProperty("--k",tono0))}
 $$(".cr.on",MX.v).forEach(b=>b.style.setProperty("--l",lim(MX.h[+b.dataset.r][k]*1.15).toFixed(2)));
 $$(".en",MX.v).forEach((e,r)=>e.style.setProperty("--l",lim(MX.h[r][k]).toFixed(2)));
 $$(".sa",MX.v).forEach((e,c)=>{let m=0,q=0;x.forEach((f,r)=>{if(!f[c])return;const v=lim(colaM(r,(MX.lar[r*4+c]||0)/VELM*1000));if(v>m){m=v;q=r}});e.style.setProperty("--l",m.toFixed(2));if(m>.08)e.style.setProperty("--k",q?MXI[q].c:tono0)})}
const VELM=560;
/* El camino de un sonido: sale de su tarjeta, entra a Matrix, se abre y llega a cada persona conectada */
function dibujaM(t){if(MX.v.classList.contains("prog")){MX.via=null;return}
 const cv=$("canvas",MX.v),[x,W,H]=lienzo(cv),o=cv.getBoundingClientRect(),caj=b=>{const r=b.getBoundingClientRect();return [r.left-o.left,r.top-o.top,r.width,r.height]};
 const PL=caj($(".pl",MX.v)),E=$$(".en",MX.v).map(caj),A=$$(".sa",MX.v).map(caj),s=MX.sel;if(PL[2]<40)return; /* a mitad de un cambio de tamaño */
 const g=W<520||H<330?5.5:9,xi=PL[0],xo=PL[0]+PL[2],xe=E[0][0]+E[0][2],xa=A[0][0],Y=E.map(b=>b[1]+b[3]/2),Z=A.map(b=>b[1]+b[3]/2),fino=lim((t-tkT)/TIC,0,1)*TIC,N=CEL?26:44;
 x.lineCap="round";x.lineJoin="round";MX.lar=[];
 const traza=(P,n=P.length)=>{x.beginPath();for(let i=0;i<n;i++)i?x.lineTo(...P[i]):x.moveTo(...P[i])},raya=(P,w,c,n)=>{x.lineWidth=w;x.strokeStyle=c;traza(P,n);x.stroke()};
 const curva=(y,z)=>{const P=[],m=(xo-xi)*.5;for(let i=0;i<=N;i++){const u=i/N,q=1-u;P.push([q*q*q*xi+3*q*q*u*(xi+m)+3*q*u*u*(xo-m)+u*u*u*xo,q*q*q*y+3*q*q*u*y+3*q*u*u*z+u*u*u*z])}P.push([xa+2,z]);return P};
 const tronco=y=>[0,.34,.67,1].map(u=>[xe-2+(xi-xe+2)*u,y]);
 const largo=P=>{const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return D};
 /* neón: halo, tubo de color y centro blanco. Va por capas, así donde se abre no se pisan. El color y la fuerza de cada punto son los del sonido que pasó por ahí */
 const neon=T=>{for(const o of T){const D=largo(o.P);o.K=D.map(d=>{const ms=d/VELM*1000+TIC-fino,q=MX.q[(MX.k-Math.round(ms/TIC)+240)%120];return [lim(colaM(o.r,ms)),rgbDe(o.r?MXI[o.r].c:TV[q]||MXI[0].c).join()]});o.m=o.K[o.n>>1][1]}
  for(const o of T)raya(o.P,g+7,"#060812",o.n);
  x.globalCompositeOperation="lighter";for(const o of T)for(const [w,a] of [[5.6,.035],[4.7,.04],[3.9,.05],[3.1,.065],[2.4,.09],[1.8,.14]]){const Q=fila&&o!==T[0]?o.P.slice(3,o.n):o.P.slice(0,o.n);if(Q.length>1)raya(Q,g*w,`rgba(${o.m},${a})`)}x.globalCompositeOperation="source-over";
  const tramos=(o,w,c)=>{for(let i=1;i<o.n;i++){const [v,k]=o.K[i];x.lineWidth=w(v);x.strokeStyle=c(v,k);x.beginPath();x.moveTo(...o.P[i-1]);x.lineTo(...o.P[i]);x.stroke()}};
  for(const o of T)tramos(o,v=>g*(1+.45*v),(v,k)=>`rgb(${k})`);
  x.lineCap="butt";for(const o of T)tramos(o,v=>g*(.24+.2*v),v=>`rgba(255,255,255,${.45+.5*v})`);
  x.lineCap="round"; /* la luz que corre hacia quien escucha */
  x.setLineDash([g*1.6,g*7]);x.lineDashOffset=-t*.2;for(const o of T)raya(o.P,g*.72,"#fff",o.n);x.setLineDash([])};
 /* entradas y salidas de Matrix, apagadas */
 for(const y of Y){raya([[xe,y],[xi+9,y]],g+3,"#060812");raya([[xe,y],[xi+9,y]],g-1,"#4a5579")}
 for(const z of Z){raya([[xo-9,z],[xa,z]],g+3,"#060812");raya([[xo-9,z],[xa,z]],g-1,"#4a5579")}
 const fila=s&&s.r!=null,CX=(r,c)=>!!S.cx[r][c];
 /* lo que está cortado: el camino que le falta, en puntitos */
 if(fila&&s.c==null)for(let c=0;c<4;c++)if(!CX(s.r,c)){x.setLineDash([.1,g*1.5]);raya(curva(Y[s.r],Z[c]).slice(1,-3),g*.42,"#7d89b3");x.setLineDash([])}
 const van=[];for(let c=0;c<4;c++)for(let r=0;r<6;r++)if(CX(r,c)&&(!s||(s.r==null||s.r===r)&&(s.c==null||s.c===c)))van.push([r,c]);
 const T=[];let llega=0;
 for(const [r,c] of van){const J=van.filter(v=>v[1]===c),k=J.findIndex(v=>v[0]===r),P=[...tronco(Y[r]).slice(0,3),...curva(Y[r],Z[c]+(fila?0:(k-(J.length-1)/2)*g*1.7))];MX.lar[r*4+c]=largo(P).at(-1);
  let n=P.length;if(MX.via&&MX.via.r===r&&MX.via.c===c){const p=(t-MX.via.t)/560;if(p<1)n=Math.max(2,Math.ceil(p*p*(3-2*p)*P.length));else llega=1}
  T.push({r,P,n})}
 if(fila&&!T.length){const P=tronco(Y[s.r]);T.push({r:s.r,P,n:P.length})}
 neon(T);
 for(const o of T)if(o.n<o.P.length){x.fillStyle="#fff";x.shadowColor="#fff";x.shadowBlur=18;x.beginPath();x.arc(...o.P[o.n-1],g*1.1,0,7);x.fill();x.shadowBlur=0}
 if(llega){const {r,c}=MX.via,b=$$(".sa",MX.v)[c];MX.via=null;b.style.setProperty("--p",r?MXI[r].c:TV[VIVO.quien]||MXI[0].c);b.classList.remove("pam");b.offsetWidth;b.classList.add("pam")}
 /* OBS: lo que recibe el público vuelve a entrar. Se muestra solo cuando se habla de OBS */
 MX.vu=lim((MX.vu||0)+(fila&&s.r===4?.08:-.08));
 if(MX.vu>0){const de=Math.min(W-3,A[1][0]+A[1][2]+7),iz=Math.max(3,E[4][0]-7),ab=Math.min(H-3,PL[1]+PL[3]+7),p=[[de-6,Z[1]],[de,Z[1]],[de,ab],[iz,ab],[iz,Y[4]],[E[4][0]-1,Y[4]]];x.globalAlpha=MX.vu;x.strokeStyle="#fff";x.lineWidth=3.4;x.setLineDash([.1,9]);x.lineDashOffset=-t*.05;x.beginPath();x.moveTo(...p[0]);for(let i=1;i<5;i++)x.arcTo(...p[i],...p[i+1],i===1||i===4?4:8);x.lineTo(...p[5]);x.stroke();x.setLineDash([]);x.globalAlpha=1}}
return {MX,pasoM,entra:entraM}})();
