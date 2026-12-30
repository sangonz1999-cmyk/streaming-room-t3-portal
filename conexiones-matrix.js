/* ============ ADENTRO DE MATRIX ============
   La grilla del programa dibujada con cables: cada fila es un sonido que entra y cada columna, alguien que escucha.
   Donde se cruzan se conecta o se corta. Usa el estado S.cx y los niveles de conexiones-sim.js. */
const MXI=[ /* lo que entra: nombre, de dónde, dibujo, color, cómo se llama en el programa */
 {n:"Voces",d:"Focusrite",k:"an",im:"img/equipos/placa.webp?v=4",c:"#ffd23f",p:"ASIO128",f:"Las voces",pl:1,q:"Los cinco conductores y el sonidista. Llegan juntos por el cable USB-C de la Focusrite."},
 {n:"Productor",d:"Su micrófono",k:"mi",im:"img/equipos/mano.webp?v=4",c:"#2ee6bd",p:"WIN1.IN",f:"La voz del productor",q:"El micrófono que va enchufado atrás de la PC. Sirve para hablarles a los conductores en privado."},
 {n:"Música",d:"Y videos",x:"disco",c:"#6d95ff",p:"VAIO1",f:"La música",q:"La música y los videos que se ponen en la PC."},
 {n:"Efectos",d:"Del sonidista",k:"an",im:"img/equipos/lap.webp?v=4",c:"#ff5f4a",p:"VBAN1",f:"Los efectos",pl:1,q:"Lo que dispara el sonidista desde su notebook. Viaja por Wi-Fi."},
 {n:"OBS",d:"Sale al vivo",im:"img/obs.png",c:"#e8edff",p:"VAIO2",f:"El sonido de OBS",q:"Todo lo que recibe OBS vuelve a entrar acá. Así se puede escuchar lo mismo que el público."},
 {n:"Windows",d:"Avisos de la PC",x:"aviso",c:"#9be15d",p:"VAIO3",f:"Los avisos de Windows",pl:1,q:"Los ruiditos de la computadora, como el de un mensaje nuevo."}];
const MXO=[
 {n:"Conductores",k:"tri",im:"img/equipos/auris.webp",p:"ASIO128",a:"a los conductores",f:"Los conductores escuchan",o:0},
 {n:"Público",x:"celu",p:"VAIO1",a:"al público",f:"El público escucha",o:"aire"},
 {n:"Productor",im:"img/equipos/auris.webp",p:"WIN2.OUT",a:"al productor",f:"El productor escucha",o:"prod"},
 {n:"Sonidista",im:"img/equipos/auris.webp",p:"VBAN1",a:"al sonidista",f:"El sonidista escucha",o:"son"}];
const MXD=[ /* desafíos: qué está roto, cómo tiene que quedar */
 {t:"Los conductores se distraen con la música. Sacásela a ellos, pero que el público la siga escuchando.",v:[[2,0,0]],f:"La música sigue llegando al público, y los conductores ya no la oyen."},
 {t:"El sonidista tiene los auriculares mudos y no sabe qué sale al vivo.",r:[[4,3,0]],f:"Volvió a escuchar OBS, que es lo mismo que oye el público."},
 {t:"El público está escuchando lo que el productor les dice en privado a los conductores.",r:[[1,1,1]],f:"Ahora lo oyen solo los conductores."},
 {t:"Cada vez que llega un mensaje a la PC, el ruidito sale en el vivo.",r:[[5,1,1]],f:"Los avisos de Windows quedaron solo para el productor."},
 {t:"Los conductores se escuchan dos veces, con un eco.",r:[[4,0,1]],f:"Las voces ya les llegaban derecho. OBS se las mandaba otra vez."}];
