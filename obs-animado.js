/* Motor de los recorridos: una mano que se mueve sola por OBS, hace clic y explica.
   Los datos están en obs-recorridos.js. Acá: buscar elementos, simular lo que pasaría en OBS y reproducir. */

/* ============ ENCONTRAR COSAS EN PANTALLA ============
   clave de burbuja ("brE") · e: escena · f: fuente · ch: canal del mezclador · mn: renglón de menú · op: opción de lista
   mm: menú del chat · tl: opción por su nombre · tx: cualquier botón por su texto · x: campo de una ventana · o un selector CSS */
const seVe=e=>e&&e.getClientRects().length>0;
const capa=()=>["#ops",".mini",".cmenu"].map(s=>$(s)).find(seVe)||($("#mn").classList.contains("on")?$("#mn"):$("#dim").classList.contains("on")?$(".set"):$("#obs"));
/* en ventanas angostas OBS se ve con pestañas: si no está a la vista, se busca en las otras */
const PEST=()=>[...document.querySelectorAll("[data-tab]")].filter(seVe);
function pestana(v){$(".grid").dataset.t=v;document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("on",b.dataset.tab===v))}
function el(s){let e=mira(s);if(e)return e;const ps=PEST(),antes=$(".grid").dataset.t;for(const b of ps){pestana(b.dataset.tab);e=mira(s);if(e)return e}if(ps.length)pestana(antes)}
function mira(s){
 const m=/^(e|f|ch|mn|op|mm|tl|tx|x):(.+)$/.exec(s),q=(sel,b=document)=>[...b.querySelectorAll(sel)].filter(seVe),txt=(l,v)=>l.find(e=>e.textContent.replace("✓","").trim().startsWith(v))||l.find(e=>e.textContent.includes(v));
 if(m){const [,k,v]=m;
  if(k==="e")return txt(q("#escs [data-e]"),v);if(k==="f")return q(`#fues [data-k="f_${v}"]`)[0];if(k==="ch")return q(`[data-ch="${v}"]`)[0];
  if(k==="mn")return txt(q("#mn button"),v);if(k==="op")return txt(q("#ops button"),v);if(k==="mm")return txt(q(".cmenu button"),v);if(k==="x")return q(`[data-x="${v}"]`)[0];
  if(k==="tl")return q("#pg .rw").find(e=>e.textContent.trim().startsWith(v));
  return txt(q("button",capa()),v)||txt(q("button"),v)}
 if(/^[a-zA-Z]\w*$/.test(s))return q(`[data-k="${s}"]`,capa())[0]||q(`[data-k="${s}"]`)[0];
 return q(s)[0]}
const campo=e=>e&&(e.querySelector(".fl,.ck")||e);

