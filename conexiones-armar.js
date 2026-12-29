/* ============ CONECTAR TODO A MANO: la sala arranca desarmada y en silencio ============
   En el mapa se elige un equipo. Adentro están sus cables sueltos: se agarra cada uno, se enchufa donde va y se suben los volúmenes.
   Cada cable tiene dos puntas y recién pasa el sonido cuando están puestas las dos. */
const ARMAR=(()=>{
const N5=[0,1,2,3,4],XI=EQUIS_(),V5n=N5.map(i=>"v"+i);
function EQUIS_(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'}
const TILDE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
/* ---- las partes que no salen en las fotos: atrás de la Focusrite y de la PC, y el costado de la notebook ---- */
const chapa=(w,h,c,b,x)=>`<svg viewBox="0 0 ${w} ${h}" aria-hidden="true"><defs><linearGradient id="ch${w}" x2="0" y2="1"><stop stop-color="${c[0]}"/><stop offset="1" stop-color="${c[1]}"/></linearGradient></defs><rect x="2" y="2" width="${w-4}" height="${h-4}" rx="${b}" fill="url(#ch${w})" stroke="#0008" stroke-width="3"/><rect x="5" y="5" width="${w-10}" height="3" rx="1.500" fill="#ffffff30"/>${x}</svg>`;
const hoyo=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r*1.5}" fill="${c||"#aab0bd"}"/><circle cx="${x}" cy="${y}" r="${r*1.5}" fill="none" stroke="#0007" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r}" fill="#0b0d14"/><circle cx="${x}" cy="${y}" r="${r*.62}" fill="#000"/>`;
const txt=(x,y,t,s=22)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="600" fill="#fff" font-family="Segoe UI,sans-serif">${t}</text>`;
const usbH=(x,y,w,h)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" rx="${h*.24}" fill="#c3c8d2" stroke="#0008" stroke-width="2"/><rect x="${x-w/2+4}" y="${y-h/2+4}" width="${w-8}" height="${h-8}" rx="${h*.16}" fill="#0b0d14"/>`;
const rev=e=>({eje:[0,.352*e,.936],lado:e});
/* ---- los lugares: qué se ve, qué cables hay sueltos y qué hay que subir ----
   H: agujeros [x, y, radio, forma, cómo sale el cable] · I: puntas de cable · O: agujeros que confunden, con lo que se dice · U: controles que arrancan abajo */
const mal5="Con cada uno en su número, después encontrás su palanca enseguida.";
let L=[],DE={};
/* se arma al entrar: los colores y las medidas están en los otros archivos */
const crea=()=>{if(L.length)return;L=[
 {id:"mics",n:"Micrófonos",eq:["m0","m1","m2","m3","m4"],W:1130,H:800,
  x:"Cada conductor tiene un color. Llevá cada cable hasta el micrófono de su color.",ya:"Los cinco micrófonos ya tienen su cable. La otra punta va al mixer.",
  P:N5.map(i=>({x:i*222+5,y:0,w:229,h:571,im:"mic",t:`<b class="ro"><i style="--t:${TV[i]}"></i>Cond. ${i+1}</b>`})),
  S:N5.map(i=>({k:"v"+i,x:i*222+5+76.6,y:349.8,r:25,v:V3.m0,t:"xlrh"})),I:N5.map(i=>({k:"v"+i,n:"Cable "+(i+1)})),
  no:(o,s)=>"Ese cable es de otro conductor. Fijate en el color y en el número."},
 {id:"mixer",n:"Mixer de los conductores",eq:["mixer"],W:1035,H:966,ay:"mixer",sale:"mixer",oye:"fon",
  x:"Acá llega la otra punta de cada micrófono. Cada conductor va en el canal de su número, y el cable de la Focusrite, en MAIN OUT.",
  su:"Ya está todo enchufado, pero no se escucha nada porque las palancas están abajo. Subí las seis hasta cerca del 0.",ya:"Ya se escuchan las cinco voces. El otro cable va a la Focusrite.",
  P:[{x:0,y:235,w:1035,h:731,im:"mixer",arma(f){COL.forEach((c,i)=>tira(f,c,COLY,1035,731,()=>OI.mixer.q===i&&puesto("v"+i)?i:-1,()=>OI.mixer.v[i]));tablero(f,()=>{});
   [189,541,894,1250,1608].forEach((x,i)=>des(f,"fader",x,"Volumen del conductor "+(i+1),()=>S.fad[i],v=>S.fad[i]=v));des(f,"fader",1966,"Volumen del canal 6/7",()=>S.f6,v=>S.f6=v);des(f,"fader-r",2326.5,"Volumen de todos",()=>S.main,v=>S.main=v);
   const t=()=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)));for(const x of [843,896.8])[[368.9,.12,"#35e07a"],[353.2,.3,"#35e07a"],[338.1,.5,"#35e07a"],[321.9,.85,"#ffd23d"],[306.2,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/10.35,y/7.31,c,()=>t()>u))}}],
  S:[...N5.map(i=>({k:"v"+i,x:96.4+i*123.6,y:340,r:31,v:V3.mixer,t:"xlrm"})),{k:"mix",x:810.6,y:298.2,r:22,v:V3.mixer,t:"plug",a:1}],
  I:[...N5.map(i=>({k:"v"+i,n:"Cond. "+(i+1)})),{k:"mix",n:"Focusrite"}],
  O:[...N5.map(i=>[116.3+i*126.4,419,"plug","Esa entrada es LINE, para otros aparatos. Lo que va a la Focusrite sale por MAIN OUT."]),...N5.map(i=>[55.1+i*125.4,419,"plug","Eso es INSERT y acá no se usa. Lo que va a la Focusrite sale por MAIN OUT."]),[809.9,356.8,"plug","Esa es la segunda salida MAIN. Acá usamos la primera, la de arriba."],[808.9,417.3,"plug","Esa es para auriculares. Lo que va a la Focusrite sale por MAIN OUT."]],
  no:(o,s)=>`Ese es el canal ${+s.k[1]+1}. Ahí también andaría, pero este cable es del conductor ${+o.k[1]+1}. ${mal5}`,
  U:[...N5.map(i=>({n:"Volumen del conductor "+(i+1),v:()=>S.fad[i],a:.55,b:.93})),{n:"Volumen de todos",v:()=>S.main,a:.55,b:.93}],de:()=>S.fad.fill(0)&&(S.main=0),niv:()=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)))*.75},
 {id:"son",n:"Micrófono y mixer del sonidista",eq:["mprod","mc4u"],W:1130,H:1160,sale:"prod",oye:"ufon",fijo:5,
  x:"El sonidista tiene su propio mixer. Su micrófono va en el canal 1, y por MAIN OUT sale lo que va a la Focusrite.",
  su:"Está enchufado, pero en silencio. Subí la palanca del canal 1 y la roja, que es la general.",ya:"El sonidista ya se escucha. El otro cable también va a la Focusrite.",
  P:[{x:28,y:235,w:150,h:476,im:"mano"},{x:230,y:235,w:900,h:926,im:"hugel",c:"hu",arma(f){const pal=(img,x,w,nom,lee,pone)=>f.append(control("fad",img,x/24.72,50,w,nom,lee,pone,(b,v)=>b.style.top=(1090-362*v)/13.38+"%",b=>b.parentNode.clientHeight*362/1338));tableroU(f,()=>{});
   pal("hugel-f",544.5,5.46,"Volumen del sonidista, canal 1",()=>S.mc,v=>S.mc=v);pal("hugel-f",975.5,5.46,"Volumen del canal 2",()=>S.m2,v=>S.m2=v);pal("hugel-f",1414,5.46,"Volumen del canal 3/4",()=>S.m3,v=>S.m3=v);pal("hugel-fr",2174.5,5.3,"Volumen general del mixer",()=>S.mm,v=>S.mm=v);
   for(const x of [1817.7,1979])[[1969.8,.12,"#35e07a"],[1913.3,.3,"#35e07a"],[1855.3,.5,"#35e07a"],[1798.8,.85,"#ffd23d"],[1742.4,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/24.72,y/25.44,c,()=>OI.placa.p*suyo(0)*fader(S.mm)>u))}}],
  S:[{k:"n1",x:103,y:705,r:24,v:V3.mprod,t:"xlrh",id:"n1m"},{k:"n1",x:230+222.7*.6923,y:235+219.6*.6923,r:44,v:V3.mc4u,t:"xlrm"},{k:"n2",x:230+903*.6923,y:235+219.6*.6923,r:44,v:V3.mc4u,t:"xlrh"}],
  I:[{k:"n1",n:"Micrófono"},{k:"n2",n:"Focusrite"},{k:"n1",n:"Mixer",id:"n1m",h:[103,985]}],
  O:[[230+448.9*.6923,389,"xlrm","Ese es el canal 2. Ahí también andaría, pero el sonidista usa el 1."],[230+1080.7*.6923,389,"xlrh","Esa es la otra salida MAIN. Acá usamos la de la izquierda."]],
  no:()=>"Esa punta va en otro lado.",
  U:[{n:"Volumen del sonidista, canal 1",v:()=>S.mc,a:.55,b:.93},{n:"Volumen general del mixer",v:()=>S.mm,a:.55,b:.93}],de:()=>S.mc=S.mm=0,niv:()=>OI.placa.p*suyo(0)*fader(S.mm)*.75},
 {id:"placa",n:"Focusrite",eq:["placa"],W:866,H:985,ay:"placa",sale:"placa",oye:"fono",
  x:"Acá se juntan los dos mixers. Los conductores van en la entrada 1 y el sonidista, en la 2. Atrás salen los cables a la PC y al amplificador.",
  su:"Las perillas están en cero. Subí la ganancia de las dos entradas hasta que el aro quede en verde, y después la perilla grande.",ya:"La Focusrite ya recibe las voces. Falta llevar el USB a la PC.",
  P:[{x:83,y:225,w:700,h:150,svg:()=>chapa(700,150,["#c5262b","#861317"],16,usbH(170,66,58,24)+txt(170,126,"USB")+hoyo(465,64,21)+hoyo(575,64,21)+txt(520,126,"SALIDAS")),t:'<b class="ro ar">Atrás</b>'},
   {x:0,y:450,w:866,h:279,im:"placa-p",t:'<b class="ro ar">Adelante</b>',arma(f){ENT.forEach((c,i)=>tira(f,c,ENTY,866,279,()=>entra(i),()=>nEntra(i)));aros(f);
    girada(f,[611,431,81.7,74.5],[18,-46],.055,"Ganancia de la entrada 1",()=>S.g1,v=>S.g1=v);girada(f,[1362,432.7,80.3,73],[-5,-47],.055,"Ganancia de la entrada 2",()=>S.g2,v=>S.g2=v);girada(f,[2071.5,594,191.5,180],null,.03,"Volumen de los conductores",()=>S.mon,v=>S.mon=v);girada(f,[2431.5,430.6,80,76],null,.07,"Volumen de auriculares",()=>S.fono,v=>S.fono=v)}}],
  S:[{k:"usb",x:253,y:291,r:30,v:rev(1),t:"usb",a:1},{k:"ida",x:548,y:289,r:23,v:rev(1),t:"plug",a:2,ge:110},{k:"mix",x:92,y:635,r:50,v:V3.placa,t:"xlrm"},{k:"n2",x:336,y:635,r:50,v:V3.placa,t:"xlrm"}],
  I:[{k:"ida",n:"Amplificador"},{k:"usb",n:"PC"},{k:"n2",n:"Sonidista"},{k:"mix",n:"Conductores"}],
  no:(o,s)=>o.k==="mix"?"Ahí también entraría, pero la 2 es la del sonidista. Los conductores van en la 1.":"Ahí también entraría, pero la 1 es la de los conductores. El sonidista va en la 2.",
  U:[{n:"Ganancia de la entrada 1",v:()=>S.g1,a:.36,b:.75},{n:"Ganancia de la entrada 2",v:()=>S.g2,a:.36,b:.75},{n:"Volumen de los conductores",v:()=>S.mon,a:.35,b:.9}],de:()=>S.g1=S.g2=S.mon=0,niv:()=>Math.max(n1(),n2())*.75},
 {id:"pc",n:"PC del stream y productor",eq:["pc","mcha","aprod"],W:930,H:985,sale:"aurip",oye:"prod",
  x:"Atrás de la PC va el USB de la Focusrite. El productor enchufa su micrófono en el agujero rosa y sus auriculares en el verde.",ya:"La PC ya recibe las voces y el productor escucha todo.",
  P:[{x:28,y:235,w:150,h:476,im:"mano"},{x:230,y:245,w:680,h:250,svg:()=>chapa(680,250,["#4a5268","#262c3d"],14,usbH(130,90,74,34)+usbH(130,150,74,34)+txt(130,212,"USB")+hoyo(355,118,17,"#ff86b8")+txt(355,212,"Micrófono")+hoyo(550,118,17,"#7ee08a")+txt(550,212,"Auriculares")),t:'<b class="ro ar">Atrás de la PC</b>'}],
  S:[{k:"az1",x:103,y:705,r:24,v:V3.mcha,t:"xlrh",id:"az1m"},{k:"usb",x:360,y:335,r:32,v:rev(1),t:"usb",a:2},{k:"az1",x:585,y:363,r:19,v:rev(1),t:"plug",a:1},{k:"az2",x:780,y:363,r:19,v:rev(1),t:"plug",a:2}],
  I:[{k:"az2",n:"Auriculares"},{k:"usb",n:"Focusrite"},{k:"az1",n:"Micrófono"},{k:"az1",n:"PC",id:"az1m",h:[103,925]}],
  O:[[360,395,"usb","",1]],
  no:(o,s)=>s.k==="az1"?"El rosa es para que entre un micrófono. Los auriculares van en el verde.":"El verde es para escuchar. El micrófono va en el rosa.",niv:()=>puesto("az2")*suma(mezcla("prod"),OI.pc)},
 {id:"amp",n:"Amplificador y auriculares",eq:["amp0","a0","a1","a2","a3","a4"],W:940,H:560,sale:"amps",oye:0,
  x:"De la Focusrite llega un solo cable y va en INPUT. Los auriculares de cada conductor van en la salida de su número.",
  su:"Los auriculares están enchufados, pero en cero. Subí la perilla de cada conductor.",ya:"Los cinco conductores ya se escuchan.",
  P:[{x:0,y:250,w:940,h:300,im:"amp8-b",arma(f){for(let i=0;i<8;i++)perilla(f,"amp8-p",(283.1+i*200.4)/18.8,472/6,96/18.8,i<5?"Volumen del conductor "+(i+1):"Volumen de la salida libre "+(i+1),()=>S.amp[i],v=>S.amp[i]=v,0)}}],
  S:[...N5.map(i=>({k:"o"+i,x:[135.5,225.3,314,403.3,494.3][i],y:264,r:21,v:V3.amp0,t:"plug",a:2})),{k:"ida",x:855.3,y:264,r:21,v:V3.amp0,t:"plug",a:2}],
  I:[...N5.map(i=>({k:"o"+i,n:"Cond. "+(i+1)})),{k:"ida",n:"Focusrite"}],
  O:[584,674,763.8].map(x=>[x,264,"plug","Esa salida está libre. Acá usamos las cinco primeras, una por conductor."]),
  no:(o,s)=>o.k==="ida"?"Esa es una salida para auriculares. El cable de la Focusrite va en INPUT.":s.k==="ida"?"Esa es la entrada, INPUT. Por ahí llega el sonido de la Focusrite.":`Esa es la salida ${+s.k[1]+1}. Ahí también se escucharía, pero estos son los auriculares del conductor ${+o.k[1]+1}. Con cada uno en su número, después encontrás su perilla enseguida.`,
  U:N5.map(i=>({n:"Volumen del conductor "+(i+1),v:()=>S.amp[i],a:.3,b:.88})),de:()=>{for(const i of N5)S.amp[i]=0},niv:()=>Math.max(...N5.map(i=>suma(mezcla(i),OI.amp0)))},
 {id:"lap",n:"Notebook del sonidista",eq:["lap","ason"],W:760,H:905,sale:"lap",oye:"son",
  x:"Los auriculares del sonidista van al costado de su notebook. El sonido le llega por Wi-Fi, así que no hace falta otro cable.",ya:"El sonidista ya escucha lo mismo que el público.",
  P:[{x:60,y:0,w:640,h:481,im:"lap"},{x:100,y:545,w:560,h:90,svg:()=>chapa(560,90,["#c9ced8","#8b93a3"],20,usbH(120,46,66,18)+usbH(230,46,66,18)+hoyo(420,46,15,"#6b7383")),t:'<b class="ro ar">Costado de la notebook</b>'}],
  S:[{k:"as",x:520,y:591,r:20,v:rev(-1),t:"plug",a:2}],I:[{k:"as",n:"Auriculares",h:[380,775]}],niv:()=>puesto("as")*suma(mezcla("son"),OI.notebook)}];