const MX={v:null,sel:null,g:-1,d:-1,ok:0,ant:0,h:MXI.map(()=>new Float32Array(120)),q:new Int8Array(120).fill(-1),k:0,X:[],lar:[]};
const lisM=a=>a.length<2?a.join(""):a.slice(0,-1).join(", ")+" y "+a.at(-1),minM=s=>s[0].toLowerCase()+s.slice(1);
/* lo que no tiene foto se dibuja con volumen: un disco, un aviso de la PC y un celular con el vivo */
const DIB={
 disco:`<svg viewBox="0 0 100 100"><defs><radialGradient id="dd"><stop offset="0" stop-color="#3a3f52"/><stop offset=".6" stop-color="#14161f"/><stop offset="1" stop-color="#262a38"/></radialGradient><linearGradient id="db" x1="0" y1="0" x2="1" y2="1"><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".34"/><stop offset=".55" stop-color="#fff" stop-opacity=".34"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/></linearGradient><radialGradient id="de" cx=".35" cy=".3"><stop offset="0" stop-color="#a9c2ff"/><stop offset="1" stop-color="#3f62d8"/></radialGradient></defs><circle cx="50" cy="50" r="47" fill="url(#dd)"/><g fill="none" stroke="#ffffff17"><circle cx="50" cy="50" r="42"/><circle cx="50" cy="50" r="37"/><circle cx="50" cy="50" r="32"/><circle cx="50" cy="50" r="27"/></g><circle cx="50" cy="50" r="47" fill="url(#db)"/><circle cx="50" cy="50" r="18" fill="url(#de)"/><circle cx="50" cy="50" r="3.4" fill="#10131f"/></svg>`,
 aviso:`<svg viewBox="0 0 130 84"><defs><linearGradient id="av" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#454d68"/><stop offset="1" stop-color="#2b3148"/></linearGradient><linearGradient id="ae" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8fc0ff"/><stop offset="1" stop-color="#3a78e0"/></linearGradient></defs><rect x="3" y="5" width="124" height="74" rx="11" fill="url(#av)" stroke="#ffffff38" stroke-width="1.5"/><rect x="15" y="22" width="32" height="32" rx="8" fill="url(#ae)"/><path d="M23 33h16v11H23z M23 33l8 6 8-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/><rect x="57" y="24" width="52" height="7" rx="3.5" fill="#fff"/><rect x="57" y="38" width="58" height="5" rx="2.5" fill="#ffffff80"/><rect x="57" y="49" width="40" height="5" rx="2.5" fill="#ffffff55"/><rect x="15" y="65" width="100" height="4" rx="2" fill="#ffffff22"/></svg>`,
 celu:`<svg viewBox="0 0 74 120"><defs><linearGradient id="cm" x1="0" x2="1"><stop offset="0" stop-color="#8e97b4"/><stop offset=".12" stop-color="#2a3044"/><stop offset=".88" stop-color="#2a3044"/><stop offset="1" stop-color="#737c9c"/></linearGradient><linearGradient id="cp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5a78e8"/><stop offset="1" stop-color="#2b1f66"/></linearGradient></defs><rect x="2" y="2" width="70" height="116" rx="14" fill="url(#cm)"/><rect x="6.5" y="6.5" width="61" height="107" rx="10" fill="#0b0e1a"/><rect x="6.5" y="22" width="61" height="46" fill="url(#cp)"/><circle cx="37" cy="45" r="11" fill="#ffffff2e"/><path d="M33.5 38.5l11 6.5-11 6.5z" fill="#fff"/><rect x="12" y="27" width="27" height="10" rx="3" fill="#f23b50"/><text x="25.5" y="34.8" font-family="Segoe UI,sans-serif" font-size="7.4" font-weight="700" fill="#fff" text-anchor="middle">VIVO</text><g fill="#ffffff45"><circle cx="16" cy="79" r="3.5"/><rect x="23" y="76.500" width="36" height="5" rx="2.5"/><circle cx="16" cy="91" r="3.500"/><rect x="23" y="88.500" width="27" height="5" rx="2.5"/><circle cx="16" cy="103" r="3.5"/><rect x="23" y="100.500" width="32" height="5" rx="2.5"/></g></svg>`};
const icoM=e=>`<span class="ft ${e.k||""}">${e.x?DIB[e.x]:e.k==="tri"?`<img src="${e.im}" alt="">`.repeat(3):`<img src="${e.im}" alt="">`}</span>`;

