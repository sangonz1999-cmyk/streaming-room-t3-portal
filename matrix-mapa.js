/* ============ EL MAPA: QUIÉN ESCUCHA QUÉ ============
   Es para orientarse, no otro programa. Todo lo que muestra se lee de la grilla (on): si cambia una conexión, cambia el mapa.
   De un lado se elige y del otro se ve a quién le llega. Desde ahí se entra a Matrix a probar: la grilla queda suelta y una franja abajo cuenta qué cambió con cada toque.
   También guarda los cambios, para poder deshacerlos. */
const MAPA=(()=>{
const M=document.createElement("div");M.id="mapa";M.setAttribute("role","dialog");M.setAttribute("aria-label","Quién escucha qué");$("#cuer").append(M);
const IC={voz:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',mus:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',obs:'<rect x="3" y="5" width="18" height="13" rx="2"/><path d="M10 9l5 2.5-5 2.5zM8 21h8"/>',win:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',efe:'<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',aur:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.500"/><rect x="17" y="14" width="4" height="7" rx="1.500"/>',tele:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/>'},svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]||IC.efe}</svg>`;
/* quién recibe en cada salida: [nombre en la frase, si son varios] */
const SUJ={"Auriculares de los conductores":["Los conductores",1],"Auriculares del productor":["El productor"],"Auriculares por MME":["El productor"],"Auriculares del sonidista":["El sonidista"],"Parlantes USB":["Los parlantes",1],"La tele":["La tele"],"Lo que recibe OBS":["OBS"]},ESC=n=>/^Auri/.test(n);
let modo="s",es=null,eo=null;
const nomS=s=>s.loc?s.as[0]?"Voz del sonidista":"Voces de los conductores":ENT[s.i].nom==="OBS"?"Sonido de OBS":ENT[s.i].nom,nomL=o=>SAL[o].nom==="Lo que recibe OBS"?"OBS":SAL[o].nom;
const sonidos=()=>ORD(ENT).flatMap(e=>{const i=ENT.indexOf(e);return VIA.partes(i).map(as=>({i,as,loc:e.s==="loc",k:i+"-"+as[0]}))});
/* la salida por MME repite los auriculares del productor: aparece solo si está en uso */
const lugares=()=>ORD(SAL).map(s=>SAL.indexOf(s)).filter(o=>LLEGA[SAL[o].nom]&&(SAL[o].nom!=="Auriculares por MME"||conectadas(o).length));
/* 0 no le llega · 1 de un solo lado · 2 le llega */
const lados=(s,o)=>new Set(VIA.prendidos(s.i,s.as,o).map(q=>q.dataset.c-SAL[o].p)).size;
const anda=(s,o)=>viva(ENT[s.i])&&sale(SAL[o]);
/* lo que está apagado pero llega igual, porque ya viene mezclado en el sonido de OBS. La música suena en OBS sin pasar por Matrix */
const enOBS=s=>{const x=ENT[s.i].s;return x==="mus"||(x==="loc"||x==="efe")&&lados(s,SI.vaio1)>0&&anda(s,SI.vaio1)};
const porOBS=(s,o)=>!lados(s,o)&&enOBS(s)&&(SAL[o].nom==="Lo que recibe OBS"?2:cruza(EI.vaio2,o)&&anda({i:EI.vaio2},o)?1:0);
const tecS=s=>ENT[s.i].d+(s.loc?", fila "+(s.as[0]+1):""),kS=s=>tono(s.i,s.as[0]);
function dibuja(){if(!M.classList.contains("on"))return;const S=sonidos(),L=lugares();es=S.find(s=>s.k===es?.k)||S.find(s=>ENT[s.i].s==="mus")||S[0];if(!L.includes(eo))eo=L.find(o=>SAL[o].id==="a128")??L[0];
 const icS=s=>svg(s.loc?"voz":ENT[s.i].s),icL=o=>svg(ESC(SAL[o].nom)?"aur":SAL[o].nom==="La tele"?"tele":SAL[o].nom==="Lo que recibe OBS"?"obs":"efe"),cS=s=>`<span><b>${nomS(s)}</b><small>${tecS(s)}</small></span>`,cL=o=>`<span><b>${nomL(o)}</b><small>${SAL[o].d}</small></span>`;
 const est=(s,o)=>{const l=lados(s,o),a=anda(s,o);const x=porOBS(s,o);return[l&&a?" si":x?" ob":"",!l?"Desconectado":!a?"Hay algo apagado":l<2?"De un solo lado":"Conectado",x?x===2?"La música ya suena en OBS":"Igual le llega, por OBS":""]};
 const izq=modo==="s"?S.map(s=>`<button class="ca el" data-s="${s.k}" aria-pressed="${s.k===es.k}" style="--k:${kS(s)}">${icS(s)}${cS(s)}</button>`):L.map(o=>`<button class="ca el" data-o="${o}" aria-pressed="${o===eo}" style="--k:#8fa3ff">${icL(o)}${cL(o)}</button>`);
 const fila=(s,o)=>{const [si,t,mas]=est(s,o);return`<button class="ca de${si}" data-ir="${s.k}|${o}" style="--k:${kS(s)}">${modo==="s"?icL(o)+cL(o):icS(s)+cS(s)}<em>${t}${mas?`<i>${mas}</i>`:""}</em></button>`};
 const der=modo==="s"?L.map(o=>fila(es,o)):S.map(s=>fila(s,eo)),y=M.scrollTop;
 M.innerHTML=`<div class="in"><header><h2>¿Quién escucha qué?</h2><p>Así está conectado Matrix ahora. Entrá, cambiá algo y volvé a mirar.</p><div class="mo" role="group" aria-label="Por dónde empezar"><button data-w="s" aria-pressed="${modo==="s"}">Por sonido</button><button data-w="o" aria-pressed="${modo==="o"}">Por lugar</button></div></header>
 <div class="dos"><section><h4>${modo==="s"?"Elegí un sonido":"Elegí un lugar"}</h4><div class="li">${izq.join("")}</div></section><section><h4>${modo==="s"?"A quién le llega":"Qué sonidos le llegan"}</h4><div class="li">${der.join("")}</div></section></div>
 <footer>${foto()!==INI?'<button data-f="ini">Dejar todo como al principio</button>':""}<button data-f="todo" class="exl">Explorar en Matrix</button></footer></div>`;M.scrollTop=y}
/* ---- explorar en la grilla ----
   La grilla no se bloquea. La franja de abajo es el mapa en chico: muestra a dónde va el sonido y cambia con cada toque. */
const X=document.createElement("div");X.id="exp";X.setAttribute("role","region");X.setAttribute("aria-label","Lo que estás probando");$("#cuer").after(X);
let ex=null,dice1="";
/* si se entra por sonido, arranca en el primer lugar conectado */
const eoS=()=>modo==="o"?eo:lugares().find(o=>lados(es,o))??lugares()[0];
/* cuando alguien se escucha a sí mismo */
const propio=(s,x)=>s.loc&&!s.as[0]&&x.id==="a128"?"sus propias voces":x.id!=="vbanO"?"":s.loc&&s.as[0]?"su propia voz":ENT[s.i].s==="efe"?"sus propios efectos":"";
const frase=(s,o)=>{const e=ENT[s.i],x=SAL[o],q=propio(s,x)||VIA.que1(s),[su,va]=SUJ[x.nom],oye=ESC(x.nom),obs=x.nom==="Lo que recibe OBS",v=(a,b)=>va?b:a,po=porOBS(s,o),l=lados(s,o);
 if(l&&!anda(s,o))return"<b>Está conectado, pero no suena.</b> Uno de los dos casilleros está apagado o en rojo.";
 if(l===1){const f=[0,1].find(b=>!s.as.some(a=>on[e.p+a][x.p+b]));return`<b>De un solo lado.</b> Falta prender la columna ${"ID"[f]}, la del lado ${f?"derecho":"izquierdo"}.`}
 if(l===2){const n=VIA.prendidos(s.i,s.as,o).length;
  if(e.s==="obs"&&obs)return"<b>Conectado.</b> OBS recibe su propio sonido y se hace un eco. Conviene cortarlo.";
  if(e.s==="obs"&&x.id==="a128")return"<b>Conectado.</b> Los conductores escuchan su propia voz de vuelta, con eco.";
  return`<b>Conectado.</b> ${su} ${oye?v("escucha","escuchan"):v("recibe","reciben")} ${q}.${n<s.as.length*2?" Pasa por los cuadritos que están prendidos.":""}`}
 return`<b>Desconectado.</b> ${po===2?"No hace falta conectarlo, porque la música ya suena en OBS.":po?`Igual ${su.toLowerCase()} ${v("escucha","escuchan")} ${q}, porque ${/^(los|las|sus) /.test(q)?"vienen":"viene"} dentro del sonido de OBS.`:`${su} no ${oye?v("escucha","escuchan"):v("recibe","reciben")} ${q}.`}`};
const marcaC=()=>{document.querySelectorAll(".aqui").forEach(e=>e.classList.remove("aqui"));if(!ex)return;const f=[0,1].flatMap(b=>ex.s.as.map(a=>[ENT[ex.s.i].p+a,SAL[ex.o].p+b]));CEL.forEach(t=>{if(f.some(([r,c])=>+t.dataset.r===r&&+t.dataset.c===c))t.classList.add("aqui")})};
function franja(){X.classList.toggle("on",!!ex);document.body.classList.toggle("ex",!!ex);if(!ex)return;const {s,o}=ex,L=lugares(),l=lados(s,o),son=AU&&AU.on;X.style.setProperty("--k",kS(s));const sc=X.querySelector(".chs")?.scrollLeft||0;
 X.innerHTML=`<div class="so"><b>${nomS(s)}</b><small>${tecS(s)}</small></div><div class="chs" role="group" aria-label="A dónde va">${L.map(p=>`<button data-l="${p}" class="c${lados(s,p)}" aria-pressed="${p===o}" title="${nomL(p)}, ${SAL[p].d}"><i></i>${corto(nomL(p))}</button>`).join("")}</div><p class="di" aria-live="polite">${dice1||frase(s,o)}</p>
 <div class="ac"><button data-x="con" class="go">${l===2?"Cortar":"Conectar"}</button><button data-x="oir">${son?"Silenciar":"Escuchar"}</button><button data-x="des"${HIS.length?"":" disabled"}>Deshacer</button><button data-x="ini"${foto()!==INI?"":" disabled"}>Reiniciar</button><button data-x="map">Volver al mapa</button></div>`;X.querySelector(".chs").scrollLeft=sc;marcaC()}
/* lleva al cuadrito: se acerca, lo muestra y deja la grilla suelta */
function explora(s,o){es=s;eo=o;const nue=!ex;ex={s,o};dice1="";if(AU&&AU.on)escucha(SAL[o].id);suena1(s);M.classList.remove("on");marcaB();GLO.cierra();if(!$("#gridwin").classList.contains("on"))$("#gridwin").classList.add("on");sel=[ENT[s.i].p+s.as[0],SAL[o].p];franja();if(nue)acomoda();pintaG();ubicaC(s.i);
 X.querySelector('[aria-pressed="true"]')?.scrollIntoView({block:"nearest",inline:"nearest"});VIA.acerca({i:s.i,as:s.as,o,no:!lados(s,o)})}
/* que se oiga enseguida el sonido elegido. De la voz del sonidista no hay grabación */
const suena1=s=>{if(!AU||!AU.on)return;if(s.loc&&s.as[0]){dice1=frase(s,ex.o)+" En este ejemplo su voz no está grabada."}else resalta(ENT[s.i].s)};
/* en la otra ventana se marca el casillero por donde entra ese sonido */
const ubicaC=i=>{marca(ENT[i].id);const w=$("#pa"),c=$(`#dev .sl[data-d="${ENT[i].id}"]`);if(!c)return;const a=c.getBoundingClientRect(),b=w.getBoundingClientRect();if(a.top<b.top||a.bottom>b.bottom)w.scrollBy({top:(a.top+a.bottom-b.top-b.bottom)/2,behavior:"smooth"})};
/* se tocó un cuadrito de la grilla: la franja pasa a ese sonido y cuenta qué cambió */
function toco(r,c,i,o){if(!ex)return false;const a=r-ENT[i].p,b=c-SAL[o].p;dice1="";
 if(a>1||b>1)dice1="<b>Ese es otro canal.</b> En la sala se usan los dos primeros, que son los lados izquierdo y derecho.";
 else if(!SUJ[SAL[o].nom])dice1=`<b>${SAL[o].d} no se usa en la sala.</b> Es una salida libre.`;
 else{ex={s:sonidos().find(s=>s.i===i&&s.as.includes(a)),o};es=ex.s;eo=o;if(AU&&AU.on)escucha(SAL[o].id);ubicaC(i)}
 franja();return true}
function sale1(){if(!ex)return;ex=null;dice1="";marca(null);marcaC();franja();VIA.suelta();acomoda()}
X.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const {s,o}=ex,k=b.dataset.x;GLO.cierra();
 if(b.dataset.l){explora(s,+b.dataset.l);return}
 if(k==="con"){const v=lados(s,o)===2?0:1;for(const a of s.as)for(const q of[0,1])on[ENT[s.i].p+a][SAL[o].p+q]=v;dice1="";pinta();if(v)oirCruce(s.i,o);golpea()}
 else if(k==="oir"){if(AU&&AU.on)calla();else{escucha(SAL[o].id);prende().then(()=>{suena1(s);if(ex)franja()})}setTimeout(franja,60)}
 else if(k==="des")deshace();else if(k==="ini")inicio();else abre_()});
const golpea=()=>document.querySelectorAll(".aqui").forEach(e=>e.animate([{scale:1},{scale:1.16},{scale:1}],{duration:420,easing:"ease-out"}));
/* ---- deshacer ---- */
let HIS=[],ULT=foto(),INI=ULT,solo=0;const H=document.documentElement;
const boton=()=>{$('#pvp [data-v="des"]').hidden=!HIS.length},p0=pinta;
pinta=function(){p0();if(TV.on||document.querySelector("#pvr.on")||solo)return;const f=foto();if(H.classList.contains("enreto")){HIS=[];ULT=f}else if(f!==ULT){HIS.push(ULT);if(HIS.length>40)HIS.shift();ULT=f}boton();dibuja();if(ex)franja()};
function deshace(){if(!HIS.length||TV.on)return;if(VIA.on)VIA.cierra(1);GLO.cierra();solo=1;ULT=HIS.pop();repone(ULT);solo=0;boton();dibuja();if(ex){dice1="<b>Listo.</b> Volvió a como estaba.";franja();golpea()}else que("<b>Listo.</b> Volvió a como estaba.")}
function inicio(){solo=1;repone(INI);solo=0;HIS.push(ULT);ULT=foto();boton();dibuja();if(ex){dice1="<b>Listo.</b> Todo quedó como al principio.";franja()}}
/* ---- abrir y cerrar ---- */
const marcaB=()=>{const m=M.classList.contains("on");$('#pvp [data-v="map"]').setAttribute("aria-pressed",m);$('#pvp [data-v="mat"]').setAttribute("aria-pressed",!m)};
function abre_(){if(TV.on)return;sale1();if(VIA.on)VIA.cierra(1);GLO.cierra();vePan("");M.classList.add("on");dibuja();marcaB()}
function cierra(){M.classList.remove("on");marcaB()}
/* en Matrix, sin nada elegido, es el programa como siempre */
M.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const d=b.dataset;if(d.w){modo=d.w;dibuja()}else if(d.s){es={k:d.s};dibuja()}else if(d.o){eo=+d.o;dibuja()}else if(d.f==="todo")explora(es,eoS());else if(d.f==="ini")inicio();else if(d.ir){const [k,o]=d.ir.split("|");explora(sonidos().find(s=>s.k===k),+o)}
 if(d.w||d.s||d.o){M.querySelector(d.w?`[data-w="${d.w}"]`:d.s?`[data-s="${d.s}"]`:`[data-o="${d.o}"]`)?.focus({preventScroll:true});M.querySelectorAll(".de").forEach((c,n)=>c.animate([{opacity:.2,transform:"translateX(-10px)"},{}],{duration:240,delay:n*35,fill:"backwards",easing:"ease-out"}))}});
addEventListener("keydown",e=>{if(e.target.closest("input"))return;if(e.key==="Escape")cierra();if(e.ctrlKey&&e.key.toLowerCase()==="z"){e.preventDefault();deshace()}});
/* al terminar el recorrido de la primera vez o un tutorial, se queda en Matrix */
new MutationObserver(()=>{if(H.classList.contains("tour")||H.classList.contains("enreto")){cierra();sale1()}}).observe(H,{attributes:true,attributeFilter:["class"]});
document.addEventListener("click",()=>{if(document.querySelector("#pvr.on")){cierra();sale1()}});
if(!location.hash)abre_();else marcaB();
return{abre:abre_,cierra,deshace,toco,get on(){return M.classList.contains("on")}}})();