DE=Object.fromEntries(L.flatMap(l=>l.eq.map(e=>[e,l])))};
/* cuántas puntas tiene cada cable: los auriculares ya traen una puesta */
const PARES=[...V5n,"mix","n1","n2","usb","ida",...N5.map(i=>"o"+i),"az1","az2","as"];
const G={on:false},HE=new Set,CR={},FI=new Set,DICHO=new Set;let EN={},LISTO=new Set,V=null,nuevos=[];
const id=(l,i)=>l.id+"/"+(i.id||i.k),llena=k=>L.every(l=>l.I.every(i=>i.k!==k||EN[id(l,i)])),esta=l=>LISTO.has(l.id),sig=()=>L.find(l=>!esta(l));
function metas(){hayFoco=false;for(const c of CAB)c.meta=HE.has(c.id)?.72:c.wi?.3:0}
function sinc(){for(const k of PARES)S.sin[k]=llena(k)?0:1;S.eng=puesto("usb");S.dm=V&&V.l.id==="placa"&&!S.eng?1:0}
/* ---- el mapa: qué falta y por dónde seguir ---- */
function marcas(){$$(".fa",capa).forEach(e=>e.remove());if(!G.on)return;const s=sig();for(const l of L){const e=l.eq[0]==="m0"?["m0","m4"]:l.eq[0]==="amp0"||l.id==="pc"||l.id==="lap"?[l.eq[0]]:l.eq,b=e.map(i=>EL[i]),x=Math.min(...b.map(q=>q.offsetLeft)),y=Math.min(...b.map(q=>q.offsetTop)),X=Math.max(...b.map(q=>q.offsetLeft+q.offsetWidth)),Y=Math.max(...b.map(q=>q.offsetTop+q.offsetHeight));
 capa.insertAdjacentHTML("beforeend",`<i class="fa${esta(l)?" ya":l===s?" si":""}" style="left:${x-9}px;top:${y-9}px;width:${X-x+18}px;height:${Y-y+18}px"><b>${esta(l)?TILDE:L.indexOf(l)+1}</b></i>`)}}
