/* ============ LA GUÍA DE OBS ============
   La misma idea que la de Matrix (matrix-guia.js): una cosa por pantalla. Conocer (leer), Entender (hacerlo una vez), Probar (hacerlo solo)
   y En OBS: se sigue en el programa de verdad, con los niveles. El estilo común está en matrix-guia.css y lo propio en obs-guia.css.
   Nada es obligatorio: se puede saltar de parte o ir al programa completo cuando se quiera. */
const GUIA=(()=>{
if(document.documentElement.classList.contains("marco"))return{on:false};
const HT=document.documentElement;
/* ---- las piezas ---- n: nombre · t: cómo se llama en OBS · k: color */
const IC={cam:'<rect x="2.500" y="6" width="13" height="12" rx="2.500"/><path d="M15.500 11l6-3.500v9l-6-3.500"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',tit:'<rect x="3" y="5" width="18" height="14" rx="2.500"/><path d="M7 14.500h10M7 10.500h5"/>',mus:'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',ojo:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',ojoN:'<path d="M2.500 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><path d="M4 20L20 4"/>',alt:'<path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6"/>',altN:'<path d="M4 10v4h4l5 4V6L8 10zM16.500 9.500l5 5M21.500 9.500l-5 5"/>',sub:'<path d="M12 19V6M6 11.500L12 5.500l6 6"/>',si:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>'},
 svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;
const FU={cam:{n:"Cámara",t:"Dispositivo de captura de video",k:"#6d95ff"},mic:{n:"Micrófono",t:"Captura de entrada audio",k:"#2ee6bd"},tit:{n:"Título",t:"Navegador",k:"#ff9d3c"},mus:{n:"Música",t:"Multimedia",k:"#c48bff"}};
const ES={gen:"Cámara general",dos:"Dos cámaras",ya:"Ya comenzamos"};
const DEDO=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover:hover)").matches,CL=DEDO?"toque":"clic",
 MANO=`<span class="mou${DEDO?" de":""}" aria-hidden="true"><i></i><svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg></span>`;
const PARTES=["Conocer","Entender","Probar","En OBS"],HOLD="Mantené apretado para saltar";
/* p: parte · h: título · x: texto · fu: fuentes, de arriba a abajo · ti: qué lista se muestra · b: qué botón lleva cada renglón
   ag: qué fuente se agrega, y si no es esa, por qué · va: el botón que hay que tocar · ok: al terminar · no: por qué no iba */
const PAN=[
 {p:0,h:"OBS arma lo que ve el público",x:"Junta las cámaras, los micrófonos y los títulos, y manda todo junto al vivo. Tocá uno para ver qué pasa si falta.",d:"rep"},
 {p:0,h:"Una escena se arma con fuentes",d:"arm",ti:"fu",fu:[],tt:["Una escena empieza vacía.","La cámara es una fuente. Es la que pone la imagen.","El micrófono también es una fuente. No se ve, pero se escucha.","El título es otra. Todo junto es una escena."]},
 {p:0,h:"Al cambiar de escena, cambia la imagen",d:"cam",ti:"es",fu:["mic","cam"],tt:["Las escenas se dejan armadas antes del programa.","Esta muestra a todos con una sola cámara.",`Con un ${CL} en otra, el público ve las dos cámaras.`]},
 {p:1,h:"Agregá una cámara",x:"Esta escena está vacía. Tocá el + y elegí la cámara.",ti:"fu",fu:[],ag:"cam",op:["mic","cam"],ok:"La cámara ya está en la lista, y por eso se ve la sala.",no:"El micrófono se escucha, pero no se ve. Primero elegí la cámara."},
 {p:1,h:"Agregá un micrófono",x:"Ya se ve la sala, pero no se escucha a nadie. Tocá el + y elegí el micrófono.",ti:"fu",fu:["cam"],ag:"mic",op:["mus","mic"],ok:"Las voces ya se escuchan. El micrófono también quedó en la lista.",no:"Eso es la música. Para que se escuchen las voces, elegí el micrófono."},
 {p:1,h:"Poné el título adelante",x:"El título está, pero la cámara lo tapa. Lo que está más arriba en la lista queda adelante. Subilo con la flecha.",ti:"fu",fu:["mic","cam","tit"],b:"sub",va:"tit",man:1,ok:"Ahora se ve, porque quedó arriba de la cámara."},
 {p:2,h:"Escondé el título",x:"Cambiaron de tema y el título quedó viejo. Sacalo de la pantalla con el ojo.",ti:"fu",fu:["mic","tit","cam"],b:"ojo",va:"tit",ok:"El público ya no lo ve. No se borró, con el ojo vuelve a aparecer.",no:{cam:"Así el público deja de ver a los conductores. Solo hay que esconder el título.",mic:"Así el público deja de escuchar a los conductores. Solo hay que esconder el título."}},
 {p:2,h:"No se escucha a los conductores",x:"Están hablando y el público no los escucha. Buscá qué está apagado y prendelo.",ti:"so",fu:["mus","mic","cam"],mu:["mic"],b:"alt",va:"mic",ok:"Ya se escuchan. El parlante tachado quería decir que estaba en silencio.",no:{mus:"La música se escucha bien. Lo que falta son las voces."}},
 {p:2,h:"Hablan dos conductores",x:"Están charlando entre ellos. Elegí la escena que los muestra a los dos.",ti:"es",fu:["mic","cam"],va:"dos",ok:"El público ya ve a los dos. En vivo, cambiar de escena es solo esto.",no:{ya:"Esa es la que se pone antes de empezar, cuando todavía no hay nadie en la mesa."}},
 {p:3,h:"Muy bien, ya sabés lo básico",x:"Ahora vas a armar esa misma escena en el programa de verdad.",d:"rea"}];
const G=document.createElement("section");G.id="guia";G.setAttribute("aria-label","Guía de OBS");document.body.append(G);
let n=0,n0=0,st={},hecho=false,espera=false,ayuda=false,fa=0,previo="",dicho0=false,rel=[],apt=0;const vis=new Set();
const lee=k=>{try{return localStorage[k]}catch(e){}},anota=(k,v)=>{try{localStorage[k]=v}catch(e){}};
const $g=q=>G.querySelector(q),$t=q=>[...G.querySelectorAll(q)],luego=(ms,f)=>rel.push(setTimeout(f,ms)),para=()=>{rel.forEach(clearTimeout);rel=[]};
/* ---- dibujos ---- */
const ondas=(k,c="")=>`<span class="on9 ${c}" style="--k:${k}"><s></s><s></s><s></s><s></s></span>`;
const pantalla=()=>`<div class="pan"><i class="ca" data-l="cam"></i><i class="ds" data-l="dos"><u></u><u></u></i><b class="ti9" data-l="tit">Hoy hablamos de cine</b><b class="ya9" data-l="ya">Ya comenzamos</b><em>Escena vacía</em><span class="so9">${ondas(FU.mic.k,"mic")}${ondas(FU.mus.k,"mus")}</span></div>`;
const reparto=()=>`<div class="mz oz">${["cam","mic","tit"].map((k,j)=>`<button class="ez en" data-e="${k}" style="--j:${j};--k:${FU[k].k}">${`<span class="ic">${svg(k)}</span><b>${FU[k].n}</b>`}</button>`).join("")}<div class="co9"><img src="img/obs.png" alt="" width="80" height="80"><b>OBS</b></div><div class="vi9">${pantalla()}<b>El vivo</b></div><svg class="cbs" aria-hidden="true"></svg></div>`;
/* cada cosa entra a OBS por su línea y sale todo junto. En el celular parado bajan, en los demás van de costado */
let tocado=false;
function une(nu){const Z=$g(".mz");if(!Z)return;const O=$g(".co9"),v=O.getBoundingClientRect().top>$g(".en").getBoundingClientRect().bottom,l=$t(".en").map(b=>{const k=b.dataset.e,o=st.fu.includes(k);b.classList.toggle("vv",o);b.style.setProperty("--u",FU[k].k);b.setAttribute("aria-pressed",o);return{a:b,b:O,k:FU[k].k,c:!o?"op":nu===k?"nu":"on"}});CABLES(Z,[...l,{a:O,b:$g(".vi9"),k:"#8f7bff",c:st.fu.length?"on":"op"}],v)}
/* si cambia el tamaño, las líneas se acomodan */
const mide=new ResizeObserver(()=>une());
const DICE={cam:["La cámara volvió. El público ve la sala.","Sin la cámara, el público se queda sin imagen."],mic:["El micrófono volvió. El público escucha a los conductores.","Sin el micrófono, el público ve pero no escucha a nadie."],tit:["El título volvió a la pantalla.","Sin el título, el resto sigue igual."]};
const TI={fu:"Fuentes",so:"Sonido",es:"Escenas"};
const renglon=k=>{const p=PAN[n],f=FU[k],oc=st.oc.has(k),mu=st.mu.has(k);
 return`<div class="re9${oc||mu?" ap9":""}" data-f="${k}" style="--k:${f.k}"><span class="ic">${svg(k)}</span><b>${f.n}</b><small>${f.t}</small>${p.b==="sub"?(k===p.va&&!hecho?`<button class="bo9" data-t="${k}" aria-label="Subir ${f.n}">${svg("sub")}</button>`:""):p.b==="ojo"?`<button class="bo9" data-t="${k}" aria-label="${oc?"Mostrar":"Esconder"} ${f.n}">${svg(oc?"ojoN":"ojo")}</button>`:p.b==="alt"?`<button class="bo9" data-t="${k}" aria-label="${mu?"Prender":"Silenciar"} ${f.n}">${svg(mu?"altN":"alt")}</button>`:""}</div>`};
const lista=()=>{const p=PAN[n];if(p.ti==="es")return Object.entries(ES).filter(([k])=>!(p.d&&k==="ya")).map(([k,t])=>`<button class="re9 es9${st.es===k?" on":""}" data-t="${k}"${p.d?" disabled":""}><b>${t}</b></button>`).join("");
 const l=p.ti==="so"?st.fu.filter(k=>k==="mic"||k==="mus"):st.fu;return l.map(renglon).join("")+(p.ag&&!hecho?`<button class="mas9" aria-label="Agregar una fuente"><u>+</u></button><div class="lis" hidden>${p.op.map(k=>`<button data-j="${k}"><b>${FU[k].n}</b><small>${FU[k].t}</small></button>`).join("")}</div>`:"")||'<p class="va9">Todavía no hay ninguna</p>'};
/* la imagen y la lista muestran siempre lo mismo: lo que está en st */
function pinta(nu){const P=$g(".pan");if(!P)return;const ve=k=>st.fu.includes(k)&&!st.oc.has(k),d=st.es==="dos",y=st.es==="ya",ce={cam:ve("cam")&&!d&&!y,dos:d,ya:y,tit:ve("tit")&&!d&&!y&&!(ve("cam")&&st.fu.indexOf("tit")>st.fu.indexOf("cam"))};
 for(const e of P.querySelectorAll("[data-l]"))e.classList.toggle("ve",!!ce[e.dataset.l]);P.querySelector("em").classList.toggle("ve",!Object.values(ce).some(Boolean)&&!st.fu.length);
 for(const k of ["mic","mus"])P.querySelector("."+k).classList.toggle("ve",ve(k)&&!st.mu.has(k)&&!(y&&k==="mic"));
 const L=$g(".li9");if(L){L.innerHTML=lista();if(nu){const e=L.querySelector(`[data-f="${nu}"]`);e?.animate([{opacity:0,transform:"translateY(-14px)"},{}],{duration:380,easing:"cubic-bezier(.2,.8,.3,1)"})}}}
const dibujo=()=>{const p=PAN[n];return p.d==="rep"?reparto():`<div class="mo9">${pantalla()}<div class="pa9"><h3>${TI[p.ti]}</h3><div class="li9"></div></div></div>`};
/* ---- una pantalla ---- */
const nuevo=p=>({fu:[...p.d==="rep"?["mic","tit","cam"]:p.fu||[]],oc:new Set(),mu:new Set(p.mu||[]),es:"gen"});
function pone_(m,mueve){para();n=Math.max(0,Math.min(PAN.length-1,m));const p=PAN[n],de=PAN.filter(x=>x.p===p.p),j=de.indexOf(p),mis=mueve&&PAN[n0].ti&&p.ti;n0=n;st=nuevo(p);hecho=!!p.d;ayuda=espera=false;fa=0;previo="";G.classList.toggle("fin",p.d==="rea");if(lee("ob-guia")!=="fin")anota("ob-guia",n);
 G.innerHTML=`<header><button data-a="vol" aria-label="Volver">‹ <span>Volver</span></button><nav aria-label="Partes de la guía">${PARTES.map((t,k)=>`<button data-p="${k}"${k===p.p?' aria-current="step"':""}><i>${k+1}</i>${t}</button>`).join("")}</nav><button data-a="pro" class="pro">Programa<span> completo</span></button></header>
 <main><div class="tx"><h2 tabindex="-1">${p.h}</h2><p${p.d?"":' aria-live="polite"'}>${p.x||""}</p></div>${p.d==="rea"?"":`<div class="es0">${dibujo()}</div>`}<footer>${n?'<button data-a="ant">Atrás</button>':""}${p.p===2?'<button data-a="ayu">Ayuda</button>':""}${p.d==="rea"?'<button class="go" data-a="rea">Entrar a OBS</button>':'<button class="go" data-a="sig"></button>'}</footer>${p.d==="rea"?"":`<div class="pt" aria-label="Paso ${j+1} de ${de.length}">${de.map((_,k)=>`<i${k===j?' class="on"':""}></i>`).join("")}</div>`}<button class="pro2" data-a="pro">Ir al programa completo</button></main>`;
 pinta();clearTimeout(apt);boton();if(mira())aprieta($g("[data-a=sig]"),()=>{vis.add(n);pone_(n+1,1)});G.scrollTop=0;luego(380,apunta);
 if(mueve){$t(mis?".tx":".tx,.es0").forEach((e,k)=>e.animate([{opacity:0,transform:`translateX(${28*mueve}px)`},{}],{duration:340,delay:k*70,fill:"backwards",easing:"cubic-bezier(.2,.8,.3,1)"}));$g("h2").focus({preventScroll:true})}
 mide.disconnect();if(p.d==="rep"){tocado=false;une();mide.observe($g(".mz"));mide.observe($g(".co9"));mide.observe($g(".vi9"))}if(p.d==="arm")arma();if(p.d==="cam")cambia()}
const di=t=>{const e=$g(".tx p");if(e.textContent===t)return;e.textContent=t;e.animate([{opacity:.1},{}],{duration:260})};
const late=e=>e?.animate([{scale:1},{scale:1.07},{scale:1}],{duration:500});
/* las animaciones se miran enteras una vez. Mientras corren, para saltarlas hay que dejar apretado el botón */
const mira=()=>/arm|cam/.test(PAN[n].d||"")&&!vis.has(n),visto=()=>{if(!mira())return;vis.add(n);boton();late($g("[data-a=sig]"))};
function aprieta(b,f){const no=()=>{clearTimeout(apt);b.classList.remove("ap")},si=()=>{if(!b.classList.contains("ho"))return;no();b.classList.add("ap");apt=setTimeout(()=>{no();f()},900)};
 b.addEventListener("pointerdown",e=>{if(!e.button)si()});for(const v of ["pointerup","pointerleave","pointercancel","blur","keyup"])b.addEventListener(v,no);
 b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&!e.repeat)si()});b.addEventListener("contextmenu",e=>e.preventDefault())}