/* ============ SIMULAR LO QUE PASA EN OBS ============ */
let relojes={};
const hms=s=>[s/3600|0,(s/60|0)%60,s%60].map(n=>String(n).padStart(2,"0")).join(":");
function cuenta(k,on,pre){clearInterval(relojes[k]);let s=0;const b=$(`.st [data-k=${k}]`),p=()=>b.innerHTML=pre+hms(s);p();b.style.color=on?"#ff6b74":"";if(on)relojes[k]=setInterval(()=>{s++;p()},1000/Math.min(TV.vel,1))}
function vivo(on){const b=$("[data-k=inTx]");b.textContent=on?"Detener Transmisión":"Iniciar Transmisión";b.classList.toggle("act",!!on);$(".a-pre").classList.toggle("aire",!!on);cuenta("sTx",on,I(on?"antOn":"ant"));if(!on)red(0)}
function graba(on){const b=$("[data-k=inGr]"),antes=b.classList.contains("act");b.textContent=on?"Detener Grabación":"Iniciar Grabación";b.classList.toggle("act",!!on);cuenta("sGr",on,"● ");if(antes&&!on)aviso("Grabación guardada en 'D:/Videos/2026-12-21 19-16-58.mp4'")}
function aviso(t){let a=$("#aviso");if(!a){a=document.createElement("span");a.id="aviso";$(".st").prepend(a)}a.textContent=t||"";a.hidden=!t}
function red(mal){$(".st [data-k=sRed]").style.color=mal?"#ff4d57":""}
function mudo(f,on){const c=$(`[data-ch=${f}]`);if(!c)return;on?MUT.add(f):MUT.delete(f);c.classList.toggle("mut",!!on);c.querySelector(".bt .ib").outerHTML=on?IB("muteOn","mudo"):IB("mute","alt")}
function vol(f,top,db,nivel){const c=$(`[data-ch=${f}]`);c.querySelector(".sl i").style.top=top+"%";c.querySelector(".dbv").textContent=db+" dB";LV[f]=nivel}
function txt(s,v){const e=el(s);if(e)campo(e).textContent=v}
function tilde(s,on=1){el(s).querySelector("i").textContent=on?"✓":""}
function titulo(v){const b=$("[data-k=titIn]");if(v)b.textContent=v;let t=$("#tit");if(!t){t=[...document.querySelectorAll("#scr .cT")].find(x=>/Título/.test(x.textContent));if(!t)return;t.id="tit"}t.textContent=v;t.style.fontSize=v.length>22?"clamp(5px,3.4cqw,14px)":"";t.style.visibility=v?"":"hidden"}
function pone(b){$("#scr").insertAdjacentHTML("beforeend",`<div class="bx nace ${b[0]}" style="left:${b[3]}%;top:${b[4]}%;width:${b[5]}%;height:${b[6]}%">${b[1]}</div>`)}
function suma(f,n,b){$("#fues").insertAdjacentHTML("afterbegin",`<div class="li on" data-k="f_${f}">${I(F[f].i)}<span class="n">${n}</span>${IB("ojo","ojo")}${IB("candado","lock")}</div>`);[...$("#fues").children].slice(1).forEach(x=>x.classList.remove("on"));$("#fues").scrollTop=0;$("#fsel").textContent=n;pone(b)}
function escenaNueva(n){document.querySelectorAll("#escs .on").forEach(x=>x.classList.remove("on"));const a=$("#escs [data-e='0']");a.insertAdjacentHTML("afterend",`<button data-k="e0" class="li on"><span class="n">${n}</span></button>`);$("#escs").scrollTop=0;$("#scr").innerHTML="";$("#fues").innerHTML="";$("#mix").innerHTML="";$("#fsel").textContent="Ninguna fuente seleccionada"}
function ojo(f,on){const l=$(`#fues [data-k=f_${f}]`);if(!l)return;l.classList.toggle("nov",!on);l.querySelector(".ib").innerHTML=I(on?"ojo":"ojoNo")}
/* el título pasa adelante o atrás de la cámara, y la fuente sube o baja en la lista */
const tituloB=()=>[...document.querySelectorAll("#scr .cT")].find(x=>/Título/.test(x.textContent));
function verTitulo(on){ojo("titulo",on);tituloB().style.visibility=on?"":"hidden"}
function capaT(arriba){const l=$("#fues"),li=$("#fues [data-k=f_titulo]"),t=tituloB(),c=$("#scr .cA");arriba?l.prepend(li):l.append(li);arriba?c.after(t):c.before(t);t.style.opacity=arriba?"":"0";l.scrollTop=arriba?0:1e5}
/* mueve y agranda lo último que se agregó, como arrastrando de la esquina */
async function acomoda(pasos,ya){const b=$("#scr").lastElementChild,run=TV.run;b.style.transition=ya?"none":"left .8s,top .8s,width .8s,height .8s";for(const p of ya?pasos.slice(-1):pasos){["left","top","width","height"].forEach((k,i)=>b.style[k]=p[i]+"%");if(!ya)await dormir(1000,run)}}
/* ventana de Agregar fuente con las dos opciones: una nueva o una que ya existe */
function dosOpciones(lista){chau();$("#obs").insertAdjacentHTML("beforeend",`<div class="mini"><div class="tbar">Añadir fuente</div><p>○ Crear nueva</p><p><button data-x="exi">● Añadir fuente existente</button></p>${lista.map((n,i)=>`<p style="padding-left:20px"><button data-x="ex${i}">${n}</button></p>`).join("")}<div><button class="ok">Aceptar</button></div></div>`)}
/* sube o baja un volumen de a poco. top: lugar del control, en %; n: cuánto se mueve la barra */
async function desliza(f,desde,hasta,n,ya){const db=t=>(-(t-6)*.53).toFixed(1),run=TV.run,q=ya?1:22;for(let i=1;i<=q;i++){const t=desde+(hasta-desde)*i/q;vol(f,t,db(t),LV[f]+(n-LV[f])*i/q);if(!ya)await dormir(60,run)}}
function caja(i,t,c){const b=$("#scr").querySelectorAll(".bx")[i];b.textContent=t;b.style.background=c}
function panel(s,on){$(s).style.visibility=on?"":"hidden"}
function admin(on){const v=$("#admin");if(v)v.remove();if(on)$("[data-k=inTx]").insertAdjacentHTML("afterend",`<button class="b nace" id="admin">Administrar emisión</button>`)}
/* modo estudio: izquierda se prepara, derecha está al aire */
function estudio(on){const p=$(".a-pre"),v=$("#scr2w");if(v)v.remove();p.classList.toggle("est",!!on);$("[data-k=modoE]").classList.toggle("act",!!on);
 if(on)$("#scr").insertAdjacentHTML("afterend",`<div id="scr2w"><button class="b" id="trans">Transición</button><div class="scr" id="scr2">${$("#scr").innerHTML}</div></div>`)}
