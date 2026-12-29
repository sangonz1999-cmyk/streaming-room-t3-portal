/* OBS: la ventana de Filtros muestra la cámara y los controles la cambian.
   Deslizadores que se mueven, ojito para prender y apagar cada filtro y forma de la máscara. */
(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],pg=$("#pg"),nav=$("#nav");
if(!pg||!nav)return;
const est=document.createElement("style");
est.textContent=`.cam.cA,.cam.cB,.cam.cC{background:#0b1420 url(img/web/sala-obs.webp) 50% 60%/cover no-repeat;align-items:start;padding-top:4px;text-shadow:0 1px 3px #000,0 0 8px #000}
.cam.cB{background-image:url(img/web/sala-obs-der.webp)}.cam.cC{background-image:url(img/web/sala-obs-izq.webp)}
#pg .pv{position:sticky;top:0;z-index:3}.pv .rot{position:absolute;left:6px;top:5px;white-space:nowrap;line-height:1.2;font-size:12px;z-index:2;text-shadow:0 1px 3px #000,0 0 8px #000}
.pv .wr{position:relative;display:block;line-height:0}.pv .wr svg{position:absolute;left:0;top:0;overflow:visible}.pv .wr .cam{position:relative}
.cam.dib{background:#0b1020;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;position:relative;overflow:hidden;font-size:12px;padding:0;line-height:1.25}
.cam.d-redes{background:linear-gradient(140deg,#24407c,#152345)}
.cam.d-fondo{background:linear-gradient(140deg,#4b3a86,#251d49 60%,#152345)}
.cam.d-titulo{justify-content:flex-end;padding-bottom:10px;background:linear-gradient(140deg,#24407c,#152345)}
span.d-titulo{background:#000;border:1px solid #fff5;padding:4px 18px}
span.d-logo{display:flex;flex-direction:column;align-items:center;gap:4px;line-height:1.2}.d-logo img{height:46px}
span.d-color{position:absolute;inset:6px;border:5px solid transparent;border-image:linear-gradient(90deg,#3f68d8,#c13ca0,#ff8a3d) 1}
span.d-chat{display:flex;flex-direction:column;gap:3px;align-items:flex-start;font-weight:400;font-size:10px;line-height:1.25;max-width:100%;overflow:hidden;white-space:nowrap}.d-chat i{font-style:normal}.d-chat b{color:#ff6b8a}
.d-play{width:0;height:0;border-left:20px solid #fff;border-top:12px solid transparent;border-bottom:12px solid transparent;flex:none}
.d-barra{position:absolute;left:10px;right:10px;bottom:8px;height:4px;background:#ffffff40}.d-barra i{display:block;height:100%;width:40%;background:#3f68d8}
.d-nav{position:absolute;left:0;right:0;top:0;height:14px;background:#2b2f3a radial-gradient(circle 3px,#ff6b6b 90%,transparent) 8px 50%/10px 10px no-repeat}
.d-huecos{display:flex;gap:6px;width:100%;height:100%;padding:12px 8px;background:linear-gradient(140deg,#4b3a86,#251d49)}.d-huecos i{flex:1;background:#00c853}
.d-onda{display:flex;gap:3px;align-items:center;height:40px}.d-onda i{width:4px;height:30%;background:#5dff9b}.d-onda i:nth-child(3n){height:100%}.d-onda i:nth-child(3n+1){height:60%}
.bx .d-chat{font-size:clamp(8px,.9vw,12px)}.bx span.d-chat,.cam span.d-chat{flex:1;min-height:0;align-self:stretch;justify-content:flex-end;text-align:left;padding:0 4px 2px;white-space:normal;overflow-wrap:anywhere}
.cam span.d-chat{padding:4px 10px}.d-chat i{flex:none;animation:dch .35s ease-out}
@keyframes dch{from{opacity:0;transform:translateY(9px)}}
@media (prefers-reduced-motion:reduce){.d-chat i{animation:none}}
.d-escl{width:34%;max-width:110px}
.capa{position:absolute;inset:0;pointer-events:none;z-index:2}.c-color{position:absolute;inset:0;border:3px solid transparent;border-image:linear-gradient(90deg,#3f68d8,#c13ca0,#ff8a3d) 1}
.c-logo{position:absolute;left:1.5%;top:2.5%;width:8%}
@media (max-width:820px),(max-height:500px){span.d-logo img{height:30px}.cam.dib{gap:2px;font-size:10px}.d-play{border-left-width:14px;border-top-width:8px;border-bottom-width:8px}.d-onda{height:28px}}
.marco-f{display:flex;gap:8px;align-items:center;justify-content:center;width:230px;height:112px;background:linear-gradient(140deg,#4b3a86,#251d49);padding:8px}
.marco-f i{flex:1;height:80px;background:#00c853;position:relative}.marco-f i b{position:absolute;inset:0;background:url(img/web/sala-obs.webp) 50% 60%/cover}
#pg .rg{touch-action:none;cursor:ew-resize}#pg .rg .tk{cursor:ew-resize}
#nav [data-ff] svg,#nav [data-fx] svg{cursor:pointer}
@media (min-width:821px) and (min-height:501px){#pg .pv .cam{width:260px;height:146px;font-size:15px}.marco-f{width:290px;height:146px}.marco-f i{height:104px}}
@media (max-width:820px),(max-height:500px){.marco-f{width:170px;height:76px}.marco-f i{height:54px}}`;
document.head.append(est);
const CAMARA={brio:["cA","Cámara BRIO"],c920:["cB","Cámara C920e"],c922:["cC","Cámara C922"],prod:["cC","Producción"],clonI:["cC","Cámara izquierda"],clonD:["cB","Cámara derecha"],clonM:["cA","Cámara del medio"],fx:["cC","Cámara izquierda"]};
const CROMA={marco2:2,marco3:3,overlay:1,fondo:1},FORMAS=["Rectángulo","Círculo","Elipse","Estrella","Corazón","Squircle"];
const S={},estado=f=>S[f]||(S[f]={v:{},ojo:{},forma:null,inv:false});
/* cómo se escribe el número al mover los controles de color */
const NUM={Gamma:p=>((p-50)*.05).toFixed(2),Contraste:p=>((p-50)*.055).toFixed(2),Luminosidad:p=>((p-50)*.02).toFixed(4),"Saturación":p=>((p-50)/10).toFixed(2),"Cambio de tonalidad":p=>((p-50)*3.6).toFixed(2),Opacidad:p=>(p/100).toFixed(4)};
/* lo que muestra cada fuente que no es una cámara */
const LOGO='<span class="d-logo"><img src="img/logo-chico.webp" alt=""><b>PROGRAMA</b></span>';
const CHAT='<span class="d-chat"><i><b>mate_frio</b> ¡Llegué!</i><i><b>pixel_22</b> buenas buenas</i><i><b>la_rana_verde</b> ¿ya arranca?</i></span>';
const PLAY='<span class="d-play"></span><span class="d-barra"><i></i></span>';
const HUECOS=n=>`<span class="d-huecos">${"<i></i>".repeat(n)}</span>`;
const ONDA='<span class="d-onda">'+"<i></i>".repeat(14)+'</span>';
const DIBUJO={logo:LOGO,redes:'<small>Redes sociales</small>',titulo:'<span class="d-titulo">Título en vivo</span>',color:'<span class="d-color"></span>',chat:CHAT,
 vlc:PLAY+'<small>Video</small>',multi:PLAY+'<small>Multimedia</small>',brave:'<span class="d-nav"></span><small>Ventana de la PC</small>',
 ya:LOGO+'<small>Ya comenzamos</small>',fin:LOGO+'<small>Nos vemos</small>',fondo:'',marco2:HUECOS(2),marco3:HUECOS(3),overlay:HUECOS(2),
 mus:ONDA+'<small>Música</small>',sfx:ONDA+'<small>Efectos</small>'};