function boton(){const b=$g("[data-a=sig]"),a=$g("[data-a=ayu]");if(a)a.hidden=hecho;if(!b)return;if(mira()){b.textContent=HOLD;b.className="ho";return}b.classList.remove("ho","ap");b.textContent=hecho?"Seguir":"Saltar";b.hidden=!hecho&&PAN[n].p===1;b.classList.toggle("go",hecho)}
/* la escena se arma sola, de a una fuente */
function arma(){const t=PAN[n].tt,su=k=>{st.fu.unshift(k);pinta(k)};st.fu=[];pinta();di(t[0]);
 luego(2400,()=>{su("cam");di(t[1])});luego(6400,()=>{su("mic");di(t[2])});luego(10600,()=>{su("tit");di(t[3])});luego(13400,visto);luego(18500,arma)}
/* y acá se cambia de una escena a otra */
function cambia(){const t=PAN[n].tt;st.es="gen";pinta();di(t[0]);const m=mano();m.classList.remove("ya");va(m,'[data-t=gen]');
 luego(4000,()=>di(t[1]));luego(7600,()=>va(m,'[data-t=dos]'));luego(8500,()=>{m.classList.remove("ya");void m.offsetWidth;m.classList.add("ya");st.es="dos";pinta();di(t[2])});luego(11300,visto);luego(16000,cambia)}