function prepara(i){const a=$("#scr2").innerHTML;scene(i);$("#scr2").innerHTML=a}
/* ventanitas */
const chau=()=>document.querySelectorAll(".mini,.cmenu,#ops").forEach(x=>x.remove());
function mini(t,msg,ok,inp){chau();$("#obs").insertAdjacentHTML("beforeend",`<div class="mini"><div class="tbar">${t}</div><p>${msg}</p>${inp?`<span class="fl"></span>`:""}<div><button class="ok">${ok}</button></div></div>`)}
const fuenteNueva=t=>mini("Añadir fuente: "+t,"Crear nueva fuente","Crear nueva",1);
const fx=(l,x,v,c="sel")=>`<div class="rw" data-x="${x}"><span class="lb">${l}</span><span class="fl ${c}">${v}</span></div>`,fk=(l,x)=>`<div class="rw" data-x="${x}"><span class="lb"></span><span class="ck"><i></i>${l}</span></div>`;
function ytVentana(){shell("Configuración de emisión de YouTube - Canal: Streaming Room T3","",`<div class="tabs"><button class="on" data-x="nueva">Crear nueva emisión</button><button>Seleccionar emisión existente</button></div>`+GR("",fx("Título*","tit","","")+fx("Descripción","des","","")+fx("Privacidad*","pri","Privado")+fx("Categoría","cat","Entretenimiento")+fx("Miniatura","min","Seleccionar archivo...","")+fx("¿El vídeo se ha creado para niños?*","nin","Sí / No"))+GR("Ajustes adicionales",fx("Latencia","lat","Normal")+fk("Habilitar el inicio automático","aut")+fk("Programar para más tarde","mas")),`<button data-x="crear">Crear emisión</button><button>Crear emisión y comenzar a transmitir</button><button data-close>Cancelar</button>`)}
function aiForm(){chau();shell("Aitum Multistream: Kick","",GR("",fx("Nombre de la salida","nom","","")+fx("Servidor de Kick","srv","Predeterminado por Kick","off")+fx("Clave de transmisión de Kick","cla","","")),`<button data-x="ok">Crear salida</button><button data-close>Cancelar</button>`)}
/* chat */
const NUEVOS=[["y","zorro_gris","¡Empezó!"],["t","cafe_doble","ahí estamos"],["k","luna_9","holaaa"],["y","mate_frio","se ve re bien"],["t","pixel_22","jajaja"]];
function llega(n){const c=$("#cht");NUEVOS.slice(0,n).forEach((m,i)=>setTimeout(()=>{c.insertAdjacentHTML("beforeend",msj(m,"nue"));c.scrollTop=1e5},TV.ya?0:i*700/TV.vel))}
const mj=n=>$(`#cht .msg:nth-last-child(${n})`);
const resalta=n=>mj(n).classList.add("res");
const borra=n=>{const m=mj(n);m.querySelector("span").innerHTML="<em>mensaje borrado</em>";m.classList.remove("res")};
function cmenu(n){chau();const o=$("#obs").getBoundingClientRect(),r=mj(n).getBoundingClientRect(),d=document.createElement("div");d.className="cmenu";d.innerHTML=["Delete Message","User Actions ▸","See User History","Toggle Queue","Toggle Pin","Text to Speech","Copy Text","Reply to User"].map(t=>`<button>${t}</button>`).join("");$("#obs").append(d);
 const z=TAMLET();d.style.left=Math.max(4,Math.min((r.left-o.left)/z+20,o.width/z-d.offsetWidth-8))+"px";d.style.top=Math.max(4,Math.min((r.bottom-o.top)/z,o.height/z-d.offsetHeight-8))+"px"}
/* lista desplegable */
function ops(s,lista){chau();const c=campo(el(s)),o=$("#obs").getBoundingClientRect(),r=c.getBoundingClientRect(),d=document.createElement("div");d.id="ops";d.innerHTML=lista.map(t=>`<button class="${t===c.textContent?"on":""}">${t}</button>`).join("");$("#obs").append(d);
 const z=TAMLET(),w=Math.max(r.width/z,150),t=(r.bottom-o.top)/z;d.style.width=w+"px";d.style.left=Math.max(4,Math.min((r.left-o.left)/z,o.width/z-w-6))+"px";d.style.top=(t+d.offsetHeight>o.height/z-4?Math.max(4,(r.top-o.top)/z-d.offsetHeight):t)+"px"}

