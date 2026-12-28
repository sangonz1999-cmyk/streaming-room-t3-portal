/* OBS: el modo Practicar (practica.js). Mientras está abierto, los botones más usados hacen lo mismo que en OBS en vez de explicarse:
   escenas, ojitos, orden de las fuentes, volúmenes, silenciar, título, transmitir y grabar. El resto sigue contando qué es. */
(()=>{
if(document.documentElement.classList.contains("marco"))return;
const obs=$("#obs"),cu=document.createElement("div");cu.id="cuO";obs.before(cu);
cu.innerHTML='<aside id="oLado" aria-label="Para practicar" hidden><section id="oPrac"></section></aside>';cu.prepend(obs);
$(".top .pre").insertAdjacentHTML("afterend",'<div class="her"><div class="mod" id="oMod" role="group" aria-label="Modo"><button id="oExp" aria-pressed="true">Qué es cada cosa</button><button id="oPra" aria-pressed="false">Practicar</button></div></div>');
let PO=false,TITU="",TOP={};
const lado=$("#oLado"),capa=f=>$(`#fues [data-k="f_${f}"]`),pos=f=>[...$("#fues").children].indexOf(capa(f)),alAire=k=>$(`[data-k=${k}]`).classList.contains("act");
/* a qué parte de la imagen corresponde cada fuente */
const CAJA={brio:".cA",clonM:".cA",c920:".cB",clonD:".cB",c922:".cC",clonI:".cC",vlc:".cV",ya:".cV",fin:".cV",brave:".cV",chat:".cK",titulo:".cT"},cajaDe=f=>f==="titulo"?tituloB():CAJA[f]&&$("#scr "+CAJA[f]),CAMS=["brio","c920","c922"];
function mira2(){for(const li of $("#fues").children){const f=li.dataset.k.slice(2),c=cajaDe(f);if(c)c.style.visibility=li.classList.contains("nov")?"hidden":""}
 /* lo que está más abajo en la lista queda tapado por la cámara entera */
 const t=tituloB(),k=CAMS.find(f=>capa(f));if(t&&capa("titulo")&&k&&cur<4)t.style.opacity=TAPA&&pos("titulo")>pos(k)?0:""}
let TAPA=false;
const apagaF=(f,on)=>{ojo(f,on);mira2()},BASE={foc:.68,mus:.64,sfx:.12,ent:.1,app:.18};
const volu=(f,t)=>{TOP[f]=t;vol(f,t,(-(t-6)*.53).toFixed(1),Math.max(.03,BASE[f]*(1-(t-6)/88)))};
function esce(i){const y=$("#escs").scrollTop;TOP={};TAPA=false;LV.foc=.68;LV.mus=.42;scene(i);$("#escs").scrollTop=y;if(TITU)titulo(TITU);const a=PRO.activo();if(a&&!PRO.listo()&&a.e===i)a.r({})}
function limpiaO(){limpio();quieto=false;TITU="";TOP={};TAPA=false;escribe(0);$("[data-k=titIn]").textContent="Tema del programa";scene(0);hide()}
/* el panel del título: se escribe y se aplica */
function escribe(on){let i=$("#titE");const b=$("[data-k=titIn]");if(!on){if(i)i.remove();b.style.display="";return}if(i)return;b.insertAdjacentHTML("afterend",'<input id="titE" maxlength="40" placeholder="Escribí el título" aria-label="Título del programa">');b.style.display="none";i=$("#titE");i.focus({preventScroll:true});i.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")aplica()}}
function aplica(){const i=$("#titE"),v=(i?i.value.trim():"")||$("[data-k=titIn]").textContent;escribe(0);TITU=v;titulo(v)}
const PRO=PRACTICA({caja:$("#oPrac"),pierde:1,
 tareas:[
 {t:"Pasá a la cámara derecha",v:"cambiar-escena",d:()=>[el("e:CAMARA DERECHA")],s:()=>cur===2},
 {t:"Muteá el micrófono y volvé a activarlo",v:"silenciar",d:()=>[el("ch:foc")?.querySelector(".bt .ib")],s:m=>{if(cur<8&&MUT.has("foc"))m.a=1;return m.a&&!MUT.has("foc")}},
 {t:"Bajá la música casi hasta el fondo",v:"volumen-obs",d:()=>[el("ch:mus")?.querySelector(".fd")],s:()=>TOP.mus>=60},
 {t:"Escondé el título y volvé a mostrarlo",v:"mostrar-ocultar",d:()=>[el("f:titulo")?.querySelector(".ib")],s:m=>{const l=capa("titulo");if(l?.classList.contains("nov"))m.a=1;return m.a&&l&&!l.classList.contains("nov")}},
 {t:"Cambiá el título que se ve en el vivo",v:"titulo",d:()=>[el("titIn")],s:()=>!!TITU},
 {t:"Empezá a grabar y después cortá",v:"grabar",d:()=>[el("inGr")],s:m=>{if(alAire("inGr"))m.a=1;return m.a&&!alAire("inGr")}}],
 retos:[
 {e:0,t:"Se los ve hablar, pero no se escucha a nadie.",v:"silenciar",r:()=>mudo("foc",1),ok:()=>cur<6&&!MUT.has("foc"),p:["La imagen está bien, así que el problema es de sonido. Mirá el Mezclador de audio.","El canal “focusrite” trae los micrófonos. Fijate en su parlantito."],f:"El canal de los micrófonos estaba silenciado."},
 {e:0,t:"El título no aparece en la imagen.",v:"mostrar-ocultar",r:()=>apagaF("titulo",0),ok:()=>capa("titulo")&&!capa("titulo").classList.contains("nov"),p:["Cada cosa que se ve es una fuente. Buscá la del título en la lista.","Tiene el ojito tachado. Tocalo."],f:"La fuente del título estaba oculta."},
 {e:0,t:"La música tapa a los conductores.",v:"volumen-obs",r:()=>volu("mus",6),ok:()=>(TOP.mus??36)>=28&&TOP.mus<88&&!MUT.has("mus"),p:["No hace falta cortarla: tiene que quedar de fondo.","En el Mezclador de audio, arrastrá hacia abajo el control de la música."],f:"La música estaba al máximo. De fondo va mucho más baja que las voces."},
 {e:10,t:"Los conductores ya están hablando y el público sigue viendo “Ya comenzamos”.",v:"ya-comenzamos",r:()=>{if(!alAire("inTx"))vivo(1)},ok:()=>cur<6,p:["Lo que ve el público depende de la escena elegida.","En Escenas, tocá una de las cámaras. La general es la más segura."],f:"Faltaba pasar de la pantalla de espera a una cámara."},
 {e:0,t:"El título está prendido, pero igual no se ve.",v:"capas",r:()=>{const l=$("#fues"),c=capa("brio");c.after(capa("titulo"));l.scrollTop=0;pick("brio");TAPA=true;mira2()},ok:()=>pos("titulo")>=0&&pos("titulo")<pos("brio")&&!capa("titulo").classList.contains("nov"),p:["Las fuentes van una arriba de la otra, como hojas. La de más arriba en la lista tapa a las de abajo.","La cámara está arriba del título. Arrastrá “titulo” hasta arriba de todo, o elegilo y tocá la flecha que sube."],f:"La cámara estaba por encima del título y lo tapaba."},
 {e:11,t:"El programa terminó hace rato y siguen al aire.",v:"terminar",r:()=>{if(!alAire("inTx"))vivo(1)},ok:()=>!alAire("inTx"),p:["Cambiar a “Nos vemos” no corta el vivo.","En Controles, tocá Detener Transmisión."],f:"La transmisión se corta con su botón, no cambiando de escena."},
 {e:0,t:"Hoy hablan de cine, pero el título es el de la semana pasada.",v:"titulo",r:()=>{TITU="Especial de música";titulo(TITU)},ok:()=>!!TITU&&TITU!=="Especial de música"&&cur<8,p:["El título se cambia desde un panel, sin tocar las fuentes.","En “Titulo en Vivo”, escribí el nuevo y tocá Aplicar."],f:"El título no cambia solo: hay que escribirlo y aplicarlo en cada programa."},
 {e:0,t:"El programa arrancó y nadie lo está grabando.",v:"grabar",r:()=>{if(!alAire("inTx"))vivo(1)},ok:()=>alAire("inGr"),p:["Transmitir y grabar son dos cosas aparte.","En Controles, tocá Iniciar Grabación."],f:"Faltaba iniciar la grabación. OBS puede transmitir sin grabar."},
 {e:0,t:"Se escucha todo, pero no se ve a los conductores.",v:"no-se-ve-fuente",r:()=>apagaF("brio",0),ok:()=>cur<6&&!(capa("brio")?.classList.contains("nov")),p:["Fijate en las fuentes de esta escena. ¿Cuál es la cámara?","La primera de la lista tiene el ojito tachado."],f:"La cámara estaba oculta en esta escena."},
 {e:3,t:"Charlan dos conductores, uno en cada punta, y solo se ve a uno.",v:"cambiar-escena",r:()=>{},ok:()=>cur===4||cur===5,p:["Hay una escena pensada para eso.","Tocá DOS CAMARAS."],f:"Con dos cámaras a la vez se ve hablar a uno y reaccionar al otro."}]
 .map(h=>{const q={...h};q.r=m=>{if(cur!==h.e)scene(h.e);h.r(m)};return q}),
 limpia:limpiaO,tapado:()=>TV.on||!!document.querySelector("#pv.on")||!PO,abre:ver,
 va:()=>hide(),avisa:aviso});
function modo(v){if(v===PO)return;PO=v;lado.hidden=!v;document.documentElement.classList.toggle("practica",v);$("#oExp").setAttribute("aria-pressed",!v);$("#oPra").setAttribute("aria-pressed",v);hide();if(!v){if(PRO.activo())PRO.fin();else limpiaO()}hint()}
$("#oExp").onclick=e=>{e.stopPropagation();modo(false)};$("#oPra").onclick=e=>{e.stopPropagation();modo(true)};
const hint0=hint;hint=function(){hint0();if(PO)$("#hint").textContent="Ahora los botones funcionan como en OBS."};
lado.prepend(PRO.nodo);lado.addEventListener("click",e=>e.stopPropagation());
const vale=e=>PO&&!TV.on&&obs.contains(e.target)&&!$("#dim").classList.contains("on");
addEventListener("pointerover",e=>{if(vale(e))e.stopImmediatePropagation()},true);
addEventListener("click",e=>{if(!vale(e)||e.target.closest("#mn,[data-menu]"))return;const t=e.target,q=s=>t.closest(s);let m,ya=true;
 if(m=q("#escs [data-e]")){if(!ESC[m.dataset.e].sep)esce(+m.dataset.e)}
 else if(m=q('#fues [data-k="ojo"]')){const l=m.closest(".li");apagaF(l.dataset.k.slice(2),l.classList.contains("nov"))}
 else if(!q('[data-k="candado"]')&&(m=q("#fues .li")))pick(m.dataset.k.slice(2));
 else if(m=q('.a-fue [data-k="orden"]')){const l=$("#fues .on"),d=m===$('.a-fue [data-k="orden"]');if(l){if(d&&l.previousElementSibling)l.previousElementSibling.before(l);else if(!d&&l.nextElementSibling)l.nextElementSibling.after(l);l.scrollIntoView({block:"nearest"});mira2()}}
 else if(m=q('.ch [data-k="mute"],.ch [data-k="muteOn"]')){const f=m.closest(".ch").dataset.ch;mudo(f,!MUT.has(f))}
 else if(q(".fd,#titE")){}
 else if(q('[data-k="inTx"]'))vivo(!alAire("inTx"));
 else if(q('[data-k="inGr"]'))graba(!alAire("inGr"));
 else if(q('[data-k="titIn"]'))escribe(1);
 else if(q('[data-k="titAp"]'))aplica();
 else if(q('[data-k="titLi"]')){escribe(0);TITU="";titulo(" ")}
 else ya=false;
 if(ya){e.stopImmediatePropagation();hide()}},true);
/* el control de volumen se arrastra */
{let f=null,r=null;const pone=e=>volu(f,Math.max(6,Math.min(94,(e.clientY-r.top)/r.height*100)));
 obs.addEventListener("pointerdown",e=>{const b=vale(e)&&e.target.closest(".fd");if(!b)return;e.preventDefault();f=b.closest(".ch").dataset.ch;r=b.querySelector(".sl").getBoundingClientRect();b.setPointerCapture(e.pointerId);pone(e)});
 obs.addEventListener("pointermove",e=>{if(f)pone(e)});for(const n of["pointerup","pointercancel"])obs.addEventListener(n,()=>f=null)}
/* las fuentes se arrastran para cambiar el orden, como en OBS. Con el dedo, se mantiene apretado un momento y se mueve */
{let li=null,y0=0,va=false,t=0,corta=0;const L=$("#fues"),arranca=()=>{va=true;li.classList.add("lleva");pick(li.dataset.k.slice(2))};
 obs.addEventListener("pointerdown",e=>{const b=vale(e)&&e.button===0&&!e.target.closest(".ib")&&e.target.closest("#fues .li");if(!b)return;li=b;y0=e.clientY;va=false;clearTimeout(t);if(e.pointerType!=="mouse")t=setTimeout(()=>li&&arranca(),260)});
 addEventListener("pointermove",e=>{if(!li)return;if(!va){if(Math.abs(e.clientY-y0)<6)return;if(e.pointerType!=="mouse"){clearTimeout(t);li=null;return}arranca()}
  const r=L.getBoundingClientRect();if(e.clientY<r.top+14)L.scrollTop-=10;else if(e.clientY>r.bottom-14)L.scrollTop+=10;
  const o=[...L.children].filter(x=>x!==li),s=o.find(x=>{const q=x.getBoundingClientRect();return e.clientY<q.top+q.height/2});if(s?s.previousElementSibling!==li:L.lastElementChild!==li){s?s.before(li):L.append(li);mira2()}});
 L.addEventListener("touchmove",e=>{if(va)e.preventDefault()},{passive:false});L.addEventListener("contextmenu",e=>{if(li)e.preventDefault()});
 for(const n of["pointerup","pointercancel"])addEventListener(n,()=>{clearTimeout(t);if(li&&va){li.classList.remove("lleva");corta=performance.now();mira2()}li=null;va=false});
 addEventListener("click",e=>{if(performance.now()-corta<60){e.stopImmediatePropagation();e.preventDefault()}},true)}
window.RETO=()=>{modo(true);PRO.empieza()};window.PROBS=PRO;window.modoPractica=modo;
if(location.hash==="#practicar")modo(true)})();