/* ---- la mano ---- */
function mano(){let m=$g(".mou");if(!m){$g(".es0").insertAdjacentHTML("beforeend",MANO);m=$g(".mou");m.dataset.nu=1;m.style.transition="none";m.animate([{opacity:0},{}],{duration:300})}return m}
function va(m,q){const e=typeof q==="string"?$g(q):q,r=e.getBoundingClientRect(),o=$g(".es0").getBoundingClientRect(),x=e.matches(".es9")?.8:.5;m.style.transform=`translate(${r.left-o.left+r.width*x}px,${r.top-o.top+r.height*.5}px)`;if(m.dataset.nu){delete m.dataset.nu;void m.offsetWidth;m.style.transition=""}}
function apunta(){const p=PAN[n];if(p.d&&p.d!=="rep")return;const e=p.d?(tocado?null:$g(".en[data-e=tit]")):hecho||espera?null:p.ag?$g(".lis:not([hidden]) [data-j="+p.ag+"]")||$g(".mas9"):p.man||ayuda?$g(`[data-t="${p.va}"]`):null;if(!e)return $g(".mou")?.remove();const m=mano();m.classList.add("bu");va(m,e)}
/* ---- tocar ---- lo que está bien queda verde. Lo que no iba se pone rojo, se ve qué provoca, dice por qué y vuelve solo */
const cierto=q=>{const e=$g(q);e?.classList.add("si")};
function toca(b){const p=PAN[n],k=b.dataset.t;if(espera||p.d)return;if(hecho||k===st.es)return void b.animate([{scale:1},{scale:1.04},{scale:1}],{duration:240});
 /* se explica un solo error. Los demás muestran la cruz y dejan volver a probar. A los diez se marca cuál era */
 if(k!==p.va){const ex=!dicho0;dicho0=true;fa++;espera=true;$g(".mou")?.remove();const h=st;st={fu:[...h.fu],oc:new Set(h.oc),mu:new Set(h.mu),es:h.es};if(p.b==="ojo")st.oc.add(k);else if(p.b==="alt")st.mu.add(k);else st.es=k;pinta();$g(`[data-t="${k}"]`).classList.add("no");if(ex){previo=$g(".tx p").textContent;di(p.no[k])}else if(previo){di(previo);previo=""}return luego(ex?Math.max(2800,900+String(p.no[k]).length*50):650,()=>{espera=false;st=h;pinta();if(fa>=10&&!ayuda){ayuda=true;previo="";di("Te muestro cuál era. Tocalo.")}apunta()})}
 hecho=true;if(p.b==="sub")st.fu=["tit",...st.fu.filter(x=>x!=="tit")];else if(p.b==="ojo")st.oc.add(k);else if(p.b==="alt")st.mu.delete(k);else st.es=k;
 pinta(p.b==="sub"?k:0);cierto(p.b&&p.b!=="sub"?`[data-t="${k}"]`:p.b?`[data-f="${k}"]`:`[data-t="${k}"]`);boton();di(p.ok);apunta();late($g("[data-a=sig]"))}