/* ============ PIEZAS PARA ARMAR PASOS ============ */
const cl=(s,t,d)=>({s,t,d,c:1}),ve=(s,t,d)=>({s,t,d});
const esc=(s,t,v)=>({s,t,c:1,v});
const desp=(s,lista,elige,t1,t2)=>[cl(s,t1,()=>ops(s,lista)),cl("op:"+elige,t2,()=>{chau();txt(s,elige)})];
const despB=(s,lista,elige,t1,t2,d)=>[cl(s,t1,()=>ops(s,lista)),cl("op:"+elige,t2,()=>{chau();d()})];
const aju=(p,t)=>[cl("#bAj","Abrí Ajustes.",()=>openSet("general")),cl(`[data-p=${p}]`,t||`Entrá en ${NOM[p][0]}.`,()=>openSet(p))];
const sal=(o,t)=>[cl("#bAj",t||"Abrí Ajustes.",()=>openSet("general")),cl("[data-p=salida]","Entrá en Salida.",()=>{ot="emi";openSet("salida")}),...(o==="emi"?[]:[cl(`[data-ot=${o}]`,`Pasá a ${{gra:"Grabación",aud:"Audio",buf:"Búfer de repetición"}[o]}.`,()=>{ot=o;openSet("salida")})])];
const filt=(f,i,t)=>[cl("f:"+f,`Elegí la fuente ${F[f].n}.`,()=>pick(f)),cl(".a-bar [data-pf=filt]","Tocá Filtros.",()=>W.filt(f,0)),i?cl(`[data-ff='${f}:${i}']`,t,()=>W.filt(f,i)):ve(`[data-ff='${f}:0']`,t)];

/* ============ REPRODUCTOR ============ */
const TV={on:false,vel:1,run:0,i:0,rec:null,pasos:[],pausa:false,ya:false,hecho:-1};
document.body.insertAdjacentHTML("beforeend",`<div id="velo"><div id="luz"></div><div id="mano"><svg viewBox="0 0 24 24"><path d="M5 2l14 11-6.5 1L9 21z"/></svg><i></i></div><div id="dice" role="dialog" aria-live="polite"><div class="ba"><i></i></div><button class="cerrar" data-v="fin" aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><b class="ti"></b><p></p><small class="rp">Se repite hasta que toques ›</small><div class="bo2"><button data-v="ant" aria-label="Paso anterior">‹</button><button data-v="pau" aria-label="Pausar"></button><button data-v="sig" aria-label="Paso siguiente">›</button><span></span></div></div></div>`);
const luz=$("#luz"),mano=$("#mano"),dice=$("#dice");
const dormir=(ms,run)=>new Promise((ok,no)=>{let q=ms/TV.vel;const t=()=>{if(run!==TV.run)return no("corte");if(!TV.pausa)q-=40;q<=0?ok():setTimeout(t,40)};q<40?(run!==TV.run?no("corte"):ok()):t()});
function limpio(rec){quieto=true;chau();$("#mn").classList.remove("on");closeSet();estudio(0);vivo(0);graba(0);aviso("");admin(0);panel(".a-mez",1);LV.foc=.68;LV.mus=.42;sim=false;ot="emi";yk=false;adv=false;fi=0;const t=$("#tit");if(t)t.removeAttribute("id");
 $("[data-k=titIn]").textContent="Tema del programa";txt("sCpu","CPU: 1.1%");$("#cht").innerHTML=MSG.map(m=>msj(m)).join("");$("#escs").scrollTop=0;scene(rec&&rec.e||0);$("#cht").scrollTop=1e5;document.querySelectorAll(".db").forEach(x=>{if(x.id!=="cht")x.scrollTop=0});if(rec&&rec.a)rec.a()}
/* llevar a la vista sin mover la página de afuera */
function traer(e,ya){for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement){const o=getComputedStyle(p);if(!/auto|scroll/.test(o.overflowY+o.overflowX))continue;const a=p.getBoundingClientRect(),r=e.getBoundingClientRect(),b=ya||TV.vel>5?"instant":"smooth";
  if(r.top<a.top||r.bottom>a.bottom)p.scrollTo({top:p.scrollTop+r.top-a.top-Math.max(6,(a.height-r.height)/2),behavior:b});
  if(r.left<a.left||r.right>a.right)p.scrollTo({left:p.scrollLeft+r.left-a.left-Math.max(6,(a.width-r.width)/2),behavior:b})}
 const r=e.getBoundingClientRect();if(!MARCO&&(r.top<0||r.bottom>innerHeight))scrollTo({top:scrollY+r.top-innerHeight/2+r.height/2,behavior:ya||TV.vel>5?"instant":"smooth"})}
let blanco=null;
const corta=(r)=>{let x={l:r.left,t:r.top,r:r.right,b:r.bottom};x.l=Math.max(3,x.l);x.t=Math.max(3,x.t);x.r=Math.min(innerWidth-3,x.r);x.b=Math.min(innerHeight-3,x.b);return x};
function sigue(){if(!TV.on||!blanco)return;if(!blanco.isConnected||!seVe(blanco)){luz.style.opacity=0;return}
 const r=corta(blanco.getBoundingClientRect()),c=blanco.classList.contains("rw")?campo(blanco).getBoundingClientRect():null;
 Object.assign(luz.style,{left:r.l-4+"px",top:r.t-4+"px",width:r.r-r.l+8+"px",height:r.b-r.t+8+"px"});
 const x=c?c.left+Math.min(c.width/2,90):r.l+Math.min((r.r-r.l)/2,220),y=c?c.top+c.height/2:r.t+Math.min((r.b-r.t)/2,60);
 mano.style.transform=`translate(${x}px,${y}px)`}