function dibuja(){
 const pv=pg.querySelector(".pv"),cam=pv&&pv.querySelector(".cam");if(!cam||cam.dataset.dib)return;
 const n=($("#ttl").textContent.match(/'(.*)'/)||[])[1],f=Object.keys(F).find(k=>F[k].n===n);if(!f)return;
 cam.dataset.dib=f;
 if(CAMARA[f])cam.textContent=CAMARA[f][1];
 else if(f in DIBUJO){cam.className="cam dib d-"+f;cam.innerHTML=DIBUJO[f]}}
/* la imagen de arriba: suma el logo, las redes y el marco de color de la escena */
function escena(){
 const scr=$("#scr");if(scr.querySelector(".capa"))return;
 const hay=$$("#fues .li").map(x=>x.dataset.k.slice(2));
 scr.querySelectorAll(".bx.cK").forEach(b=>b.insertAdjacentHTML("beforeend",CHAT));
 const arriba=hay.includes("brave")?'<span class="d-nav"></span>':hay.includes("ya")||hay.includes("fin")?'<img class="d-escl" src="img/logo-chico.webp" alt="">':'<span class="d-play"></span>';
 scr.querySelectorAll(".bx.cV").forEach(b=>b.insertAdjacentHTML("afterbegin",arriba));
 scr.insertAdjacentHTML("beforeend",`<div class="capa">${(hay.includes("color")?'<span class="c-color"></span>':"")+(hay.includes("logo")?'<img class="c-logo" src="img/logo-chico.webp" alt="">':"")}</div>`)}