/* la guía aparece antes que el programa, que termina de cargar por atrás. Si hace falta y todavía no está, se lo espera */
const cuando=(b,f)=>{if(document.readyState!=="loading")return f();b.disabled=true;b.textContent="Cargando…";addEventListener("DOMContentLoaded",()=>setTimeout(f),{once:true})};
G.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("button");if(!b)return;const d=b.dataset,p=PAN[n];
 if(d.p!=null)pone_(PAN.findIndex(x=>x.p===+d.p),+d.p<p.p?-1:1);
 else if(d.a==="sig"){if(!mira())pone_(n+1,1)}else if(d.a==="ant")pone_(n-1,-1);else if(d.a==="vol")cuando(b,()=>document.getElementById("volver").click());
 else if(d.a==="pro"){cuando(b,()=>{cierra();NIV.AP.abre("def");if(!lee("ob-guia-pro")){anota("ob-guia-pro",1);setTimeout(()=>PRIMERA.arranca(),350)}})}else if(d.a==="rea")cuando(b,entra);
 else if(d.a==="ayu"){ayuda=true;apunta()}
 else if(b.classList.contains("mas9")){const l=$g(".lis");l.hidden=false;b.hidden=true;apunta()}
 else if(d.j){if(hecho)return;if(d.j!==p.ag){b.classList.add("no");di(p.no);return luego(1200,()=>b.classList.remove("no"))}hecho=true;$g(".mou")?.remove();st.fu.unshift(d.j);pinta(d.j);cierto(`[data-f="${d.j}"]`);para();boton();di(p.ok);late($g("[data-a=sig]"))}
 else if(d.e){const o=st.fu.includes(d.e);st.fu=["mic","tit","cam"].filter(k=>k===d.e?!o:st.fu.includes(k));tocado=true;pinta();une(o?0:d.e);di(DICE[d.e][+o]);apunta()}
 else if(d.t)toca(b)});
