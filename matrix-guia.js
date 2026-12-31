/* ============ LA GUÍA DE MATRIX ============
   No imita el programa: enseña la idea, de a una cosa por pantalla. Conocer (leer), Entender (hacerlo una vez), Probar (hacerlo solo)
   y En Matrix: los mismos ejemplos, pero en el programa de verdad, con la luz marcando dónde mirar.
   Nada es obligatorio: se puede saltar de parte o ir al programa completo cuando se quiera. */
const GUIA=(()=>{
const IC={voz:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',mus:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',si:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>',efe:'<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>',aur:'<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="7" rx="1.500"/><rect x="17" y="14" width="4" height="7" rx="1.500"/>',ojo:'<path d="M2 12s3.600-7 10-7 10 7 10 7-3.600 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',man:'<path d="M7 13V5.500a1.700 1.700 0 0 1 3.400 0V11a1.700 1.700 0 0 1 3.400-.300 1.700 1.700 0 0 1 3.300.900 1.700 1.700 0 0 1 3 1V15a6.500 6.500 0 0 1-6.500 6.500h-1.200c-2.300 0-3.900-.800-5.100-2l-3-3.200a1.700 1.700 0 0 1 2.500-2.300z"/>',ob:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.500"/>',avi:'<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/>',cam:'<rect x="2.500" y="6" width="13" height="12" rx="2.500"/><path d="M15.500 11l6-3.500v9l-6-3.500"/>',pub:'<path d="M4 5h16v11H9l-5 4z"/>',est:'<path d="M12 3l2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z"/>',tele:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8"/>'},
 svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
/* n: nombre · t: nombre en el programa · f y s: cómo se dice en una frase */
/* en la computadora muestra un mouse y en el celular, un dedo. La punta queda justo donde hay que tocar */
const DEDO=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover:hover)").matches,
 MANO=`<span class="mou${DEDO?" de":""}" aria-hidden="true"><i></i><svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg></span>`;
const E={con:{n:"Conductores",t:"ASIO128",k:"#ffd23f",i:"voz",f:"a los conductores",r:"las voces",d:"de los conductores"},mus:{n:"Música",t:"VAIO1",k:"#6d95ff",i:"mus",f:"la música",r:"la música",d:"de la música"},efe:{n:"Efectos",t:"VBAN1",k:"#ff9d3c",i:"efe",f:"los efectos",r:"los efectos",d:"de los efectos"},pro:{n:"Productor",t:"WIN1.IN",k:"#2ee6bd",i:"voz",f:"al productor",r:"la voz del productor",d:"del productor"},obs:{n:"OBS",t:"VAIO2",k:"#e8edff",i:"ob",d:"de OBS"},win:{n:"Avisos",t:"VAIO3",k:"#9be15d",i:"avi",d:"de los avisos de Windows"},cam:{n:"Cámara",t:"WIN.IN",k:"#ff86cf",i:"cam",d:"del micrófono de la cámara"}},
 S={con:{n:"Conductores",t:"ASIO128",i:"aur",s:"Los conductores",d:"de los conductores",v:1},pro:{n:"Productor",t:"WIN2.OUT",i:"aur",s:"El productor",d:"del productor"},son:{n:"Sonidista",t:"VBAN1",i:"aur",s:"El sonidista",d:"del sonidista"},tel:{n:"La tele",t:"WIN1.OUT",i:"tele",s:"La tele",d:"de la tele"},viv:{n:"El vivo",t:"VAIO1",i:"ob",d:"del vivo"}};
const PARTES=["Conocer","Entender","Probar","En Matrix"];
/* las pantallas, en orden. p: parte · h: título · x: texto · d: dibujo
   ag: hay que agregar un equipo · fi, co, hay, pide: la grilla, lo que ya está unido y lo que se pide */
const CL=DEDO?"toque":"clic";
/* tt: lo que va diciendo la animación · va: qué decir cuando todavía falta · ok: al terminar · no: por qué no iba lo que se tocó. Lo lleva solo la primera grilla con errores, después es a prueba y error */
const PAN=[
 {p:0,h:"Matrix reparte el sonido",x:"",d:"flu",tt:["La música entra a Matrix. Todo lo que suena se llama entrada.","Matrix la recibe y la manda a donde vos elijas.","Una sola entrada puede salir por varios lugares a la vez. Cada uno se llama salida."]},
 {p:0,h:"Elegí quién escucha cada sonido",x:`Tocá un sonido y después a quién le llega. Donde hay una línea, se escucha.`,d:"ele",hay:["con-pro","con-son","mus-con","efe-con","efe-son"]},
 {p:0,h:"Las conexiones se hacen en una grilla",x:"",d:"cru",tt:["Cada fila es un sonido. Esta es la música.","Cada columna es alguien que escucha. Estos son los conductores.","El cuadro donde se cruzan es el que los une.",`Con un ${CL}, los conductores ya escuchan la música.`]},
 {p:1,h:"Agregá un micrófono",x:"Primero hay que decirle a Matrix qué va a sonar. Tocá el + y elegí el micrófono del productor.",ag:"e"},
 {p:1,h:"Agregá unos auriculares",x:"El micrófono ya está. Ahora falta dónde se escucha. Tocá el + y elegí los auriculares de los conductores.",ag:"s"},
 {p:1,h:"Ahora conectalos",x:"Los conductores y el sonidista tienen que escuchar al productor. Tocá los dos cuadros.",fi:["pro"],co:["con","son"],hay:[],pide:{"pro-con":1,"pro-son":1},va:{"pro-con":"Los conductores ya escuchan al productor. Falta el sonidista.","pro-son":"El sonidista ya escucha al productor. Faltan los conductores."},ok:"Ya lo escuchan los dos. Lo que tiene el mismo color está conectado.",man:1},
 {p:2,h:"Que la música la escuche solo el productor",x:"Buscá la fila de la música y la columna del productor. Tocá el cuadro donde se cruzan.",fi:["pro","mus"],co:["con","son","pro"],hay:["pro-con","pro-son"],pide:{"mus-pro":1},ok:"El productor ya escucha la música. Los demás no, porque sus cuadros siguen apagados.",no:"La música tiene que llegar solo al productor."},
 {p:2,h:"Al productor le molestan los efectos",x:"Para sacar un sonido se toca el cuadro encendido. Apagá solo el que une los efectos con el productor.",fi:["pro","mus","efe"],co:["con","son","pro"],hay:["pro-con","pro-son","mus-pro","efe-con","efe-son","efe-pro"],pide:{"efe-pro":0},ok:"El productor ya no escucha los efectos. Los demás sí, porque sus cuadros siguen encendidos."},
 {p:2,h:"En la tele va solo la música",x:"En la columna de la tele, apagá el cuadro de las voces y encendé el de la música.",fi:["con","mus","efe"],co:["con","son","pro","tel"],hay:["con-pro","con-son","con-tel","efe-con","efe-son"],pide:{"con-tel":0,"mus-tel":1},va:{"con-tel":"Las voces ya no llegan a la tele. Falta ponerle la música.","mus-tel":"La música ya llega a la tele. Falta sacarle las voces."},ok:"En la tele ya suena solo la música."},
 {p:3,h:"Muy bien, ya sabés lo básico",x:"Ahora vas a hacer lo mismo en el programa de verdad.",d:"rea"}];
const G=document.createElement("section");G.id="guia";G.setAttribute("aria-label","Guía de Matrix");document.body.append(G);
let espera=false,ayuda=false,fa=0,previo="",n=0,n0=0,on=new Set(),hecho=false,rel=[];
const lee=()=>{try{return localStorage["mx-guia"]}catch(e){}},anota=v=>{try{localStorage["mx-guia"]=v}catch(e){}};
const icono=(o,k)=>`<span class="ic" style="--k:${o.k||"#dfe3ff"}">${svg(o.i)}</span><b>${o.n}</b>${k?`<small>${o.t}</small>`:""}`;
/* ---- dibujos ---- */
/* entradas a la izquierda, salidas a la derecha y las líneas que pasan por Matrix */
const reparto=v=>`<div class="mz"><h3>Entradas</h3><h3>Salidas</h3><div class="caj"><img src="img/matrix-logo3.webp" alt="Matrix" width="190" height="41"></div>${["con","mus","efe"].map((k,j)=>`<button class="ez en" data-e="${k}" style="--j:${j};--u:${E[k].k}"${v?"":" disabled"}>${icono(E[k])}</button>`).join("")}${["con","pro","son"].map((k,j)=>`<button class="ez sa" data-s="${k}" style="--j:${j}"${v?"":" disabled"}>${icono(S[k])}</button>`).join("")}<svg class="cbs" aria-hidden="true"></svg></div>`;
/* lo que está unido ahora. sel: el sonido que se está mirando · nu: la salida que se acaba de unir, o "e" si se cambió de sonido */
let sel="mus",tocado=false,cab=[];
const tira=l=>{cab=l;const Z=$g(".mz");if(Z)CABLES(Z,l,para_())},para_=()=>innerWidth<=640&&innerHeight>innerWidth,ent_=k=>$g(`.en[data-e="${k}"]`),sal_=k=>$g(`.sa[data-s="${k}"]`),
 /* en el celular parado todo va de arriba hacia abajo: entradas, Matrix y salidas */
 desde=k=>ent_(k),hasta=k=>para_()?sal_(k):sal_(k).querySelector(".ic");
function une(nu){const k=E[sel].k,ce=$g(".caj");ce.style.setProperty("--k",k);ce.classList.add("pasa");
 tira([{a:desde(sel),b:ce,k,c:nu==="e"?"nu":"on"},...["con","pro","son"].map(s=>({a:ce,b:hasta(s),k,c:!on.has(sel+"-"+s)?"op":nu===s||nu==="e"?"nu":"on"}))]);
 $t(".en").forEach(b=>{const m=b.dataset.e===sel;b.classList.toggle("vv",m);b.setAttribute("aria-pressed",m)});$t(".sa").forEach(b=>{const o=on.has(sel+"-"+b.dataset.s);b.classList.toggle("vv",o);b.style.setProperty("--u",k);b.setAttribute("aria-pressed",o)})}
/* si cambia el tamaño, las líneas se acomodan */
const mide=new ResizeObserver(()=>{if($g(".mz"))PAN[n].d==="ele"?une():tira(cab)});
const grilla=(fi,co,toca)=>`<div class="tab" style="--n:${co.length}"><div></div>${co.map(c=>`<div class="col" data-c="${c}"><span class="ba"></span>${icono(S[c],1)}</div>`).join("")}${fi.map(f=>`<div class="fil" data-f="${f}">${icono(E[f],1)}</div>${co.map(c=>{const o=on.has(f+"-"+c);return`<button class="cu${o?" on":""}" data-f="${f}" data-c="${c}" style="--k:${E[f].k}" aria-pressed="${o}" aria-label="${E[f].n} con ${S[c].n}"${toca?"":" disabled"}></button>`}).join("")}`).join("")}<svg class="li0" aria-hidden="true"></svg></div>`;
const LIS={e:["Micrófono del productor","Micrófono de la cámara"],s:["Auriculares de los conductores","Parlantes USB"]};
/* un lugar de Matrix: vacío muestra un +, ocupado muestra el equipo */
const lugar=(q,l,m)=>{const o=q==="e"?E.pro:S.con;return`<div class="lu ${q}"><h3>${q==="e"?"Entrada":"Salida"}</h3><button class="hu${l?" ll":""}${m&&!l?" vac":""}" ${m&&!l?"":"disabled"} style="--k:${E.pro.k}">${l?`${svg(o.i)}<b>${LIS[q][0]}</b><small>${o.t}</small>`:`<u>+</u><b>Vacío</b>`}</button>${m&&!l?`<div class="lis" hidden>${LIS[q].map((t,j)=>`<button data-j="${j}">${t}</button>`).join("")}</div>`:""}</div>`};
const agrega=p=>{const e=p.ag==="s"||hecho,s=p.ag==="s"&&hecho;return`<div class="rep ag">${lugar("e",e,p.ag==="e")}<i class="fl${e?" pasa":""}" style="--k:${E.pro.k}"></i><div class="ce1"><img src="img/matrix-logo3.webp" alt="Matrix"></div><i class="fl"></i>${lugar("s",s,p.ag==="s")}</div>`};
const dibujo=()=>{const p=PAN[n];return p.d==="ele"?reparto(1): p.d==="cru"?grilla(["mus"],["con","pro"]):p.d?reparto():p.ag?agrega(p):grilla(p.fi,p.co,1)};
/* pantallas con el mismo dibujo no se corren de costado: cambia solo lo que hay que mirar */
const clase=p=>p.d==="ele"||p.d==="flu"?"r":p.ag?"a":p.d||"g"+p.fi+p.co;
/* ---- una pantalla ---- */
const $g=q=>G.querySelector(q),$t=q=>[...G.querySelectorAll(q)];
function pone_(m,mueve){rel.forEach(clearTimeout);rel=[];n=Math.max(0,Math.min(PAN.length-1,m));const p=PAN[n];on=new Set(p.d==="cru"?[]:p.hay||[]);const antes=mueve?clase(PAN[n0]):"";n0=n;hecho=!!p.d;ayuda=false;espera=false;fa=0;previo="";G.classList.toggle("fin",p.d==="rea");if(lee()!=="fin")anota(n);
 const de=PAN.filter(x=>x.p===p.p),j=de.indexOf(p);
 G.innerHTML=`<header><button data-a="vol" aria-label="Volver">‹ <span>Volver</span></button><nav aria-label="Partes de la guía">${PARTES.map((t,k)=>`<button data-p="${k}"${k===p.p?' aria-current="step"':""}><i>${k+1}</i>${t}</button>`).join("")}</nav><button data-a="pro" class="pro">Programa<span> completo</span></button></header>
 <main><div class="tx"><h2 tabindex="-1">${p.h}</h2><p${p.x?' aria-live="polite"':""}>${p.x}</p></div>${p.pide&&p.p===2?`<div class="pes">${Object.keys(p.pide).map(pedido).join("")}</div>`:""}${p.d==="rea"?"":`<div class="es0">${dibujo()}</div>`}<footer>${n?'<button data-a="ant">Atrás</button>':""}${p.pide?'<button data-a="ayu">Ayuda</button>':""}${p.d==="rea"?'<button class="go" data-a="rea">Entrar a Matrix</button>':p.ag?"":'<button class="go" data-a="sig"></button>'}</footer>${j>=0?`<div class="pt" aria-label="Paso ${j+1} de ${de.length}">${de.map((_,k)=>`<i${k===j?' class="on"':""}></i>`).join("")}</div>`:""}<button class="pro2" data-a="pro">Ir al programa completo</button></main>`;barras();mide.disconnect();if($g(".mz"))mide.observe($g(".mz"));
 clearTimeout(apt);boton();if(mira())aprieta($g("[data-a=sig]"),()=>{vis.add(n);pone_(n+1,1)});G.scrollTop=0;luego(380,apunta);if(mueve){$t(antes===clase(p)?".tx":".tx,.es0").forEach((e,k)=>e.animate([{opacity:0,transform:`translateX(${28*mueve}px)`},{}],{duration:340,delay:k*70,fill:"backwards",easing:"cubic-bezier(.2,.8,.3,1)"}));$g("h2").focus({preventScroll:true})}
 if(p.d==="cru")muestra();if(p.d==="flu")fluye();if(p.d==="ele"){sel="mus";tocado=false;une()}}
/* las animaciones se miran enteras una vez. Mientras corren, para saltarlas hay que dejar apretado el botón */
const vis=new Set(),HOLD="Mantené apretado para saltar";let apt=0;
const mira=()=>/flu|cru/.test(PAN[n].d||"")&&!vis.has(n),visto=()=>{if(!mira())return;vis.add(n);boton();$g("[data-a=sig]").animate([{scale:1},{scale:1.07},{scale:1}],{duration:500})};
function aprieta(b,f){const no=()=>{clearTimeout(apt);b.classList.remove("ap")},si=()=>{if(!b.classList.contains("ho"))return;no();b.classList.add("ap");apt=setTimeout(()=>{no();f()},900)};
 b.addEventListener("pointerdown",e=>{if(!e.button)si()});for(const v of ["pointerup","pointerleave","pointercancel","blur","keyup"])b.addEventListener(v,no);
 b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat)si()});b.addEventListener("contextmenu",e=>e.preventDefault())}