setInterval(sigue,70);
/* el cartel se pone donde no tape lo que se está mostrando */
function cartel(){if(!blanco)return;const w=dice.offsetWidth,h=dice.offsetHeight,W0=innerWidth,H=innerHeight,m=10,o=$("#ops")||$(".cmenu"),zs=[corta(blanco.getBoundingClientRect())];if(blanco.classList.contains("rw")){const c=campo(blanco).getBoundingClientRect();zs[0].r=Math.min(zs[0].r,c.left+Math.min(c.width,190))}if(o)zs.push(corta(o.getBoundingClientRect()));if($(".mini"))zs.push(corta($(".mini").getBoundingClientRect()));
 const op=[[(W0-w)/2,H-h-m],[(W0-w)/2,m],[m,H-h-m],[W0-w-m,H-h-m],[W0-w-m,m],[m,m],[W0-w-m,(H-h)/2],[m,(H-h)/2],...((z,cx,cy)=>[[cx,z.t-h-18],[cx,z.b+18],[z.l-w-18,cy],[z.r+18,cy]])(zs[0],Math.max(m,Math.min(W0-w-m,(zs[0].l+zs[0].r-w)/2)),Math.max(m,Math.min(H-h-m,(zs[0].t+zs[0].b-h)/2))).filter(([x,y])=>x>=0&&y>=0&&x+w<=W0&&y+h<=H)];
 const tapa=([x,y])=>zs.reduce((s,z)=>s+Math.max(0,Math.min(x+w,z.r+16)-Math.max(x,z.l-16))*Math.max(0,Math.min(y+h,z.b+16)-Math.max(y,z.t-16)),0);
 const [x,y]=op.map((p,i)=>[p,tapa(p),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2])[0][0];dice.style.left=x+"px";dice.style.top=y+"px"}
const boton=()=>{dice.querySelector("[data-v=pau]").textContent=TV.pausa?"Seguir":"Pausa"};
function dibuja(){const s=TV.pasos[TV.i],fin=TV.i===TV.pasos.length-1;dice.querySelector(".ti").textContent=TV.rec.t;dice.querySelector("p").textContent=s.t;dice.querySelector("span").textContent=`${TV.i+1} de ${TV.pasos.length}`;dice.querySelector(".ba i").style.width=(TV.i+1)/TV.pasos.length*100+"%";dice.querySelector("[data-v=ant]").disabled=!TV.i;dice.querySelector("[data-v=sig]").disabled=false;dice.querySelector("[data-v=sig]").title=fin?"Terminar":"Paso siguiente";dice.querySelector(".rp").hidden=false;const x=dice.querySelector(".fi");if(x)x.remove();dice.querySelector("[data-v=pau]").hidden=false;boton()}
async function hace(s,run){if(s.v!==undefined){const e=campo(el(s.s));if(!e)throw Error("falta "+s.s);if(TV.ya){e.textContent=s.v}else{e.textContent="";e.classList.add("esc");for(const c of s.v){e.textContent+=c;await dormir(45,run)}e.classList.remove("esc")}}if(s.d)s.d()}
const lectura=t=>1300+t.split(" ").length*380;
async function paso(run){
 const s=TV.pasos[TV.i];dibuja();
 let e=el(s.s);if(!e){console.error("Recorrido",TV.rec.id,"paso",TV.i+1,"no encuentra",s.s);await dormir(lectura(s.t),run);return}
 traer(e);await dormir(e===blanco?0:260,run);blanco=el(s.s)||e;luz.style.opacity=1;sigue();cartel();
 await dormir(750,run);traer(blanco,true);sigue();cartel();if(TV.ver)TV.ver(TV.rec,TV.i,s,blanco);
 const L=lectura(s.t)*(TV.rep?.55:1);await dormir(L*(s.c?.55:.3),run);
 if(s.c){mano.classList.add("clic");await dormir(260,run);mano.classList.remove("clic")}
 TV.hecho=TV.i;await hace(s,run);
 const n=el(s.s);if(n&&s.c&&!s.v&&s.d&&n!==blanco&&!n.classList.contains("rw"))blanco=n;if(s.c&&s.d&&!s.v)luz.style.opacity=seVe(blanco)&&capa().contains(blanco)?1:0;
 await dormir(L*(s.c?.45:.7),run)}
