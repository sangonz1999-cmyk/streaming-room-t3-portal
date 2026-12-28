/* La primera vez en un interactivo. Cada página carga este archivo con data-p="matrix" (o obs, consola, conexiones).
   n: nombre · q: qué es, en una frase · im: captura · v: paradas del recorrido [qué se ilumina, título, texto, antes] · l: lista de Aprender */
(()=>{
const P=document.currentScript.dataset.p,H=document.documentElement,D=s=>document.querySelector(s),T=s=>[...document.querySelectorAll(s)];
try{if(localStorage.quieto==="1")H.classList.add("quieto")}catch(e){}
if(H.classList.contains("marco"))return;
const chico=()=>innerWidth<=820&&innerHeight>innerWidth;
const PRI="Lo que más se usa";
/* Matrix se explica por filas. Cada fila lleva un color: [qué casilleros son, color] */
const fil=l=>()=>l.map(d=>D(`.sl[data-d="${d}"]`)),COL=[[fil(["a128"]),"#5dff9b"],[fil(["w1in","w2in","w3in","w4in"]),"#ffe11a"],[fil(["w1out","w2out","w3out","w4out"]),"#8f6bff"],[fil(["vaio1","vaio2","vaio3","vaio4"]),"#ff4747"],[fil(["vban1","vban2","vban3","vban4"]),"#ffc9ab"]];
const COLP=[[fil(["vaio1"]),"#ffe11a"],[()=>T(`.gf[data-i="${EI.vaio1}"]`),"#5dff9b"],[()=>T(`.gp[data-o="${SI.vaio1}"]`),"#ff8ad8"]];
/* el cuadrito que se corta y se vuelve a conectar en el recorrido; al terminar queda como estaba */
const lugT=()=>[ENT[EI.vaio1].p,SAL[SI.w1out].p],cruT=()=>{const [r,c]=lugT();return CEL.filter(t=>+t.dataset.r===r&&+t.dataset.c===c)},CORTE={a:null,usa(v){const [r,c]=lugT();if(this.a===null)this.a=on[r][c];if(!!on[r][c]!==!!v){on[r][c]=v;pinta()}},deja(){if(this.a===null)return;const [r,c]=lugT();on[r][c]=this.a;this.a=null;pinta()}};
const abreG=()=>{if(!D("#gridwin").classList.contains("on"))abreGrid()};
const C={
matrix:{n:"Matrix",im:"img/web/por-grilla",
 q:"El programa que reparte el sonido de la sala. Acá se decide qué escucha cada uno: los conductores, el productor, el sonidista y el público.",
 d:"Un color por fila, y las últimas paradas las hacés vos",
 v:[[()=>COL.flatMap(c=>c[0]()),"Cada fila, un color","Por acá entra y sale todo el sonido de la sala. Cada fila es un tipo de conexión y se comporta igual de punta a punta. Vamos de a una.",()=>{cierraG();D("#pa").scrollTo(0,0)},{m:COL}],
  [COL[0][0],"La Focusrite","La placa de sonido. “In” es lo que entra: los micrófonos de la sala. “Out” es lo que sale para los auriculares de los conductores.",()=>cierraG(),{k:COL[0][1],f:1}],
  [COL[1][0],"Lo que entra por Windows","Toda esta fila es para micrófonos enchufados directo a la PC. Si dice “CTL+Click here”, ese lugar está libre.",()=>cierraG(),{k:COL[1][1],f:1}],
  [COL[2][0],"Lo que sale por Windows","Toda esta fila manda sonido afuera de la PC, como a la tele o a los auriculares del productor.",()=>cierraG(),{k:COL[2][1],f:1}],
  [COL[3][0],"Los cables virtuales","Toda esta fila lleva sonido de un programa a otro, adentro de la PC. Por acá pasan la música y lo que recibe OBS.",()=>cierraG(),{k:COL[3][1],f:1}],
  [COL[4][0],"Lo que viaja por Wi-Fi","Toda esta fila trae y lleva sonido de otra computadora. Acá llega la notebook del sonidista.",()=>cierraG(),{k:COL[4][1],f:1}],
  [()=>T('.sl[data-d="w2out"] .me'),"Las barritas","Si se mueven, hay sonido. Si están quietas, por ahí no está pasando nada.",()=>cierraG()],
  [()=>T("#bLogo"),"Ahora te toca a vos","Tocá el logo que titila. Abre la grilla, que es donde se conecta todo.",()=>cierraG(),{k:"#ffc93c",f:1,t:"Tocá el logo"}],
  [()=>[...COLP[0][0](),...COLP[1][0](),...COLP[2][0]()],"Las dos van juntas","Cada casillero de una está en la otra. VAIO1, por ejemplo, entra por una fila y sale por una columna.",()=>{abreG();D("#gs").scrollTo(0,0)},{m:COLP,ab:1}],
  [()=>T(".ff").slice(0,4),"Las filas son lo que entra","Cada fila es un sonido y tiene su color: amarillo los conductores, violeta el sonidista, azul la música.",()=>{abreG();D("#gs").scrollTo(0,0)},{k:"#ffd23f",f:1}],
  [()=>T(".cc").slice(0,6),"Las columnas son a dónde va","Cada salida es alguien que escucha. Son dos columnas porque I es el lado izquierdo y D, el derecho.",()=>{abreG();D("#gs").scrollTo(0,0)},{k:"#5dff9b",f:2}],
  [()=>cruT(),"Donde se cruzan, se conectan","Este cuadrito une la música con la tele. Tocalo para cortarlo.",()=>{abreG();CORTE.usa(1)},{k:"#ffc93c",f:1,t:"Tocá el cuadrito"}],
  [()=>cruT(),"Se apagó","La música ya no llega a ese lado de la tele. Tocalo otra vez y vuelve.",()=>{abreG();CORTE.usa(0)},{k:"#ffc93c",f:1,t:"Tocalo otra vez"}],
  [()=>T("#pvp"),"Ya sabés leer Matrix","Tocá cualquier parte y ahí mismo te explica qué es. Con Escuchar oís cada salida y en Practicar hay problemas para resolver.",()=>{abreG();CORTE.usa(1)}]],
 fin:()=>{CORTE.deja();D("#vban").classList.remove("on");D("#gridwin").classList.add("on");acomoda();fichaIni()},
 l:()=>[{g:PRI,t:"Resolver un problema",k:"practicar falla arreglar juego ejercicio desafio",f:()=>RETO()},...primero(["conectar","bajar-app","laptop-wifi","sonidista","agregar","un-lado"],TODO.map(h=>({id:h.id,g:h.p?"Cuando algo falla":"Otras dudas",t:h.t,k:h.k+" "+h.r,r:!h.p,f:()=>abre(h.id)})))]},
obs:{n:"OBS Studio",im:"img/web/por-obs",
 q:"El programa con el que se hace el vivo. Junta las cámaras, el sonido y los títulos, y los manda a YouTube y a las otras plataformas.",
 v:[[()=>T(".a-pre"),"Lo que ve el público","Esta imagen es la que sale en el vivo.",()=>{hide();pes("esc")}],
  [()=>T(".a-esc"),"Escenas","Cada escena es una manera de mostrar el programa: una cámara, dos cámaras, un video. Tocás otra y cambia la imagen.",()=>pes("esc")],
  [()=>T(".a-fue"),"Fuentes","Son las piezas de la escena: la cámara, el logo, el título. El ojito las muestra o las esconde.",()=>pes("fue")],
  [()=>T(".a-mez"),"Mezclador de audio","Los volúmenes: los micrófonos, la música y lo demás. Si la barra se mueve, hay sonido.",()=>pes("mez")],
  [()=>T(".a-ctl"),"Controles","Desde acá se empieza y se termina la transmisión, y también se graba.",()=>pes("ctl")],
  [()=>T(".a-cht"),"Chat","Lo que escribe la gente durante el programa.",()=>pes("cht")],
  [()=>T("#oMod"),"Para practicar","Con “Practicar”, los botones funcionan como en OBS y hay problemas para resolver.",()=>pes("esc")]],
 fin:()=>{pes("esc");scrollTo(0,0)},
 l:()=>[{g:PRI,t:"Resolver un problema",k:"practicar falla arreglar juego ejercicio desafio",f:()=>RETO()},...primero(MASOBS,REC.map(h=>({id:h.id,g:h.c,t:h.t,k:h.k+" "+(h.r||""),f:()=>ver(h)}))),{g:"Abrir",t:"Los ajustes de OBS",k:"configuracion opciones",r:1,f:()=>openSet("emision")},{g:"Abrir",t:"Los plugins que usamos",k:"complementos agregados",r:1,f:()=>openWin("plugins")}]},
consola:{n:"ConsolaOBS",im:"img/web/por-consola",
 q:"La mesa de sonido en la pantalla. Con esto el sonidista sube y baja volúmenes, pone música y tira efectos durante el programa.",
 v:[[()=>T("#fu .cd").slice(0,1),"Una tarjeta por sonido","Esta es la de los micrófonos de los conductores. Al lado están la música, los efectos y los demás.",()=>{panel("pf");D("#fz").scrollTo(0,0)}],
  [()=>T("#fu .cd:first-child :is(.vu,.fa)"),"El volumen","La barra de color muestra cuánto suena y el control blanco lo sube o lo baja. Si llega al rojo, está muy fuerte."],
  [()=>T("#mini"),"La música","Acá se elige el tema, se le da play y se cambia el volumen."],
  [()=>T("#pe"),"Los efectos","Aplausos, risas, redoble. Un toque y suenan.",()=>panel("pe")],
  [()=>T(".mod"),"Dos maneras de usarla","Con “Qué es cada cosa”, tocás algo y te lo explica. Con “Probar”, funciona como la de verdad.",()=>panel("pf")],
  [()=>T("#lado"),"Para practicar","Acá dice cómo se está escuchando el programa. Abajo te doy un problema para que lo arregles, o tareas cortas que se tildan solas.",()=>panel("la")]],
 fin:()=>panel("pf"),
 l:()=>[{g:PRI,t:"Resolver un problema",k:"practicar falla arreglar juego ejercicio desafio",f:()=>RETO()},...primero(["volumen","silenciar","musica","efecto","mezcla","auricular","sinsonido"],TODO.map(h=>({id:h.id,g:h.gr,t:h.t,k:h.k+" "+h.r,r:!h.p,f:()=>abre(h.id)})))]},
conexiones:{n:"Guía de conexiones",im:"img/web/por-mapa",
 q:"El mapa de la sala: todos los equipos y los cables que los unen. Muestra por dónde viaja el sonido, del micrófono al vivo.",
 v:[[()=>["m0","m1","m2","m3","m4"].map(i=>EL[i]),"Empieza acá","Los micrófonos de los conductores. Los puntitos de luz que corren por los cables son sus voces.",()=>pon("ver")],
  [()=>[EL.mixer],"El mixer","Junta las cinco voces en una sola y les pone el volumen a cada una."],
  [()=>[EL.placa],"La Focusrite","Es la que pasa el sonido de los cables a la PC."],
  [()=>[EL.pc],"La PC del stream","Acá se mezcla todo: voces, música y efectos. De acá sale a los auriculares y al vivo."],
  [()=>T("#aire"),"En vivo","Lo que escucha el público en su casa."],
  [()=>T(".tabs"),"Lo que podés hacer","Tocá un equipo para verlo de cerca. Con estos botones seguís el sonido, practicás dónde va cada cable o buscás una falla."]],
 fin:()=>{},
 l:()=>[{g:PRI,t:"Conectar los cables de la sala",k:"cable enchufar conectar armar desconectado",f:()=>{pestana("fal");ARMAR.entra()}},{g:PRI,t:"Encontrar qué anda mal",k:"falla problema no se escucha",f:()=>{pestana("fal");nueva()}},...REC.map((r,i)=>({g:i<2?PRI:"Seguir el sonido",t:r.n,k:r.c,f:()=>{pon("rec");recorre(r,0)}})),{g:"Seguir el sonido",t:"Repartir el sonido con Matrix",k:"grilla",f:()=>pon("mat")},...Object.keys(G).map(k=>({g:"Conocer un equipo",t:G[k].t,k:"",f:()=>pon("ver",k)}))]}
}[P];
const ORD=["Transmitir","Escenas y cámaras","Audio","Chat y paneles","Problemas","Grabar","Otros","Música","Efectos","Fuentes","Escenas","Lo primero","Ajustes","Cuando algo falla","Dudas","Otras dudas"];
/* arriba de todo lo que más se busca; después cada grupo, con lo animado antes que lo escrito */
function primero(ids,l){const a=ids.map(i=>l.find(h=>h.id===i)).filter(Boolean).map(h=>({...h,g:PRI}));return[...a,...l.filter(h=>!ids.includes(h.id)).sort((x,y)=>ORD.indexOf(x.g)-ORD.indexOf(y.g)||!!x.r-!!y.r)]}
const pes=v=>{if(chico())pestana(v)},cierraG=()=>{for(const v of ["#gridwin","#vban"])D(v).classList.remove("on")},panel=v=>{D("#cuer").dataset.v=v;T("#pvt button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.v===v));D("#bPrac")?.setAttribute("aria-pressed",v==="la")};
/* cada programa deja libre su pantalla antes de mostrar otra cosa */
const limpia=()=>{if(typeof TV==="object"&&TV.on)salir();T("#ans.on").forEach(a=>a.classList.remove("on"))};

/* el dibujo de girar: un celular inclinado, con una flecha a cada lado */
const DIB='<svg viewBox="0 0 32 32" aria-hidden="true"><g><rect x="10.8" y="6.4" width="10.4" height="19.2" rx="2.3"/><path class="mu" d="M13.6 6.6h4.8l-.6 1.3h-3.6z"/></g><path d="M2.05 14.8A14 14 0 0 1 14 2.15M10.9.6L14.2 2.1 11.6 4.8"/><path d="M29.95 17.2A14 14 0 0 1 18 29.85M21.1 31.4L17.8 29.9 20.4 27.2"/></svg>';

/* ---- bienvenida ---- */
const llave="pv-"+P,vio=()=>{try{return localStorage[llave]}catch(e){return 1}},anota=()=>{try{localStorage[llave]=1}catch(e){}};
document.body.insertAdjacentHTML("beforeend",`<section id="pv" role="dialog" aria-modal="true" aria-labelledby="pvh"><div class="lu" aria-hidden="true"><i></i><i></i><i></i><i></i></div><div class="f" aria-hidden="true"></div><button class="x" data-a="solo" aria-label="Cerrar">✕</button><div class="t"><h2 id="pvh" tabindex="-1">${C.n}</h2><p class="q">${C.q}</p><div class="o"><i aria-hidden="true"></i><button class="el" data-a="ver">Mostrame qué es cada parte<small>${C.d||`Son ${C.v.length} paradas cortas`}</small></button><button data-a="apr">Quiero aprender algo<small>Elegís qué y te lo muestro paso a paso</small></button><button data-a="solo">Explorar por mi cuenta<small>Es para practicar: tocá tranquilo, no se rompe nada</small></button></div><div class="pvg">${DIB}<span>Con el celular acostado se ve más grande. <button data-a="gira">Acostarlo</button></span></div></div></section>
<div id="pvr" role="dialog" aria-live="polite"><div class="l"></div><div class="pvz" aria-hidden="true"></div><svg class="pvfl" viewBox="0 0 74 40" aria-hidden="true"><path d="M3 20h46"/><path class="pu" d="M44 4l27 16-27 16z"/></svg><div class="c"><h3></h3><p></p><div class="pvbt"><i></i><em class="pvto"></em><button class="s" data-a="no">Salir</button><button class="n" data-a="sig">Siguiente</button></div></div></div>
<aside id="pva" aria-label="Aprender"><div class="p"><header><h2>Aprender</h2><button data-a="cie" aria-label="Cerrar">✕</button></header><input type="search" placeholder="¿Qué querés aprender?" aria-label="Buscar qué aprender" autocomplete="off"><div class="pvli"></div></div></aside>`);
const pv=D("#pv"),pvr=D("#pvr"),pva=D("#pva"),foto=D("#pv .f");
function saluda(){limpia();para();pva.classList.remove("on");if(!foto.firstChild)foto.innerHTML=`<img src="${C.im}-m.webp?v=3" srcset="${C.im}-m.webp?v=3 1000w,${C.im}.webp?v=3 1900w" sizes="90vw" alt="">`;pv.classList.add("on");pv.scrollTop=0;elige(ops[0]);D("#pvh").focus({preventScroll:true})}
/* la luz va a la opción que tiene el mouse o el teclado encima, y se queda en la última */
const ops=T("#pv .o button"),elige=b=>{ops.forEach(o=>o.classList.toggle("el",o===b));const l=D("#pv .o>i").style;l.setProperty("--y",b.offsetTop+"px");l.setProperty("--h",b.offsetHeight+"px")};
ops.forEach(b=>["pointerenter","pointerdown","focus"].forEach(v=>b.addEventListener(v,()=>elige(b))));addEventListener("resize",()=>elige(D("#pv .o .el")));
function chau(){pv.classList.remove("on");anota()}
pv.addEventListener("click",e=>{const a=e.target.closest("[data-a]")?.dataset.a;if(!a)return;if(a==="gira")return gira();chau();if(a==="ver")arranca();else if(a==="apr")aprende()});

/* ---- recorrido por la pantalla: una luz que va de parte en parte ---- */
let i=-1,reloj=0;const luz=D("#pvr .l"),car=D("#pvr .c"),fle=D("#pvr .pvfl"),zon=D("#pvr .pvz"),opc=()=>C.v[i][4]||{};
const caja=(de=C.v[i][0],mm=6)=>{const r=(de()||[]).filter(Boolean).map(e=>{const q=e.getBoundingClientRect(),v=P==="matrix"&&e.closest("#pa,#pb");if(!v)return q;const w=v.getBoundingClientRect(),left=Math.max(q.left,w.left),top=Math.max(q.top,w.top),right=Math.min(q.right,w.right),bottom=Math.min(q.bottom,w.bottom);return{left,top,right,bottom,width:bottom-top>12?Math.max(0,right-left):0}}).filter(q=>q.width);if(!r.length)return null;const l=Math.max(4,Math.min(...r.map(q=>q.left))-mm),t=Math.max(4,Math.min(...r.map(q=>q.top))-mm);return{l,t,r:Math.min(innerWidth-4,Math.max(...r.map(q=>q.right))+mm),b:Math.min(innerHeight-4,Math.max(...r.map(q=>q.bottom))+mm)}};
/* el cartel va donde menos tapa lo iluminado */
function ubica(){const k=caja();if(!k){luz.style.opacity=0;return}luz.style.opacity=1;Object.assign(luz.style,{left:k.l+"px",top:k.t+"px",width:k.r-k.l+"px",height:k.b-k.t+"px"});
 const o=opc();if(o.m)[...zon.children].forEach((e,j)=>{const q=caja(o.m[j][0],1);e.style.display=q?"":"none";if(q)Object.assign(e.style,{left:q.l+"px",top:q.t+"px",width:q.r-q.l+"px",height:q.b-q.t+"px"})});
 /* la flecha entra por la izquierda, o por arriba si lo iluminado son columnas */
 if(o.f){const an=o.f===2?74:Math.max(34,Math.min(74,k.l-4)),y=o.f===2?k.t-44:(k.t+k.b)/2-20;fle.style.width=an+"px";fle.style.left=(o.f===2?(k.l+k.r)/2-37:Math.max(2,k.l-an-3))+"px";fle.style.top=(o.f===2?Math.max(20,y):y)+"px"}
 const w=car.offsetWidth,h=car.offsetHeight,W=innerWidth,A=innerHeight,m=10,L=(a,b,c)=>Math.max(b,Math.min(c,a)),cx=L((k.l+k.r-w)/2,m,W-w-m),cy=L((k.t+k.b-h)/2,m,A-h-m);
 const tapa=([x,y])=>Math.max(0,Math.min(x+w,k.r)-Math.max(x,k.l))*Math.max(0,Math.min(y+h,k.b)-Math.max(y,k.t));
 const [x,y]=[[cx,k.b+16],[k.r+16,cy],[k.l-w-16,cy],[cx,k.t-h-16],[cx,A-h-m],[cx,m]].filter(([x,y])=>x>=m-1&&y>=m-1&&x+w<=W-m+1&&y+h<=A-m+1).sort((a,b)=>tapa(a)-tapa(b))[0]||[m,A-h-m];car.style.left=x+"px";car.style.top=y+"px"}
function va(n){i=n;const p=C.v[n],u=n===C.v.length-1,o=p[4]||{};if(p[3])p[3]();
 pvr.style.setProperty("--k",o.k||"#fff");pvr.classList.toggle("pvte",!!o.t);pvr.classList.toggle("pvco",!!o.k);pvr.classList.toggle("pvva",!!o.m);fle.setAttribute("class","pvfl"+(o.f===2?" ab":"")+(o.f?" on":""));zon.innerHTML=(o.m||[]).map(m=>`<i style="--k:${m[1]}"></i>`).join("");D("#pvr .pvto").textContent=o.t||"";if(o.t){luz.setAttribute("role","button");luz.setAttribute("aria-label",o.t);luz.tabIndex=0;luz.dataset.a="toca"}else{luz.removeAttribute("role");luz.removeAttribute("tabindex");luz.removeAttribute("aria-label");delete luz.dataset.a}
const e=(p[0]()||[])[0];if(o.ab){const v=D("#pa"),q=e.getBoundingClientRect();v.scrollTop+=q.bottom-v.getBoundingClientRect().bottom+14}else if(e&&P==="matrix"&&e.closest("#dev")){const v=D("#pa"),w=v.getBoundingClientRect(),q=p[0]().map(x=>x.getBoundingClientRect()),a=Math.min(...q.map(x=>x.top)),b=Math.max(...q.map(x=>x.bottom));if(a<w.top||b>w.bottom)v.scrollTop+=(o.m?a-w.top-20:(a+b-w.top-w.bottom)/2)}else if(e&&P!=="conexiones"){const r=e.getBoundingClientRect();if(r.top<0||r.left<0||r.bottom>innerHeight||r.right>innerWidth)e.scrollIntoView({block:"center",inline:"center"})}
 D("#pvr h3").textContent=p[1];D("#pvr p").textContent=p[2];D("#pvr .n").textContent=u?"¡Listo!":"Siguiente";D("#pvr .s").textContent=u?"Aprender algo":"Salir";D("#pvr .s").dataset.a=u?"apr":"no";D("#pvr .pvbt i").innerHTML=C.v.map((_,j)=>`<u class="${j===n?"on":""}"></u>`).join("");ubica()}
function arranca(){limpia();pvr.classList.add("on");va(0);clearInterval(reloj);reloj=setInterval(ubica,90);D("#pvr .n").focus({preventScroll:true})}
function para(){if(i<0)return;clearInterval(reloj);i=-1;pvr.classList.remove("on");C.fin()}
pvr.addEventListener("click",e=>{e.stopPropagation();const a=e.target.closest("[data-a]")?.dataset.a;if(a==="toca"){const el=C.v[i][0]()[0],n=i;delete luz.dataset.a;luz.classList.add("bien");el.click();setTimeout(()=>{luz.classList.remove("bien");if(i===n)va(n+1)},450)}
 else if(opc().t&&!a&&!e.target.closest(".c")){luz.classList.remove("eh");void luz.offsetWidth;luz.classList.add("eh")}
 else if(a==="sig")i<C.v.length-1?va(i+1):para();else if(a==="no")para();else if(a==="apr"){para();aprende()}});

/* ---- aprender: todo lo que se puede ver paso a paso, con buscador ---- */
const nor2=s=>(s||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");let LI=[];
function llena2(q=""){const w=nor2(q).split(/\s+/).filter(x=>x.length>2);let l=LI;if(w.length)l=LI.map(h=>[h,w.reduce((s,x)=>s+(nor2(h.t).includes(x)?3:nor2(h.k).includes(x)?1:0),0)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 let g="";D("#pva .pvli").innerHTML=l.length?l.map(h=>{let c="";if(!w.length&&h.g!==g)c=`<h4>${g=h.g}</h4>`;return c+`<button data-n="${LI.indexOf(h)}" class="${h.r?"r":""}">${h.t}</button>`}).join(""):'<p class="no">No encontré eso. Probá con otra palabra, por ejemplo “micrófono” o “música”.</p>'}
function aprende(){limpia();para();if(!LI.length)LI=C.l();const q=D("#pva input");q.value="";llena2();D("#pva .pvli").scrollTop=0;pva.classList.add("on");if(matchMedia("(hover:hover)").matches)q.focus()}
D("#pva input").addEventListener("input",e=>llena2(e.target.value));
pva.addEventListener("click",e=>{e.stopPropagation();const b=e.target.closest("[data-n]");if(b){pva.classList.remove("on");LI[b.dataset.n].f()}else if(e.target===pva||e.target.closest("[data-a=cie]"))pva.classList.remove("on")});
addEventListener("keydown",e=>{const ab=pv.classList.contains("on")?1:pvr.classList.contains("on")?2:pva.classList.contains("on")?3:0;if(!ab)return;if(e.key==="Escape"){ab===1?chau():ab===2?para():pva.classList.remove("on")}else if(ab===2&&e.key==="ArrowRight")(opc().t?luz:D("#pvr .n")).click();else if(ab===2&&e.key==="Enter"&&document.activeElement===luz)luz.click();else if(ab===2&&e.key==="ArrowLeft"&&i>0)va(i-1);else return void e.stopPropagation();e.preventDefault();e.stopPropagation()},true);

/* ---- girar el celular: un botón con un celular que se da vuelta. Si el teléfono no deja hacerlo solo, dice cómo ---- */

let avi=0;const aviso=t=>{let a=D("#pvm");if(!a){a=document.createElement("div");a.id="pvm";a.setAttribute("role","status");document.body.append(a)}a.textContent=t;a.classList.add("on");clearTimeout(avi);avi=setTimeout(()=>a.classList.remove("on"),5200)};
const fuera=()=>{try{screen.orientation.unlock()}catch(e){}if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})};
async function gira(){if(document.body.classList.contains("pvgir"))return fuera();
 try{await document.documentElement.requestFullscreen();await screen.orientation.lock("landscape");document.body.classList.add("pvgir");giB.setAttribute("aria-label","Volver a ponerlo parado")}catch(e){fuera();aviso("Acostá el celular y la pantalla se acomoda. Si no gira, sacale el bloqueo de rotación.")}}
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement&&document.body.classList.contains("pvgir")){document.body.classList.remove("pvgir");giB.setAttribute("aria-label","Ponerlo acostado");fuera()}});
if(navigator.maxTouchPoints>0&&Math.min(innerWidth,innerHeight)<600)document.documentElement.classList.add("pvcel");
const giB=document.createElement("button");giB.className="pvb pvgi";giB.innerHTML=DIB;giB.setAttribute("aria-label","Ponerlo acostado");giB.onclick=e=>{e.stopPropagation();gira()};

/* ---- botones de siempre ---- */
const top=D(".top"),bot=(t,c,f)=>{const b=document.createElement("button");b.className="pvb "+c;b.textContent=t;b.onclick=e=>{e.stopPropagation();f()};return b};
if(P==="conexiones"){document.body.classList.add("pvc");const s=D("#son"),d=document.createElement("div");d.className="pvd";s.before(d);d.append(giB,bot("Ayuda","",saluda),s)}
else{const n=document.createElement("b");n.className="pvn";n.textContent=C.n;D("#volver").after(n);top.append(giB,bot("Aprender","ap",aprende),bot("Ayuda","",saluda))}
if(P==="consola"){D("#cuer").insertAdjacentHTML("beforebegin",'<div id="pvt" role="group" aria-label="Qué ver"><button data-v="pf">Volúmenes</button><button data-v="pe">Efectos</button><button data-v="la">Practicar</button></div>');T("#pvt button").forEach(b=>b.onclick=()=>panel(b.dataset.v));panel("pf");D("#bPrac").onclick=()=>panel(D("#cuer").dataset.v==="la"?"pf":"la");
 /* en los tutoriales se pasa solo a la mitad que hace falta */
 const l0=lleva;lleva=function(){const e=bl()[0],s=e&&e.closest&&e.closest("#pf,#pe");if(s)panel(s.id);l0()}}
/* el logo de Matrix titila mientras la grilla está cerrada: es el paso que nadie encuentra solo */
if(P==="matrix"){const g=D("#gridwin"),l=D("#bLogo"),m=()=>{l.classList.toggle("titila",!g.classList.contains("on"))},ob=new MutationObserver(m);ob.observe(g,{attributes:true,attributeFilter:["class"]});m()}
if(P==="consola"&&PVH==="#practicar")panel("la");
if(!vio()&&!PVH)saluda();
window.PRIMERA={panel,saluda,arranca,aprende,va,C};
})();
