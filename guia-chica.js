/* ============ LA GUÍA INICIAL CORTA ============
   La usan ConsolaOBS y la Guía de conexiones. Misma idea y mismo estilo que las de Matrix y OBS: una cosa por pantalla, sin el programa a la vista.
   GUIAC({llave, n, partes, pant, entra, fin, todo}) devuelve {abre(n), cierra, on}
   Una pantalla: p: parte · h: título · x: texto · dib(): el dibujo · une(G): las líneas · fin: es la última
     demo: [[ms, texto, f(G)]] se muestra sola y se repite
     libre(k, G): se toca para mirar y devuelve qué decir
     va: lo que hay que tocar (data-t) · man: con la mano desde el principio · no: por qué no iba, por cada data-t · hace(G): cómo queda · ok: lo que se dice
     sube: {s, ok(v)} un control que se arrastra, y cuándo está bien */
const GUIAC=o=>{
const HT=document.documentElement,G=document.createElement("section");G.id="guia";G.className="chi";G.setAttribute("aria-label","Guía de "+o.n);document.body.append(G);
const DEDO=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover:hover)").matches,MANO=`<span class="mou${DEDO?" de":""}" aria-hidden="true"><i></i><svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg></span>`;
const HOLD="Mantené apretado para saltar",PAN=o.pant;let n=0,hecho=false,espera=false,ayuda=false,dicho=false,fa=0,toco=false,rel=[],apt=0;const vis=new Set;
const lee=()=>{try{return localStorage[o.llave]}catch(e){}},anota=v=>{try{localStorage[o.llave]=v}catch(e){}};
const $g=q=>G.querySelector(q),$t=q=>[...G.querySelectorAll(q)],luego=(ms,f)=>rel.push(setTimeout(f,ms)),para=()=>{rel.forEach(clearTimeout);rel=[]};
const di=t=>{const e=$g(".tx p");if(!t||e.textContent===t)return;e.textContent=t;e.animate([{opacity:.1},{}],{duration:260})},late=e=>e?.animate([{scale:1},{scale:1.07},{scale:1}],{duration:500});
const mira=()=>!!PAN[n].demo&&!vis.has(n);
const une=()=>PAN[n].une?.(G),mide=new ResizeObserver(une);
function pone(m,mueve){para();n=Math.max(0,Math.min(PAN.length-1,m));const p=PAN[n],de=PAN.filter(x=>x.p===p.p),j=de.indexOf(p);hecho=!p.va&&!p.sube;espera=ayuda=toco=false;fa=0;G.classList.toggle("fin",!!p.fin);if(lee()!=="fin")anota(n);
 G.innerHTML=`<header><button data-a="vol" aria-label="Volver">‹ <span>Volver</span></button><nav aria-label="Partes de la guía">${o.partes.map((t,k)=>`<button data-p="${k}"${k===p.p?' aria-current="step"':""}><i>${k+1}</i>${t}</button>`).join("")}</nav><button data-a="pro" class="pro">${o.todo.h}</button></header>
 <main><div class="tx"><h2 tabindex="-1">${p.h}</h2><p${p.va||p.sube?' aria-live="polite"':""}>${p.x||p.demo?.[0][1]||""}</p></div>${p.fin?"":`<div class="es0">${p.dib()}</div>`}<footer>${n?'<button data-a="ant">Atrás</button>':""}${(p.va||p.sube)&&!p.man?'<button data-a="ayu">Ayuda</button>':""}${p.fin?`<button class="go" data-a="rea">${o.entra}</button>`:'<button class="go" data-a="sig"></button>'}</footer>${p.fin?"":`<div class="pt" aria-label="Paso ${j+1} de ${de.length}">${de.map((_,k)=>`<i${k===j?' class="on"':""}></i>`).join("")}</div>`}<button class="pro2" data-a="pro">${o.todo.h}</button></main>`;
 boton();if(mira())aprieta($g("[data-a=sig]"),()=>{vis.add(n);pone(n+1,1)});G.scrollTop=0;mide.disconnect();if(p.une){une();for(const e of [$g(".es0"),...$t(".es0 .en")])mide.observe(e)}if(p.demo)corre();if(p.sube)desliza();luego(380,apunta);
 if(mueve){$t(".tx,.es0").forEach((e,k)=>e.animate([{opacity:0,transform:`translateX(${28*mueve}px)`},{}],{duration:340,delay:k*70,fill:"backwards",easing:"cubic-bezier(.2,.8,.3,1)"}));$g("h2").focus({preventScroll:true})}}
/* se cuenta sola, de a una frase, y vuelve a empezar */
function corre(){const p=PAN[n];let t=0;p.demo.forEach(([ms,x,f],k)=>{luego(t,()=>{if(k)di(x);else $g(".tx p").textContent=x;f?.(G)});t+=ms});luego(t-600,()=>{if(vis.has(n))return;vis.add(n);boton();late($g("[data-a=sig]"))});luego(t+2000,()=>{$g(".es0").innerHTML=p.dib();une();corre()})}
function aprieta(b,f){const no=()=>{clearTimeout(apt);b.classList.remove("ap")},si=()=>{if(!b.classList.contains("ho"))return;no();b.classList.add("ap");apt=setTimeout(()=>{no();f()},600)};
 b.addEventListener("pointerdown",e=>{if(!e.button)si()});for(const v of ["pointerup","pointerleave","pointercancel","blur","keyup"])b.addEventListener(v,no);b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat)si()});b.addEventListener("contextmenu",e=>e.preventDefault())}