function mapaM(t){const n=LISTO.size,N=L.length,s=sig();tar.className="arm"+(s?"":" ok");
 tar.innerHTML=`<button class="x" data-a="sale" aria-label="Cerrar">${XI}</button>`+(s?`<div class="cu"><i style="--n:${n/N}"></i><b>${n} de ${N}</b></div><p class="ms">${t}</p><div class="nv"><button class="bot" data-a="va">${n?"Seguir con":"Empezar por"}: ${s.n}</button></div>`
  :`<h3>Toda la sala está conectada</h3><p>Mirá cómo viaja el sonido, desde los micrófonos hasta el vivo.</p><div class="nv"><button class="bot g" data-a="otra">Empezar de nuevo</button><button class="bot" data-a="falla">Buscar una falla</button></div>`);tar.hidden=false}
function arranca(){crea();if(document.readyState!=="complete")addEventListener("load",marcas,{once:true});if(modo!=="fal")pestana("fal");if(G.on)para();falla=null;limpia();actual=null;S=nuevoEstado();G.on=true;HE.clear();FI.clear();DICHO.clear();LISTO.clear();EN={};V=null;nuevos=[];for(const k in CR)delete CR[k];for(const c of CAB){c.h.fill(0);c.q.fill(-1);c.cometa=0}
 for(const l of L)l.de?.();sinc();OIDO="aire";ajusta();luz(null);marca([]);metas();document.body.classList.add("armando");mapaM("Está todo desconectado y los volúmenes, abajo. Entrá a cada equipo y conectalo vos.");marcas();ponMenu("ruta",true);mira([]);hash("cables")}