/* cada paso se repite (el mouse va, hace clic, pasa lo que pasa, se vuelve a empezar) hasta que se toca Siguiente */
async function repite(run){await dormir(1800,run);mano.classList.remove("clic");limpio(TV.rec);TV.ya=true;try{for(let j=0;j<TV.i;j++)await hace(TV.pasos[j],run)}finally{TV.ya=false}}
async function jugar(n){const run=++TV.run;TV.i=n;TV.rep=false;try{for(;;){await paso(run);await repite(run);TV.rep=true}}catch(x){if(x!=="corte")console.error(TV.rec.id,TV.i+1,x)}}
function cierre(){dice.querySelector(".rp").hidden=true;TV.fin=true;TV.pausa=true;boton();dice.querySelector("[data-v=pau]").hidden=true;const g=TV.rec.g;if(!dice.querySelector(".fi"))dice.querySelector("p").insertAdjacentHTML("afterend",`<div class="fi">${TV.rec.r?`<em>${TV.rec.r}</em>`:""}<button data-v="otra">Ver de nuevo</button>${g?`<a href="./#guia/${g}">Ver la guía →</a>`:""}</div>`);cartel();if(TV.alFin)TV.alFin(TV.rec)}
/* ir a un paso: se arranca de cero y se hacen de golpe los anteriores */
async function salta(n){const run=++TV.run;TV.fin=false;TV.pausa=false;limpio(TV.rec);TV.ya=true;try{for(let i=0;i<n;i++)await hace(TV.pasos[i],run)}catch(x){console.error(x)}TV.ya=false;if(run===TV.run)jugar(n)}
/* un clic en cualquier lado o la barra espaciadora: paso siguiente */
async function avanza(){if(TV.i<TV.pasos.length-1)return salta(TV.i+1);const run=++TV.run;TV.pausa=false;if(TV.hecho!==TV.i){TV.ya=true;try{await hace(TV.pasos[TV.i],run)}catch(x){}TV.ya=false}if(run===TV.run){TV.hecho=TV.i;cierre()}}
function ver(rec){if(typeof rec==="string")rec=REC.find(r=>r.id===rec)||sueltos().find(r=>r.id===rec);if(!rec)return false;hide();cierraBusca();TV.rec=rec;TV.on=true;TV.fin=false;TV.pausa=false;blanco=null;document.documentElement.classList.add("tour");limpio(rec);TV.pasos=rec.p();TV.hecho=-1;if(!MARCO)history.replaceState(null,"","#ver-"+rec.id);
 mano.style.transform=`translate(${innerWidth/2}px,${innerHeight*.6}px)`;luz.style.opacity=0;jugar(0);return true}
/* si otra página mete este OBS adentro, parent no se puede tocar */
function avisa(f){try{if(parent[f])parent[f]()}catch(e){}}
function salir(){TV.run++;TV.on=false;blanco=null;document.documentElement.classList.remove("tour");limpio();quieto=false;if(!MARCO)history.replaceState(null,"",location.pathname);else avisa("cierraVer")}
$("#velo").addEventListener("click",e=>{e.stopPropagation();const v=e.target.closest("[data-v]"),k=v&&v.dataset.v;
 if(e.target.closest("a"))return;
 if(k==="ant")salta(Math.max(0,TV.i-1));else if(k==="sig"){if(TV.i>=TV.pasos.length-1){TV.run++;cierre()}else salta(TV.i+1)}else if(k==="otra")ver(TV.rec);else if(k==="fin")salir();
 else if(k==="pau"){TV.pausa=!TV.pausa;boton()}else if(!TV.fin)avanza()});
addEventListener("keydown",e=>{if(!TV.on)return;const k={ArrowLeft:"ant",ArrowRight:"sig"," ":"pasa",Escape:"fin"}[e.key];if(k){e.preventDefault();e.stopImmediatePropagation();if(k==="pasa"){if(!e.repeat&&!TV.fin)avanza()}else dice.querySelector(`[data-v=${k}]`).click()}},true);
addEventListener("resize",()=>{if(TV.on){$("#ops")&&0;cartel()}});

/* ============ CUALQUIER OPCIÓN DE OBS, AUNQUE NO TENGA RECORRIDO ============
   Se anota en qué ventana está cada burbuja y el camino se arma solo. */