function armaM(){const v=MX.v=document.createElement("section");v.id="mtx";v.setAttribute("aria-label","Adentro de Matrix");
 v.innerHTML=`<div class="gr"><div class="pl"></div><canvas></canvas><div class="esq"><b>Qué suena</b><b>Quién escucha</b></div>${MXO.map((o,c)=>`<button class="sa" data-c="${c}" style="--c:${c}">${icoM(o)}<span class="nm"><b>${o.n}</b><small></small><em>${o.p}</em></span></button>`).join("")}${MXI.map((e,r)=>`<button class="en" data-r="${r}" style="--r:${r};--k:${e.c}">${icoM(e)}<span class="nm"><b>${e.n}</b><small>${e.d}</small><em>${e.p}</em></span></button>${MXO.map((o,c)=>`<button class="cr" data-r="${r}" data-c="${c}" style="--r:${r};--c:${c};--k:${e.c}"><u><i></i></u><s><i></i><i></i><i></i><i></i></s></button>`).join("")}`).join("")}</div>
 <div class="pie2"><div class="sf"></div><p class="di" aria-live="polite"></p><div class="bo"><button class="bot" data-a="guia">Mostrame cómo funciona</button><button class="bot g" data-a="des">Desafíos</button><button class="bot g" data-a="prog">Verlo como el programa</button><button class="bot g" data-a="mapa">Volver al mapa</button></div><div class="bo bf"><button class="bot g" data-a="fvol">Volver al mapa</button><button class="bot g" data-a="feng">Restart Audio Engine</button><button class="bot g" data-a="fnc"></button></div></div>`;
 document.body.append(v);v.addEventListener("click",e=>{const b=e.target.closest("button");if(!b){if(MX.sel&&MX.g<0){MX.sel=null;pintaM()}return}
  if(b.dataset.a)return ACM[b.dataset.a]();if(MX.g>=0)return;const {r,c}=b.dataset;
  if(r!=null&&c!=null)cruzaM(+r,+c);
  else if(c!=null&&MX.sel&&MX.sel.r!=null)cruzaM(MX.sel.r,+c); /* sonido elegido y después alguien de arriba: se conecta o se corta */
  else eligeM(r!=null?{r:+r}:{c:+c})})}

const baseM=()=>nuevoEstado().cx,otraM=()=>JSON.stringify(S.cx)!==JSON.stringify(baseM());
/* qué escucha cada uno, contando lo que le llega adentro del sonido de OBS */
const directo=c=>MXI.map((_,r)=>r).filter(r=>S.cx[r][c]);
function cuentaM(c){const l=directo(c),n=r=>minM(MXI[r].f);if(!l.length)return `<b>${MXO[c].f}: nada.</b> No hay ningún sonido conectado a esa columna.`;
 const o=c!==1&&l.includes(4)?directo(1).filter(r=>r!==4&&!l.includes(r)):[];
 return `<b>${MXO[c].f}:</b> ${lisM(l.map(n))}.${o.length?` Adentro de OBS también ${o.length>1||MXI[o[0]].pl?"vienen":"viene"} ${lisM(o.map(n))}.`:""}`}
/* lo primero que está mal, si algo está mal */
function malM(){const x=S.cx;return x[4][1]?"OBS se está escuchando a sí mismo. En la sala eso hace un acople.":x[1][1]?"El público escucha lo que el productor dice en privado.":x[5][1]?"Los avisos de Windows salen al vivo.":!x[0][1]?"En el vivo no se escucha a nadie hablar.":!x[0][0]&&!x[4][0]?"Los conductores no se escuchan entre ellos.":x[0][0]&&x[4][0]?"A los conductores les llegan las voces dos veces: derecho y adentro de OBS.":!x[4][3]?"El sonidista no sabe qué sale al vivo.":!x[1][0]?"El productor ya no les puede hablar a los conductores.":x[5][0]||x[5][3]?"Los avisos de Windows le llegan a gente que no los necesita.":!x[4][2]?"El productor no escucha lo que sale al vivo.":""}
function cruzaM(r,c){const v=S.cx[r][c]=+!S.cx[r][c],e=MXI[r],b=$(`.cr[data-r="${r}"][data-c="${c}"]`,MX.v);if(!MX.sel||MX.sel.r!==r)MX.sel=null;
 if(v){suenaM(r);MX.via={r,c,t:performance.now()}}else MX.via=null;OIDO=MXO[c].o; /* se escucha lo que le llega a esa persona */
 cambia();if(MX.f)return dichoF(`${e.f} ${v?"ahora":"ya no"} le${c?"":"s"} llega${e.pl?"n":""} ${MXO[c].a}.`);const m=malM();if(MX.d>=0&&!MX.ok)return desM();
 diceM(`<b>${e.f} ${v?"ahora":"ya no"} le${c?"":"s"} llega${e.pl?"n":""} ${MXO[c].a}.</b> ${m}`,m)}