function para(){G.on=false;V=null;document.body.classList.remove("armando");tar.className="";tar.hidden=true;for(const k in CR)delete CR[k];S=nuevoEstado();ajusta();marca([]);marcas();luz(null)}
function toca(e){if(G.on&&DE[e])abreL(DE[e])}
/* se vuelve al mapa: los cables que ya tienen las dos puntas se tienden solos */
function vuelve(){const l=V.l;V=null;pone("");actual=null;sinc();OIDO="aire";ajusta();luz(null);marca([]);metas();const s=sig();
 mapaM(esta(l)?cierre(l):"Quedó a medio conectar. Podés volver cuando quieras.");marcas();ponMenu("ruta",true);mira([]);hash("cables");
 const f=PARES.filter(k=>llena(k)&&!HE.has(k));for(const k of [...HE])if(!llena(k))HE.delete(k);f.forEach((k,j)=>{HE.add(k);const c=CO[k];c.meta=c.al=.72;CR[k]={t:performance.now()+500+j*120,ms:quieto?1:lim(c.len/.9,380,1100),rev:false}});metas();sucio=true;
 if(!s)setTimeout(()=>{if(G.on&&!V)destello(CAB.map(c=>c.id),true)},quieto?60:1900);$("[data-a]:not(.x)",tar)?.focus({preventScroll:true})}
function termina(k){const c=CO[k];c.P=trazo(c.d).P;delete CR[k];if(!G.on)return;titila(LLEGO[k]);sucio=true}
function crece(t){let r="";for(const k in CR){const q=CR[k],c=CO[k],u=lim((t-q.t)/q.ms),f=u*u*(3-2*u);if(u>=1){termina(k);continue}const n=c.pts.length,m=Math.max(1,Math.ceil(f*(n-1))),P=curva(c.pts,Math.min(m,n-1));c.P=P;r+=k+m}return r}
/* las fichas del mapa: cuánto le falta a cada una para entrar (0 puesta, null no está). Buscando la falla, la de un cable suelto también se ve afuera */
function ficha(k,eq){if(!G.on)return modo==="fal"&&falla&&S.sin[k]&&!/^m[\dp]/.test(eq)?2.6:0;if(!HE.has(k))return null;const q=CR[k];if(!q)return 0;const u=(performance.now()-q.t)/q.ms,s=LLEGO[k]===eq?(u-.72)/.28:u/.25;return s<=0?null:Math.pow(1-lim(s),2)*5}
const pasa=k=>!G.on||!S.sin[k]&&(!ANTES[k]||ANTES[k].some(pasa));
const clic=e=>{if(!G.on)return;const a=e.target.closest("[data-a]")?.dataset.a;if(a==="va")abreL(sig());else if(a==="sale"){para();menuProb()}else if(a==="otra")arranca();else if(a==="falla"){para();nueva()}};

