/* OBS: acomodar la escena de video y chat. Se arrastran el logo, el video, la cámara y el chat (recuadro rojo, como en OBS).
   Se guarda solo: en este aparato y en la nube (la misma base de la trivia, rama portalObs), así lo ven todos.
   Si la base no da permiso, queda guardado solo en este aparato y lo dice. */
(()=>{
const $=s=>document.querySelector(s),scr=$("#scr"),pre=$(".a-pre");
if(!scr||!pre)return;
const NUBE="https://trivia-input-default-rtdb.firebaseio.com/portalObs/escena.json",LLAVE="st3escena";
/* lugar de fábrica, en % de la imagen: x, y, ancho, alto */
const BASE={logo:{x:1.5,y:2.5,w:8},video:{x:8,y:5,w:30,h:90},camara:{x:46,y:8,w:46,h:46},chat:{x:46,y:60,w:46,h:34}};
const NOMBRE={logo:"Logo",video:"Video",camara:"Cámara",chat:"Chat"};
let puesto={},editando=false,elegido=null,encima=null,espera=0,sinSubir=false;
/* lo que llega de afuera se revisa: solo números que entren en la imagen */
const entre=(v,a,b)=>Math.round(Math.max(a,Math.min(b,v))*10)/10;
function limpia(d){const r={};for(const k in BASE){const p=d&&d[k];if(!p||typeof p!=="object")continue;
 const q={...BASE[k]};for(const l in q)if(Number.isFinite(p[l]))q[l]=p[l];
 q.w=entre(q.w,5,k==="logo"?40:100);if("h" in q)q.h=entre(q.h,8,100);q.x=entre(q.x,0,100-q.w);q.y=entre(q.y,0,100-("h" in q?q.h:8));r[k]=q}return r}
const est=document.createElement("style");
est.textContent=`.ed-b{position:absolute;right:0;bottom:0;display:flex;align-items:center;gap:4px;max-width:78%;font-size:11px;line-height:1;z-index:4}
.ed-b button{border:1px solid #474b59;border-radius:4px;background:#2b2e38;color:#fff;padding:3px 8px;font:inherit;cursor:pointer;white-space:nowrap}
.ed-b button:hover{background:#3b3f4c}.ed-b button[hidden],.ed-b[hidden]{display:none}.ed-b span{color:#c3c7d3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}
.scr.ed{overflow:visible!important;touch-action:none}
.scr.ed .ed-p{cursor:move;touch-action:none;pointer-events:auto}
/* la marca, como en OBS: borde rojo de 2 px y 8 cuadraditos de 8 px; azul al pasar por encima */
.ed-m{position:absolute;box-sizing:border-box;margin:-1px 0 0 -1px;border:2px solid #f00;pointer-events:none;z-index:6}
.ed-m.enc{border-color:#007fff;z-index:5}
.ed-a{position:absolute;width:var(--t,12px);height:var(--t,12px);transform:translate(-50%,-50%);pointer-events:auto;touch-action:none}
.ed-a::after{content:"";position:absolute;left:50%;top:50%;width:8px;height:8px;margin:-4px;background:#f00}
@media (max-width:820px),(max-height:500px){.a-pre.editando .zm{visibility:hidden}.ed-b{font-size:11px}.ed-b button{padding:6px 9px}.a-pre.con-ed{padding-bottom:30px!important}}`;
document.head.append(est);
const barra=document.createElement("div");barra.className="ed-b";barra.hidden=true;
barra.innerHTML=`<span role="status"></span><button type="button">Resetear</button><button type="button">Modificar escena</button>`;
const [aviso,resetea,modo]=barra.children;pre.append(barra);resetea.hidden=true;
const esVideo=()=>[...scr.querySelectorAll(".bx.cV")].find(b=>/vertical/.test(b.textContent)||b.querySelector(".pv-v"));
const piezas=()=>{const v=esVideo();return v?{logo:scr.querySelector(".c-logo"),video:v,camara:scr.querySelector(".bx.cA"),chat:scr.querySelector(".bx.cK")}:null};
function aplica(){const P=piezas();if(!P)return;
 for(const k in BASE){const e=P[k];if(!e)continue;const p=puesto[k]||BASE[k];e.style.left=p.x+"%";e.style.top=p.y+"%";e.style.width=p.w+"%";if("h" in p)e.style.height=p.h+"%"}
 asas(P)}
/* dibuja la marca por encima de todo, como OBS */
const ASAS=[[-1,-1],[0,-1],[1,-1],[-1,0],[1,0],[-1,1],[0,1],[1,1]];
const cursor=(x,y)=>!x?"ns-resize":!y?"ew-resize":x===y?"nwse-resize":"nesw-resize";
function asas(P){scr.querySelectorAll(".ed-m").forEach(a=>a.remove());if(!editando)return;const c=scr.getBoundingClientRect();
 for(const k in P){const e=P[k];if(e){e.classList.add("ed-p");e.dataset.ed=k;e.draggable=false}}
 const marca=(k,azul)=>{const e=P[k];if(!e)return;const r=e.getBoundingClientRect(),m=document.createElement("i");m.className="ed-m"+(azul?" enc":"");
  m.style.cssText=`left:${r.left-c.left}px;top:${r.top-c.top}px;width:${r.width}px;height:${r.height}px`;
  if(!azul){m.title=NOMBRE[k];
   /* la zona para agarrar es más grande que el cuadradito, sin tapar lo chico */
   m.style.setProperty("--t",Math.round(Math.max(10,Math.min(matchMedia("(pointer:coarse)").matches?28:14,Math.min(r.width,r.height)/2.5)))+"px");
   for(const[x,y] of ASAS){const a=document.createElement("b");a.className="ed-a";a.dataset.ed=k;a.dataset.x=x;a.dataset.y=y;
    a.style.cssText=`left:${(x+1)*50}%;top:${(y+1)*50}%;cursor:${cursor(x,y)}`;m.append(a)}}
  scr.append(m)};
 if(encima&&encima!==elegido)marca(encima,true);
 if(elegido)marca(elegido)}
/* lo marcado en la imagen y lo elegido en Fuentes son la misma cosa, como en OBS */
const lista=$("#fsel"),DE={video:["vlc"],camara:["brio","clonM"],chat:["chat"]};
const item=k=>[...document.querySelectorAll("#fues .li")].find(x=>k==="logo"?/^Logo/i.test(x.querySelector(".n")?.textContent||""):DE[k].includes(x.dataset.k.slice(2)));
const deLista=()=>Object.keys(BASE).find(k=>{const i=item(k);return i&&lista&&i.querySelector(".n").textContent===lista.textContent})||null;
function elige(k){elegido=k;const i=k&&item(k);
 if(i)pick(i.dataset.k.slice(2));
 else if(!k&&lista){sel=null;document.querySelectorAll("#fues .li.on").forEach(x=>x.classList.remove("on"));lista.textContent="Ninguna fuente seleccionada"}}
if(lista)new MutationObserver(()=>{if(editando){const k=deLista();if(k!==elegido){elegido=k;aplica()}}}).observe(lista,{childList:true});
function edita(v){editando=v;elegido=v?deLista():null;encima=null;scr.classList.toggle("ed",v);modo.textContent=v?"Listo":"Modificar escena";resetea.hidden=!v;pre.classList.toggle("editando",v);if(!v)aviso.textContent="";
 if(!v)scr.querySelectorAll(".ed-p").forEach(e=>{e.classList.remove("ed-p");delete e.dataset.ed});aplica()}
/* guardar y traer */
const local=()=>{try{Object.keys(puesto).length?localStorage[LLAVE]=JSON.stringify(puesto):delete localStorage[LLAVE]}catch(e){}};
async function sube(){clearTimeout(espera);aviso.textContent="Guardando…";
 try{const r=await fetch(NUBE,{method:"PUT",body:JSON.stringify(Object.keys(puesto).length?puesto:null)});
  if(!r.ok)throw r.status;sinSubir=false;aviso.textContent="Guardado en la nube"}
 catch(e){aviso.textContent="Guardado solo en este aparato"}}
function guarda(){sinSubir=true;local();clearTimeout(espera);espera=setTimeout(sube,500)}
async function trae(){
 if(sinSubir)return;
 try{const r=await fetch(NUBE,{cache:"no-store"});if(!r.ok)throw r.status;const d=await r.json();if(sinSubir)return;puesto=limpia(d);local();aplica()}catch(e){}}
try{puesto=limpia(JSON.parse(localStorage[LLAVE]||"{}"))}catch(e){}
modo.addEventListener("click",e=>{e.stopPropagation();edita(!editando)});
resetea.addEventListener("click",e=>{e.stopPropagation();puesto={};aplica();guarda()});
barra.addEventListener("click",e=>e.stopPropagation());
/* arrastrar y agrandar */
let g=null;
scr.addEventListener("pointerdown",e=>{if(!editando||e.button!==0)return;const t=e.target.closest("[data-ed]");
 e.preventDefault();e.stopPropagation();
 if(!t){elige(null);aplica();return}
 const k=t.dataset.ed,P=piezas(),c=scr.getBoundingClientRect(),r=P[k].getBoundingClientRect();elige(k);
 g={k,hx:+t.dataset.x||0,hy:+t.dataset.y||0,agranda:t.classList.contains("ed-a"),x0:e.clientX,y0:e.clientY,c,p:{x:r.left-c.left,y:r.top-c.top,w:r.width,h:r.height}};
 scr.setPointerCapture(e.pointerId);aplica()});
/* estirar como OBS: sin deformar (con Mayús, libre) y con el lado de enfrente quieto */
function estira(g,dx,dy,libre){const{hx,hy,p,c}=g,logo=g.k==="logo",prop=p.w/p.h;if(logo)libre=false;
 let w=p.w+hx*dx,h=p.h+hy*dy;
 if(!libre){if(hx&&hy){w/h<prop?w=h*prop:h=w/prop}else if(hy)w=h*prop;else h=w/prop}
 const maxW=Math.min(hx<0?p.x+p.w:c.width-p.x,c.width*(logo?.4:1)),maxH=hy<0?p.y+p.h:c.height-p.y,minW=c.width*.05,minH=logo?0:c.height*.08;
 if(libre){w=Math.max(minW,Math.min(maxW,w));h=Math.max(minH,Math.min(maxH,h))}
 else{w=Math.max(w,minW,minH*prop);const f=Math.min(1,maxW/w,maxH/(w/prop));w*=f;h=w/prop}
 return{x:hx<0?p.x+p.w-w:p.x,y:hy<0?p.y+p.h-h:p.y,w,h}}
scr.addEventListener("pointermove",e=>{if(!editando)return;
 if(!g){const k=e.pointerType==="mouse"?e.target.closest("[data-ed]")?.dataset.ed||null:null;if(k!==encima){encima=k;aplica()}return}
 const dx=e.clientX-g.x0,dy=e.clientY-g.y0,p=g.p,c=g.c;
 if(!dx&&!dy)return;
 const n=g.agranda?estira(g,dx,dy,e.shiftKey):{x:p.x+dx,y:p.y+dy,w:p.w,h:p.h};
 const q={x:n.x/c.width*100,y:n.y/c.height*100,w:n.w/c.width*100,h:n.h/c.height*100};
 if(g.k==="logo"){delete q.h;q.y=Math.max(0,Math.min(q.y,100-n.h/c.height*100))}
 puesto={...puesto,...limpia({[g.k]:q})};g.movio=true;aplica()});
scr.addEventListener("pointerleave",()=>{if(editando&&encima){encima=null;aplica()}});
for(const n of["pointerup","pointercancel"])scr.addEventListener(n,()=>{if(g&&g.movio)guarda();g=null});
/* mientras se acomoda, tocar la imagen no abre explicaciones */
for(const n of["click","dblclick","contextmenu"])scr.addEventListener(n,e=>{if(editando){e.stopPropagation();e.preventDefault()}});
function arma(){const si=!!esVideo()||[...scr.querySelectorAll(".bx.cV small")].some(s=>s.textContent==="vertical");
 barra.hidden=!si;pre.classList.toggle("con-ed",si);
 if(!si){if(editando)edita(false);return}
 /* se acomoda después de que los otros archivos terminan de armar la imagen */
 setTimeout(aplica,0)}
new MutationObserver(m=>{if(m.some(x=>[...x.addedNodes].some(n=>!n.classList?.contains("ed-m"))))arma()}).observe(scr,{childList:true});
addEventListener("resize",()=>editando&&aplica());
document.addEventListener("visibilitychange",()=>{if(!document.hidden)trae()});
arma();trae();
})();
