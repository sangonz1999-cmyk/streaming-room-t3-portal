/* OBS: un video vertical de prueba, con sonido de verdad, en la escena de video y chat.
   Es un reel del streaming, en video/prueba-vertical.mp4. */
(()=>{
const $=s=>document.querySelector(s),scr=$("#scr"),mix=$("#mix");
if(!scr||!mix)return;
const est=document.createElement("style");
est.textContent=`.pv-v{position:absolute;inset:0;background:#0b1020;overflow:hidden;z-index:1;pointer-events:none}
.bx.sinvideo{background:none!important;border-color:transparent!important;box-shadow:none!important;color:transparent!important}.bx.sinvideo>*{opacity:0}
.pv-v video{display:block;width:100%;height:100%;object-fit:contain}
.a-bar .pv-b{flex:1;display:flex;align-items:center;gap:2px;min-width:0;font-variant-numeric:tabular-nums;font-size:12px;color:#ddd;white-space:nowrap}
.a-bar .pv-b[hidden]{display:none}
.a-bar .pv-b button{flex:none;justify-content:center;width:22px;height:22px;padding:0;border:0;background:none;color:#fff;cursor:pointer}
.a-bar .pv-b button:hover{background:#ffffff26}
.a-bar .pv-b .pv-t{padding:0;width:auto;font:inherit;color:inherit}
.pv-b svg{width:13px;height:13px;fill:currentColor;stroke:none}
.pv-b input{flex:1;min-width:40px;width:0;margin:0 6px;accent-color:#3f68d8;cursor:pointer;touch-action:none}
.pv-b input:disabled{opacity:.4;cursor:default}
.pv-b i{font-style:normal;padding:0 3px}
@media (max-width:820px) and (min-height:501px){.a-bar.con-medios{flex-wrap:wrap;height:auto;padding-top:4px;padding-bottom:2px}.a-bar .pv-b{flex:1 0 100%;flex-wrap:wrap;gap:4px}
 .a-bar .pv-b button{width:40px;height:34px}.a-bar .pv-b .pv-t{width:auto;height:34px}.pv-b svg{width:17px;height:17px}.pv-b [data-t]{margin-left:auto}
 .pv-b input{order:1;flex:1 0 100%;height:30px;margin:0}}
@media (max-width:820px) and (min-height:501px) and (max-height:720px){.a-bar.con-medios{padding-top:2px;padding-bottom:2px}.a-bar .pv-b{flex-wrap:nowrap;gap:1px;font-size:11px}.a-bar .pv-b button{width:32px;height:30px}.pv-b input{order:0;flex:1 1 0;min-width:40px;margin:0 6px}.a-bar .pv-b [data-t]{margin-left:0}.pv-b i,.a-bar .pv-b .pv-t{display:none}}
/* practicando en el celular hay menos lugar: controles en un renglón y, si es bajo, la imagen más chica para que se vean las fuentes */
@media (max-width:820px) and (min-height:501px){html.practica .a-bar.con-medios{padding-top:2px;padding-bottom:2px}html.practica .a-bar .pv-b{flex-wrap:nowrap;gap:1px;font-size:11px}
 html.practica .a-bar .pv-b button{width:32px;height:30px}html.practica .pv-b input{order:0;flex:1 1 0;min-width:40px;margin:0 6px}html.practica .a-bar .pv-b [data-t]{margin-left:0}html.practica .pv-b i,html.practica .a-bar .pv-b .pv-t{display:none}}
@media (max-width:820px) and (min-height:501px) and (max-height:720px){html.practica:not(.tour) .obs>.tbar,html.practica:not(.tour) .obs>.menu,html.practica .zm{display:none}html.practica .a-pre{padding:0!important}html.practica .a-pre .scr{width:58%;margin:0 auto}html.practica .a-pre .bx{font-size:8px;padding:1px;gap:0}
 html.practica #oLado{max-height:24vh}html.practica #oPrac{padding:8px 12px}html.practica #oPrac .hac{margin-top:6px}}
@media (max-height:500px){.a-bar .pv-b{font-size:10px;gap:0}.pv-b input{margin:0 3px}}`;
document.head.append(est);
const son=document.createElement("video");son.loop=true;son.preload="none";son.playsInline=true;son.poster="video/prueba-vertical.jpg";son.src="video/prueba-vertical.mp4";
let ctx,oido,datos,cuadro=0;
/* escribe solo si cambió */
const pone_=(e,t)=>{if(e.textContent!==t)e.textContent=t};
/* mueve el medidor del canal y la barra de avance */
function pinta(){
 let nivel=0;
 if(oido&&!son.paused){oido.getByteFrequencyData(datos);nivel=datos.reduce((a,b)=>a+b,0)/datos.length/140}
 if(!son.paused&&boton.parentElement&&boton.parentElement.style.visibility==="hidden")son.pause();
 const d=son.duration||DURA,va=son.currentTime;
 if(!buscando)seek.value=parado?0:Math.round(va/d*1000);
 seek.disabled=parado;
 pone_(lleva,parado?"--:--:--":reloj(va));pone_(dura,parado?"--:--:--":restando?"-"+reloj(d-va):reloj(d));
 const m=$("#mix .dv .mt i");if(m)m.style.transform=`scaleY(${(1-Math.min(.85,son.paused||son.muted?.02:nivel*1.05)).toFixed(2)})`}
/* 15 veces por segundo alcanza para el medidor y la barra: redibujar en cada cuadro gastaba de más */
function anda(){if(son.paused){clearInterval(cuadro);cuadro=0;pinta()}else pinta()}
function toca(){
 if(!son.paused){son.pause();return}
 if(!ctx)try{ctx=new AudioContext;oido=ctx.createAnalyser();oido.fftSize=128;oido.smoothingTimeConstant=.7;datos=new Uint8Array(oido.frequencyBinCount);
  ctx.createMediaElementSource(son).connect(oido);oido.connect(ctx.destination)}catch(e){ctx=oido=null}
 if(ctx)ctx.resume();
 son.play().catch(()=>{})}
const icono=d=>`<svg viewBox="0 0 12 12" aria-hidden="true"><path d="${d}"/></svg>`,PLAY=icono("M2 1l9 5-9 5z"),PAUSA=icono("M2 1h2.5v10H2zM7.5 1H10v10H7.5z"),PARA=icono("M2 2h8v8H2z"),
 ANTES=icono("M1 1h2v10H1zM11 1L4 6l7 5z"),DESPUES=icono("M9 1h2v10H9zM1 1l7 5-7 5z");
const DURA=51.3,reloj=s=>[s/3600,s/60%60,s%60].map(n=>String(Math.floor(Math.max(0,n))).padStart(2,"0")).join(":");
const boton=document.createElement("div");boton.className="pv-v";boton.append(son);
/* los controles de medios, en la franja de la fuente elegida */
const barra=document.createElement("div");barra.className="pv-b";barra.hidden=true;
barra.innerHTML=`<button type="button" aria-label="Empezar">${PAUSA}</button><button type="button" aria-label="Video anterior">${ANTES}</button><button type="button" aria-label="Parar">${PARA}</button><button type="button" aria-label="Video siguiente">${DESPUES}</button><input type="range" min="0" max="1000" value="0" disabled aria-label="Línea de tiempo del video"><span data-t>--:--:--</span><i>/</i><button type="button" class="pv-t" aria-label="Duración: tocá para ver cuánto falta">--:--:--</button>`;
const [sigue,antes,para,despues,seek,lleva,,dura]=barra.children,franja=$(".a-bar"),elegida=$("#fsel");
let parado=true,restando=false,apagado=false,dentro=false;
/* como en OBS: con el video parado la fuente no muestra nada */
const seVe=()=>boton.parentElement&&boton.parentElement.classList.toggle("sinvideo",apagado);
function boton1(){const va=!son.paused,[d,n]=va?[PAUSA,"Pausar"]:parado?[PAUSA,"Empezar"]:[PLAY,"Reproducir"];sigue.innerHTML=d;sigue.setAttribute("aria-label",n)}
function detiene(){parado=true;apagado=true;seVe();son.pause();if(son.readyState)son.currentTime=0;son.load();boton1();pinta()}
if(franja)franja.append(barra);
let buscando=false;
barra.addEventListener("click",e=>{e.stopPropagation();
 if(sigue.contains(e.target))toca();
 else if(para.contains(e.target))detiene();
 else if(dura.contains(e.target)){restando=!restando;pinta()}
 /* hay un solo video en la lista: anterior y siguiente lo empiezan de nuevo */
 else if(!parado&&(antes.contains(e.target)||despues.contains(e.target))){son.currentTime=0;pinta()}});
seek.addEventListener("input",()=>{buscando=true;if(son.duration){son.currentTime=seek.value/1000*son.duration;pinta()}});
seek.addEventListener("change",()=>buscando=false);
/* como en OBS: los controles aparecen solo con un video elegido */
function medios(){
 const ve=boton.isConnected&&(elegida.textContent===F.vlc.n);
 barra.hidden=!ve;franja.classList.toggle("con-medios",ve);if(ve)pinta()}
if(elegida)new MutationObserver(medios).observe(elegida,{childList:true});
son.addEventListener("play",()=>{parado=false;apagado=false;seVe();boton1();if(!cuadro)cuadro=setInterval(anda,66)});
son.addEventListener("pause",()=>{boton1();pinta()});
document.addEventListener("visibilitychange",()=>{if(document.hidden)son.pause()});
/* su canal en el mezclador: igual a los demás, pero mueve el sonido del video */
function canal(){
 if(mix.querySelector(".dv"))return;
 const otro=mix.querySelector(".ch");if(!otro)return;
 const c=otro.cloneNode(true);c.classList.remove("mut");c.classList.add("dv");
 [c,...c.querySelectorAll("*")].forEach(e=>["data-ch","data-k","data-w","data-m"].forEach(a=>e.removeAttribute(a)));
 const nm=c.querySelector(".nm"),db=c.querySelector(".dbv"),fd=c.querySelector(".fd"),sl=c.querySelector(".sl i"),mudo=c.querySelector(".bt button");
 nm.textContent="Video";fd.setAttribute("aria-label","Volumen del video de prueba");
 const muestra=()=>{c.classList.toggle("mut",son.muted);sl.style.top=((1-son.volume)*100).toFixed(0)+"%";db.textContent=(son.volume?(20*Math.log10(son.volume)).toFixed(1):"-inf")+" dB"};
 c.addEventListener("click",e=>{e.stopPropagation();if(mudo&&mudo.contains(e.target)){son.muted=!son.muted;muestra()}});
 const pone=e=>{const b=c.querySelector(".sl").getBoundingClientRect();son.volume=Math.max(0,Math.min(1,1-(e.clientY-b.top)/b.height));muestra()};
 fd.style.touchAction="none";
 fd.addEventListener("pointerdown",e=>{e.stopPropagation();fd.setPointerCapture(e.pointerId);pone(e)});
 fd.addEventListener("pointermove",e=>{if(fd.hasPointerCapture(e.pointerId))pone(e)});
 mix.prepend(c);muestra()}
/* al entrar a la escena arranca solo y al salir se corta, como una fuente de video de OBS */
function arma(){
 const caja=[...scr.querySelectorAll(".bx.cV")].find(b=>/vertical/.test(b.textContent));
 if(!caja){if(dentro){dentro=false;detiene();apagado=false}const c=mix.querySelector(".dv");if(c)c.remove();boton.remove();medios();return}
 if(!caja.contains(boton)){caja.append(boton);seVe();medios()}
 canal();
 if(dentro)return;dentro=true;
 /* el navegador solo deja sonar después de un toque, y durante una explicación no arranca */
 setTimeout(()=>{if(dentro&&son.paused&&!document.hidden&&navigator.userActivation?.hasBeenActive&&!(typeof TV==="object"&&TV.on))toca()},0)}
/* tocar el video en la imagen elige su fuente */
scr.addEventListener("click",e=>{if(dentro&&e.target.closest(".bx.cV"))pick("vlc")});
new MutationObserver(arma).observe(scr,{childList:true});
new MutationObserver(arma).observe(mix,{childList:true});
arma();
})();