/* ============ UN EQUIPO DE CERCA, CON SUS CABLES EN LA MANO ============ */
const DEDO=matchMedia("(pointer:coarse)").matches,MANO=`<svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg>`;
const FORMA={plug:"redondo",xlrm:"de tres patas",xlrh:"de tres patas",usb:"USB"},LARGO={plug:[7.6,4.4],xlrm:[4.9,1.8],xlrh:[4.9,1.4],usb:[4.6,1.5]};
const mx=(u,v,h)=>u.map((a,i)=>a+(v[i]-a)*h);
function suelto(s){const l=s.v.lado,p=s.t==="plug";return p?{eje:[.24,.8*l,-.4],giro:.55}:{eje:[.24,.72*l,-.5],giro:.2}}
function abreL(l){const v={l,o:null,it:[],listoC:false};
 pone(`<div class="armv" data-l="${l.id}"><div class="es2"><div class="sce" style="--r:${l.W/l.H};aspect-ratio:${l.W}/${l.H}">${l.P.map((p,i)=>`<div class="foto ${p.c||""}" data-p="${i}" style="left:${p.x/l.W*100}%;top:${p.y/l.H*100}%;width:${p.w/l.W*100}%">${p.im?`<img src="${IM(p.im)}" alt="" draggable="false">`:p.svg()}${p.t||""}</div>`).join("")}</div><div class="cap3" aria-hidden="true"></div><div class="fan" aria-hidden="true" hidden>${MANO}</div></div>
 <div class="car"><p class="tx" aria-live="polite"></p>${l.niv?barras([["Cuánto suena"]]):""}<div class="nv"><button class="bot g" data-b="ay">Ayuda</button><button class="bot" data-b="ok" hidden>Volver al mapa</button></div></div></div>`);
 V=v;actual=null;sinc();LUGAR=DONDE[l.sale]??null;OIDO=l.oye??"aire";VIVO.fijo=l.fijo??null;MANDOS=[];ELEG=ALEL=null;ZK=1;ponMenu("lleno",true);nomMenu(l.n);
 $("#prb").innerHTML=`<i></i>Conectando<span> · ${l.n}</span>`;pan.classList.remove("busca");pan.classList.add("fijo");$("#qes").hidden=true;
 const r=$(".armv",pan),sc=v.sc=$(".sce",r),caja=v.caja=$(".es2",r);v.r=r;l.P.forEach((p,i)=>p.arma?.($(`[data-p="${i}"]`,sc)));
 /* solo se mueven los controles que hacen falta; los demás quedan de fondo */
 v.aire=()=>{const m=med(v);for(const o of v.it){if(o.h)continue;const n=o.y0-o.d*Math.min(Math.max(0,o.d>0?m.oy:m.h-m.oy-l.H*m.e),34)/m.e;if(Math.abs(n-o.hy)>.5){if(!o.mano&&o.m)o.y=n;o.hy=n}}};
 $$(".ctl",sc).forEach(c=>{const u=l.U?.some(q=>q.n===c.getAttribute("aria-label"));c.classList.toggle("fijo",!u);if(!u)c.tabIndex=-1});
 if(l.niv)mueve(r,[["",l.niv]]);else $(".barras",r)?.remove();
 /* los agujeros */
 l.S.forEach(s=>{const b=s.b=document.createElement("button");b.className="zo";b.style.cssText=`left:${(s.x+(s.ge||0)/2)/l.W*100}%;top:${s.y/l.H*100}%;width:${(s.r*2.9+(s.ge||0))/l.W*100}%;${s.ge?"height:"+s.r*2.9/l.H*100+"%;aspect-ratio:auto":""}`;b.setAttribute("aria-label","Conector "+FORMA[s.t]);{/* se atiende al levantar el dedo: después de arrastrar, el celular puede no mandar el click */const va=()=>{if(v.o)prueba(v.o,s)};b.onpointerup=va;b.onclick=e=>{if(!e.detail)va()}}sc.append(b)});
 /* los cables sueltos: cada uno cuelga en su lugar, mezclados */
 const arr=l.I.filter(i=>!i.h),pos=arr.map((_,j)=>j).sort(()=>Math.random()-.5);if(arr.length>2&&pos.every((p,j)=>p===j))pos.reverse();
 const lado=i=>l.S.find(s=>(s.id||s.k)===(i.id||i.k));
 /* los que cuelgan de arriba se reparten el ancho; los que vienen de abajo, también */
 const fila=[1,-1].map(d=>arr.filter(i=>lado(i).v.lado===d)),x0=l.id==="son"||l.id==="pc"?230:0;
 v.it=l.I.map((i,j)=>{const s=lado(i),d=s.v.lado,f=fila[d>0?0:1],or=f.map((_,q)=>q).sort((a,b)=>pos[arr.indexOf(f[a])]-pos[arr.indexOf(f[b])]),q=or.indexOf(f.indexOf(i)),X=i.h?i.h[0]:x0+(l.W-x0)*(q+.5)/f.length-s.r*.3-(s.ge||0)/2,Y=i.h?i.h[1]:d>0?(s.t==="plug"?235-s.r*6.2:235-s.r*3.7-30):l.H-(l.id==="placa"?100:115);
  const o={...i,s,d,hx:X,hy:Y,y0:Y,x:X,y:Y,su:suelto(s),m:EN[id(l,i)]?0:1,T:1e4,fz:j*1.7,g0:1,niv:0,col:CO[i.k].c[0]};o.gi=o.sa=o.m;
  const b=o.b=document.createElement("button");b.className="pu";b.dataset.k=i.id||i.k;const vz=/^[vo]\d/.test(i.k)?TV[+i.k[1]]:/^n/.test(i.k)?TV[5]:i.k==="az1"?TV[6]:null;o.et=document.createElement("b");o.et.className="etq";o.et.innerHTML=(vz?`<i style="--t:${vz}"></i>`:"")+i.n;caja.append(b,o.et);agarra(o);return o});
 dibujo(v);v.dicho="";estado(true);ajusta();$("[data-b=ay]",r).onclick=ayuda;$("[data-b=ok]",r).onclick=vuelve;
 if(!FI.size&&!LISTO.size&&l.I.every(i=>!EN[id(l,i)])){/* la primera vez se muestra cómo se agarra un cable */setTimeout(()=>{if(V===v&&!v.toco)fantasma()},1200)}
 $("#ocu").focus({preventScroll:true})}