addEventListener("keydown",e=>{if(!G.classList.contains("on"))return;if(e.key==="ArrowRight"){if(!mira())pone_(n+1,1)}else if(e.key==="ArrowLeft")pone_(n-1,-1);else return;e.preventDefault();e.stopPropagation()},true);
function abre(m){if(document.readyState!=="loading"){hide();closeSet()}if(window.modoPractica)modoPractica(false);HT.classList.add("enguia");G.classList.add("on");pone_(m??0)}
function cierra(){para();anota("ob-guia","fin");G.classList.remove("on");HT.classList.remove("enguia")}

/* ---- de la guía al programa: OBS aparece, se nombra cada parte y empieza el primer nivel (obs-niveles.js) ---- */
const q=s=>document.querySelector(s);let ent=null;
function entra(){para();HT.classList.remove("enguia");HT.classList.add("enreal");limpio();hide();scrollTo(0,0);
 G.animate([{opacity:1,scale:1},{opacity:0,scale:1.12}],{duration:520,easing:"ease-in",fill:"forwards"}).finished.then(a=>{G.classList.remove("on");a.cancel()});
 const l=[];[[".a-pre","Lo que ve el público"],[".a-esc","Las escenas"],[".a-fue","Las fuentes"],[".a-mez","El sonido"]].filter(([s])=>q(s).getClientRects().length).forEach(([s,t],i)=>{const e=q(s),r=e.getBoundingClientRect(),c=document.createElement("b"),d=500+i*1100,w={delay:d,fill:"backwards"};c.className="tiv ti8";c.textContent=t;c.style.left=(r.left+r.right)/2+"px";c.style.top=(r.top+Math.min(innerHeight,r.bottom))/2+"px";document.body.append(c);l.push(c,e.animate([{opacity:.08},{opacity:1}],{...w,duration:450}),c.animate([{opacity:0,scale:.8},{opacity:1,scale:1}],{...w,duration:350,easing:"cubic-bezier(.2,.8,.2,1)"}))});
 const o=q(".obs").animate([{opacity:0,scale:.92},{opacity:1,scale:1}],{duration:700,easing:"cubic-bezier(.2,.8,.2,1)"});
 const ho=document.createElement("button");ho.className="hol ho";ho.textContent=HOLD;document.body.append(ho);aprieta(ho,()=>ent&&ent());ho.animate([{opacity:0},{opacity:1}],{duration:300,delay:500,fill:"backwards"});
 ent=()=>{clearTimeout(re);clearTimeout(apt);ho.remove();ent=null;l.forEach(x=>x.remove?x.animate([{opacity:1},{opacity:0}],{duration:250,fill:"forwards"}).finished.then(()=>x.remove()):x.cancel());o.cancel();HT.classList.remove("enreal");NIV.va(0)};
 const re=setTimeout(()=>ent&&ent(),l.length/3*1100+1500)}
addEventListener("click",e=>{if(ent&&!e.target.closest(".hol")){e.stopPropagation();e.preventDefault()}},true);
/* #guia abre siempre desde el principio, aunque ya se haya terminado */
if(PVH==="#guia")ACOSTAR(()=>abre(0));else if(!PVH&&lee("ob-guia")!=="fin")ACOSTAR(()=>abre(+lee("ob-guia")||0));
/* con la guía ya en pantalla, se pide el programa */
if(G.classList.contains("on")||document.getElementById("acostar"))requestAnimationFrame(()=>setTimeout(PIDE));
return{abre,cierra,entra,pone:pone_,PAN,get n(){return n},get hecho(){return hecho},get on(){return G.classList.contains("on")}}})();