/* qué ventana de filtros está abierta y de qué fuente */
function cual(){if(!$("#dim").classList.contains("on")||!/^Filtros para/.test($("#ttl").textContent))return null;
 if(nav.querySelector("[data-fx]"))return{f:"fx",tipo:"fx",bot:$$("#nav [data-fx]")};
 if(/GRABACION/.test($("#ttl").textContent))return{f:"brio",tipo:"grab",bot:[]};
 const m=$("#sf [data-w^='filtmas:'],#nav [data-w^='filtmas:']");return m?{f:m.dataset.w.split(":")[1],tipo:"ff",bot:$$("#nav [data-ff]")}:null}
const nombre=b=>b.textContent.trim(),idx=b=>+(b.dataset.fx??b.dataset.ff.split(":")[1]);
const apagado=(w,b)=>{const o=estado(w.f).ojo,n=nombre(b);if(!(n in o))o[n]=n==="Puerta anti-ruidos";return o[n]};
const elegido=w=>{const b=w.bot.find(b=>b.classList.contains("on"));return b||w.bot[0]};
const filas=()=>$$("#pg .rw").filter(r=>r.querySelector(".rg"));
const rotulo=r=>r.querySelector(".lb").textContent.trim();
/* los dos primeros deslizadores de sombra se llaman distinto según la versión */
const clave=(filtro,r,i)=>filtro+"|"+rotulo(r)+"|"+i;
function pinta(r,p){r.querySelector(".tk b").style.width=p+"%";r.querySelector(".tk i").style.left=p+"%";
 const n=r.querySelector(".fl.num"),l=rotulo(r),def=+r.dataset.def,t=r.dataset.txt;
 if(p===def){n.textContent=t;return}
 if(NUM[l]){n.textContent=NUM[l](p).replace(".",",");return}
 const m=t.match(/^(-?[\d.]+(?:,\d+)?)(.*)$/),base=m?parseFloat(m[1].replace(",",".")):0,dec=m&&m[1].includes(",")?m[1].split(",")[1].length:0;
 n.textContent=m&&base&&def?(base*p/def).toFixed(dec).replace(".",",")+m[2]:Math.round(p)+(m?m[2]:"")}
/* valor de un control: el que movió la persona o el de fábrica */
const val=(f,filtro,l,def)=>{const v=estado(f).v;for(const k in v)if(k.startsWith(filtro+"|"+l+"|"))return v[k];return def};
function color(f){const n="Corrección de color",g=(l,d)=>val(f,n,l,d);
 const b=1+(g("Gamma",48)-50)*.016+(g("Luminosidad",50)-50)*.018,c=1+(g("Contraste",48)-50)*.018,s=g("Saturación",50)/50,h=(g("Cambio de tonalidad",50)-50)*3.6,o=g("Opacidad",99)/99;
 return`brightness(${Math.max(0,b).toFixed(3)}) contrast(${Math.max(0,c).toFixed(3)}) saturate(${s.toFixed(3)}) hue-rotate(${h.toFixed(0)}deg) opacity(${Math.min(1,o).toFixed(3)})`}