/* lugar de la escena en la pantalla */
const med=v=>{const a=v.sc.getBoundingClientRect(),b=v.caja.getBoundingClientRect();return {e:a.width/v.l.W,ox:a.left-b.left,oy:a.top-b.top,w:b.width,h:b.height,b}};
function agarra(o){const b=o.b;let p=null,movio=false;const v=V;
 b.addEventListener("pointerdown",e=>{if(e.button>0)return;v.toco=true;sinFan();const m=med(v);p=[e.clientX,e.clientY];movio=false;b.setPointerCapture(e.pointerId);if(o.m){v.o&&v.o!==o&&elige3(null);const x=(e.clientX-m.b.left-m.ox)/m.e,y=(e.clientY-m.b.top-m.oy)/m.e;p[2]=x-o.x;p[3]=y-o.y;o.ant=null}e.preventDefault();b.focus({preventScroll:true})});
 b.addEventListener("pointermove",e=>{if(!p||!o.m)return;if(!movio&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<6)return;if(!movio){movio=true;o.mano=true;elige3(o)}const m=med(v),su=e.pointerType==="mouse"?0:34/m.e;o.x=(e.clientX-m.b.left-m.ox)/m.e-p[2];o.y=(e.clientY-m.b.top-m.oy)/m.e-p[3]-su;o.mo=[o.x+p[2],o.y+p[3]];const c=cercaS(o);v.l.S.forEach(s=>s.b.classList.toggle("ce",s===c?.s&&!c.no))});
 const fin=e=>{if(!p)return;p=null;if(!movio){if(e.type==="pointerup")toque();return}movio=false;o.mano=false;v.l.S.forEach(s=>s.b.classList.remove("ce"));const c=e.type==="pointerup"&&cercaS(o);elige3(null);if(c&&c.s)prueba(o,c.s);else if(c&&c.no)erra(o,c.no,c.x,c.y);else casa(o)};
 b.addEventListener("pointerup",fin);b.addEventListener("pointercancel",fin);
 /* un toque lo deja elegido, y con otro toque en el conector entra. Si ya estaba enchufado, sale */
 const toque=()=>{v.toco=true;sinFan();if(!o.m){if(v.o){const q=v.o;elige3(null);casa(q);return di("Ahí ya hay un cable. Si querés sacarlo, tocalo de nuevo.")}return saca(o)}elige3(v.o===o?null:o);if(v.o)di(`<b>${o.n}.</b> Ahora tocá dónde va.`);else casa(o)};b.addEventListener("click",e=>{if(!e.detail)toque()})}