function boton(){const b=$g("[data-a=sig]"),a=$g("[data-a=ayu]");if(a)a.hidden=hecho;if(!b)return;if(mira()){b.textContent=HOLD;b.className="ho";return}b.classList.remove("ho","ap");b.textContent=hecho?"Seguir":"Saltar";b.hidden=!hecho&&!!PAN[n].man;b.classList.toggle("go",hecho)}
function apunta(){const p=PAN[n],e=p.libre?(toco?null:$g("[data-t]")):hecho||espera?null:p.man||ayuda?$g(p.sube?p.sube.s:`[data-t="${p.va}"]`):null;if(!e)return $g(".mou")?.remove();let m=$g(".mou");if(!m){$g(".es0").insertAdjacentHTML("beforeend",MANO);m=$g(".mou");m.animate([{opacity:0},{}],{duration:300})}
 const r=e.getBoundingClientRect(),c=$g(".es0").getBoundingClientRect();m.classList.toggle("bu",!p.sube);const y=p.sube?1-(+e.getAttribute("aria-valuenow"))/100:.5,va=k=>m.style.transform=`translate(${r.left-c.left+r.width*.5}px,${r.top-c.top+r.height*(y+k)}px)`;va(0);if(p.sube)m.animate([{translate:"0 0"},{translate:"0 0",offset:.2},{translate:`0 ${r.height*.45*(p.sube.d||1)}px`,offset:.7},{translate:`0 ${r.height*.45*(p.sube.d||1)}px`}],{duration:2000,iterations:1/0})}
/* un control vertical que se arrastra, como los de la consola */
function desliza(){const p=PAN[n],s=$g(p.sube.s),pon=v=>{v=Math.max(0,Math.min(100,Math.round(v)));s.setAttribute("aria-valuenow",v);s.style.setProperty("--v",v/100);if(!toco){toco=true;$g(".mou")?.remove()}};
 const fin=()=>{if(!hecho&&p.sube.ok(+s.getAttribute("aria-valuenow"))){hecho=true;s.classList.add("si");boton();di(p.ok);late($g("[data-a=sig]"))}else if(!hecho){di(p.sube.no(+s.getAttribute("aria-valuenow")));}};
 s.onpointerdown=e=>{e.preventDefault();s.setPointerCapture(e.pointerId);const r=s.getBoundingClientRect(),m=q=>pon(100-(q.clientY-r.top)/r.height*100);m(e);s.onpointermove=m;s.onpointerup=s.onpointercancel=()=>{s.onpointermove=s.onpointerup=null;fin()}};
 s.onkeydown=e=>{const d={ArrowUp:5,ArrowDown:-5}[e.key];if(d){e.preventDefault();e.stopPropagation();pon(+s.getAttribute("aria-valuenow")+d);fin()}}}
function toca(b){const p=PAN[n],k=b.dataset.t;if(espera||p.demo||p.sube)return;if(p.libre){toco=true;di(p.libre(k,G));une();return apunta()}
 if(hecho)return void late(b);
 /* se explica un solo error. Los demás muestran la cruz, y a los diez se marca cuál era */
 if(k!==p.va){const ex=!dicho,t=$g(".tx p").textContent;dicho=true;fa++;espera=true;$g(".mou")?.remove();b.classList.add("no");if(ex)di(p.no[k]);return luego(ex?Math.max(2000,600+p.no[k].length*36):650,()=>{espera=false;b.classList.remove("no");if(ex)di(t);if(fa>=10&&!ayuda){ayuda=true;di("Te muestro cuál era. Tocalo.")}apunta()})}
 hecho=true;p.hace?.(G);une();$g(`[data-t="${k}"]`)?.classList.add("si");boton();di(p.ok);apunta();late($g("[data-a=sig]"))}
const cuando=(b,f)=>{if(document.readyState!=="loading")return f();b.disabled=true;b.textContent="Cargando…";addEventListener("DOMContentLoaded",()=>setTimeout(f),{once:true})};
G.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;const d=b.dataset;
 if(d.p!=null)pone(PAN.findIndex(x=>x.p===+d.p),+d.p<PAN[n].p?-1:1);else if(d.a==="sig"){if(!mira())pone(n+1,1)}else if(d.a==="ant")pone(n-1,-1);else if(d.a==="vol")cuando(b,()=>document.getElementById("volver").click());
 else if(d.a==="pro")cuando(b,()=>{cierra();o.todo.f()});else if(d.a==="rea")cuando(b,()=>{G.animate([{opacity:1,scale:1},{opacity:0,scale:1.12}],{duration:420,easing:"ease-in"}).finished.then(()=>{cierra();o.fin()})});
 else if(d.a==="ayu"){ayuda=true;apunta()}else if(d.t!=null)toca(b)});
addEventListener("keydown",e=>{if(!G.classList.contains("on"))return;if(e.key==="ArrowRight"){if(!mira()&&n<PAN.length-1)pone(n+1,1)}else if(e.key==="ArrowLeft")pone(n-1,-1);else return;e.preventDefault();e.stopPropagation()},true);
function abre(m){HT.classList.add("enguia");G.classList.add("on");pone(m??0)}
function cierra(){para();anota("fin");G.classList.remove("on");HT.classList.remove("enguia")}
const h=location.hash;if(h==="#guia")ACOSTAR(()=>abre(0));else if(!h&&lee()!=="fin")ACOSTAR(()=>abre(+lee()||0));
return{abre:x=>ACOSTAR(()=>abre(x)),cierra,hecho:()=>lee()==="fin",pone,get n(){return n},get listo(){return hecho},PAN,get on(){return G.classList.contains("on")||!!document.getElementById("acostar")}}};