function diceM(t,mal){const p=$(".di",MX.v);p.className="di"+(mal?" mal":"");p.innerHTML=`<span>${t}</span>`+(MX.d<0&&!MX.f&&otraM()?' <button data-a="vuelve">Dejarlo como en la sala</button>':"");pintaM()}
/* hace sonar una entrada para que se la vea viajar */
function suenaM(r){VIVO.fijo=null;S.charla=0;if(r===1){S.charla=1;MX.ant=performance.now()}else if(r===3)dispara("Aplausos");else if(r===5)aviso()}
function eligeM(s){const ig=MX.sel&&MX.sel.r===s.r&&MX.sel.c===s.c;MX.sel=ig?null:s;if(MX.d>=0){if(!ig&&s.r!=null)suenaM(s.r);return pintaM()}if(ig)return diceM(INIM);
 if(s.c!=null){OIDO=MXO[s.c].o;ajusta();diceM(cuentaM(s.c)+(AU&&AU.on?" Lo estás oyendo.":""))}
 else{suenaM(s.r);ajusta();const e=MXI[s.r];diceM(`<b>${e.f}.</b> ${e.q} <b>Tocá arriba</b> a quién se lo conectás o se lo cortás.`)}}
const INIM="<b>Tocá un sonido</b> de la izquierda y después, arriba, quién lo tiene que escuchar. También podés tocar los cruces.";
function pintaM(){if(!MX.v)return;const {sel:s,v}=MX,el=!!s&&s.r!=null&&s.c==null;v.classList.toggle("con",!!s);v.classList.toggle("eleg",el);if(el)v.style.setProperty("--e",s.r?MXI[s.r].c:TV[VIVO.quien]||MXI[0].c);
 $$(".en",v).forEach((b,r)=>b.classList.toggle("eli",el&&s.r===r));$$(".sa",v).forEach((b,c)=>{b.classList.toggle("eli",!!s&&s.r==null&&s.c===c);const o=el&&S.cx[s.r][c];$("small",b).textContent=!el?"":o?c?"Lo escucha":"Lo escuchan":MX.g>=0?c?"No lo escucha":"No lo escuchan":"Conectar"});
 $$(".cr",v).forEach(b=>{const r=+b.dataset.r,c=+b.dataset.c,o=!!S.cx[r][c],e=MXI[r];b.classList.toggle("on",o);b.classList.toggle("lu",!!s&&(s.r==null||s.r===r)&&(s.c==null||s.c===c));b.setAttribute("aria-pressed",o);b.setAttribute("aria-label",`${e.f} ${MXO[c].a}: ${o?"conectado":"cortado"}`)});
 /* lo que llega adentro de OBS queda a media luz */
 const me=r=>!!s&&s.r==null&&s.c!==1&&!!S.cx[4][s.c]&&r!==4&&!!S.cx[r][1];$$(".en",v).forEach((b,r)=>b.classList.toggle("me",me(r)));$$(".sa",v)[1].classList.toggle("me",!!s&&s.r==null&&s.c!==1&&!!S.cx[4][s.c]);$$('.cr[data-c="1"]',v).forEach((b,r)=>b.classList.toggle("me",me(r)));
 $$(".en",v).forEach((b,r)=>b.classList.toggle("lu",!!s&&(s.r===r||s.r==null&&!!S.cx[r][s.c])));$$(".sa",v).forEach((b,c)=>b.classList.toggle("lu",!!s&&(s.c===c||s.c==null&&!!S.cx[s.r][c])))}