let SUE=null;
const POR={tabla:["mHerr","Tabla de transiciones"],switcher:["mHerr","Advanced Scene"],copiar:["mHerr","Copiar fuente"],paneles:["mPaneles","Paneles de navegador"]};
function camino([w,a,b]){
 if(w==="esc")return a?[cl(`#escs [data-e='${a}']`,"Elegí esta escena.",()=>scene(+a))]:[];
 if(w==="set")return a==="salida"?sal(b||"emi"):a==="emision"&&b?[...aju(a),cl("[data-yk='1']","Elegí usar la clave.",()=>{yk=true;openSet("emision")})]:aju(a);
 if(w==="menu")return [cl(a,"Abrí este menú.",()=>menu(el(a)))];
 if(w==="prop"||w==="filt"){const i=ESC.findIndex(s=>s.f&&s.f.includes(a)),v=i?[cl(`#escs [data-e='${i}']`,"Elegí la escena donde está.",()=>scene(i))]:[];return w==="filt"?[...v,...filt(a,+b,FILT[a][+b].t+".")]:[...v,cl("f:"+a,"Elegí la fuente.",()=>pick(a)),cl(".a-bar [data-pf=prop]","Abrí Propiedades.",()=>W.prop(a))]}
 if(w==="mas")return [cl("[data-w=fuentemas]","En Fuentes, tocá el +.",()=>W.fuentemas())];
 if(w==="filtmas")return [...(a==="foc"?filt("foc",0,"Estos son los que ya tiene."):[cl("f:brio","Elegí la cámara.",()=>pick("brio")),cl(".a-bar [data-pf=filt]","Tocá Filtros.",()=>W.filt("brio",0))]),cl(`[data-w='filtmas:${a}']`,"Con el + se agrega otro.",()=>W.filtmas(a))];
 if(POR[w])return [cl(POR[w][0],"Abrí este menú.",()=>menu(el(POR[w][0]))),cl("mn:"+POR[w][1],"Elegí esta opción.",()=>{$("#mn").classList.remove("on");W[w]()})];
 if(w==="aitum")return [cl("[data-w=aitum]","Tocá el engranaje de Aitum.",()=>W.aitum())];
 if(w==="record")return [cl(`#escs [data-e='${GRAB}']`,"Elegí una escena de grabación.",()=>scene(GRAB)),cl("filtE","Abrí sus filtros.",()=>W.record())];
 if(w==="audioav")return [cl(".mf [data-w=audioav]","Abrí las propiedades de audio avanzadas.",()=>W.audioav())];
 if(w==="stinger")return [cl("[data-w=stinger]","Tocá los tres puntitos.",()=>W.stinger())];
 if(w==="botonera")return [...aju("atajos"),cl(".bo button","Tocá Ver la botonera.",()=>W.botonera())];
 if(w==="gradient")return [cl("[data-w=fuentemas]","En Fuentes, tocá el +.",()=>W.fuentemas()),cl("tx:Gradient","Elegí Gradient.",()=>W.gradient())];
 if(w==="filtros")return [cl(`#escs [data-e='4']`,"Elegí la escena.",()=>scene(4)),cl("f:clonI","Elegí la cámara.",()=>pick("clonI")),cl(".a-bar [data-pf=filt]","Tocá Filtros.",()=>{fi=+a;W.filtros()})]}
function sueltos(){if(SUE)return SUE;SUE=[];const visto=new Set(),antes=cur,q0=quieto;quieto=true;
 const anota=(donde,l,raizEl)=>raizEl.querySelectorAll("[data-k]").forEach(e=>{const k=e.dataset.k,x=K[k];if(!x||visto.has(k)||!seVe(e)||e.closest(".sf")||/^e\d|^a(Res|Bor|Mas|Tac)$|^(cancelar|aceptar|aplicar|cerrar|porDef|msg)$/.test(k))return;visto.add(k);SUE.push({id:"k-"+k,k0:k,t:x.t,k:x.t+" "+l+";"+l+" "+x.t+(e.textContent.length<90?";"+x.t+" "+e.textContent.trim().replace(/;/g," "):""),r:x.q,q:x.q,p0:x.p,g:x.g?GL(x.g,k):"",lugar:l,donde})});
 const O=$("#obs"),D=$(".set");
 for(const [i,l] of [[0,"Pantalla principal"],[4,"Escenas"],[5,"Escenas"],[6,"Escenas"],[7,"Escenas"],[YAC,"Escenas"],[NOSV,"Escenas"],[GRAB,"Escenas"]]){scene(i);anota(["esc",i],l,O);const g=$(".grid").dataset.t;PEST().forEach(b=>{pestana(b.dataset.tab);anota(["esc",i],l,O)});pestana(g)}
 scene(0);
 for(const p in PAG)if(p!=="salida"){openSet(p);anota(["set",p],"Ajustes > "+NOM[p][0],D)}
 for(const o in OUT){ot=o;openSet("salida");anota(["set","salida",o],"Ajustes > Salida",D)}ot="emi";
 yk=true;openSet("emision");anota(["set","emision","clave"],"Ajustes > Emisión",D);yk=false;
 for(const f in PROP)if(PROP[f]){W.prop(f);anota(["prop",f],"Propiedades de "+F[f].n,D)}
 for(const f in FILT)FILT[f].forEach((x,i)=>{W.filt(f,i);anota(["filt",f,i],"Filtros de "+F[f].n,D)});
 W.fuentemas();anota(["mas"],"Agregar fuente",D);for(const f of ["foc","brio"]){W.filtmas(f);anota(["filtmas",f],"Agregar filtro",D)}
 for(const w of ["audioav","stinger","botonera","paneles","aitum","record","tabla","switcher","copiar","gradient"]){W[w]();anota([w],$("#ttl").textContent,D)}
 for(const i of [2,3]){fi=i;W.filtros();anota(["filtros",i],"Filtros de cámara",D)}fi=0;
 closeSet();document.querySelectorAll("[data-menu]").forEach(b=>{menu(b);anota(["menu",b.dataset.k],"Menú "+b.textContent,$("#mn"))});$("#mn").classList.remove("on");scene(antes);quieto=q0;
 SUE.forEach(s=>s.p=()=>[...camino(s.donde),ve(s.k0,s.q),...(s.p0?[ve(s.k0,s.p0)]:[])]);
 return SUE}