function elige3(o){const v=V;if(v.o&&v.o!==o)v.o.b.classList.remove("el");v.o=o;v.r.classList.toggle("eli",!!o);if(o)o.b.classList.add("el");else v.it.forEach(i=>i.b.classList.remove("el"))}
const casa=o=>{o.ant=[o.x,o.y,0]};
/* el conector más cercano a la punta del cable */
function cercaS(o){const m=med(V),lim2=Math.max(38/m.e,o.s.r*1.9),pt=[o.x,o.y+o.d*o.s.r*1.2];let r=null,d=lim2;const ve=(x,y,q)=>{const h=Math.min(Math.hypot(o.x-x,o.y-y),Math.hypot(pt[0]-x,pt[1]-y),o.mo?Math.hypot(o.mo[0]-x,o.mo[1]-y)+4:1e9);if(h<d){d=h;r=q}};for(const s of V.l.S){ve(s.x,s.y,{s});if(s.ge)ve(s.x+s.ge,s.y,{s})}for(const [x,y,t,no,da] of V.l.O||[])ve(x,y,da?{s:V.l.S.find(s=>s.t===t)}:{no:t===o.s.t?no:FORMO(o.s.t,t),x,y});return r}
const FORMO=(a,b)=>a.slice(0,3)==="xlr"&&b.slice(0,3)==="xlr"?"Ahí no entra: ese lado es una salida, y este cable trae sonido.":`Ahí no entra. Ese conector es ${FORMA[b]} y este cable es ${FORMA[a]}.`;
function prueba(o,s){const v=V,q=v.it.find(i=>i.s===s);elige3(null);if(s===o.s||s.k===o.k&&s.t===o.s.t){return mete(o)}if(!q.m)return erra(o,"Ahí ya hay un cable.",s.x,s.y);erra(o,s.t!==o.s.t?FORMO(o.s.t,s.t):v.l.no(o,s),s.x,s.y)}
/* el motivo se dice la primera vez; después queda solo la cruz */
function erra(o,t,x,y){const v=V,i=document.createElement("i");i.className="cz";i.innerHTML=XI;const m=med(v);i.style.cssText=`left:${m.ox+x*m.e}px;top:${m.oy+y*m.e}px`;v.caja.append(i);setTimeout(()=>i.remove(),900);navigator.vibrate?.([30,40,30]);v.er=(v.er||0)+1;if(!DICHO.has(t)){DICHO.add(t);di(t,"mal")}setTimeout(()=>casa(o),220);if(v.er===10)ayuda()}
function mete(o){const v=V;o.ant=null;o.b.classList.remove("el");o.px=[o.x,o.y];o.m=0;o.T=0;o.g0=o.gi;o.hizo=false;EN[id(v.l,o)]=1;if(quieto)o.T=1e4;setTimeout(()=>{if(G.on){sinc();cambia()}if(V===v)estado()},quieto?0:ENCAJA)}
function saca(o){const v=V;o.px=[o.hx,o.hy];o.x=o.hx;o.y=o.hy;o.m=1;o.T=0;o.g0=1;o.hizo=false;delete EN[id(v.l,o)];LISTO.delete(v.l.id);if(quieto)o.T=1e4;sinc();cambia();estado();di("Lo sacaste. Volvé a enchufarlo cuando quieras.")}
/* si se fue en otro orden, puede que todavía no llegue sonido */
const cierre=l=>{const k={mixer:"mix",placa:["mix","n2"],pc:"usb",amp:"ida",lap:"as"}[l.id];if(l.id==="mixer")return V5n.some(k=>!S.sin[k])?l.ya:"Este equipo quedó listo. Falta poner la otra punta en los micrófonos.";if(k&&![k].flat().some(pasa))return "Este equipo quedó listo. Todavía no le llega sonido, porque faltan conectar otros.";return l.id==="placa"&&llena("usb")?"La Focusrite ya recibe las voces y las manda a la PC.":l.ya};
const di=(t,c="")=>{const p=$(".tx",V.r);if(V.dicho===t+c)return;V.dicho=t+c;p.className="tx "+c;p.innerHTML=t;if(!quieto)p.animate([{opacity:0},{opacity:1}],{duration:220})};
/* qué toca ahora: enchufar, subir o volver al mapa */
function estado(ini){const v=V,l=v.l,f=v.it.filter(o=>o.m).length,U=l.U||[],b=U.find(u=>u.v()<u.a),a=U.find(u=>u.v()>u.b),fin=!f&&!b&&!a,ok=$("[data-b=ok]",v.r);FI.add(l.id);v.r.classList.toggle("sube",!f);
 if(fin)LISTO.add(l.id);else LISTO.delete(l.id);ok.hidden=!fin;$("[data-b=ay]",v.r).hidden=fin;$$(".ctl:not(.fijo)",v.sc).forEach(c=>{const u=U.find(q=>q.n===c.getAttribute("aria-label")),x=u.v();c.classList.toggle("baja",!f&&x<u.a)});
 if(fin){if(v.fin)return;v.fin=true;chasquido(0);const mudo=l.id==="mixer"&&!V5n.some(k=>!S.sin[k])?" Todavía no se escucha a nadie, porque falta poner la otra punta en los micrófonos.":"";return di(mudo?"Este equipo quedó listo."+mudo:cierre(l),"bien")}
 v.fin=false;if(a)return di(a.n+": está muy fuerte. Bajalo un poco.","mal");
 if(f){if(ini||v.dicho==="")return di(f<v.it.length?`Te falta${f>1?"n":""} ${f} ${f>1?"cables":"cable"}. `+l.x:l.x);return di(f>1?`Bien. Faltan ${f} cables.`:"Bien. Falta un cable.")}
 const n=U.filter(u=>u.v()<u.a).length;if(!v.subio||n===U.length){v.subio=true;return di(l.su)}di(n>1?`Faltan subir ${n}.`:`Falta uno: ${b.n[0].toLowerCase()+b.n.slice(1)}.`)}