/* ---- la explicación, paso por paso ---- */
const PAM=[
 {n:"Matrix es un cruce de cables",t:"Está adentro de la PC. Todos los sonidos de la sala pasan por acá, y acá se decide quién escucha cada uno."},
 {n:"A la izquierda, lo que suena",t:"Cada fila es un sonido que entra. Esta es la de las voces: el cable cambia de color según quién habla.",s:{r:0}},
 {n:"Arriba, quién escucha",t:"Cada persona tiene un solo cable. Por este suben juntos los sonidos que oyen los conductores en sus auriculares.",s:{c:0}},
 {n:"Donde se cruzan, elegís",t:"Un cuadro lleno conecta los dos cables y el sonido sube. Este lleva la música a los conductores.",s:{r:2,c:0}},
 {n:"Si lo cortás, no pasa",t:"Los cables se cruzan sin tocarse y la música sigue de largo. Los conductores dejan de oírla y a los demás les sigue llegando.",s:{r:2},x:[[2,0,0]]},
 {n:"Hablar en privado",t:"El micrófono del productor está conectado solo con los conductores. El cruce con el público está cortado, así que nadie más se entera.",s:{r:1}},
 {n:"OBS sale y vuelve a entrar",t:"Lo que recibe OBS va al vivo y además vuelve a Matrix por la línea de puntos. Por eso el sonidista escucha lo mismo que el público.",s:{r:4}},
 {n:"El programa es esto mismo",t:"Filas a la izquierda, columnas arriba. Cada cruce son cuatro cuadritos: lado izquierdo y derecho del que entra y del que sale. Los conectados están en gris y se ponen verdes cuando pasa sonido.",pr:1}];
function pasoM(i){if(i<0)return;const p=PAM[i];if(!p)return finM();MX.g=i;S.cx=baseM();for(const [r,c,v] of p.x||[])S.cx[r][c]=v;MX.sel=p.s||null;progM(!!p.pr);MX.v.classList.add("gui");if(p.s&&p.s.r!=null)suenaM(p.s.r);cambia();pintaM();
 tarjeta({k:i,N:PAM.length,n:p.n,t:p.t,x:finM,b:[...(i?[["Anterior",()=>pasoM(i-1)]]:[]),i<PAM.length-1?["Siguiente",()=>pasoM(i+1),1]:["Probarlo yo",finM,1]]});midaM()}
function finM(){MX.g=-1;MX.sel=null;tar.hidden=true;MX.v.classList.remove("gui");progM(false);S.cx=baseM();S.charla=0;cambia();diceM(INIM);midaM()}
/* la tarjeta no tapa la grilla: se le deja lugar */
const midaM=()=>{MX.v.style.setProperty("--ta",tar.hidden?"0px":acostado()?tar.offsetWidth+14+"px":tar.offsetHeight+22+"px");MX.v.classList.toggle("lado",!tar.hidden&&acostado())};

/* ---- desafíos ---- */
function arrancaM(i){MX.d=i;MX.ok=0;MX.sel=null;S.cx=baseM();S.charla=0;const d=MXD[i];for(const [r,c,v] of d.r||[])S.cx[r][c]=v;cambia();desM()}
function desM(pista){const d=MXD[MX.d],q=baseM();for(const [r,c,v] of d.v||[])q[r][c]=v;const mal=[];q.forEach((f,r)=>f.forEach((v,c)=>{if(v!==S.cx[r][c])mal.push([r,c])}));const [r,c]=(d.r||d.v)[0],falta=mal.some(m=>m[0]===r&&m[1]===c);
 const p=$(".di",MX.v);if(!mal.length){MX.ok=1;MX.sel=null;p.className="di bien";p.innerHTML=`<span><b>¡Eso!</b> ${d.f}</span> <button data-a="${MX.d<MXD.length-1?"sig":"fin"}">${MX.d<MXD.length-1?"Siguiente desafío":"Terminar"}</button>`}
 else{p.className="di mal";MX.sel=pista?{r}:null;p.innerHTML=`<span><b>Desafío ${MX.d+1} de ${MXD.length}.</b> ${falta?d.t:"Eso ya está, pero cambiaste otro cruce que estaba bien. Fijate cuál."}${pista?` <b>Pista:</b> mirá la fila de ${MXI[r].n}.`:""}</span>${pista?"":falta?' <button data-a="pista">Una pista</button>':' <button data-a="otra">Empezar de nuevo</button>'} <button data-a="fin">Salir</button>`}
 pintaM()}