/* la forma de la máscara, como lista de puntos */
function silueta(forma,w,h){const P=[],N=64;
 if(forma==="Rectángulo")return[[-w,-h],[w,-h],[w,h],[-w,h]];
 if(forma==="Estrella"){for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?.45:1;P.push([Math.cos(a)*w*k,Math.sin(a)*h*k])}return P}
 for(let i=0;i<N;i++){const a=i/N*2*Math.PI,co=Math.cos(a),se=Math.sin(a);
  if(forma==="Corazón")P.push([Math.pow(se,3)*w,-(13*co-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))/17*h]);
  else if(forma==="Squircle")P.push([Math.sign(co)*Math.sqrt(Math.abs(co))*w,Math.sign(se)*Math.sqrt(Math.abs(se))*h]);
  else{const r=forma==="Círculo"?Math.min(w,h):0;P.push([co*(r||w),se*(r||h)])}}
 return P}
function arma(){
 dibuja();
 const w=cual();enVivo();
 if(!w)return;
 const pv=pg.querySelector(".pv");
 /* recordar lo de fábrica y volver a poner lo que ya se movió */
 const sel=w.tipo==="grab"?"":nombre(elegido(w)||{textContent:""});
 filas().forEach((r,i)=>{if(!r.dataset.def){r.dataset.def=parseFloat(r.querySelector(".tk i").style.left)||0;r.dataset.txt=r.querySelector(".fl.num").textContent}
  const k=clave(sel,r,i),v=estado(w.f).v;if(k in v)pinta(r,v[k])});
 for(const b of w.bot){const ico=b.querySelector("svg");if(ico&&!!ico.dataset.no!==apagado(w,b)){const t=document.createElement("template");t.innerHTML=I(apagado(w,b)?"ojoNo":"ojo");const n=t.content.firstElementChild;if(apagado(w,b))n.dataset.no=1;ico.replaceWith(n)}}
 
 $$("#pg .rw").forEach(r=>{if(rotulo(r)==="Forma"&&estado(w.f).forma)r.querySelector(".fl").textContent=estado(w.f).forma;
  if(rotulo(r)===""&&/Invert Mask/.test(r.textContent))r.querySelector(".ck i").textContent=estado(w.f).inv?"✓":""});
 if(!pv)return;
 const activos=w.bot.filter(b=>!apagado(w,b)&&(w.tipo!=="fx"||idx(b)<=idx(elegido(w)))).map(nombre),f=w.f;
 if(CROMA[f]){const on=activos.includes("Fondo croma"),g=(l,d)=>val(f,"Fondo croma",l,d),sim=on?g("Similitud (1-1000)",40):0;
  if(!pv.querySelector(".marco-f"))pv.innerHTML=`<div class="marco-f">${"<i><b></b></i>".repeat(CROMA[f])}</div>`;
  const m=pv.firstElementChild;const sua=g("Suavidad (1-1000)",8),ver=g("Reducción del vertido de Color clave (1-1000)",10),f2=(sua*.3).toFixed(1);
  m.querySelectorAll("b").forEach(b=>{b.style.opacity=Math.min(1,sim/30);
   /* suavidad: borde del recorte. vertido: si es poco, queda un filo verde */
   const d=on?`linear-gradient(90deg,transparent,#000 ${f2}px,#000 calc(100% - ${f2}px),transparent),linear-gradient(transparent,#000 ${f2}px,#000 calc(100% - ${f2}px),transparent)`:"";
   b.style.maskImage=d;b.style.maskComposite=d?"intersect":"";
   b.style.boxShadow=on&&ver<10?`inset 0 0 0 ${((10-ver)*.8).toFixed(1)}px #00c853`:"";
   b.style.filter=on&&ver>10?`saturate(${(1-(ver-10)/150).toFixed(2)})`:""});
  m.style.opacity=on?g("Opacidad",100)/100*(sim>70?Math.max(.15,1-(sim-70)/30):1):1;
  m.style.filter=on?`contrast(${1+(g("Contraste",50)-50)/100}) brightness(${Math.max(0,1+(g("Luminosidad",50)-50)/100+(g("Gamma",50)-50)/120)})`:"";return}
 const c=CAMARA[f];let cam=pv.querySelector(".cam");if(!cam)return;
 let wr=cam.parentElement;if(!wr.classList.contains("wr")){wr=document.createElement("span");wr.className="wr";cam.before(wr);wr.append(cam)}
 if(c){cam.className="cam "+c[0];cam.textContent="";cam.style.cssText="";let n=wr.querySelector(".rot");if(!n){n=document.createElement("b");n.className="rot";wr.append(n)}n.textContent=c[1]}else{cam.style.width="";cam.style.borderRadius="";cam.style.outline="";cam.style.boxShadow="";cam.style.clipPath=""}
 cam.style.filter=activos.includes("Corrección de color")?color(f):"";
 const som=[],um=n=>val(f,n,"Mask Threshold",100)/100;let pts=null,linea=wr.querySelector("svg");
 if(activos.includes("Advanced Mask")){const g=(l,d)=>val(f,"Advanced Mask",l,d),W=cam.offsetWidth,H=cam.offsetHeight,fx=w.tipo==="fx",
   forma=estado(f).forma||(fx?"Squircle":"Rectángulo"),an=fx?.82:Math.min(1,g("Ancho",40)*.0115),al=fx?.9:Math.min(1,g("Alto",60)*.016),
   cx=W/2+(g("Centro X",fx?38:50)-(fx?38:50))/100*W,cy=H/2+(g("Centro Y",fx?33:50)-(fx?33:50))/100*H,ro=(g("Rotación",50)-50)*3.6*Math.PI/180;
  pts=silueta(forma,W*an/2,H*al/2).map(([x,y])=>[+(cx+x*Math.cos(ro)-y*Math.sin(ro)).toFixed(1),+(cy+x*Math.sin(ro)+y*Math.cos(ro)).toFixed(1)]);
  const P=pts.map(([x,y])=>`${x}px ${y}px`);
  cam.style.clipPath=estado(f).inv?`polygon(evenodd,0 0,100% 0,100% 100%,0 100%,0 0,${P.join(",")},${P[0]})`:`polygon(${P.join(",")})`;
 }
 if(linea)linea.remove();
 if(activos.includes("Trazo")){const fx=w.tipo==="fx",t=val(f,"Trazo","Tamaño del trazo",fx?3:8)*(fx?1.1:.4),col=fx?"#fff":"#8f6bff",W=cam.offsetWidth,H=cam.offsetHeight;
  /* contorno: separa el borde de la imagen */
  const co=val(f,"Trazo","Contorno",0)*.08,P2=(pts||[[0,0],[W,0],[W,H],[0,H]]).map(p=>p.join(",")).join(" "),
   pol=(c,an,op)=>`<polygon points="${P2}" fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="${(an*2).toFixed(1)}" stroke-linejoin="round"/>`;
  if(t>0)wr.insertAdjacentHTML("afterbegin",`<svg width="${W}" height="${H}" aria-hidden="true">${pol(col,t+co,um("Trazo"))}${co>0?pol("#101317",co,1):""}</svg>`)}
 if(activos.includes("Sombra")){const g=(l,d)=>val(f,"Sombra",l,d),a=g("Ángulo de la luz",62)*3.6*Math.PI/180,d=g("Distancia de la sombra",22)*.45,al=Math.min(1,g("Intensidad",27)/27*.9)*um("Sombra");
  som.push(`drop-shadow(${(Math.cos(a)*-d).toFixed(1)}px ${(-Math.sin(a)*d).toFixed(1)}px ${g("Tamaño",7)*.6}px rgba(0,0,0,${al.toFixed(2)}))`)}
 if(activos.includes("Resplandor")){const g=(l,d)=>val(f,"Resplandor",l,d),al=Math.min(1,g("Intensidad",27)/27*.9)*um("Resplandor");som.push(`drop-shadow(0 0 ${g("Tamaño",7)*1.5}px rgba(127,176,255,${al.toFixed(2)}))`)}
 wr.style.filter=som.join(" ")}