const boton=()=>{const b=$g("[data-a=sig]");if(!b)return;if(mira()){b.textContent=HOLD;b.className="ho";return}b.classList.remove("ho","ap");b.textContent=hecho?"Seguir":"Saltar";b.hidden=!hecho&&PAN[n].p===1;b.classList.toggle("go",hecho);const a=$g("[data-a=ayu]");if(a)a.hidden=hecho};
const di=t=>{const e=$g(".tx p");if(e.textContent===t)return;e.textContent=t;e.animate([{opacity:.1},{}],{duration:260})};
const luego=(ms,f)=>rel.push(setTimeout(f,ms));
/* la música: entra, pasa por Matrix y sale por los tres lados. Todo lo que recorre se tiñe de su color */
function fluye(){const m=ent_("mus"),O=["con","pro","son"],h=O.map(sal_),ce=$g(".caj"),k=E.mus.k,ini={a:desde("mus"),b:ce,k,c:"nu"};ce.style.setProperty("--k",k);ce.classList.remove("pasa");$t(".ez").forEach(e=>e.classList.remove("vv"));h.forEach(e=>e.style.setProperty("--u",k));tira([]);
 const t=PAN[n].tt;di(t[0]);luego(100,()=>m.classList.add("vv"));luego(900,()=>tira([ini]));
 luego(2300,()=>{ce.classList.add("pasa");di(t[1])});luego(3900,()=>{tira([{...ini,c:"on"},...O.map(s=>({a:ce,b:hasta(s),k,c:"nu"}))]);di(t[2])});
 h.forEach((e,j)=>luego(4350+j*200,()=>e.classList.add("vv")));luego(6300,visto);luego(9600,fluye)}