const progM=v=>MX.v.classList.toggle("prog",v);
const ACM={mapa:()=>pon("ver"),guia:()=>{MX.d=-1;pasoM(0)},des:()=>{progM(false);arrancaM(0)},sig:()=>arrancaM(MX.d+1),otra:()=>arrancaM(MX.d),pista:()=>desM(1),fin:()=>{MX.d=-1;MX.sel=null;S.cx=baseM();cambia();diceM(INIM)},vuelve:()=>{S.cx=baseM();MX.sel=null;cambia();diceM(INIM)},
 prog:()=>{location.href="matrix.html?v=2#grilla"},
 fvol:()=>panelFalla(),fotra:()=>nueva(),frei:()=>{S=nuevoEstado();falla.r(S);MX.sel=null;cambia();dichoF()},
 feng:()=>{S.eng=1;cambia();dichoF("Matrix se reinició.")},fnc:()=>{S.nc=+!S.nc;cambia();dichoF(S.nc?"Sonar limpia la voz: entre palabra y palabra queda silencio.":"Sonar dejó de limpiar la voz: aparece el soplido de fondo.")}};

/* ---- buscando la falla: la PC del stream se abre acá, con el síntoma a la vista ---- */
function fallaM(){if(!MX.v)armaM();pone("");actual="pc";OIDO=falla.o;ajusta();Object.assign(MX,{sel:null,g:-1,d:-1,ok:0,ant:performance.now(),f:true});
 MX.v.classList.remove("gui");MX.v.classList.add("fal");progM(false);ponMenu("matriz",true);espera(MX.v,$$("img",MX.v));midaM();dichoF();pintaRet();vivos.push(latidoM);cada.push(dibujaM)}
function dichoF(t){const s=$(".sf",MX.v),h=lista;s.className="sf"+(h?" ok":"");s.innerHTML=h?`<span><b>Arreglado.</b> ${falla.f}</span><button data-a="fotra">Otro problema</button>`:`<span><small>El problema que buscás</small><b>${falla.t}</b></span>`;
 $('[data-a="fnc"]',MX.v).textContent="Limpieza de Sonar: "+(S.nc?"prendida":"apagada");
 const de=!lista&&falla.g==="pc"&&falla.ok(S)&&otraM();
 diceM(!S.eng?"<b>Matrix está trabado:</b> no pasa ningún sonido.":(t?`<b>${t}</b>`:h?"Todo quedó como tiene que estar.":INIM)+(de?' Eso ya está, pero quedó cambiado otro cruce que estaba bien. <button data-a="frei">Empezar de nuevo</button>':""),!S.eng||de)}

/* ---- entrar ---- */
function entraM(){if(!MX.v)armaM();MX.f=false;MX.v.classList.remove("fal");pestana("mat");pone("");actual=null;S=nuevoEstado();OIDO="aire";ajusta();Object.assign(MX,{sel:null,g:-1,d:-1,ok:0,ant:performance.now()});
 MX.v.classList.remove("gui");progM(false);ponMenu("matriz",true);hash("matrix");espera(MX.v,$$("img",MX.v));midaM();diceM(INIM);vivos.push(latidoM);cada.push(dibujaM)}

/* ---- los cables ---- */
const colaM=(r,ms)=>{const a=lim(ms/TIC,0,117),j=Math.floor(a),f=a-j,h=MX.h[r];return h[(MX.k-j+240)%120]*(1-f)+h[(MX.k-j-1+240)%120]*f};
let turM=0;
function latidoM(t){
 /* cada tanto suena un efecto, un aviso o habla el productor: así se ve moverse a todas las filas */
 if(MX.g<0&&!MX.sel&&t-MX.ant>5200){MX.ant=t;const k=turM++%3;S.charla=0;if(k===0)dispara("Campana");else if(k===1)S.charla=1;else aviso()}
 else if(S.charla&&!MX.sel&&t-MX.ant>4200)S.charla=0;
 if(MX.sel&&MX.sel.r!=null&&t-MX.ant>4000){MX.ant=t;if(MX.sel.r===3)dispara("Aplausos");else if(MX.sel.r===5)aviso()}
 const k=MX.k=(MX.k+1)%120,x=S.cx;MX.q[k]=VIVO.quien;MX.h[0][k]=Math.max(...VIVO.v,VIVO.p);MX.h[1][k]=VIVO.cha;MX.h[2][k]=VIVO.mus;MX.h[3][k]=VIVO.efe;MX.h[5][k]=VIVO.win;
 MX.h[4][k]=.9*Math.max(...[0,1,2,3,5].map(r=>x[r][1]?colaM(r,900):0));
 if(!S.eng)MX.h.forEach(h=>h[k]=0); /* con el motor trabado no pasa nada */
 $$(".en i",MX.v).forEach((e,r)=>e.style.setProperty("--l",lim(MX.h[r][k]).toFixed(2)));
 const tono0=TV[VIVO.quien]||MXI[0].c;if(MX.sel&&MX.sel.r===0)MX.v.style.setProperty("--e",tono0);if(MX.t0!==tono0){MX.t0=tono0;$$('[data-r="0"]',MX.v).forEach(e=>e.style.setProperty("--k",tono0))}
 $$(".cr.on",MX.v).forEach(b=>b.style.setProperty("--l",lim(colaM(+b.dataset.r,((MX.X||[])[b.dataset.c]||0)/VELM*1000)*1.15).toFixed(2)));
 $$(".en",MX.v).forEach((e,r)=>e.style.setProperty("--l",lim(MX.h[r][k]).toFixed(2)));
 $$(".sa",MX.v).forEach((e,c)=>{let m=0,q=0;x.forEach((f,r)=>{if(!f[c])return;const v=lim(colaM(r,(MX.lar[r*4+c]||0)/VELM*1000));if(v>m){m=v;q=r}});e.style.setProperty("--l",m.toFixed(2));if(m>.08)e.style.setProperty("--k",q?MXI[q].c:tono0)})}