/* ---- la ayuda: una mano muestra el movimiento ---- */
let fAn=null;const sinFan=()=>{fAn?.cancel();fAn=null;const f=V&&$(".fan",V.r);if(f)f.hidden=true;V?.r.querySelectorAll(".zo.ay").forEach(z=>z.classList.remove("ay"))};
function lleva(a,b,n=3){const f=$(".fan",V.r);sinFan();f.hidden=false;fAn=f.animate([{transform:`translate(${a[0]}px,${a[1]}px) scale(1.15)`,opacity:0},{transform:`translate(${a[0]}px,${a[1]}px) scale(1)`,opacity:1,offset:.18},{transform:`translate(${b[0]}px,${b[1]}px) scale(1)`,opacity:1,offset:.78},{transform:`translate(${b[0]}px,${b[1]}px) scale(1.1)`,opacity:0}],{duration:1900,iterations:n,easing:"ease-in-out"});fAn.onfinish=sinFan}
function fantasma(){const o=V.it.find(q=>q.m);if(!o)return;const m=med(V),p=(x,y)=>[m.ox+x*m.e,m.oy+y*m.e];lleva(p(o.x,o.y-o.d*o.s.r*1.5),p(o.s.x,o.s.y));o.s.b.classList.add("ay")}
function ayuda(){const v=V,o=v.it.find(q=>q.m);if(o){fantasma();return}const u=(v.l.U||[]).find(q=>q.v()<q.a||q.v()>q.b);if(!u)return;const c=$$(".ctl",v.sc).find(e=>e.getAttribute("aria-label")===u.n),r=c.getBoundingClientRect(),b=v.caja.getBoundingClientRect(),x=r.x-b.x+r.width/2,y=r.y-b.y+r.height/2,s=u.v()<u.a?-1:1;lleva([x,y],[x,y+s*Math.max(40,c.classList.contains("fad")?c.parentNode.clientHeight*.18:50)])}
/* ---- el dibujo de los cables ---- */
function dibujo(v){const d=gl3(),l=v.l;let cv=null;if(d){cv=C3G.cv;$(".cap3",v.r).append(cv);cv.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%";const tope=lim(devicePixelRatio||1,1.5,2);if(!D3||D3>tope)D3=tope}else v.r.classList.add("sin3");
 let ant="",viejo=0;
 cada.push((t,dt)=>{if(V!==v)return;const m=med(v);if(!m.w)return;v.aire();let mueve=false,nac=null;dt=Math.min(dt,50);
  const P=v.it.map(o=>{const s=o.s;
   if(o.ant){o.ant[2]+=dt/260;const u=suave(lim(o.ant[2]));o.x=o.ant[0]+(o.hx-o.ant[0])*u;o.y=o.ant[1]+(o.hy-o.ant[1])*u;mueve=true;if(u>=1)o.ant=null}
   let q={sa:o.m,gi:o.m,tu:0,la:0,br:0};
   if(o.T<9e3){const T0=o.T;o.T+=dt;q=gesto(o.m,o.T);mueve=true;if(o.m?T0<ZAFA&&o.T>=ZAFA:T0<ENCAJA&&o.T>=ENCAJA)nac=o;if(q.fin)o.T=1e4}
   if(o.mano||v.o===o)mueve=true;const gi=q.gi,h=lim(gi),[px,py]=o.T<9e3||!o.m?o.px||[o.hx,o.hy]:[o.x,o.y];o.gi=gi;
   const X=(s.x+(px-s.x)*h)*m.e+m.ox,Y=(s.y+(py-s.y)*h)*m.e+m.oy,r=s.r*m.e,w=t/1000+o.fz,bal=quieto||o.mano?0:Math.max(0,gi),nar={plug:4.5,xlrm:2.4,xlrh:2,usb:1.9}[s.t]*q.sa;
   const eje=mx(s.v.eje,o.su.eje,gi),cor=mx(s.v.eje.map(a=>a*nar),[0,0,4.6],gi);eje[0]+=Math.sin(w*.9)*.09*bal;eje[1]+=Math.cos(w*.7)*.04*bal;cor[1]+=Math.sin(w*1.3)*.13*bal;cor[0]+=Math.cos(w*.8)*.06*bal;
   const c=CO[o.k],en=o.k==="n1"||o.k==="az1"?o.id?false:true:(LLEGO[o.k]===l.eq[0]||l.id==="son"&&LLEGO[o.k]==="mc4u"),st=en?c.len:0,vl=o.m||S.sin[o.k]?0:Math.min(1,enCable(c,t,st)),qv=vl?deCable(c,t,st):-1,n=qv>=0?.92:vl>=.05?Math.min(.92,.25+vl):0;o.niv+=(n-o.niv)*(1-Math.exp(-dt/70));if(n)o.cl=luzDe(c,qv);
   /* la etiqueta y el lugar para agarrarlo acompañan a la ficha */
   const [la,na]=LARGO[s.t],ce=o.m?1.7:s.v.plana?3:1.6,an=Math.max(DEDO?44:36,r*3+(s.ge||0)*m.e),al=Math.max(46,o.m?r*(la*.72+na*.7):r*4.4),bx=X+eje[0]*r*ce+(s.ge||0)*m.e/2,by=Y-eje[1]*r*(o.m?(la-na)/2:ce),ey=Y+o.d*(r*na*.95+18);
   const ini=by-o.d*al/2,fi=o.m?ey+o.d*11:by+o.d*al/2,AL=Math.abs(fi-ini);o.b.style.transform=`translate(${bx.toFixed(1)}px,${((ini+fi)/2).toFixed(1)}px) translate(-50%,-50%)`;const tam=an.toFixed(0)+"-"+AL.toFixed(0);if(o.tam!==tam){o.tam=tam;o.b.style.width=an+"px";o.b.style.height=AL+"px"}
   o.et.style.transform=`translate(${(X+(s.ge||0)*m.e/2).toFixed(1)}px,${ey.toFixed(1)}px) translate(-50%,-50%)`;const ve=o.m&&o.T>9e3;if(o.ve!==ve){o.ve=ve;o.et.style.opacity=ve?1:0;o.b.classList.toggle("pt",!o.m);o.b.setAttribute("aria-label",o.m?`Cable suelto: ${o.n}`:`Sacar el cable: ${o.n}`)}
   const base={tipo:s.t,aros:s.a||0,x:X,y:Y,r,eje,hoja:gi>.5?[0,0,1]:s.v.eje,giro:o.su.giro*gi+q.tu+Math.sin(w*.6)*.2*bal,corre:cor,plana:s.v.plana,sombra:gi>.5?0:1,sale:[((o.hx-px)*h+(o.hx-s.x)*(1-h)*.12)*m.e,o.d>0?Y+r*4:-(m.h-Y+r*4),1.4],col:o.col,luz:o.cl,nivel:Math.min(.92,o.niv),pulso:Math.min(1,o.niv*1.2),fase:(en?1:-1)*t*.0105%5.2,latigo:q.la,brillo:q.br,o};
   return s.ge?[base,{...base,x:X+s.ge*m.e,sale:[base.sale[0]-s.ge*m.e*.5,base.sale[1],1.4]}]:[base]});
  MUEVE3=mueve;if(nac&&!nac.hizo){nac.hizo=true;chasquido(nac.m?0:1)}
  if(!d||C3G.d!==d)return;const cl=[m.e,m.ox,m.oy,m.w,m.h].join();if(!mueve&&cl===ant&&t-viejo<30)return;ant=cl;viejo=t;
  d.pinta(P.flat().sort((a,b)=>(a.o.mano?2:a.o.m?1:0)-(b.o.mano?2:b.o.m?1:0)),m.w,m.h,D3)});
 HAY.set("arm",()=>{if(V===v&&!v.it.some(o=>o.m))estado()})}
return Object.defineProperties(G,Object.getOwnPropertyDescriptors({creciendo:k=>k in CR,clic,get L(){return L},HE,entra:arranca,para,toca,vuelve,crece,ficha,pasa,abre:abreL,get v(){return V},get EN(){return EN},get LISTO(){return LISTO}}))})();