/* la corrección de color de la BRIO también se ve en la imagen principal */
function enVivo(){if(!S.brio)return;const on=!S.brio.ojo["Corrección de color"];$$("#scr .cA").forEach(e=>{const v=on&&Object.keys(S.brio.v).length?color("brio"):on?"":"none";if(e.style.filter!==v)e.style.filter=v==="none"?"":v})}
new MutationObserver(arma).observe(pg,{childList:true});
new MutationObserver(()=>{escena();enVivo()}).observe($("#scr"),{childList:true});
escena();
/* mover los deslizadores con el mouse o con el dedo */
let r=null,x0=0,movio=false,corta=0;
const pone=e=>{const b=r.querySelector(".tk").getBoundingClientRect(),p=Math.round(Math.max(0,Math.min(100,(e.clientX-b.left)/b.width*100))),w=cual();if(!w)return;
 estado(w.f).v[clave(w.tipo==="grab"?"":nombre(elegido(w)),r,filas().indexOf(r))]=p;pinta(r,p);arma()};
addEventListener("pointerdown",e=>{const g=e.button===0&&e.target.closest("#pg .rg");if(!g||!cual())return;e.preventDefault();r=g.closest(".rw");x0=e.clientX;movio=false;g.setPointerCapture(e.pointerId)},true);
addEventListener("pointermove",e=>{if(!r)return;if(!movio&&Math.abs(e.clientX-x0)<3)return;if(!movio){movio=true;hide()}pone(e)},true);
for(const n of["pointerup","pointercancel"])addEventListener(n,e=>{if(!r)return;if(n==="pointerup"){if(!movio){hide();pone(e)}corta=performance.now()}r=null},true);
addEventListener("click",e=>{if(performance.now()-corta<60){e.stopImmediatePropagation();e.preventDefault();return}
 const w=cual();if(!w)return;const t=e.target;
 const ojo=t.closest("#nav svg"),b=ojo&&ojo.closest("[data-ff],[data-fx]");
 if(b){estado(w.f).ojo[nombre(b)]=!apagado(w,b);queueMicrotask(arma);return}
 const fila=t.closest("#pg .rw");
 if(fila&&rotulo(fila)==="Forma"){const s=estado(w.f),a=s.forma||(w.tipo==="fx"?"Squircle":"Rectángulo");s.forma=FORMAS[(FORMAS.indexOf(a)+1)%FORMAS.length];queueMicrotask(arma)}
 if(fila&&/Invert Mask/.test(fila.textContent)){estado(w.f).inv=!estado(w.f).inv;queueMicrotask(arma)}
 if(t.closest("[data-k='porDef']")){S[w.f]={v:{},ojo:{},forma:null,inv:false};filas().forEach(x=>pinta(x,+x.dataset.def));arma();enVivo()}},true);