const VELM=560;
const mezM=(c,b,k)=>c.map((v,i)=>Math.round(v+(b-v)*k)).join();
/* un cable por fila y un cable por columna; el sonido es luz que corre por adentro */
function dibujaM(t){const cv=$("canvas",MX.v),[x,W,H]=lienzo(cv),o=cv.getBoundingClientRect(),caj=b=>{const r=b.getBoundingClientRect();return [r.left-o.left,r.top-o.top,r.width,r.height]};
 const PL=caj($(".pl",MX.v)),E=$$(".en",MX.v).map(caj),A=$$(".sa",MX.v).map(caj),s=MX.sel,g=H<420||W<520?3:4;
 const U=$$('.cr[data-r="0"] u',MX.v).map(caj),X=U.map(b=>b[0]+b[2]/2),Y=E.map(b=>b[1]+b[3]/2),con=[0,1,2,3].map(c=>[0,1,2,3,4,5].filter(r=>S.cx[r][c])),xe=E.map(b=>b[0]+b[2]+3),ye=A.map(b=>b[1]+b[3]+3),fin=PL[0]+PL[2]-14,ba=PL[1]+PL[3]-10;
 if(PL[2]<60)return; /* a mitad de un cambio de tamaño */
 MX.X=X.map(v=>v-xe[0]);MX.lar=[];x.lineCap="round";
 const via=(a,b,c,d,w,col)=>{x.lineWidth=w;x.strokeStyle=col;x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.stroke()};
 const vis=(r,c)=>!s?1:s.r!=null&&s.c!=null?+(r===s.r&&(c==null||c===s.c)):s.r!=null?+(r===s.r):c==null?S.cx[r][s.c]?1:S.cx[4][s.c]&&s.c!==1&&S.cx[r][1]?.5:0:c===s.c?1:c===1&&s.c!==1&&S.cx[4][s.c]&&r!==4?.5:0;
 const fino=lim((t-tkT)/TIC,0,1)*TIC;
 /* un tramo recto de luz. de: cuánto recorrió antes · los colores se funden solos */
 const luz=(F,a,b,c,d,an=g,cu)=>{ /* F: [fila, cuánto recorrió antes, intensidad, desde qué punto del tramo se suma] */
  F=F.filter(f=>f[2]>0);if(!F.length)return;const L=Math.hypot(c-a,d-b),n=Math.max(3,Math.min(CEL?24:52,Math.ceil(L/11))),G=[0,1,2].map(()=>x.createLinearGradient(a,b,c,d));
  for(let i=0;i<=n;i++){const p=i/n,C=[0,0,0];let w=0,su=0,al=0,on=0;
   for(const [r,de,f,p0] of F){if(p<p0-.001)continue;const di=de+L*(p-p0),ms=di/VELM*1000+TIC-fino,v=lim(colaM(r,ms)),q=MX.q[(MX.k-Math.round(ms/TIC)+240)%120],col=rgbDe(r?MXI[r].c:TV[q]||MXI[0].c),o=.5+.5*Math.cos((di-t*.16)/23),pe=(.12+v)*f;su+=pe;C.forEach((_,j)=>C[j]+=col[j]*pe);w=Math.max(w,v*f*(.74+.26*o));al=Math.max(al,f);on=Math.max(on,o)}
   if(!su){for(const g of G)g.addColorStop(p,"rgba(0,0,0,0)");continue}
   const m=C.map(v=>v/su),co=m.map(Math.round).join();G[0].addColorStop(p,`rgba(${co},${(al*.05+.26*w).toFixed(3)})`);G[1].addColorStop(p,`rgba(${co},${Math.min(1,al*(.34+.08*on)+.62*w).toFixed(3)})`);G[2].addColorStop(p,`rgba(${mezM(m,255,.6)},${Math.max(0,w*1.1-.14).toFixed(3)})`)}
  [an*3.4,an,an*.4].forEach((w,i)=>{if(!i)x.globalCompositeOperation="lighter";if(cu){x.lineWidth=w;x.strokeStyle=G[i];x.lineCap="butt";x.beginPath();x.moveTo(a,b);x.quadraticCurveTo(...cu,c,d);x.stroke();x.lineCap="round"}else via(a,b,c,d,w,G[i]);x.globalCompositeOperation="source-over"})};
 /* las filas: cable apagado de punta a punta y con luz hasta el último cruce conectado */
 for(let r=0;r<6;r++){const l=[0,1,2,3].filter(c=>S.cx[r][c]),y=Y[r],al=vis(r,null);via(xe[r],y,fin,y,g-1,"#39425f");
  const c=s&&s.c!=null&&S.cx[r][s.c]?s.c:l.at(-1);luz([[r,0,al,0]],xe[r],y,c==null?PL[0]+16:X[c],y)}
 /* las columnas pasan por arriba de las filas. Los sonidos se van sumando a medida que suben */
 for(let c=0;c<4;c++){via(X[c],ba,X[c],ye[c],g+6,"#0c0f18");via(X[c],ba,X[c],ye[c],g-1,"#39425f");if(!con[c].length)continue;
  const y0=Y[con[c].at(-1)],L=y0-ye[c];con[c].forEach(r=>MX.lar[r*4+c]=X[c]-xe[r]+Y[r]-ye[c]);
  luz(con[c].map(r=>{const p0=(y0-Y[r])/L;return [r,X[c]-xe[r],vis(r,c),p0]}),X[c],y0,X[c],ye[c])}
 /* recién conectado: la luz hace todo el camino y el de arriba la recibe */
 if(MX.via){const {r,c}=MX.via,a=X[c]-xe[r],T=a+Y[r]-ye[c],d=(t-MX.via.t)/1000*Math.max(900,T*1.7),P=u=>u<a?[xe[r]+u,Y[r]]:[X[c],Y[r]-(u-a)],k=rgbDe(r?MXI[r].c:TV[VIVO.quien]||MXI[0].c).join();
  if(d>=T){MX.via=null;const b=$$(".sa",MX.v)[c];b.style.setProperty("--p",`rgb(${k})`);b.classList.remove("pam");b.offsetWidth;b.classList.add("pam")}
  else for(let i=26;i>=0;i--){const u=d-i*4;if(u<0)continue;const [px,py]=P(u),f=1-i/26;x.fillStyle=i?`rgba(${k},${f*.5})`:"#fff";x.beginPath();x.arc(px,py,i?g*(.8+f*1.3):g*1.3,0,7);x.fill()}}
 /* OBS: lo que recibe vuelve a entrar. Se muestra solo cuando se habla de OBS */
 const re=s&&(s.r===4&&s.c==null||s.r==null&&s.c!==1&&S.cx[4][s.c]);MX.vu=lim((MX.vu||0)+(re?.08:-.08));
 if(MX.vu>0){const a=X[1],ar=Math.max(4,A[1][1]-9),iz=Math.max(4,E[4][0]-10),p=[[a,A[1][1]-2],[a,ar],[iz,ar],[iz,Y[4]],[E[4][0]-3,Y[4]]];x.globalAlpha=MX.vu;x.strokeStyle="#fff";x.lineWidth=3;x.setLineDash([.1,9]);x.lineDashOffset=-t*.04;x.beginPath();x.moveTo(...p[0]);for(let i=1;i<4;i++)x.arcTo(...p[i],...p[i+1],7);x.lineTo(...p[4]);x.stroke();x.setLineDash([]);x.globalAlpha=1}}