/* la fila, la columna y el cruce, uno por vez */
function luz(f,c){$t(".fil,.col,.cu").forEach(e=>{const a=!!f&&e.dataset.f===f&&!(c&&e.classList.contains("cu")&&e.dataset.c!==c),b=!!c&&e.dataset.c===c&&!e.dataset.f;e.classList.toggle("lz",a||b)});$g(".tab")?.classList.toggle("fo",!!(f||c))}
/* la línea punteada: sale de la fila, llega al cruce y sube hasta quien escucha. Con k ya está conectado: los puntos se juntan y brilla.
   nu: el que se acaba de conectar · va: se dibuja de a poco */
function linea(l,k,nu,va){const L=$g(".li0");if(!L)return;$t(".uni").forEach(e=>e.classList.remove("uni"));if(!l||!l.length)return L.innerHTML="";const q=x=>$g(x);
 L.innerHTML=l.map(([f,c],j)=>{const A=q(`.fil[data-f="${f}"]`),B=q(`.cu[data-f="${f}"][data-c="${c}"]`),C=q(`.col[data-c="${c}"]`),x=B.offsetLeft+B.offsetWidth/2,y=B.offsetTop+B.offsetHeight/2,a=`M${A.offsetLeft+A.offsetWidth-4} ${y}H${x}`,b=`M${x} ${C.offsetTop+C.offsetHeight-2}V${y}`;
  if(k)[A,C].forEach(e=>{e.classList.add("uni");e.style.setProperty("--u",k)});
  return`${va?`<mask id="gm${j}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="2000" height="2000"><path class="sa" pathLength="1" d="${b}"/><path class="sa" pathLength="1" d="${a}"/></mask>`:""}<g${va?` mask="url(#gm${j})"`:""}><path class="${k?"un":""}${k&&c===nu?" nu":""}" d="${a}${b}"${k?` style="filter:drop-shadow(0 0 3px ${k}) drop-shadow(0 0 5px ${k})"`:""}/></g>`}).join("")}
/* arriba de cada salida, una barrita por cada sonido que le llega. El dibujo toma el color del último que se conectó */
function barras(ul){$t(".col").forEach(c=>{const l=[...on].filter(k=>k.endsWith("-"+c.dataset.c)).map(k=>k.split("-")[0]);c.querySelector(".ba").innerHTML=l.map(f=>`<i style="--k:${E[f].k}"><s></s><s></s><s></s></i>`).join("");c.querySelector(".ic").style.setProperty("--k",l.length?E[ul&&l.includes(ul)?ul:l[l.length-1]].k:"#dfe3ff")})}
/* lo hace primero la mano: pasa por el sonido, va a quien escucha, baja hasta el cruce y toca */
function va(m,q){const e=typeof q==="string"?$g(q):q,r=e.getBoundingClientRect(),o=$g(".es0").getBoundingClientRect();m.style.transform=`translate(${r.left-o.left+r.width*.5}px,${r.top-o.top+r.height*(e.matches(".col")?.72:.5)}px)`;if(m.dataset.nu){delete m.dataset.nu;void m.offsetWidth;m.style.transition=""}}
const mano=()=>{let m=$g(".mou");if(!m){$g(".es0").insertAdjacentHTML("beforeend",MANO);m=$g(".mou");m.dataset.nu=1;m.style.transition="none";m.animate([{opacity:0},{}],{duration:300})}return m};
const toque=m=>{m.classList.remove("ya");void m.offsetWidth;m.classList.add("ya")};
function muestra(){on.clear();const cu=$g(".cu[data-f=mus][data-c=con]");cu.classList.remove("on");linea();barras();const m=mano();m.classList.remove("ya");va(m,".fil[data-f=mus]");
 /* cada movimiento espera a que se lea su frase */
 const t=PAN[n].tt;di(t[0]);
 luego(2000,()=>{va(m,".col[data-c=con]");di(t[1])});
 luego(4500,()=>{va(m,cu);linea([["mus","con"]],0,0,1);di(t[2])});
 luego(6400,()=>{toque(m);cu.classList.add("on");on.add("mus-con");linea([["mus","con"]],E.mus.k,"con");barras();di(t[3])});luego(6900,visto);luego(10500,muestra)}
/* la mano, quieta y tocando en bucle, donde hay que tocar */
function apunta(){const p=PAN[n];if(p.d&&p.d!=="ele")return;let e=null;if(p.d)e=tocado?null:sal_("pro");else if(p.ag&&!hecho)e=$g(".lis:not([hidden]) button")||$g(".hu.vac");else if(p.pide&&(p.man||ayuda)){const k=falta();if(k){const [f,c]=k.split("-");e=$g(`.cu[data-f="${f}"][data-c="${c}"]`)}}
 if(!e)return $g(".mou")?.remove();const m=mano();m.classList.add("bu");va(m,e)}
const falta=()=>Object.keys(PAN[n].pide).find(k=>on.has(k)!==!!PAN[n].pide[k]);
/* lo que se pide, dibujado: quién con quién */
const pedido=k=>{const [f,c]=k.split("-");return`<div class="mi${on.has(k)?" si":""}" data-k="${k}" style="--k:${E[f].k}"><span>${svg(E[f].i)}${E[f].n}</span><i></i><span>${svg(S[c].i)}${S[c].n}</span></div>`};
/* ---- tocar ---- */
const mal_=()=>{const p=PAN[n];for(const k in p.pide)if(on.has(k)!==!!p.pide[k])return k;for(const f of p.fi)for(const c of p.co){const k=f+"-"+c;if(!(k in p.pide)&&on.has(k)!==p.hay.includes(k))return k}return null};
const frase=(f,c,v)=>{const s=S[c],no=v?"":" ya no",n=s.v?"n":"";return f===c?`${s.s}${no} se escucha${n}${s.v?" entre sí":""}.`:c==="tel"?`${s.s}${no} recibe ${E[f].r}.`:`${s.s}${no} escucha${n} ${E[f].f}.`};
const bienk=(k,v)=>k in PAN[n].pide&&!!PAN[n].pide[k]===v;
/* lo que está bien queda con el borde verde. Lo que no iba se pone rojo, dice por qué y vuelve solo a como estaba */
function toca(b){if(espera)return;const p=PAN[n],{f,c}=b.dataset,k=f+"-"+c,v=!on.has(k);
 /* un doble clic, o tocar lo que ya está bien, no es un error: solo late el tilde */
 if(k in p.pide&&!!p.pide[k]===on.has(k)){b.animate([{scale:1},{scale:1.04},{scale:1}],{duration:240});return}
 if(!bienk(k,v))return noiba(b,f,c,v);
 v?on.add(k):on.delete(k);b.classList.toggle("on",v);b.classList.add("si");b.classList.toggle("of",!v);b.setAttribute("aria-pressed",v);luz();barras(f);linea(v?p.co.filter(x=>on.has(f+"-"+x)).map(x=>[f,x]):0,E[f].k,c);$g(`.pes [data-k="${k}"]`)?.classList.toggle("si",v);ayuda=false;previo="";
 if(v)$t(`.col[data-c="${c}"] .ic,.fil[data-f="${f}"] .ic`).forEach(e=>e.animate([{scale:1},{scale:1.25},{scale:1}],{duration:420}));
 hecho=!mal_();boton();di(hecho?p.ok:p.va?.[k]||frase(f,c,v));
 apunta();if(hecho)$g("[data-a=sig]").animate([{scale:1},{scale:1.06},{scale:1}],{duration:500})}
/* se explica un solo error, en la primera grilla. Los demás muestran la cruz y dejan volver a probar. A los diez se enciende dónde era */
function noiba(b,f,c,v){const s=S[c],p=PAN[n],pl=s.v?"n":"",ex=!hecho&&!fa&&!!p.no;espera=true;if(!hecho)fa++;$g(".mou")?.remove();if(!ayuda)luz();b.classList.add("no");
 if(ex){previo=$g(".tx p").textContent;di(v?`Con ese cuadro, ${s.s[0].toLowerCase()+s.s.slice(1)} ${f===c?`se escucharía${pl}${s.v?" entre sí":""}`:c==="tel"?`recibiría ${E[f].r}`:`escucharía${pl} ${E[f].f}`}. ${p.no}`:`Ese cuadro tiene que quedar encendido. ${p.no}`)}else if(previo){di(previo);previo=""}
 luego(ex?1500:650,()=>{espera=false;b.classList.remove("no");if(!hecho&&!ayuda&&fa>=10)muestro("Te muestro dónde era. ");else apunta()})}
function muestro(t=""){const k=mal_();if(!k)return;const [f,c]=k.split("-");luz(f,c);previo="";di(`${t}Es donde se cruzan la fila ${E[f].d} y la columna ${S[c].d}.`);linea([[f,c]]);ayuda=true;fa=1;apunta()}
/* la guía aparece antes que el programa, que termina de cargar por atrás. Si hace falta y todavía no está, se lo espera */
const cuando=(b,f)=>{if(document.readyState!=="loading")return f();b.disabled=true;b.textContent="Cargando…";addEventListener("DOMContentLoaded",()=>setTimeout(f),{once:true})};
G.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.p!=null)pone_(PAN.findIndex(x=>x.p===+d.p),+d.p<PAN[n].p?-1:1);
 else if(d.a==="sig"){if(!mira())pone_(n+1,1)}else if(d.a==="ant")pone_(n-1,-1);else if(d.a==="vol")cuando(b,()=>document.getElementById("volver").click());
 else if(d.a==="pro"){cuando(b,()=>{cierra();if(!lee2()){anota2();setTimeout(()=>PRIMERA.arranca(),350)}})}else if(d.a==="rea")cuando(b,entra)
 else if(d.a==="ayu")muestro()
 else if(b.classList.contains("hu")){const l=b.parentNode.querySelector(".lis");l.hidden=!l.hidden;b.classList.toggle("ab",!l.hidden);apunta()}
 else if(d.j!=null){if(+d.j)return di(PAN[n].ag==="e"?"Ese es el de la cámara. Elegí el del productor.":"Esos son unos parlantes. Elegí los auriculares de los conductores.");if(hecho)return;hecho=true;$g(".mou")?.remove();$g(".es0").innerHTML=dibujo();$g(PAN[n].ag==="e"?".lu.e .hu":".lu.s .hu").animate([{scale:.9},{scale:1.04},{scale:1}],{duration:420});rel.forEach(clearTimeout);rel=[];const v=n;luego(v===3?420:750,()=>n===v&&pone_(n+1,1))}
 else if(d.e){sel=d.e;une("e");di(`${{con:"Las voces de los conductores",mus:"La música",efe:"Los efectos"}[sel]}. Tocá a quién le llega.`)}
 else if(d.s){const k=sel+"-"+d.s,v=!on.has(k);v?on.add(k):on.delete(k);tocado=true;une(v?d.s:0);di(frase(sel,d.s,v));apunta()}
 else if(b.classList.contains("cu"))toca(b)});
const lee2=()=>{try{return localStorage["mx-guia-pro"]}catch(e){return 1}},anota2=()=>{try{localStorage["mx-guia-pro"]=1}catch(e){}};
function abre(m){document.documentElement.classList.add("enguia");G.classList.add("on");pone_(m??0)}
function cierra(){rel.forEach(clearTimeout);rel=[];anota("fin");G.classList.remove("on");document.documentElement.classList.remove("enguia");acomoda()}
addEventListener("keydown",e=>{if(!G.classList.contains("on"))return;if(e.key==="ArrowRight"){if(!mira())pone_(n+1,1)}else if(e.key==="ArrowLeft")pone_(n-1,-1);else return;e.preventDefault();e.stopPropagation()},true);
/* ---- lo mismo, en el programa de verdad ----
   z: qué queda encendido · t: qué se puede tocar · c: fila, columna y si hay que conectar o cortar · g: con todo marcado, porque es la primera vez */
const sl=d=>document.querySelector(`.sl[data-d="${d}"]`),gf=e=>document.querySelector(`.gf[data-i="${EI[e]}"]`),gp=s=>document.querySelector(`.gp[data-o="${SI[s]}"]`),cua=(e,s)=>CEL.filter(q=>+q.dataset.i===EI[e]&&+q.dataset.o===SI[s]&&q.dataset.r-ENT[EI[e]].p<2&&q.dataset.c-SAL[SI[s]].p<2),vent=()=>[document.querySelector("#gridwin")];
const CUR=[
 {h:"Agregá el micrófono del productor",x:"Cada recuadro es un lugar para un equipo. Este está vacío, como el + de recién. Tocalo.",z:()=>[sl("w1in")],t:".sl[data-d=w1in]"},
 {h:"Elegí el micrófono de la lista",x:"El del productor es el primero. En Matrix, esta lista se abre con Ctrl y clic.",z:()=>[document.querySelector("#sel")],t:"#sel button"},
 {h:"El micrófono ya está en la grilla",x:"Lo que agregás en una ventana aparece en la otra. Como el micrófono es una entrada, tiene su propia fila.",z:()=>[sl("w1in"),gf("w1in")],s:1},
 {h:"Conectalo con los conductores",x:"Son cuatro cuadritos en vez de uno, porque el sonido tiene lado izquierdo y lado derecho. Tocá los cuatro.",c:["w1in","a128",1,"pro","con"],g:1,ok:"Los conductores ya escuchan al productor, igual que en la guía."},
 {h:"Que la música la escuche el productor",x:"Se sumaron los dos. La música es la fila VAIO1 y el productor, la columna WIN2.OUT. Tocá los cuatro cuadritos donde se cruzan.",c:["vaio1","w2out",1,"mus","pro"],ok:"El productor ya escucha la música."},
 {h:"Al productor le molestan los efectos",x:"Ahora se sumaron los efectos, que entran por VBAN1. Apagá los cuatro cuadritos donde se cruzan con el productor.",c:["vban1","w2out",0,"efe","pro"],ok:"El productor ya no escucha los efectos. Los conductores sí."},
 {h:"Así queda con toda la sala",x:"Hay más equipos, pero se conectan igual que recién. Tocá cualquiera para saber qué es, o resolvé situaciones en Practicar.",z:()=>[document.querySelector("#cuer")],fin:1}];
/* lo que se está haciendo: los pasos de la guía o los de una situación (matrix-niveles.js). NV: la situación, si es una */
let avT=0,RE=CUR,NV=null,ne=0,ay=0,tocs=new Set(),dem=0,dz=[],dh=null,agar=false,dichoA=false;const vl=x=>typeof x==="function"?x():x;
/* qué es cada fila y cada columna, para explicar un cuadrito que no iba */
const FI={a128:c=>c?"la voz del sonidista":"las voces de los conductores",w1in:()=>"el micrófono del productor",...Object.fromEntries(["w2in","w3in","w4in"].map(k=>[k,()=>"el micrófono de la cámara"])),vaio1:()=>"la música",vaio2:()=>"el sonido de OBS",vaio3:()=>"los avisos de Windows",vban1:()=>"los efectos"},CO={a128:"los conductores",w1out:"la tele",w2out:"el productor",vaio1:"OBS",vbanO:"el sonidista"};
const V=document.createElement("div");V.id="gre";V.innerHTML='<div class="os"></div><div class="vn"></div><svg class="li1" aria-hidden="true"></svg><div class="ma"></div>'+MANO+'<div class="ca0" role="dialog" aria-live="polite"></div><button class="pvsal" data-a="fin">‹ Salir</button>';document.body.append(V);
const osc=V.querySelector(".os"),lin=V.querySelector(".li1"),mar=V.querySelector(".ma"),car=V.querySelector(".ca0"),HT=document.documentElement;
let m=-1,listo=false,esp=0,err=0,dicho=false,ult=null,ent=null,ayu=false,otro=null,rj=0;
const on_=()=>window.onM();
/* cada paso arma la sala como tiene que estar, así se puede ir y volver */
function salaN(k){base();NV.a?.();for(let j=0;j<=k;j++){const p=RE[j];p.a?.();if(j<k)hecho_(p)}GLO.cierra();puente(null);pinta()}
/* va_: cómo tiene que quedar un cuadrito. Con f, cada uno de los cuatro tiene lo suyo: [fila 1 I, fila 1 D, fila 2 I, fila 2 D] */
const va_=(p,q)=>!!(p.f?p.f[(q.dataset.r-ENT[EI[p.c[0]]].p)*2+(q.dataset.c-SAL[SI[p.c[1]]].p)]:p.c[2]);
const hecho_=p=>{if(p.f)cua(p.c[0],p.c[1]).forEach(q=>on_()[q.dataset.r][q.dataset.c]=+va_(p,q));else if(p.w)gain[EI[p.c[0]]][SI[p.c[1]]]=p.w[2];else if(p.c)cruce(EI[p.c[0]],SI[p.c[1]],p.c[2]);p.hace?.()};
/* en el recorrido, Matrix arranca casi vacío. En cada paso está solo lo que hace falta y al final aparece la sala completa */
const VA=[["a128"],["a128"],["a128","w1in"],["a128","w1in"],["a128","w1in","vaio1","w2out"],["a128","w1in","vaio1","w2out","vban1"]];
function sala(k){if(NV)return salaN(k);base();const u=(a,b,v)=>cruce(EI[a],SI[b],v);
 if(k<VA.length)NIVELES.arma(VA[k],[...k>3?[["w1in","a128"]]:[],...k>4?[["vaio1","w2out"],["vban1","a128"],["vban1","w2out"]]:[]]);
 /* de la música se usa solo la entrada */
 if(k<VA.length){SAL[SI.vaio1].a="";armaGrid()}else{pone("w1in",DEVI[0]);armaGrid();u("w1in","a128",1);u("vban1","w2out",0)}
 GLO.cierra();puente(null);pinta()}
/* la sala completa aparece de a poco, equipo por equipo */
function llena(){const x=(e,d)=>e.animate([{opacity:0,scale:.6},{opacity:1,scale:1}],{duration:380,delay:d,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"});
 document.querySelectorAll("#dev .sl.on").forEach((e,j)=>x(e,j*90));document.querySelectorAll(".gf").forEach((e,j)=>x(e,j*90));document.querySelectorAll(".gp").forEach((e,j)=>x(e,j*90));CEL.filter(q=>on_()[q.dataset.r][q.dataset.c]).forEach((e,j)=>x(e,500+j*22))}
/* se presenta el programa: primero una ventana, después la otra, y recién ahí empieza. También se salta dejando apretado */
function entra(){dicho=false;rel.forEach(clearTimeout);rel=[];HT.classList.remove("enguia");HT.classList.add("enreal");vePan("");sala(0);document.querySelector("#gs").scrollTo(0,0);
 G.animate([{opacity:1,scale:1},{opacity:0,scale:1.12}],{duration:520,easing:"ease-in",fill:"forwards"}).finished.then(a=>{G.classList.remove("on");a.cancel()});
 const ve=(e,ca,t,d)=>{const a=ca.getBoundingClientRect(),b=e.getBoundingClientRect(),y0=Math.max(a.top,b.top),y1=Math.min(a.bottom,b.bottom),c=document.createElement("b");c.className="tiv";c.textContent=t;c.style.left=(a.left+a.right)/2+"px";c.style.top=(y0+y1)/2+"px";document.body.append(c);
  const x={delay:d,fill:"backwards"};return[c,e.animate([{opacity:0,scale:.82,translate:"0 50px"},{opacity:1,scale:1,translate:"0 0"}],{...x,duration:800,easing:"cubic-bezier(.2,.8,.2,1)"}),c.animate([{opacity:0,scale:.8},{opacity:1,scale:1}],{...x,delay:d+350,duration:350,easing:"cubic-bezier(.2,.8,.2,1)"})]};
 const P=document.querySelector("#pa"),Q=document.querySelector("#gridwin"),l=[...ve(document.querySelector("#mx"),P,"Acá se agregan los equipos",380),...ve(Q,Q,"Acá se conectan",2100)];
 const ho=document.createElement("button");ho.className="hol ho";ho.textContent=HOLD;document.body.append(ho);aprieta(ho,()=>ent&&ent());ho.animate([{opacity:0},{opacity:1}],{duration:300,delay:500,fill:"backwards"});
 ent=()=>{clearTimeout(re);clearTimeout(apt);ho.remove();ent=null;l.forEach(x=>x.remove?x.animate([{opacity:1},{opacity:0}],{duration:250,fill:"forwards"}).finished.then(()=>x.remove()):x.cancel());V.classList.add("on");V.animate([{opacity:0},{opacity:1}],{duration:380});clearInterval(rj);rj=setInterval(ubica,110);paso(0)};
 const re=setTimeout(()=>ent&&ent(),4300)}
function sale(){document.querySelector("#mx").style.marginTop="";clearInterval(rj);clearTimeout(avT);car.dataset.e="";m=-1;dem++;NV=null;RE=CUR;V.classList.remove("on");HT.classList.remove("enreal","enpro");document.querySelector("#sel").classList.remove("on")}
function baja(k){const g=document.querySelector("#gs"),q=cua(k[0],k[1])[0];if(!q)return;const w=g.clientWidth-GX,h=g.clientHeight-GY;g.scrollTo({left:Math.max(0,q.offsetLeft-w+90),top:Math.max(0,q.offsetTop-Math.max(0,h/2-30)),behavior:"instant"})}
function paso(k){const ex=NV&&(m<0||RE[m]?.m||RE[m]?.gu||RE[m]?.ap);clearTimeout(avT);m=k;const p=RE[k];HT.classList.toggle("enpro",!!p.pr);if(ex&&!p.m&&!p.gana&&!p.gu&&!p.ap)turno();sala(k===1&&!NV?0:k);document.querySelector("#sel").classList.remove("on");listo=!!p.s||!!p.fin;clearTimeout(esp);esp=0;err=0;ult=null;ayu=!!p.gu;otro=null;agar=false;tocs.clear();dem++;dz=[];dh=null;document.querySelector("#menu").classList.remove("on");if(p.gana)NV.fin(ne,ay);if(!NV&&k<3)document.querySelector("#gs").scrollTo(0,0);
 if(NV?p.pa:k<3)aVista(p.pa?.()||sl("w1in"));
 if(!NV&&k===1){const r=sl("w1in").getBoundingClientRect();selector("w1in",r.left+18,r.top+r.height*.6)}
 /* a los problemas sin pistas no se los señala corriendo la grilla */
 if(p.c&&!p.q)baja(p.c);acerca(p);if(p.ap){baja(vl(p.ap));nace(p)}p.en?.();
 pinta1();car.querySelector("h3")?.focus({preventScroll:true});if(!NV&&p.fin){document.querySelector("#gs").scrollTo(0,0);document.querySelector("#pa").scrollTop=0;llena()}if(p.m)demo(p)}
const mini=c=>{const a=E[c[3]],b=S[c[4]],si=estan(c)>=(RE[m]?.f?1:4);return`<div class="mi${si?" si":""}" style="--k:${a.k}"><span>${svg(a.i)}${a.n}</span><i></i><span>${svg(b.i)}${b.n}</span></div>`};
const estan=c=>cua(c[0],c[1]).filter(q=>on_()[q.dataset.r][q.dataset.c]).length;
function pinta1(t){const p=RE[m];car.classList.remove("mal");if(p.gana){car.innerHTML=NV.gana();return ubica()}car.innerHTML=`${NV?`<small class="nv ${p.m||p.ap?"mi0":listo?"bi":guiado()?"gui":"to"}"><b>${p.m?svg("ojo")+"Explicación":p.ap?svg("ojo")+"Mirá":listo?svg("si")+"¡Bien!":guiado()?svg("man")+(DEDO?"Seguí el dedo":"Seguí el mouse"):svg("man")+"Te toca a vos"}</b>${p.m?`<u style="--s:${p.s0}s"></u>`:""}</small>`:""}${p.c&&(!NV||p.m||ayu||listo)?mini(p.c):""}<h3${p.de?` class="de" style="--k:${p.de.k}"`:""} tabindex="-1">${p.de?svg(p.de.i)+p.de.n:listo&&p.hk||p.h}</h3><p>${t||(agar&&p.x2)||p.x}</p>${p.ip&&!listo?casIP(p):""}${p.w&&agar&&!listo?`<div class="vo"><button data-a="men" aria-label="Bajar">−</button><b>${db(p)}</b><button data-a="mas" aria-label="Subir">+</button></div>`:""}<div class="bo"><em>${RE.map((_,k)=>`<i${k===m?' class="on"':""}></i>`).join("")}</em>${p.fin||NV&&(!m||p.m||listo)?"":`<button data-a="ant">${NV&&RE[m-1].m?"Ver de nuevo":"Atrás"}</button>`}${p.m?'<button data-a="salta">Saltar</button>':""}${(p.c||p.ob)&&!p.g&&!p.gu&&!p.m&&!listo?'<button data-a="ayu">Ayuda</button>':""}${p.fin?'<button data-a="niv">Ver situaciones</button>':""}${listo?`<button class="go" data-a="${p.fin?"fin":"sig"}">${p.fin?"Listo":p.bt||"Seguir"}</button>`:""}</div><button class="xx" data-a="fin" aria-label="Salir de la guía">✕</button>`;car.dataset.e=!NV||p.gana?"":p.m||p.ap?"mi":listo?"bi":"to";ubica();
 /* lo que está bien queda a la vista hasta que se toca Seguir */
}
/* ap: lo que se prendió en la ventana de los equipos aparece en la grilla. Primero late el equipo, después llega la flecha y recién ahí nace la fila o la columna */
function nace(p){const [d,...l]=p.z();d.animate([{filter:"brightness(1)"},{filter:"brightness(1.9)"},{filter:"brightness(1)"}],{duration:650,iterations:2});
 for(const e of l){const f=e.matches(".gf"),k=f?"i":"o",c=CEL.filter(q=>q.dataset[k]===e.dataset[k]);for(const [x,t] of [[e,1150],...c.map((q,j)=>[q,1350+j%8*25])])x.animate([{opacity:0},{opacity:1,filter:"brightness(1.8)"},{opacity:1,filter:"brightness(1)"}],{duration:620,delay:t,fill:"backwards",easing:"ease-out"})}}
/* en el celular parado, el equipo baja hasta quedar cerca de la grilla: así la explicación entra arriba y no tapa la flecha */
function acerca(p){const x=document.querySelector("#mx"),pa=document.querySelector("#pa");x.style.marginTop="";if(!p.ap||!para_())return;const f=pa.getBoundingClientRect().bottom-12-p.z()[0].getBoundingClientRect().bottom,s=Math.min(pa.scrollTop,Math.max(f,0));if(f<0){pa.scrollTop-=f;return}pa.scrollTop-=s;if(f>s)x.style.marginTop=f-s+"px"}
/* gu: la primera vez que aparece algo, el mouse muestra dónde es. Cuando vuelve a aparecer se hace solo, y queda el botón de ayuda */
const guiado=()=>!!(NV&&RE[m]?.gu&&!agar&&!listo);
/* un cartel grande cuando termina la explicación y empieza el turno de quien practica */
function turno(){V.querySelector(".tur")?.remove();const c=document.createElement("b");c.className="tur";c.setAttribute("aria-hidden","true");c.innerHTML=svg("man")+"Te toca a vos";V.append(c);c.animate([{opacity:0,scale:.7},{opacity:1,scale:1,offset:.2},{opacity:1,scale:1,offset:.72},{opacity:0,scale:1.06}],{duration:1150,easing:"ease-out"}).finished.then(()=>c.remove(),()=>{})}
const db=p=>{const v=gain[EI[p.c[0]]][SI[p.c[1]]];return(v>0?"+":"")+v+" dB"};
/* qué se enciende ahora */
const foco=()=>{const p=RE[m];if(!p?.vi)return null;const e=p.m?dz.length===1&&vl(dz[0]):guiado()&&p.ob();return e&&e.matches?.(".sl")?e:null};
const zonas=()=>{const p=RE[m],fo=foco();if(fo)return[fo];if(p.m)return dz.map(vl);if(listo&&p.zl)return p.zl();if(!p.c)return p.z(agar);const [a,b]=p.c;return p.g||ayu||listo?[gf(a),gp(b),cua(a,b),...otro?[otro]:[]]:vent()};
function ubica(){if(m<0)return;const g=document.querySelector("#gs").getBoundingClientRect(),W=innerWidth,A=innerHeight,p=RE[m];
 /* de los equipos de ocho canales se usan los dos primeros: se enciende solo esa parte */
 const caj=x=>{const r=x.getBoundingClientRect(),q={left:r.left,top:r.top,right:r.right,bottom:r.bottom};if(x.matches(".gf"))q.bottom=r.top+r.height*2/ENT[x.dataset.i].c;if(x.matches(".gp"))q.right=r.left+r.width*2/SAL[x.dataset.o].c;return q};
 const R=zonas().filter(Boolean).map(e=>{const l=[].concat(e).map(caj),en=[].concat(e)[0].closest("#gs");let q={l:Math.min(...l.map(r=>r.left)),t:Math.min(...l.map(r=>r.top)),r:Math.max(...l.map(r=>r.right)),b:Math.max(...l.map(r=>r.bottom))};const ve=!en&&[].concat(e)[0].closest("#vban")&&document.querySelector("#pa").getBoundingClientRect();if(ve){q.l=Math.max(q.l,ve.left);q.t=Math.max(q.t,ve.top);q.r=Math.min(q.r,ve.right);q.b=Math.min(q.b,ve.bottom)}if(en){q.l=Math.max(q.l,g.left);q.t=Math.max(q.t,g.top);q.r=Math.min(q.r,g.right);q.b=Math.min(q.b,g.bottom)}const x=p.fin||e===otro?0:3;return{l:Math.max(0,q.l-x),t:Math.max(0,q.t-x),r:Math.min(W,q.r+x),b:Math.min(A,q.b+x)}}).filter(q=>q.r-q.l>4&&q.b-q.t>4);
 osc.style.clipPath=`path(evenodd,"M0 0H${W}V${A}H0Z${R.map(q=>`M${q.l} ${q.t}H${q.r}V${q.b}H${q.l}Z`).join("")}")`;osc.style.opacity=p.gana?.85:p.fin||p.pr?0:1;
 /* la viñeta: la pantalla se oscurece alrededor de lo que hay que tocar, y la vista va sola para ahí */
 const fo=foco(),vn=V.querySelector(".vn");if(fo){const q=fo.getBoundingClientRect();osc.style.opacity=0;vn.style.setProperty("--x",(q.left+q.right)/2+"px");vn.style.setProperty("--y",(q.top+q.bottom)/2+"px");vn.style.setProperty("--f",Math.hypot(q.width,q.height)*1.05+"px")}if(vn.classList.contains("on")!==!!fo)vn.classList.toggle("on",!!fo);
 const k="#fff",hm0=(q,cl,k,t)=>`<i class="${cl}" style="left:${q.l}px;top:${q.t}px;width:${q.r-q.l}px;height:${q.b-q.t}px;--k:${k}">${t||""}</i>`,
  marca=(x,cl)=>{const q=x.getBoundingClientRect();return!x.closest("#gs")||q.bottom>g.top+8&&q.right>g.left+8&&q.top<g.bottom-8&&q.left<g.right-8?hm0({l:q.left,t:q.top,r:q.right,b:q.bottom},cl,"",svg(cl==="no"?"no":"si")):""};
 /* en verde, los cuadritos que ya están bien. En rojo, el que no iba */
 const hm=p.fin?"":(p.pr?[]:R).filter((q,j)=>!(otro&&j===R.length-1&&R.length>1)).map(q=>hm0(q,"",p.c&&(listo||p.g||ayu)?k:"#fff")).join("")+(p.c?cua(p.c[0],p.c[1]).filter(x=>x!==otro&&!p.w&&(!NV||p.m||ayu||listo||tocs.has(x))&&!!on_()[x.dataset.r][x.dataset.c]===va_(p,x)).map(x=>marca(x,"si"+(va_(p,x)?"":" of")+(x===ult?" nu":""))).join("")+"":"")+(otro&&!p.fin?marca(otro,"no"):"");
 const aca=guiado()&&p.ob&&!otro?p.ob():null,ha=aca?(r=>hm0({l:r.left-4,t:r.top-4,r:r.right+4,b:r.bottom+4},"aca",k))(aca.getBoundingClientRect()):"";
 if(mar.h!==hm+ha){mar.h=hm+ha;mar.innerHTML=hm+ha}
 /* la misma línea punteada de la guía: de la fila al cruce y del cruce a quien escucha */
 const v=p.c&&(p.g||ayu||p.m)&&!listo&&!otro&&R.length>2;let hl=v?`<path d="M${R[0].r} ${(R[2].t+R[2].b)/2}H${R[2].l}M${(R[2].l+R[2].r)/2} ${R[2].t}V${R[1].b}" class="${listo||p.m&&p.c[2]&&estan(p.c)===4?"un":""}" style="stroke:${k}"/>`:"";const pu=[];
 /* del lugar donde se agregó a su fila en la grilla */
 if((!NV&&m===2||p.ap)&&R.length>1)for(const b of R.slice(1)){const a=R[0],kf=p.k||E.pro.k,ho=b.l>a.r+30,x0=ho?a.r+6:(a.l+a.r)/2,y0=ho?(a.t+a.b)/2:a.b+6,x1=ho?b.l-12:Math.min(b.r-30,(b.l+b.r)/2),y1=ho?(b.t+b.b)/2:b.t-12,d=ho?(x1-x0)/2:(y1-y0)/2,B=ho?[x0+d,y0,x1-d,y1]:[x0,y0+d,x1,y1-d];for(let t=0;t<=1;t+=.1){const u=1-t,z=(p,q,r,s)=>u*u*u*p+3*u*u*t*q+3*u*t*t*r+t*t*t*s;pu.push([z(x0,B[0],B[2],x1),z(y0,B[1],B[3],y1)])}
  hl+=`<path class="fle" pathLength="1" d="M${x0} ${y0}C${B} ${x1} ${y1}" style="stroke:${kf}"/><path class="pun" d="${ho?`M${x1-12} ${y1-10}L${x1+4} ${y1}L${x1-12} ${y1+10}`:`M${x1-10} ${y1-12}L${x1} ${y1+4}L${x1+10} ${y1-12}`}" style="stroke:${kf}"/>`}
 if(lin.h!==hl){lin.h=hl;lin.innerHTML=hl}
 /* la mano, donde hay que tocar */
 const ma=V.querySelector(".mou"),ob=p.m?vl(dh):NV&&p.ob?(ayu&&!listo&&!otro&&!(p.ip&&agar)?p.ob():null):NV&&!p.c?null:p.w?ayu&&!agar&&!listo?cua(p.c[0],p.c[1])[0]:null:!NV&&m===0?sl("w1in"):!NV&&m===1?document.querySelector("#sel [data-d]"):p.c&&!listo&&!otro&&(p.g||ayu)?cua(p.c[0],p.c[1]).find(q=>!!on_()[q.dataset.r][q.dataset.c]!==va_(p,q)):null;const nue=ma.style.display==="none";ma.style.display=ob?"":"none";if(ob){ma.style.transition=nue||!ma.style.transform||!NV&&m===1?"none":"";const r0=caj(ob),r={...r0,width:r0.right-r0.left,height:r0.bottom-r0.top};ma.classList.toggle("bu",!p.m);ma.style.transform=`translate(${r.left+r.width/2}px,${r.top+r.height/2}px)`}
 const w=car.offsetWidth,h=car.offsetHeight,z=10,L=(a,b,c)=>Math.max(b,Math.min(c,a)),U={l:Math.min(...R.map(q=>q.l)),t:Math.min(...R.map(q=>q.t)),r:Math.max(...R.map(q=>q.r)),b:Math.max(...R.map(q=>q.b))};if(p.fin){car.style.left=(W-w)/2+"px";car.style.top=(NV?(A-h)/2:A-h-14)+"px";return}
 const cx=L((U.l+U.r-w)/2,z,W-w-z),cy=L((U.t+U.b-h)/2,z,A-h-z),sr=V.querySelector(".pvsal").getBoundingClientRect(),tapa=([x,y])=>(x<sr.right+8&&y<sr.bottom+8?4e4:0)+pu.filter(([a,b])=>a>x-14&&a<x+w+14&&b>y-14&&b<y+h+14).length*400+R.reduce((s,q)=>s+Math.max(0,Math.min(x+w,q.r)-Math.max(x,q.l))*Math.max(0,Math.min(y+h,q.b)-Math.max(y,q.t)),0);
 const [x,y]=[[cx,U.b+14],[U.l-w-14,cy],[U.r+14,cy],[cx,U.t-h-14],[z,cy],[W-w-z,cy],[cx,z],[cx,A-h-z],[z,z],[W-w-z,A-h-z],[z,A-h-z],[W-w-z,z]].filter(([x,y])=>x>=z-1&&y>=z-1&&x+w<=W-z+1&&y+h<=A-z+1).map((q,j)=>[...q,tapa(q)+j]).sort((a,b)=>a[2]-b[2])[0]||[z,A-h-z];car.style.left=x+"px";car.style.top=y+"px"}
/* después de tocar un cuadrito: si iba, queda verde. Si no, se pone rojo, dice por qué y vuelve solo a como estaba */
function toco(r,c){const p=RE[m];if(!p?.c)return;const [a,b,v]=p.c,mi=cua(a,b);tocs.add(CEL.find(x=>+x.dataset.r===r&&+x.dataset.c===c));const q=CEL.find(x=>+x.dataset.r===r&&+x.dataset.c===c),es=!!on_()[r][c];
 if(mi.includes(q)&&es===va_(p,q)){ult=q;const fa=mi.filter(x=>!!on_()[x.dataset.r][x.dataset.c]!==va_(p,x)).length;listo=!fa;pinta1(listo?p.ok:`Bien. ${fa===1?"Falta un cuadrito":`Faltan ${fa} cuadritos`}.`);if(listo)car.querySelector(".go")?.animate([{scale:1},{scale:1.08},{scale:1}],{duration:480});return}
 if(mi.includes(q)&&!(p.f&&va_(p,q)&&!listo)){on_()[r][c]^=1;pinta();ubica();return}
 const i=ENT[q.dataset.i],o=SAL[q.dataset.o],f=r-i.p,co=c-o.p,F=FI[i.id]?.(f),C=CO[o.id],t=mi.includes(q)?p.no(f,co):i.id===a&&o.id===b||i.id===a&&f>1||o.id===b&&co>1?"Casi. De cada equipo se usan solo los dos primeros, I y D.":i.id===a?(C?`La fila está bien, pero esa columna es de ${C}.`.replace("de el ","del "):"La fila está bien, pero esa columna no se usa."):o.id===b?(F?`La columna está bien, pero esa fila es de ${F}.`.replace("de el ","del "):"La columna está bien, pero esa fila no se usa."):`Ese cuadrito une ${F||"una fila que no se usa"} con ${C||"una columna que no se usa"}.`;
 /* se explica un solo error en todo el recorrido. Los que siguen solo muestran la cruz, para que se pueda probar. A los diez se enciende dónde era */
 const pri=!dicho||p.f&&!err;err++;ne++;otro=q;ult=null;if(pri){dicho=true;pinta1(t);car.classList.add("mal")}else{if(!listo&&err===2)pinta1(p.x);ubica()}
 const de=m;esp=setTimeout(()=>{esp=0;if(m!==de)return;if(!p.w)on_()[r][c]^=1;tocs.delete(q);pinta();otro=null;car.classList.remove("mal");if(err>=10&&!ayu&&!p.g){ayu=true;ay++;baja(p.c);pinta1("Te muestro dónde era. "+(p.ay||cruce_(p)))}else ubica()},pri?1500:650)}
/* la ventana de los equipos se corre hasta dejar a la vista el que hace falta */
function aVista(e){const pa=document.querySelector("#pa");if(!e||!pa.contains(e))return;const a=e.getBoundingClientRect(),b=pa.getBoundingClientRect();if(a.top<b.top+8||a.bottom>b.bottom-8)pa.scrollTop+=a.top-b.top-(b.height-a.height)/2}
/* ---- escribir una IP. En la computadora, con el teclado; en el celular, con estos números, así el teclado no tapa la ventana ---- */
/* ip:1 es la de lo que llega; ip:2, la de lo que sale */
const IPX={get v(){return RE[m].ip===2?ipS:ipR},set v(x){RE[m].ip===2?ipS=x:ipR=x}};
const casIP=p=>`<dl class="ips"><dt>Notebook del sonidista</dt><dd>${IPE}</dd><dt>Esta PC</dt><dd>${IPE.replace(/\d+$/,"20")}</dd></dl>${agar&&!listo?`<div class="ipe"><input aria-label="IP Address ${p.ip===2?"To":"From"}" autocomplete="off" spellcheck="false" maxlength="15" placeholder="Escribí la IP" value="${IPX.v}"${DEDO?' inputmode="none" readonly':""}><button class="go" data-a="ip" data-t="ok">Listo</button></div>${DEDO?`<div class="tec">${[..."123456","7","8","9","0",".","⌫"].map(t=>`<button data-a="ip" data-t="${t}"${t==="⌫"?' aria-label="Borrar"':""}>${t}</button>`).join("")}</div>`:""}`:""}`;
const verIP=()=>{const f=document.querySelector(`#vban [data-ip="${RE[m].ip}"]`);if(f)f.textContent=IPX.v};
function ponIP(b){const t=b.dataset.t,i=car.querySelector("input");if(!i||esp)return;if(t==="ok")return miraIP(1);IPX.v=t==="⌫"?IPX.v.slice(0,-1):(IPX.v+t).slice(0,15);i.value=IPX.v;verIP();miraIP()}
function miraIP(ya){const p=RE[m];if(IPX.v===IPE){p.hace();listo=true;abreVban();return pinta1(p.ok)}if(!ya)return;ne++;const q=car.querySelector("p"),c=IPX.v===IPE.replace(/\d+$/,"20");q.textContent=!IPX.v?"Escribí la IP de la notebook.":c?"Esa es la IP de esta PC. Ahí va la de la otra, la notebook.":"No es igual a la de la notebook. Fijate número por número.";if(!DEDO)car.querySelector("input").focus({preventScroll:true});car.classList.add("mal");car.animate([{translate:"0"},{translate:"-7px"},{translate:"7px"},{translate:"0"}],{duration:240});setTimeout(()=>car.classList.remove("mal"),1500)}
car.addEventListener("input",e=>{if(!e.target.matches("input"))return;IPX.v=e.target.value=e.target.value.replace(/[,\s]/g,".").replace(/[^\d.]/g,"");verIP();miraIP()});
car.addEventListener("keydown",e=>{if(!e.target.matches("input"))return;e.stopPropagation();if(e.key==="Enter"){e.preventDefault();miraIP(1)}});
/* tocar un lugar que no era, fuera de la grilla: se dice por qué la primera vez y después queda solo la cruz */
function yerraA(x,t){const p=RE[m],pri=!dichoA,de=m;dichoA=true;ne++;err++;otro=x;if(pri){pinta1(t);car.classList.add("mal")}else pinta1();esp=setTimeout(()=>{esp=0;if(m!==de)return;otro=null;car.classList.remove("mal");if(err>=10&&!ayu){ayu=true;ay++;aVista(p.ob?.());pinta1("Te muestro dónde era. Tocalo.")}else ubica()},pri?1900:650)}
/* el volumen de una conexión: con Ctrl y la rueda, o con los botones */
function mueve_(d){const p=RE[m];if(listo||!p.w)return;cambia(EI[p.c[0]],SI[p.c[1]],d);const v=gain[EI[p.c[0]]][SI[p.c[1]]];agar=true;listo=v>=p.w[0]&&v<=p.w[1];pinta1(listo?p.ok:"")}
addEventListener("wheel",e=>{if(m<0||!e.ctrlKey)return;e.stopPropagation();e.preventDefault();const p=RE[m],q=e.target.closest?.("#g .ce [data-r]");if(p.w&&q&&!esp&&cua(p.c[0],p.c[1]).includes(q))mueve_(e.deltaY<0?1:-1)},{capture:true,passive:false});
/* ---- la explicación de una situación: el programa lo hace solo, de a un paso, y se repite. z: qué se ilumina · v: a dónde va la mano ---- */
async function demo(p){const yo=++dem,vivo=()=>yo===dem,esp_=ms=>new Promise((s,n)=>setTimeout(()=>vivo()?s():n("corte"),ms)),lee_=t=>{const q=car.querySelector("p");if(q.textContent!==t){q.textContent=t;q.animate([{opacity:.1},{}],{duration:260})}return Math.max(2400,900+t.length*55)},
 h={di:t=>esp_(lee_(t)),z:(...l)=>{dz=l;ubica()},v:e=>{dh=e;ubica()},toca:()=>toque(V.querySelector(".mou")),esp:esp_,baja};
 try{const k=m;sala(k);h.v(null);h.z();document.querySelector("#menu").classList.remove("on");await(p.m===1?demoC(p,h):p.m(h));p.vio=1;NV.visto(p);paso(k+1)}catch(e){if(e!=="corte")throw e}}
/* tt: qué se mira y qué se dice. f: la fila · c: la columna · x: el cruce, y después se tocan los cuadritos · vacío: cómo quedó. Solo lo que es nuevo */
async function demoC(p,h){const [a,b,v]=p.c,l=cua(a,b),Q={f:gf(a),c:gp(b)},z=[];
 for(const [q,t] of p.tt){if(!q){h.v(null);await h.di(t);continue}
  if(q!=="x"){z.push(Q[q]);h.z(...z);h.v(Q[q]);await h.di(t);continue}
  h.z(Q.f,Q.c,l);const fa=l.filter(c=>!!on_()[c.dataset.r][c.dataset.c]!==!!v);h.v(fa[0]);await h.di(t);
  for(const c of fa){h.v(c);await h.esp(c===fa[0]?300:560);h.toca();await h.esp(160);on_()[c.dataset.r][c.dataset.c]=v;pinta();ult=c;ubica()}await h.esp(1300)}}
function nivel(L){rel.forEach(clearTimeout);G.classList.remove("on");HT.classList.remove("enguia");HT.classList.add("enreal");vePan("");document.querySelector("#menu").classList.remove("on");NV=L;RE=[...L.pasos(),{gana:1,fin:1,z:()=>[]}];ne=ay=0;dicho=!L.dice;dichoA=false;V.classList.add("on");clearInterval(rj);rj=setInterval(ubica,110);sala(0);document.querySelector("#gs").scrollTo(0,0);acomoda();/* lo que ya se explicó no se vuelve a mostrar */paso(RE.findIndex(p=>!p.m||!p.vio));V.animate([{opacity:0},{}],{duration:300})}
const cruce_=p=>`Es donde se cruzan la fila ${E[p.c[3]].d} y la columna ${S[p.c[4]].d}.`;
addEventListener("click",e=>{if(ent){e.stopPropagation();e.preventDefault();return}if(m<0)return;const t=e.target,p=RE[m],b=t.closest?.("#gre button");if(b){e.stopPropagation();const a=b.dataset.a;if(a==="sig"){let k=m+1;while(RE[k].m&&RE[k].vio)k++;paso(k)}else if(a==="ant"){if(m)return paso(!NV&&m===2?0:m-1);base();pinta();sale();abre(PAN.length-1)}else if(a==="ayu"){ayu=true;ay++;if(p.c){baja(p.c);pinta1(p.ay||cruce_(p))}else{aVista(p.ob?.());pinta1("Es donde está la mano. Tocalo.")}}else if(a==="salta"){p.vio=1;NV.visto(p);paso(m+1)}else if(a==="ip")ponIP(b);else if(a==="ho")return;else if(a==="men"||a==="mas")mueve_(a==="mas"?3:-3);else if(a==="niv"){sale();anota("fin");anota2();NIVELES.ve()}else if(a==="otra")nivel(NV);else if(a==="prox")NIVELES.va(NV.n+1);else if(NV){sale();base();pinta();NIVELES.ve()}else{base();pinta();sale();anota("fin");anota2()}return}
 const ce=t.closest("#g .ce [data-r]");
 /* en los de volumen, tocar el cruce no lo corta: aparecen los botones para subir y bajar */
 if(p.w&&ce&&!esp&&!listo){e.stopPropagation();e.preventDefault();if(cua(p.c[0],p.c[1]).includes(ce)){agar=true;pinta1()}else toco(+ce.dataset.r,+ce.dataset.c);return}
 if(p.c&&!p.m&&!esp&&!listo&&ce)return;
 e.stopPropagation();e.preventDefault();const x=p.t&&t.closest(p.t);if(!x)return car.animate([{scale:1},{scale:1.03},{scale:1}],{duration:260});
 if(p.al){if(listo||esp||p.ip&&agar)return;const z=p.al(x);if(z==="ip"){agar=true;pinta1();car.querySelector("input")?.focus({preventScroll:true})}else if(z==="ve")ubica();else if(z===true)paso(m+1);else if(z.ok){p.hace?.();listo=true;pinta();pinta1(z.ok)}else yerraA(x,z)}else if(m===0)paso(1);else if(m===1){if(x.dataset.d==="0")paso(2);else pinta1(x.dataset.d==="1"?"Ese es el micrófono de la cámara. El del productor es el primero.":"Ese es el mismo micrófono con un sistema más viejo. Elegí el primero.")}},true);
for(const v of ["contextmenu","dblclick"])addEventListener(v,e=>{if(m>=0){e.stopPropagation();e.preventDefault()}},true);
/* #guia abre siempre desde el principio, aunque ya se haya terminado */
if(location.hash==="#guia")ACOSTAR(()=>abre(0));else if(!location.hash&&lee()!=="fin")ACOSTAR(()=>abre(+lee()||0));
/* con la guía ya en pantalla, se pide el programa */
if(G.classList.contains("on")||document.getElementById("acostar"))requestAnimationFrame(()=>setTimeout(PIDE));
return{abre:x=>ACOSTAR(()=>abre(x)),cierra,entra,toco,get real(){return m>=0},get paso(){return m},get listo(){return listo},get RE(){return RE},nivel,svg,sl,cua,baja,pone:pone_,get n(){return n},get hecho(){return hecho},get on(){return G.classList.contains("on")},PAN}})();