K.pVis2.p="Es un ejemplo: mové los controles y mirá cómo cambia. Con el ojito de la lista se prende y se apaga cada filtro.";
if(K.pVista)K.pVista.p="Mové los controles y mirá cómo cambia. Con el ojito de la lista se prende y se apaga cada filtro.";
arma();
/* el chat entra de a un mensaje, como en un vivo */
const GENTE=[["mate_frio","#ff6b8a"],["pixel_22","#7fb0ff"],["la_rana_verde","#5dff9b"],["tortafrita","#ffb05c"],["nube_gris","#c79bff"],["el_termo","#4fe0e0"],["facturita","#ffe066"],["gato_siesta","#ff8ad8"]];
const DICEN=["¡Llegué!","buenas buenas","¿ya arranca?","se escucha joya","saludos desde Lomas","jajajaja","qué buen tema","se ve re bien","aguante el stream","👏👏👏","¿de qué hablan hoy?","buenísimo eso","mandá saludos","🔥🔥","primera vez acá","¿cuál es la consigna?","yo pienso igual","subí un toque el mic","ahí va mejor","😂😂"];
let quien=3,dice=3;
(function entra(){setTimeout(()=>{const chats=$$("span.d-chat");
 if(chats.length&&!document.hidden){const [n,c]=GENTE[quien++%GENTE.length],t=DICEN[dice++%DICEN.length];
  chats.forEach(e=>{e.insertAdjacentHTML("beforeend",`<i><b style="color:${c}">${n}</b> ${t}</i>`);while(e.children.length>12)e.firstChild.remove()})}
 entra()},500+Math.random()*1400)})();
})();
