/* OBS: guía interactiva para armar una escena desde cero, con ejemplos.
   La persona hace cada paso (toca, elige, arrastra). Solo redibuja cuando pasa algo: no hay relojes ni animaciones de fondo. */
(()=>{
const ID="escena-desde-cero";
const $=(s,r)=>r.querySelector(s);

/* tipos que ofrece OBS en "Añadir fuente" */
const TIPOS={
 imagen:["Imagen","Una foto fija: un fondo o un logo."],
 camara:["Dispositivo de captura de video","Una cámara o capturadora."],
 vlc:["Fuente de vídeo VLC","Una lista de videos."],
 web:["Navegador","Una página web adentro de OBS."],
 color:["Color","Un rectángulo de un solo color."],
 audio:["Captura de entrada audio","Un micrófono. No se ve en pantalla."]};

/* cada fuente: tipo correcto, lugar final [x,y,ancho,alto] en % y la explicación */
const FUENTE={
 fondo:{n:"FONDO",t:"imagen",en:[0,0,100,100],
  que:"El fondo es la base de la escena: todo lo demás se apoya encima.",
  por:"Se agrega primero, así queda debajo de todo.",ej:"Una imagen de 1920 × 1080 con los colores del programa."},
 cam:{n:"Cámara general",t:"camara",en:[5,9,58,58],
  que:"La cámara muestra a quienes conducen.",
  por:"Si la cámara ya existe en otra escena, OBS deja reutilizarla con «Añadir fuente existente»: los filtros se comparten.",ej:"La toma de toda la mesa, para presentar el programa."},
 camD:{n:"Cámara derecha",t:"camara",en:[2,18,47,47],
  que:"La primera de las dos cámaras de la entrevista.",
  por:"Va a la izquierda de la pantalla, mirando hacia el centro.",ej:"Quien hace las preguntas."},
 camI:{n:"Cámara izquierda",t:"camara",en:[51,18,47,47],
  que:"La segunda cámara, con el mismo tamaño que la primera.",
  por:"Dos imágenes iguales y alineadas se ven prolijas.",ej:"La persona invitada."},
 camV:{n:"Cámara general",t:"camara",en:[42,9,54,54],
  que:"La cámara queda al lado del video, para ver las reacciones.",
  por:"El video es el tema, pero quien conduce no tiene que desaparecer.",ej:"Las caras mientras pasa un clip."},
 vlc:{n:"Vídeos",t:"vlc",en:[5,5,30,90],
  que:"Reproduce los videos cargados en una lista.",
  por:"Un video vertical entra entero si ocupa todo el alto, a un costado.",ej:"Un reel del programa o un clip para comentar."},
 chat:{n:"Chat en vivo",t:"web",en:[67,9,28,58],
  que:"El chat es una página web: por eso se agrega como Navegador y se le pega el enlace.",
  por:"A un costado se lee sin tapar a nadie.",ej:"Los mensajes de YouTube y Twitch juntos."},
 chatV:{n:"Chat en vivo",t:"web",en:[42,68,54,27],
  que:"El chat es una página web: se agrega como Navegador y se le pega el enlace.",
  por:"Abajo de la cámara queda libre y legible.",ej:"Las opiniones sobre el video."},
 titulo:{n:"Título",t:"web",en:[18,74,64,13],
  que:"El título dice de qué se está hablando.",
  por:"Abajo y centrado es donde la gente lo busca.",ej:"«¿La IA nos va a reemplazar?»"},
 logo:{n:"Logo",t:"imagen",en:[87,73,10,20],
  que:"El logo identifica al programa.",
  por:"Se agrega último para que quede adelante de todo, chico y en una esquina.",ej:"Una imagen PNG sin fondo."},
 logoV:{n:"Logo",t:"imagen",en:[86,66,11,22],
  que:"El logo identifica al programa.",
  por:"Se agrega último para que quede adelante de todo.",ej:"Una imagen PNG sin fondo."}};
FUENTE.logoV.en=[2,3,9,16];

const EJEMPLOS=[
 {id:"charla",t:"Charla con chat",d:"Una cámara grande y los mensajes del público.",nombre:"CHARLA",f:["fondo","cam","chat","logo"]},
 {id:"video",t:"Reaccionar a un video",d:"Un video vertical, la cámara y el chat.",nombre:"VIDEO Y CHAT",f:["fondo","vlc","camV","chatV","logoV"]},
 {id:"entrevista",t:"Entrevista",d:"Dos cámaras iguales y el título del tema.",nombre:"ENTREVISTA",f:["fondo","camD","camI","titulo","logo"]}];

const CSS=`.tu{position:fixed;inset:0;z-index:1000;display:grid;grid-template:auto minmax(0,1fr)/minmax(0,1fr) 360px;background:#14161c;color:#e9ebf2;font:14px/1.45 "Segoe UI",system-ui,sans-serif}
.tu *{box-sizing:border-box}.tu [hidden]{display:none!important}
.tu button,.tu input{font:inherit;color:inherit}.tu button{cursor:pointer;border:1px solid #454a5a;border-radius:4px;background:#2b2f3a;padding:7px 12px}
.tu button:hover{background:#383d4b}.tu button:focus-visible,.tu input:focus-visible{outline:2px solid #6ea8ff;outline-offset:2px}
.tu button:disabled{opacity:.4;cursor:default}
.tu-h{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:8px 14px;border-bottom:1px solid #30343f;background:#1b1e26}
.tu-h b{flex:none;font-size:15px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tu-h progress{flex:1;min-width:40px;height:6px;accent-color:#3f7dff}
.tu-h span{font-variant-numeric:tabular-nums;color:#aab0c0;font-size:12px;white-space:nowrap}
.tu-o{display:flex;flex-direction:column;gap:8px;padding:12px;min-width:0;min-height:0}
.tu-v{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;container-type:size}
.tu-s{position:relative;width:min(100cqw,177.78cqh);aspect-ratio:16/9;background:#000;outline:1px solid #454a5a;container-type:inline-size;touch-action:none;user-select:none;overflow:hidden}
.tu-s.aire{outline:3px solid #e3202c}.tu-s.aire::after{content:"AL AIRE";position:absolute;right:6px;top:6px;background:#e3202c;font-weight:800;font-size:11px;padding:2px 8px;border-radius:3px;z-index:20}
.tu-x{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;font-size:2.4cqw;font-weight:700;pointer-events:none}
.tu-x.mueve{pointer-events:auto;cursor:move;outline:2px solid #f00;overflow:visible;touch-action:none}
.tu-x u{position:absolute;width:var(--t);height:var(--t);transform:translate(-50%,-50%);touch-action:none;text-decoration:none}
.tu-x u::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;background:#f00}
.tu-x span{flex:none;max-width:100%;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.tu-g{position:absolute;border:2px dashed #ffd24a;background:#ffd24a14;pointer-events:none;z-index:15}
.k-fondo{background:linear-gradient(135deg,#1b1650,#3a1f6b 55%,#14345f)}
.k-cam,.k-camV{background:url(img/web/sala-obs.webp) 50% 60%/cover}.k-camD{background:url(img/web/sala-obs-der.webp) 50% 60%/cover}.k-camI{background:url(img/web/sala-obs-izq.webp) 50% 60%/cover}
.k-vlc{background:url(video/prueba-vertical.jpg) 50% 50%/cover #000}
.k-chat,.k-chatV{background:#0d1030e6;border:1px solid #6a70a0;flex-direction:column;align-items:flex-start;justify-content:flex-end;padding:1.2cqw;font-weight:400;text-align:left;font-size:2.1cqw;line-height:1.5}
.k-chat b,.k-chatV b{color:#ff86b0}
.k-titulo{background:#f4f5fb;color:#161a2b;border-left:1.2cqw solid #7b4dff}
.k-logo,.k-logoV{background:url(img/logo-chico.webp) center/contain no-repeat}
.tu-d{display:grid;grid-template-columns:1fr 1.35fr;gap:8px;height:34%;min-height:150px}
.tu-p{display:flex;flex-direction:column;min-height:0;border:1px solid #30343f;background:#1b1e26}
.tu-p h3{margin:0;padding:5px 10px;font-size:12px;background:#3a3f4d}
.tu-p ul{flex:1;min-height:0;overflow:auto;list-style:none;margin:0;padding:0}.tu-p li{padding:4px 10px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:13px}.tu-p li.on{background:#2f4fb0}
.tu-p footer{display:flex;gap:4px;padding:4px}.tu-p footer button{padding:2px 12px;min-height:30px}
.tu-g2{border-left:1px solid #30343f;background:#1b1e26;display:flex;flex-direction:column;min-height:0}
.tu-c{flex:1;overflow:auto;padding:16px 18px}
.tu-c h2{margin:0 0 8px;font-size:19px;line-height:1.25;text-wrap:balance}.tu-c p{margin:0 0 10px;max-width:62ch}
.tu-c .haz{background:#26304a;border-left:3px solid #ffd24a;padding:9px 12px}
.tu-c dl{margin:12px 0 0;font-size:13px;color:#b9bfce}.tu-c dt{font-weight:700;color:#e9ebf2}.tu-c dd{margin:0 0 8px}
.tu .err{color:#ffb4a8;margin:0 0 8px}
.tu-c .op{display:block;width:100%;text-align:left;margin:0 0 8px;padding:11px 14px}.tu-c .op small{display:block;color:#aab0c0}
.tu-b{display:flex;gap:8px;padding:10px 14px;border-top:1px solid #30343f}.tu-b button{flex:1}.tu button.pri{background:#2f5fd0;border-color:#2f5fd0;color:#fff}
.tu button.aca,.tu input.aca{box-shadow:0 0 0 3px #ffd24a}
.tu-m{position:absolute;inset:0;background:#0009;display:flex;align-items:center;justify-content:center;padding:12px;z-index:30}
.tu-m>div{background:#23262f;border:1px solid #4a4f5f;border-radius:6px;width:min(380px,100%);max-height:100%;display:flex;flex-direction:column}
.tu-m h4{margin:0;padding:9px 12px;background:#3a3f4d;font-size:13px}.tu-m .in{overflow:auto;padding:10px 12px}.tu-m input{width:100%;background:#15171e;border:1px solid #4a4f5f;border-radius:4px;padding:8px 10px;margin-bottom:10px}
.tu-m .in button{display:block;width:100%;text-align:left;margin-bottom:4px}
.tu-o{position:relative}
@media (max-width:820px) and (orientation:portrait){
 .tu{grid-template:auto auto minmax(0,1fr)/minmax(0,1fr)}
 .tu-o{padding:6px;gap:6px}.tu-v{flex:none;height:54vw;max-height:30dvh}.tu-d{height:auto;min-height:0}.tu-p ul{height:76px;flex:none}
 .tu-g2{border-left:0;border-top:1px solid #30343f}.tu-c{padding:10px 12px}.tu-c h2{font-size:16px}
 .tu-m{position:fixed}.tu-b{padding:6px 10px}}
@media (max-height:500px){.tu{grid-template-columns:minmax(0,1fr) 300px}.tu-h{padding:4px 10px}.tu-o{padding:6px}.tu-d{min-height:0;height:40%}.tu-c{padding:8px 12px}.tu-b{padding:5px}.tu-m{position:fixed}}`;

let raiz,antes,E,tapado=[];

/* ---------- los pasos de cada ejemplo ---------- */
function pasos(ej){
 const P=[{k:"escena"},{k:"nombre"}];
 ej.f.forEach(f=>{P.push({k:"mas",f},{k:"tipo",f});if(f!=="fondo")P.push({k:"poner",f})});
 P.push({k:"capas"},{k:"aire"},{k:"fin"});
 return P}
/* cómo quedó todo justo antes del paso i: así "Atrás" no necesita deshacer nada */
function estado(i){
 const P=E.P,s={escena:null,lista:[],caja:{},aire:false};
 for(let j=0;j<i;j++){const p=P[j];
  if(p.k==="nombre")s.escena=E.nombre;
  if(p.k==="tipo"){const f=FUENTE[p.f],[x,y,w,h]=f.en;s.lista.unshift(p.f);
   s.caja[p.f]=p.f==="fondo"?[x,y,w,h]:[50-w*.3,50-h*.3,w*.6,h*.6]}
  if(p.k==="poner")s.caja[p.f]=[...FUENTE[p.f].en];
  if(p.k==="aire")s.aire=true}
 return s}
function va(i){E.i=Math.max(0,Math.min(E.P.length-1,i));E.s=estado(E.i);E.error="";
 /* el desafío de las capas: el fondo se subió arriba de todo */
 if(E.P[E.i].k==="capas")E.s.lista=["fondo",...E.s.lista.filter(f=>f!=="fondo")];
 cierraMini();dibuja();enfoca()}
/* al redibujar se pierde el foco del teclado: vuelve a la explicación */
function enfoca(){if(!raiz.contains(document.activeElement))$(".tu-c",raiz).focus({preventScroll:true})}
const sigue=()=>va(E.i+1);

/* ---------- textos ---------- */
function texto(){
 const p=E.P[E.i],f=p.f&&FUENTE[p.f],ej=E.ej,dato=f?`<dl><dt>Para qué sirve</dt><dd>${f.que}</dd><dt>Por qué así</dt><dd>${f.por}</dd><dt>Ejemplo</dt><dd>${f.ej}</dd></dl>`:"";
 const haz=t=>`<p class="haz">${t}</p>${E.error&&p.k==="poner"?`<p class="err" role="alert">${E.error}</p>`:""}`;
 switch(p.k){
  case"escena":return`<h2>Creá la escena</h2><p>Una escena es una pantalla ya armada. En el vivo se pasa de una a otra con un clic.</p>${haz("En el panel <b>Escenas</b>, tocá el botón <b>+</b>.")}`;
  case"nombre":return`<h2>Ponele nombre</h2><p>Un buen nombre dice qué se ve. Durante el vivo no hay tiempo para adivinar.</p>${haz("Dejá el nombre sugerido o escribí otro, y tocá <b>Aceptar</b>.")}<dl><dt>Ejemplo</dt><dd>«${ej.nombre}» se entiende al instante. «Escena 2» no.</dd></dl>`;
  case"mas":return`<h2>Agregá: ${f.n}</h2>${haz("En el panel <b>Fuentes</b>, tocá el botón <b>+</b>.")}${dato}`;
  case"tipo":return`<h2>¿Qué tipo de fuente es?</h2>${haz(`Para «${f.n}», elegí el tipo correcto en la ventana.`)}${dato}`;
  case"poner":return`<h2>Acomodá: ${f.n}</h2>${haz("Arrastrala hasta el recuadro amarillo. Para cambiar el tamaño, tirá de un cuadradito rojo.")}<p>Cuando queda cerca, se encaja sola.</p>${dato}`;
  case"capas":return`<h2>Algo tapa todo</h2><p>El fondo se subió al primer lugar de la lista y ahora no se ve nada. En OBS, lo que está <b>arriba en la lista tapa</b> a lo que está abajo.</p>${haz("Con <b>FONDO</b> elegido, tocá la flecha <b>▼</b> hasta que quede último.")}`;
  case"aire":return`<h2>Revisá y salí al aire</h2><p>Antes de mostrarla: que nada quede cortado, que no se tapen las caras y que el texto se lea.</p><p>En OBS, el <b>Modo Estudio</b> permite mirar una escena sin que el público la vea.</p>${haz("Si está todo bien, tocá <b>Transición</b>.")}`;
  default:return`<h2>Escena terminada</h2><p>Armaste «${E.nombre.replace(/</g,"&lt;")}» desde cero.</p><p>El orden que sirve siempre:</p><p class="haz">${ej.f.map(f=>FUENTE[f].n).join(", después ")}.</p><p>De atrás hacia adelante: primero el fondo, al final lo chico.</p><button class="op" data-a="otro">Probar otro ejemplo<small>Cambia qué se agrega y dónde va.</small></button><button class="op" data-a="salir">Volver a OBS<small>Para probarlo en el simulador.</small></button>`}}

/* ---------- dibujo ---------- */
const CHAT="<span><b>mate_frio</b> ¡Llegué!</span><span><b>pixel_22</b> buenas buenas</span><span><b>nube_azul</b> se escucha bien</span>";
function imagen(){
 const S=$(".tu-s",raiz),p=E.P[E.i],lista=E.s.lista,mueve=p.k==="poner"?p.f:null;
 S.classList.toggle("aire",E.s.aire);
 S.innerHTML=[...lista].reverse().map((f,i)=>{const[x,y,w,h]=E.s.caja[f];
  return`<div class="tu-x k-${f}${f===mueve?" mueve":""}" data-f="${f}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;z-index:${i+1}">${/chat/.test(f)?CHAT:f==="titulo"?"¿La IA nos va a reemplazar?":""}${f===mueve?[[0,0],[1,0],[0,1],[1,1]].map(([a,b])=>`<u data-x="${a}" data-y="${b}" style="left:${a*100}%;top:${b*100}%;cursor:${a===b?"nwse":"nesw"}-resize"></u>`).join(""):""}</div>`}).join("")
  +(mueve?(([x,y,w,h])=>`<div class="tu-g" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"></div>`)(FUENTE[mueve].en):"")}
/* los cuadraditos se agarran cómodos sin tapar una fuente chica */
function agarre(x){if(x)x.style.setProperty("--t",Math.round(Math.max(10,Math.min(26,Math.min(x.offsetWidth,x.offsetHeight)/2.5)))+"px")}
function dibuja(){
 const p=E.P[E.i];
 if(!E.ej)return;
 imagen();agarre($(".mueve",raiz));
 $("[data-l=esc]",raiz).innerHTML=`<li>CAMARA GENERAL</li>${E.s.escena?`<li class="on">${E.nombre.replace(/</g,"&lt;")}</li>`:""}`;
 const sel=p.k==="capas"?"fondo":p.k==="poner"?p.f:E.s.lista[0];
 $("[data-l=fue]",raiz).innerHTML=E.s.lista.map(f=>`<li class="${f===sel?"on":""}">${FUENTE[f].n}</li>`).join("");
 $(".tu-c",raiz).innerHTML=texto();$(".tu-c",raiz).scrollTop=0;
 $("progress",raiz).value=E.i/(E.P.length-1);$(".tu-h span",raiz).textContent=`Paso ${Math.min(E.i+1,E.P.length-1)} de ${E.P.length-1}`;
 $("[data-a=atras]",raiz).disabled=E.i===0;
 const sol=$("[data-a=solo]",raiz);sol.hidden=p.k==="fin";sol.textContent=p.k==="aire"?"Transición":"Hacelo por mí";
 raiz.querySelectorAll(".aca").forEach(e=>e.classList.remove("aca"));
 const marca={escena:"[data-a=masEsc]",mas:"[data-a=masFue]",capas:"[data-a=baja]",aire:"[data-a=solo]"}[p.k];
 if(marca)$(marca,raiz).classList.add("aca");
 if(p.k==="nombre")mini(`<h4>Añadir escena</h4><div class="in"><input value="${E.nombre.replace(/"/g,"&quot;")}" maxlength="28" aria-label="Nombre de la escena"><button class="pri aca" data-a="acepta">Aceptar</button></div>`);
 if(p.k==="tipo")mini(`<h4>Añadir fuente para «${FUENTE[p.f].n}»</h4><div class="in"><p class="err" role="alert" hidden></p>${Object.entries(TIPOS).map(([k,[n]])=>`<button data-tipo="${k}">${n}</button>`).join("")}</div>`)}
function cierraMini(){$(".tu-m",raiz)?.remove()}
function mini(h){cierraMini();const d=document.createElement("div");d.className="tu-m";d.innerHTML=`<div role="dialog">${h}</div>`;$(".tu-o",raiz).append(d);
 const i=$("input",d);if(i&&matchMedia("(pointer:fine)").matches){i.focus();i.select()}}
function elegirEjemplo(){
 E.ej=null;cierraMini();
 $(".tu-s",raiz).innerHTML="";$(".tu-s",raiz).classList.remove("aire");raiz.querySelectorAll("[data-l]").forEach(u=>u.innerHTML="");
 $(".tu-c",raiz).innerHTML=`<h2>¿Qué escena querés armar?</h2><p>Vas a hacer cada paso como en OBS. No rompe nada: es una práctica.</p>`+EJEMPLOS.map(e=>`<button class="op" data-ej="${e.id}">${e.t}<small>${e.d}</small></button>`).join("");
 $("progress",raiz).value=0;$(".tu-h span",raiz).textContent="";
 $("[data-a=atras]",raiz).disabled=true;$("[data-a=solo]",raiz).hidden=true;raiz.querySelectorAll(".aca").forEach(e=>e.classList.remove("aca"));enfoca()}

/* ---------- acciones ---------- */
function aceptar(){const i=$(".tu-m input",raiz);E.nombre=(i&&i.value.trim())||E.ej.nombre;sigue()}
function bajar(){const l=E.s.lista,i=l.indexOf("fondo");if(i<l.length-1){[l[i],l[i+1]]=[l[i+1],l[i]]}
 if(l[l.length-1]==="fondo")return sigue();
 imagen();$("[data-l=fue]",raiz).innerHTML=l.map(f=>`<li class="${f==="fondo"?"on":""}">${FUENTE[f].n}</li>`).join("")}
function clic(ev){
 const b=ev.target.closest("button");if(!b)return;
 const a=b.dataset.a,p=E.ej&&E.P[E.i];
 if(a==="salir")return cerrar();
 if(a==="otro")return elegirEjemplo();
 if(b.dataset.ej){E.ej=EJEMPLOS.find(e=>e.id===b.dataset.ej);E.nombre=E.ej.nombre;E.P=pasos(E.ej);return va(0)}
 if(!p)return;
 if(a==="atras")return va(E.i-1);
 if(a==="solo")return p.k==="nombre"?aceptar():sigue();
 if(a==="masEsc"&&p.k==="escena")return sigue();
 if(a==="acepta")return aceptar();
 if(a==="masFue"&&p.k==="mas")return sigue();
 if(a==="baja"&&p.k==="capas")return bajar();
 if(b.dataset.tipo&&p.k==="tipo"){
  if(b.dataset.tipo===FUENTE[p.f].t)return sigue();
  E.error=p.f==="fondo"&&b.dataset.tipo==="color"?"«Color» sirve para un fondo liso, pero este fondo es una imagen. Elegí el que muestra una foto.":`«${TIPOS[b.dataset.tipo][0]}» no es: ${TIPOS[b.dataset.tipo][1].toLowerCase()} Probá con otro.`;
  /* el aviso va adentro de la ventana: en el celular la ventana tapa la explicación */
  const av=$(".tu-m .err",raiz);av.textContent=E.error;av.hidden=false;b.disabled=true}}

/* arrastrar y cambiar el tamaño (sin deformar), y encajar cuando queda cerca */
let g=null;
function toma(ev){
 const x=ev.target.closest(".mueve");if(!x||ev.button)return;ev.preventDefault();
 const u=ev.target.closest("u"),S=$(".tu-s",raiz),r=S.getBoundingClientRect(),f=x.dataset.f;
 g={x,f,r,x0:ev.clientX,y0:ev.clientY,c:[...E.s.caja[f]],u:u&&[+u.dataset.x,+u.dataset.y]};S.setPointerCapture(ev.pointerId)}
function mueve(ev){
 if(!g)return;const dx=(ev.clientX-g.x0)/g.r.width*100,dy=(ev.clientY-g.y0)/g.r.height*100;let[x,y,w,h]=g.c;
 if(g.u){const[a,b]=g.u,kx=(w+(a?dx:-dx))/w,ky=(h+(b?dy:-dy))/h;let k=Math.abs(kx-1)>Math.abs(ky-1)?kx:ky;
  k=Math.max(8/w,Math.min(k,100/w,100/h));const nw=w*k,nh=h*k;if(!a)x+=w-nw;if(!b)y+=h-nh;w=nw;h=nh}
 else{x+=dx;y+=dy}
 x=Math.max(0,Math.min(100-w,x));y=Math.max(0,Math.min(100-h,y));
 E.s.caja[g.f]=[x,y,w,h];Object.assign(g.x.style,{left:x+"%",top:y+"%",width:w+"%",height:h+"%"})}
function suelta(){
 if(!g)return;const c=E.s.caja[g.f],m=FUENTE[g.f].en,f=g.f;g=null;
 const cerca=Math.abs(c[0]-m[0])<6&&Math.abs(c[1]-m[1])<6&&Math.abs(c[2]-m[2])<7;
 if(cerca)return sigue();
 /* en el lugar pero chico (o grande): se lo dice */
 if(Math.abs(c[0]+c[2]/2-m[0]-m[2]/2)<8&&Math.abs(c[1]+c[3]/2-m[1]-m[3]/2)<8){E.error=`Ya está en su lugar. Ahora falta ${c[2]<m[2]?"agrandarla":"achicarla"} desde un cuadradito rojo.`;$(".tu-c",raiz).innerHTML=texto()}
 E.s.caja[f]=c}

function abrir(){
 if(raiz)return;
 if(!document.getElementById("tu-css")){const s=document.createElement("style");s.id="tu-css";s.textContent=CSS;document.head.append(s)}
 antes=document.activeElement;
 /* lo que esté sonando o explicando atrás se frena */
 document.querySelectorAll("video,audio").forEach(v=>v.pause());
 raiz=document.createElement("div");raiz.className="tu";raiz.setAttribute("role","dialog");raiz.setAttribute("aria-modal","true");raiz.setAttribute("aria-label","Guía: armar una escena desde cero");
 raiz.innerHTML=`<header class="tu-h"><b>Escena desde cero</b><progress max="1" value="0"></progress><span></span><button data-a="salir" aria-label="Cerrar la guía">Cerrar</button></header>
<div class="tu-o"><div class="tu-v"><div class="tu-s"></div></div><div class="tu-d">
<section class="tu-p"><h3>Escenas</h3><ul data-l="esc"></ul><footer><button data-a="masEsc" aria-label="Agregar escena">+</button></footer></section>
<section class="tu-p"><h3>Fuentes</h3><ul data-l="fue"></ul><footer><button data-a="masFue" aria-label="Agregar fuente">+</button><button data-a="baja" aria-label="Bajar la fuente">▼</button></footer></section></div></div>
<aside class="tu-g2"><div class="tu-c" aria-live="polite" tabindex="-1"></div><div class="tu-b"><button data-a="atras">Atrás</button><button class="pri" data-a="solo">Hacelo por mí</button></div></aside>`;
 document.body.append(raiz);
 /* mientras está abierta, lo de atrás no recibe toques ni teclado */
 tapado=[...document.body.children].filter(e=>e!==raiz&&!e.inert);tapado.forEach(e=>e.inert=true);
 addEventListener("keydown",teclas,true);
 raiz.addEventListener("click",ev=>{ev.stopPropagation();clic(ev)});
 const S=$(".tu-s",raiz);S.addEventListener("pointerdown",toma);S.addEventListener("pointermove",mueve);S.addEventListener("pointerup",suelta);S.addEventListener("pointercancel",suelta);
 E={};elegirEjemplo();$("[data-ej]",raiz).focus()}
function teclas(ev){ev.stopImmediatePropagation();
 if(ev.key==="Escape"){ev.preventDefault();cerrar()}
 else if(ev.key==="Enter"&&ev.target.matches?.(".tu input")){ev.preventDefault();aceptar()}}
function cerrar(){if(!raiz)return;removeEventListener("keydown",teclas,true);tapado.forEach(e=>e.inert=false);raiz.remove();raiz=null;g=null;antes?.focus?.()}

/* se abre desde Aprender, el buscador o un enlace, igual que las otras guías */
const otras=window.ver;
window.ver=function(r,...a){if((r&&r.id||r)===ID){
  /* dentro del recuadro del portal no entra: se abre la página entera */
  if(document.documentElement.classList.contains("marco")){try{parent.location.href="obs.html#ver-"+ID;return true}catch(e){}}
  /* si había otra explicación andando, se corta */
  if(typeof TV==="object"&&TV.on&&typeof salir==="function")salir();
  if(typeof hide==="function")hide();return abrir()}cerrar();return otras.call(this,r,...a)};
/* el portal y los enlaces pueden pedir esta guía antes de que cargue este archivo: se vuelve a pedir */
setTimeout(()=>{if(typeof TV==="object"&&TV.on&&TV.rec&&TV.rec.id===ID)window.ver(ID)},0);
})();