/* de cada cosa que se explica, el recorrido que la muestra. Solo van los que están hechos a mano */
const GUIAN={};Object.entries({"salir-al-aire":"inTx sTx dCtl e10",terminar:"e11",grabar:"inGr sGr",titulo:"dTit titIn titAp titLi f_titulo",silenciar:"mute muteOn","volumen-obs":"volu dMez f_mus",eco:"auri monitor","cambiar-escena":"dEsc e0 e1 e2 e3 e4 e5","video-programa":"e6 e7 f_vlc","camaras-aparte":"e13 e14 e15 e16 srF srMode filtE","chat-escena":"f_chat","chat-tele":"dChat",moderar:"dCht msg","modo-estudio":"modoE",transicion:"tran dTra tTr tR1 tR2",bordes:"fMask fTra mTi mFo xTam xRel",croma:"f_marco2 f_marco3 f_overlay","camara-otra-escena":"f_clonI f_clonD f_clonM cTi cSrc","agregar-camara":"f_brio f_c920 f_c922 f_prod","agregar-imagen":"dFue f_logo f_color f_fondo","agregar-filtro":"filtros","filtros-microfono":"f_foc","mostrar-ocultar":"ojo",capas:"orden","crear-escena":"mas","camara-negra":"prop",coleccion:"mCol e18",copia:"mPerfil","agregar-panel":"mPaneles",plugins:"mHerr",botonera:"atajo","obs-lento":"sCpu sFps","se-corta":"sRed","conectar-youtube":"conectar clave servicio","crear-transmision":"aiInt","agregar-plataforma":"aiPan aiOut aiAdd aiSet aiNom aiSrv",bitrate:"brE brv aiBr",resolucion:"base salida fps",nvenc:"encE enc encG","donde-graba":"ruta srPath",formato:"formato srFmt remux","bitrate-grabacion":"brG",pistas:"pistaE pistasG pista"}).forEach(([r,l])=>l.split(" ").forEach(k=>GUIAN[k]=r));
function guiaDe(k,e){let r=GUIAN[k];if(!r||MARCO||k==="orden"&&!e.closest(".a-fue"))return"";r=REC.find(x=>x.id===r);return r?`<button class="gv" data-ver="${r.id}">${r.t}</button>`:""}
let IX=null;
/* primero los recorridos hechos a mano; después, las opciones sueltas */
function buscarOBS(q){if(!IX)IX=preparar([...REC.map(r=>({t:r.t,k:r.k,r:r.r,x:1.15,o:r})),...sueltos().map(s=>({t:s.t,k:s.k,r:s.r+" "+(s.p0||""),x:.82,o:s}))]);
 const v=new Set();return buscarEn(IX,q).filter(r=>{const k=r.d.o.t+r.d.o.r;if(v.has(k))return false;v.add(k);return true}).slice(0,8).map(r=>({id:r.d.o.id,t:r.d.o.t,r:r.d.o.r,lugar:r.d.o.lugar||r.d.o.c,s:r.s,hecho:!r.d.o.lugar}))}

/* ============ CAJA DE PREGUNTAS (barra de arriba) ============ */
const bq=$("#bq"),br=$("#br");
function cierraBusca(){br.classList.remove("on");bq.blur()}
const filaB=h=>`<button data-ver="${h.id}"><b>${h.t}</b><span>${h.r||""}</span></button>`;
function lista(){const q=bq.value.trim();
 if(q.length<2){const g={"Lo que más se usa":MASOBS.map(i=>REC.find(r=>r.id===i))};REC.filter(r=>!MASOBS.includes(r.id)).forEach(r=>(g[r.c]=g[r.c]||[]).push(r));br.innerHTML=Object.entries(g).map(([c,a])=>`<h4>${c}</h4>${a.map(r=>filaB({id:r.id,t:r.t})).join("")}`).join("")}
 else{const h=buscarOBS(q);br.innerHTML=h.length?h.map(filaB).join(""):`<p>No encontré eso en OBS. Probá con menos palabras, por ejemplo “micrófono” o “grabación”.</p>`}
 br.scrollTop=0;br.classList.add("on")}
bq.addEventListener("focus",lista);bq.addEventListener("input",lista);
bq.addEventListener("keydown",e=>{if(e.key==="Enter"){const b=br.querySelector("[data-ver]");if(b&&bq.value.trim().length>1)ver(b.dataset.ver)}if(e.key==="Escape")cierraBusca()});
document.addEventListener("click",e=>{const b=e.target.closest("[data-ver]");if(b){ver(b.dataset.ver);return}if(!e.target.closest(".pre"))br.classList.remove("on")});

const h1=deHash();if(h1.startsWith("ver-"))setTimeout(()=>ver(h1.slice(4)),300);
if(h1.startsWith("busca-")){bq.value=h1.slice(6);setTimeout(()=>{lista();bq.focus()},300)}
if(MARCO)avisa("obsListo");
