/* ============ CONECTAR TODO A MANO: la sala arranca desarmada y en silencio ============
   Se enchufa una punta en su equipo y el cable queda colgando en el mapa. De ahí se lleva la otra punta hasta el equipo donde va, y recién entonces aparece adentro para enchufarla.
   Cada cable tiene dos puntas y recién pasa el sonido cuando están puestas las dos. */
const ARMAR=(()=>{
const N5=[0,1,2,3,4],XI=EQUIS_(),V5n=N5.map(i=>"v"+i);
function EQUIS_(){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>'}
const TILDE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
/* atrás de la PC y el costado de la notebook son fotos de modelos 3D hechos en Blender */
const rev=e=>({eje:[0,.352*e,.936],lado:e});
/* ---- los lugares: qué se ve, qué cables hay sueltos y qué hay que subir ----
   H: agujeros [x, y, radio, forma, cómo sale el cable] · I: puntas de cable · O: agujeros que confunden, con lo que se dice · U: controles que arrancan abajo */
const mal5="Con cada uno en su número, después encontrás su palanca enseguida.";
let L=[],DE={};
/* se arma al entrar: los colores y las medidas están en los otros archivos */
const crea=()=>{if(L.length)return;creaCol();tar.addEventListener("pointerdown",e=>abajoM=e.target.closest("[data-a]"));tar.addEventListener("pointerup",e=>{const b=e.target.closest("[data-a]");if(e.pointerType==="mouse"||!b||b!==abajoM)return;const h=e.clientX,k=e.clientY,r=b.getBoundingClientRect();if(h<r.left||h>r.right||k<r.top||k>r.bottom)return;clic(e);tClic=performance.now()});L=[
 {id:"mics",n:"Micrófonos",eq:["m0","m1","m2","m3","m4"],W:1130,H:800,
  x:"Cada conductor tiene un color. Llevá cada cable hasta el micrófono de su color.",ya:"Los cinco micrófonos ya tienen su cable. Del otro lado quedan colgando.",
  P:N5.map(i=>({x:i*222+5,y:0,w:229,h:571,im:"mic",t:`<b class="ro"><i style="--t:${TV[i]}"></i>Cond. ${i+1}</b>`})),
  S:N5.map(i=>({k:"v"+i,x:i*222+5+76.6,y:349.8,r:25,v:V3.m0,t:"xlrh"})),I:N5.map(i=>({k:"v"+i,n:"Cable "+(i+1)})),
  no:(o,s)=>"Ese cable es de otro conductor. Fijate en el color y en el número."},
 {id:"mixer",n:"Mixer de los conductores",eq:["mixer"],W:1035,H:966,ay:"mixer",sale:"mixer",oye:"fon",
  x:"Cada conductor va en el canal de su número. El cable que saca las voces del mixer va en MAIN OUT.",
  su:"Ya está todo enchufado, pero no se escucha porque las palancas están abajo. Hay que subir las seis hasta cerca del 0.",ya:"Ya se escuchan las cinco voces. El cable que sale del mixer queda colgando.",
  P:[{x:0,y:235,w:1035,h:731,im:"mixer",arma(f){COL.forEach((c,i)=>tira(f,c,COLY,1035,731,()=>OI.mixer.q===i&&puesto("v"+i)?i:-1,()=>OI.mixer.v[i]));tablero(f,()=>{});
   [189,541,894,1250,1608].forEach((x,i)=>des(f,"fader",x,"Volumen del conductor "+(i+1),()=>S.fad[i],v=>S.fad[i]=v));des(f,"fader",1966,"Volumen del canal 6/7",()=>S.f6,v=>S.f6=v);des(f,"fader-r",2326.5,"Volumen de todos",()=>S.main,v=>S.main=v);
   const t=()=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)));for(const x of [843,896.8])[[368.9,.12,"#35e07a"],[353.2,.3,"#35e07a"],[338.1,.5,"#35e07a"],[321.9,.85,"#ffd23d"],[306.2,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/10.35,y/7.31,c,()=>t()>u))}}],
  S:[...N5.map(i=>({k:"v"+i,x:96.4+i*123.6,y:340,r:31,v:V3.mixer,t:"xlrm"})),{k:"mix",x:810.6,y:298.2,r:22,v:V3.mixer,t:"plug",a:1}],
  I:[...N5.map(i=>({k:"v"+i,n:"Cond. "+(i+1),d:1})),{k:"mix",n:"Salida"}],
  O:[...N5.map(i=>[116.3+i*126.4,419,"plug","Esa entrada es LINE, para otros aparatos. Las voces salen por MAIN OUT."]),...N5.map(i=>[55.1+i*125.4,419,"plug","Eso es INSERT y acá no se usa. Las voces salen por MAIN OUT."]),[809.9,356.8,"plug","Esa es la segunda salida MAIN. Acá usamos la primera, la de arriba."],[808.9,417.3,"plug","Esa es para auriculares. Las voces salen por MAIN OUT."]],
  no:(o,s)=>`Ese es el canal ${+s.k[1]+1}. Ahí también andaría, pero este cable es del conductor ${+o.k[1]+1}. ${mal5}`,
  U:[...N5.map(i=>({n:"Volumen del conductor "+(i+1),v:()=>S.fad[i],a:.55,b:.93})),{n:"Volumen de todos",v:()=>S.main,a:.55,b:.93}],de:()=>S.fad.fill(0)&&(S.main=0),niv:()=>Math.max(...OI.mixer.v.map((v,i)=>v*mesa(i)))*.75},
 {id:"ms",n:"Micrófono del sonidista",eq:["mprod"],W:620,H:800,x:"El sonidista también tiene micrófono. Enchufale su cable.",ya:"El micrófono ya tiene su cable. Del otro lado queda colgando.",
  P:[{x:235,y:0,w:150,h:476,im:"mano"}],S:[{k:"n1",x:310,y:470,r:25,v:V3.mprod,t:"xlrh"}],I:[{k:"n1",n:"Cable"}]},
 {id:"son",n:"Mixer del sonidista",eq:["mc4u"],W:900,H:1160,sale:"prod",oye:"ufon",fijo:5,
  x:"El sonidista tiene su propio mixer. Su micrófono va en el canal 1, y el cable de salida, en MAIN OUT.",
  su:"Está enchufado, pero en silencio. Hay que subir la palanca del canal 1 y después la roja, que es la general.",ya:"El sonidista ya se escucha. El cable que sale de su mixer queda colgando.",
  P:[{x:0,y:235,w:900,h:926,im:"hugel",c:"hu",arma(f){const pal=(img,x,w,nom,lee,pone)=>f.append(control("fad",img,x/24.72,50,w,nom,lee,pone,(b,v)=>b.style.top=(1090-362*v)/13.38+"%",b=>b.parentNode.clientHeight*362/1338));tableroU(f,()=>{});
   pal("hugel-f",544.5,5.46,"Volumen del sonidista, canal 1",()=>S.mc,v=>S.mc=v);pal("hugel-f",975.5,5.46,"Volumen del canal 2",()=>S.m2,v=>S.m2=v);pal("hugel-f",1414,5.46,"Volumen del canal 3/4",()=>S.m3,v=>S.m3=v);pal("hugel-fr",2174.5,5.3,"Volumen general del mixer",()=>S.mm,v=>S.mm=v);
   for(const x of [1817.7,1979])[[1969.8,.12,"#35e07a"],[1913.3,.3,"#35e07a"],[1855.3,.5,"#35e07a"],[1798.8,.85,"#ffd23d"],[1742.4,1.05,"#ff4338"]].forEach(([y,u,c])=>led(f,x/24.72,y/25.44,c,()=>OI.placa.p*suyo(0)*fader(S.mm)>u))}}],
  S:[{k:"n1",x:222.7*.6923,y:235+219.6*.6923,r:44,v:V3.mc4u,t:"xlrm"},{k:"n2",x:903*.6923,y:235+219.6*.6923,r:44,v:V3.mc4u,t:"xlrh"}],
  I:[{k:"n1",n:"Micrófono",d:1},{k:"n2",n:"Salida"}],
  O:[[448.9*.6923,389,"xlrm","Ese es el canal 2. Ahí también andaría, pero el sonidista usa el 1."],[1080.7*.6923,389,"xlrh","Esa es la otra salida MAIN. Acá usamos la de la izquierda."]],
  no:()=>"Esa punta va en otro lado.",
  U:[{n:"Volumen del sonidista, canal 1",v:()=>S.mc,a:.55,b:.93},{n:"Volumen general del mixer",v:()=>S.mm,a:.55,b:.93}],de:()=>S.mc=S.mm=0,niv:()=>OI.placa.p*suyo(0)*fader(S.mm)*.75},
 {id:"placa",n:"Focusrite",eq:["placa"],W:866,H:1015,ay:"placa",sale:"placa",oye:"fono",
  x:"Acá se juntan los dos mixers. Los conductores van en la entrada 1 y el sonidista, en la 2. Atrás van el cable USB-C y los dos cables de salida.",
  su:"Las perillas están en cero. Hay que subir la ganancia de las dos entradas hasta que el aro quede en verde, y después la perilla grande.",ya:"La Focusrite ya recibe las voces. Los dos cables de atrás quedan colgando.",
  P:[{x:0,y:215,w:866,h:234,im:"placa-atras",t:'<b class="ro ar">Atrás</b>'},
   {x:0,y:482,w:866,h:279,im:"placa-p",t:'<b class="ro ar">Adelante</b>',arma(f){ENT.forEach((c,i)=>tira(f,c,ENTY,866,279,()=>entra(i),()=>nEntra(i)));aros(f);lucesF(f);
    girada(f,[611,431,81.7,74.5],[18,-46],.055,"Ganancia de la entrada 1",()=>S.g1,v=>S.g1=v);girada(f,[1362,432.7,80.3,73],[-5,-47],.055,"Ganancia de la entrada 2",()=>S.g2,v=>S.g2=v);girada(f,[2071.5,594,191.5,180],null,.03,"Volumen de los conductores",()=>S.mon,v=>S.mon=v);girada(f,[2431.5,430.6,80,76],null,.07,"Volumen de auriculares",()=>S.fono,v=>S.fono=v);
    /* los botones también andan */
    for(const [k,j,n,x,y] of TEC){const b=document.createElement("button");b.className="tecla";b.setAttribute("aria-label",n+(j<0?"":" de la entrada "+(j+1)));b.style.cssText=`left:${x/25.76}%;top:${y/8.3}%`;b.onclick=e=>{e.stopPropagation();if(k==="dm")S.dmu=((S.dmu||0)+1)%3;else if(j<0)S[k]=+!S[k];else S[k][j]=+!S[k][j];sinc();cambia()};f.append(b);HAY.set(b,()=>b.setAttribute("aria-pressed",!!van(k,j)));HAY.get(b)()}}}],
  S:[{k:"usb",x:180,y:389.5,r:25,v:rev(1),t:"usb",a:1},{k:"ida",x:540.6,y:363.5,r:22,v:rev(1),t:"plug",a:2,ge:89},{k:"mix",x:92,y:667,r:50,v:V3.placa,t:"xlrm"},{k:"n2",x:336,y:667,r:50,v:V3.placa,t:"xlrm"}],
  I:[{k:"mix",n:"Conductores",d:1},{k:"n2",n:"Sonidista",d:1},{k:"usb",n:"USB-C"},{k:"ida",n:"Salida"}],
  no:(o,s)=>o.k==="mix"?"Ahí también entraría, pero la 2 es la del sonidista. Los conductores van en la 1.":"Ahí también entraría, pero la 1 es la de los conductores. El sonidista va en la 2.",
  U:[{n:"Ganancia de la entrada 1",v:()=>S.g1,a:.36,b:.75},{n:"Ganancia de la entrada 2",v:()=>S.g2,a:.36,b:.75},{n:"Volumen de los conductores",v:()=>S.mon,a:.35,b:.9}],de:()=>S.g1=S.g2=S.mon=0,niv:()=>Math.max(n1(),n2())*.75},
 {id:"mp",n:"Micrófono del productor",eq:["mcha"],W:620,H:800,x:"El productor usa un micrófono para hablarles a los conductores. Enchufale su cable.",ya:"El micrófono ya tiene su cable. Del otro lado termina en una ficha chica.",
  P:[{x:235,y:0,w:150,h:476,im:"mano"}],S:[{k:"az1",x:310,y:470,r:25,v:V3.mcha,t:"xlrh"}],I:[{k:"az1",n:"Cable"}]},
 {id:"pc",n:"PC del stream",eq:["pc"],W:1000,H:592,sale:"aurip",oye:"prod",
  x:"Esta es la parte de atrás de la PC. La Focusrite va en el USB-C, que es el ovalado. El micrófono del productor va en el agujero rosa y sus auriculares, en el verde.",ya:"La PC ya recibe las voces y el productor escucha todo.",
  P:[{x:0,y:30,w:1000,h:330,im:"pc-atras"}],
  S:[{k:"usb",x:658.8,y:257.9,r:43,v:rev(-1),t:"usb",a:1},{k:"az1",x:916.2,y:270.4,r:25,v:rev(-1),t:"jack",a:2},{k:"az2",x:835.2,y:270.4,r:25,v:rev(-1),t:"jack",a:2}],
  I:[{k:"usb",n:"Focusrite",h:[600,500],d:1},{k:"az1",n:"Micrófono",h:[925,500],d:1},{k:"az2",n:"Auriculares",h:[765,500],d:1}],
  O:[...[[129,108],[131,168],[132,226],[134,285],[392,114],[392,173],[526,114],[526,173],[660,114],[660,173],[912,114],[910,173]].map(p=>[...p,"usb","Ese es un USB común, más ancho y rectangular. Este cable termina en USB-C, que es chico y ovalado."]),[754.3,270.4,"jack","El celeste es una entrada para otros aparatos. El micrófono va en el rosa y los auriculares, en el verde."]],
  no:(o,s)=>s.k==="az1"?"El rosa es para que entre un micrófono. Los auriculares van en el verde.":"El verde es para escuchar. El micrófono va en el rosa.",niv:()=>puesto("az2")*suma(mezcla("prod"),OI.pc)},
 {id:"amp",n:"Amplificador",eq:["amp0"],W:940,H:560,sale:"amps",oye:0,
  x:"De la Focusrite llega un solo cable y va en INPUT. Los auriculares de cada conductor van en la salida de su número.",
  su:"Los auriculares están enchufados, pero en cero. Hay que subir la perilla de cada conductor.",ya:"Los cinco conductores ya se escuchan.",
  P:[{x:0,y:250,w:940,h:300,im:"amp8-b",arma(f){for(let i=0;i<8;i++)perilla(f,"amp8-p",(283.1+i*200.4)/18.8,472/6,96/18.8,i<5?"Volumen del conductor "+(i+1):"Volumen de la salida libre "+(i+1),()=>S.amp[i],v=>S.amp[i]=v,0)}}],
  S:[...N5.map(i=>({k:"o"+i,x:[135.5,225.3,314,403.3,494.3][i],y:264,r:21,v:V3.amp0,t:"plug",a:2})),{k:"ida",x:855.3,y:264,r:21,v:V3.amp0,t:"plug",a:2}],
  I:[{k:"ida",n:"Focusrite",d:1},...N5.map(i=>({k:"o"+i,n:"Cond. "+(i+1),d:1}))],
  O:[584,674,763.8].map(x=>[x,264,"plug","Esa salida está libre. Acá usamos las cinco primeras, una por conductor."]),
  no:(o,s)=>o.k==="ida"?"Esa es una salida para auriculares. El cable de la Focusrite va en INPUT.":s.k==="ida"?"Esa es la entrada, INPUT. Por ahí llega el sonido de la Focusrite.":`Esa es la salida ${+s.k[1]+1}. Ahí también se escucharía, pero estos son los auriculares del conductor ${+o.k[1]+1}. Con cada uno en su número, después encontrás su perilla enseguida.`,
  U:N5.map(i=>({n:"Volumen del conductor "+(i+1),v:()=>S.amp[i],a:.3,b:.88})),de:()=>{for(const i of N5)S.amp[i]=0},niv:()=>Math.max(...N5.map(i=>suma(mezcla(i),OI.amp0)))},
 {id:"lap",n:"Notebook del sonidista",eq:["lap"],W:1000,H:620,sale:"lap",oye:"son",
  x:"Este es el costado de la notebook. Los auriculares van en el agujero que tiene su dibujo al lado. El sonido llega por Wi-Fi, sin otro cable.",ya:"El sonidista ya escucha lo mismo que el público.",
  P:[{x:0,y:20,w:1000,h:440,im:"lap-lado"}],
  S:[{k:"as",x:584.9,y:391.5,r:17.5,v:rev(-1),t:"jack",a:2}],I:[{k:"as",n:"Auriculares",h:[480,556],d:1}],
  O:[[484.6,391.5,"jack","Ese agujero es para un micrófono. Los auriculares van en el que tiene al lado el dibujo de unos auriculares."]],niv:()=>puesto("as")*suma(mezcla("son"),OI.notebook)}];
DE=Object.fromEntries(L.flatMap(l=>l.eq.map(e=>[e,l])))};
/* cuántas puntas tiene cada cable: los auriculares ya traen una puesta */
const PARES=[...V5n,"mix","n1","n2","usb","ida",...N5.map(i=>"o"+i),"az1","az2","as"];
/* HE: los cables que ya se llevaron hasta su equipo · EN: las puntas enchufadas */
const G={on:false},HE=new Set,CR={},PU=new Set,FI=new Set,DICHO=new Set;let EN={},LISTO=new Set,V=null,TM=null,malM=0;
const id=(l,i)=>l.id+"/"+(i.id||i.k),llena=k=>L.every(l=>l.I.every(i=>i.k!==k||EN[id(l,i)])),esta=l=>LISTO.has(l.id);
/* ---- los cables que cuelgan en el mapa ----
   de: de dónde salen · a: a qué equipo van · en: dónde queda la punta mientras cuelga · t, a3: la ficha · r: su tamaño en el mapa · m: qué es
   cola: hasta dónde llega el cable (en x) mientras espera al costado de una computadora */
const CUE={},creaCol=()=>{const R=(k,eq)=>LUGF[PLUG.findIndex(p=>p[0]===k&&p[1]===eq)]?.r;
 for(const i of N5){CUE["v"+i]={de:"m"+i,a:"mixer",en:[XL[i]-14.8,470],t:"xlrm",r:R("v"+i,"mixer")||11,m:"del conductor "+(i+1)};CUE["o"+i]={de:"a"+i,a:"amp0",en:[XL[i]-9,206],t:"plug",a3:2,r:R("o"+i,"amp0")||6,m:"de los auriculares del conductor "+(i+1)}}
Object.assign(CUE,{mix:{de:"mixer",a:"placa",en:[472,640],t:"xlrm",r:12,m:"que sale del mixer"},n1:{de:"mprod",a:"mc4u",en:[479.2,1052],t:"xlrm",r:R("n1","mc4u")||8,m:"del sonidista"},n2:{de:"mc4u",a:"placa",en:[738,722],t:"xlrm",r:12,m:"que sale del mixer del sonidista"},
 usb:{de:"placa",a:"pc",en:[872,650],t:"usb",a3:1,r:9,cola:858,m:"USB-C"},ida:{de:"placa",a:"amp0",en:[848,492],t:"plug",a3:2,r:R("ida","amp0")||6,m:"de salida de la Focusrite"},az1:{de:"mcha",a:"pc",en:[1233.2,1052],t:"jack",a3:2,r:5,cola:1252,m:"del micrófono del productor"},
 az2:{de:"aprod",a:"pc",en:[1364,972],t:"jack",a3:2,r:5,cola:1252,m:"de los auriculares del productor"},as:{de:"ason",a:"lap",en:[1060,972],t:"jack",a3:2,r:5,cola:1036,m:"de los auriculares del sonidista"}});};
/* cuánto se aparta cada equipo mientras le falta algún cable: la distancia muestra que todavía no está enchufado. Cuando se enchufan todos, el equipo se acerca y encaja */
const LEJOS={mixer:[0,82],mc4u:[0,58],placa:[0,-48],amp0:[0,54],pc:[14,0],lap:[-20,0]},HACIA={mixer:[0,1],mc4u:[0,1],amp0:[0,1],placa:[0,-1],pc:[-1,0],lap:[-1,0]},CORTA={mixer:10,placa:16,mc4u:0,amp0:4},SEP={},ofs=e=>{const l=LEJOS[e],v=SEP[e]?.v||0;return l?[l[0]*v,l[1]*v]:[0,0]};
const dir=k=>k==="usb"?[1,0]:HACIA[CUE[k].a];
/* ---- los niveles: ET dice hasta qué lugar se llega. Lo de antes ya está conectado y lo de después no aparece ---- */
let ET=null;const DEQ=k=>DE[CUE[k].a]?.id,enET=k=>!ET||ET.ya.has(DEQ(k)),vale=k=>enET(k)||!FIJO(k)&&L.some(l=>ET.hoy.has(l.id)&&l.I.some(i=>i.k===k&&!i.d)),duenos=l=>[...l.eq,...PARES.filter(k=>FIJO(k)&&k!=="az1"&&DEQ(k)===l.id).map(k=>CUE[k].de)];
const DEST=k=>CUE[k].a,FIJO=k=>/^o\d|^a[zs]2?$/.test(k)&&k!=="az1",origen=k=>FIJO(k)||L.some(l=>l.I.some(i=>i.k===k&&!i.d&&EN[id(l,i)])),cuelga=k=>G.on&&!HE.has(k)&&origen(k)&&vale(k),puesta=k=>L.some(l=>l.I.some(i=>i.k===k&&i.d&&EN[id(l,i)])),espera=k=>G.on&&HE.has(k)&&!puesta(k),repo=k=>CUE[k].en,lleno1=l=>l.I.every(i=>!i.d||EN[id(l,i)]);
/* por qué no va ahí. Se dice la primera vez; después alcanza con la cruz */
const POR=(k,e)=>{const g=k[0]==="v"?"v":k[0]==="o"?"o":k,mic=/^m\d|^mprod|^mcha/.test(e),au=/^a(\d|prod|son)/.test(e);
 if(mic)return "Ahí no va. Eso es un micrófono, y ya tiene su propio cable.";if(au)return "Ahí no va. Esos auriculares ya tienen su propio cable.";
 return ({v:{mc4u:"Ese es el mixer del sonidista. Los conductores tienen el suyo.",placa:"La Focusrite tiene solo dos entradas. Las cinco voces se juntan antes en un mixer.",amp0:"El amplificador reparte el sonido a los auriculares. Un micrófono necesita un mixer."},
  mix:{mc4u:"Ese es el mixer del sonidista y solo lleva su voz.",pc:"La PC no tiene una entrada para este cable. Antes tiene que pasar por la placa de sonido."},n1:{mixer:"Ese es el mixer de los conductores. El sonidista tiene el suyo."},n2:{mixer:"Ese es el mixer de los conductores y solo lleva sus voces.",pc:"La PC no tiene una entrada para este cable. Antes tiene que pasar por la placa de sonido."},
  usb:{lap:"Esa es la notebook del sonidista. La transmisión sale de la otra computadora."},ida:{},o:{placa:"La Focusrite no tiene cinco salidas de auriculares. Hace falta un equipo que reparta el sonido.",pc:"La PC no tiene lugar para cinco auriculares. Hace falta un equipo que reparta el sonido."},
  az1:{lap:"Esa es la notebook del sonidista. El productor usa la otra computadora."},az2:{lap:"Esa es la notebook del sonidista. El productor usa la otra computadora."},as:{pc:"Esa es la computadora del productor. El sonidista tiene la suya."}})[g]?.[e]
  ||({v:"Ahí no va. Un micrófono necesita un mixer.",mix:"Ahí no va. Este cable lleva las cinco voces juntas y tiene que llegar a la placa de sonido.",n1:"Ahí no va. Un micrófono necesita un mixer.",n2:"Ahí no va. Este cable lleva la voz del sonidista y tiene que llegar a la placa de sonido.",usb:"Ahí no va. Por el USB el sonido entra a una computadora.",ida:"Ahí no va. Por este cable sale lo que escuchan los conductores, y hay que repartirlo entre sus cinco auriculares.",o:"Ahí no va. Hace falta un equipo que reparta el sonido entre los cinco auriculares.",az1:"Ahí no va. Ese cable va a la computadora del productor.",az2:"Ahí no va. El productor escucha desde su computadora.",as:"Ahí no va. El sonidista escucha desde su computadora."})[g]};
/* qué sigue: los equipos van en orden, y antes de entrar a uno se le llevan los cables que ya cuelgan */
function paso(){const k=PARES.find(k=>cuelga(k)&&!FIJO(k)&&enET(k));/* lo recién enchufado se lleva primero */if(k)return {lleva:PARES.filter(j=>cuelga(j)&&CUE[j].a===CUE[k].a&&(!FIJO(j)||k==="az1")),l:DE[CUE[k].a]};
 for(const l of L){if(esta(l)||ET&&!ET.ya.has(l.id))continue;const ks=l.I.filter(i=>i.d&&cuelga(i.k)).map(i=>i.k);return ks.length?{lleva:ks,l}:{entra:l}}return null}
function metas(){hayFoco=false;for(const c of CAB)c.meta=HE.has(c.id)||cuelga(c.id)?.72:c.wi&&(!ET||ET.ya.has("lap"))?.3:0}
function sinc(){for(const k of PARES)S.sin[k]=llena(k)?0:1;S.eng=puesto("usb");S.dm=V&&V.l.id==="placa"&&!S.eng?1:S.dmu||0}
/* ---- lo que se marca en el mapa ---- */
function marcas(){$$(".fa,.sue,.lig",capa).forEach(e=>e.remove());/* la punta que se acaba de soltar se saca un ratito después: si desaparece con el dedo encima, el celular se come el próximo toque */$$(".cue",capa).forEach(e=>{e.className="ido";e.removeAttribute("data-k");setTimeout(()=>e.remove(),300)});if(!G.on)return;const p=paso();for(const l of L)if(esta(l)&&(!ET||ET.hoy.has(l.id))||l===p?.entra||l===p?.l)capa.insertAdjacentHTML("beforeend",`<i class="fa${esta(l)?" ya":" si"}" data-l="${l.id}">${esta(l)?`<b>${TILDE}</b>`:""}</i>`);
 for(const l of L){const n=PARES.filter(k=>espera(k)&&CUE[k].a===l.eq[0]).length;if(!n)continue;const b=document.createElement("button"),ya=l===p?.entra,va=()=>{const h=performance.now();if(h-tSue<500)return;tSue=h;toca(l.eq[0])};b.className="sue"+(ya?" si":"");b.dataset.l=l.id;b.innerHTML=`<b>${ya?"Enchufar":n>1?"Faltan enchufar":"Falta enchufar"} ${n} ${n>1?"cables":"cable"}</b>`;
  let ab=null;b.addEventListener("pointerdown",e=>{e.stopPropagation();ab=[e.clientX,e.clientY]});b.addEventListener("pointerup",e=>{if(ab&&e.pointerType!=="mouse"&&Math.hypot(e.clientX-ab[0],e.clientY-ab[1])<12)va();ab=null});b.addEventListener("click",e=>{e.stopPropagation();va()});capa.append(b)}
 for(const k of PARES)if(cuelga(k)&&enET(k)){const b=document.createElement("button");b.className="cue"+(p?.lleva?.includes(k)?" si":"");b.dataset.k=k;b.setAttribute("aria-label","Cable "+CUE[k].m);capa.append(b);agarraM(b,k);ubica(k)}acomoda1();sucio=true}
/* los marcos y los carteles acompañan al equipo cuando se mueve */
function acomoda1(){for(const m of $$(".fa[data-l],.sue[data-l]",capa)){const l=L.find(q=>q.id===m.dataset.l),e=l.eq.map(i=>EQM[i]),x=Math.min(...e.map(q=>q.x)),y=Math.min(...e.map(q=>q.y)),X=Math.max(...e.map(q=>q.x+q.w)),Y=Math.max(...e.map(q=>q.y+q.w*ALTO[q.f]));
 if(m.className[0]==="f")m.style.cssText=`left:${x-9}px;top:${y-9}px;width:${X-x+18}px;height:${Y-y+18}px`;else m.style.cssText=`left:${(x+X)/2}px;top:${l.id==="placa"?y-24:l.id==="pc"?y+(Y-y)*.3:l.id==="lap"?y+(Y-y)*.35:y+(Y-y)*.7}px`}}
/* cada consigna dice qué agarrar, a dónde llevarlo y para qué. En los que saben poco no se adivina nada */
const DEDO=matchMedia("(pointer:coarse)").matches,AG=DEDO?"Apoyá el dedo en":"Hacé clic en",SIN=DEDO?"sin levantarlo":"sin soltar",TO=DEDO?"Tocá":"Hacé clic en";
const PASO={v:`${AG} la punta de un cable y, ${SIN}, llevala hasta el mixer. Ahí se juntan las cinco voces.`,mix:"Del mixer sale un solo cable con las cinco voces. Llevalo hasta la Focusrite, la caja roja.",n1:"Ahora el micrófono tiene su cable colgando. Llevalo hasta el mixer del sonidista.",n2:"Este cable sale del mixer del sonidista. Llevalo también a la Focusrite.",usb:"Este es el cable USB-C de la Focusrite. Llevalo hasta la PC, así las voces entran a la computadora.",ida:"Este cable sale de la Focusrite con el sonido para los auriculares. Llevalo hasta el amplificador.",az1:"Ahora llevá el cable del micrófono del productor hasta la PC.",az2:"Falta el cable de los auriculares del productor. Llevalo también a la PC.",o:"Ahora llevá los cables de los cinco auriculares hasta el amplificador.",as:"Llevá el cable de los auriculares hasta la notebook."};
const IRA={mics:`Los micrófonos no tienen cable. ${TO} uno para verlos de cerca y enchufarlos.`,mixer:`Los cinco cables ya llegaron al mixer. ${TO} el mixer para enchufarlos.`,ms:`Empezá por el micrófono, que no tiene cable. ${TO} el micrófono para verlo de cerca.`,son:`El cable ya llegó al mixer. ${TO} el mixer para enchufarlo.`,placa:`Los dos cables ya llegaron a la Focusrite. ${TO} la Focusrite para enchufarlos.`,mp:`El micrófono del productor todavía no tiene cable. ${TO} el micrófono para verlo de cerca.`,pc:`Los tres cables ya llegaron a la PC. ${TO} la PC para enchufarlos.`,amp:`Los seis cables ya llegaron al amplificador. ${TO} el amplificador para enchufarlos.`,lap:`El cable ya llegó a la notebook. ${TO} la notebook para enchufarlo.`};
const manda=p=>!p?"":p.lleva?pide1(p):p.entra.I.some(i=>i.d&&EN[id(p.entra,i)])?`Acá quedó algo sin terminar. ${TO} el equipo para seguir.`:IRA[p.entra.id];
/* de cerca: a dónde va cada cable. La primera vez se explica también cómo se agarra */
const DICE={mics:k=>`El cable ${+k[1]+1} va abajo del micrófono ${+k[1]+1}. Los dos tienen el mismo color.`,mixer:k=>k==="mix"?"Falta el cable que saca las voces del mixer. Va en MAIN OUT, el agujero más chico que está arriba a la derecha.":`El cable del conductor ${+k[1]+1} va en el canal ${+k[1]+1}${k==="v0"?", el primer agujero grande de la izquierda":""}.`,
 ms:()=>"El cable va en la parte de abajo del micrófono.",mp:()=>"El cable va en la parte de abajo del micrófono.",son:k=>k==="n1"?"El cable del micrófono va en el canal 1, el primer agujero grande de la izquierda.":"El cable que saca el sonido va en MAIN OUT. Hay dos, usá el de la izquierda.",
 placa:k=>({mix:"El cable de los conductores va adelante, en la entrada 1.",n2:"El cable del sonidista va adelante, en la entrada 2.",usb:"Este es el USB-C, que lleva el sonido a la PC. Va en la parte de atrás, en el agujero ovalado.",ida:"Este cable tiene dos fichas y lleva el sonido a los auriculares. Va atrás, en los dos agujeros redondos marcados."})[k],
 pc:k=>({usb:"Esta es la parte de atrás de la PC. El cable de la Focusrite va en el USB-C, el agujero ovalado.",az1:"El micrófono del productor va en el agujero rosa, que es para que entre un micrófono.",az2:"Los auriculares del productor van en el agujero verde, que es para escuchar."})[k],
 amp:k=>k==="ida"?"El cable de la Focusrite va en INPUT, a la derecha de todo. Por ahí entra el sonido.":`Los auriculares del conductor ${+k[1]+1} van en la salida ${+k[1]+1}.`,lap:()=>"Los auriculares van en el agujero que tiene al lado el dibujo de unos auriculares."};
let yaAg=false,yaSu=false;const comoAg=()=>yaAg?"":` ${AG} el cable y, ${SIN}, llevalo hasta ahí.`;
const ART={mixer:"el mixer",son:"el mixer del sonidista",placa:"la Focusrite",pc:"la PC",amp:"el amplificador",lap:"la notebook"},pide1=p=>{const k=p.lleva.find(k=>!/^az2$/.test(k)||p.lleva.length===1)||p.lleva[0];return PASO[/^[vo]\d/.test(k)?k[0]:k]};
let dichoM="",tSue=0;
function mapaM(t,c=""){const PS=PARES.filter(k=>!ET||ET.hoy.has(DEQ(k))),n=PS.filter(llena).length,N=PS.length,p=paso();if(!p)NIVE.gana();tar.className="arm"+(p?c?" "+c:"":" ok");if(!c)dichoM=t;
 tar.innerHTML=`<button class="x" data-a="sale" aria-label="Cerrar">${XI}</button>`+(p?`<div class="cu"><i style="--n:${n/N}"></i><b>${n} de ${N}<span> cables</span></b></div><p class="ms">${t}</p><div class="nv">${p.entra?`<button class="bot" data-a="va">Ver de cerca</button>`:'<button class="bot g" data-a="ay">Ayuda</button>'}</div>`
  :`<h3>${NIVE.l.y}</h3><p>${NIVE.l.f}</p><div class="nv"><button class="bot" data-a="sig">${NIVE.sig?"Siguiente nivel":"Practicar con problemas"}</button></div>`);tar.hidden=false}
/* el mapa se acerca a lo que hay que unir cuando la pantalla es chica */
/* la cámara: acompaña sola hasta que la persona acerca, aleja o mueve el mapa. Desde ahí el zoom es suyo, y solo se corre si lo que sigue quedó afuera */
const seVe=(p,m=0)=>{const {W,H}=libre(),[a,b]=centro();return Math.abs(p[0]*cam.k+cam.x-a)<=W/2-m+1&&Math.abs(p[1]*cam.k+cam.y-b)<=H/2-m+1};
function corre(q){const {W,H}=libre(),[a,b]=centro(),x=q[0]*cam.k+cam.x,y=q[1]*cam.k+cam.y,dx=x-lim(x,a-W*.25,a+W*.25),dy=y-lim(y,b-H*.25,b+H*.25),I={cx:(a-cam.x)/cam.k,cy:(b-cam.y)/cam.k,k:cam.k};
 Object.assign(via,{on:true,c:[a,b],t:performance.now(),ms:quieto?1:520,I,F:{cx:I.cx+dx/cam.k,cy:I.cy+dy/cam.k,k:cam.k},lejos:0})}
function enfoca(ya){const p=paso(),w=p?.entra&&PARES.filter(k=>espera(k)&&CUE[k].a===p.entra.eq[0]);let b,P;
 if(p?.lleva){P=p.lleva.map(k=>CUE[k].en);b=caja([...new Set(p.lleva.flatMap(k=>[CUE[k].de,CUE[k].a]))],CEL?20:34);b=[Math.min(b[0],...P.map(a=>a[0]-46)),Math.min(b[1],...P.map(a=>a[1]-40)),Math.max(b[2],...P.map(a=>a[0]+46)),Math.max(b[3],...P.map(a=>a[1]+46))]}
 else if(p){const c=caja(p.entra.eq,0);P=[[(c[0]+c[2])/2,(c[1]+c[3])/2]];if(w.length){const q=w.map(k=>finR(ruta(k),k));b=caja(p.entra.eq,CEL?24:60);b=[Math.min(b[0],...q.map(a=>a[0]-70)),Math.min(b[1],...q.map(a=>a[1]-70)),Math.max(b[2],...q.map(a=>a[0]+70)),Math.max(b[3],...q.map(a=>a[1]+70))]}}
 /* después de enchufar uno, tienen que verse el que sigue y el lugar donde va: así no hay que mover el mapa cada vez */
 if(cam.mia&&!ya&&p?.lleva){const c=caja([CUE[p.lleva[0]].a],0),t=[(c[0]+c[2])/2,(c[1]+c[3])/2];if(P.some(q=>seVe(q,24))&&seVe(t,16))return;
  const q=P.slice().sort((u,v)=>Math.hypot(u[0]-t[0],u[1]-t[1])-Math.hypot(v[0]-t[0],v[1]-t[1]))[0],B=[Math.min(c[0]-12,q[0]-50),Math.min(c[1]-12,q[1]-60),Math.max(c[2]+12,q[0]+50),Math.max(c[3]+12,q[1]+70)];return encuadra(B,Math.max(cam.k,.3),620)}
 if(cam.mia&&!ya){if(!P||P.some(q=>seVe(q,24)))return;const [a,c]=centro(),h=q=>Math.hypot(q[0]*cam.k+cam.x-a,q[1]*cam.k+cam.y-c);return corre(P.sort((u,v)=>h(u)-h(v))[0])}
 if(!b)return mira([]);ult=ms=>encuadra(b,1.5,ms);
 /* si ya se ve todo y de un tamaño parecido, no hace falta moverla */
 const {W,H}=libre();if(!ya&&!via.on&&seVe([b[0],b[1]])&&seVe([b[2],b[3]])&&cam.k>=.72*Math.min(W/(b[2]-b[0]),H/(b[3]-b[1]),1.5))return;ult()}
function arranca(et=ET){if(et instanceof Event)et=null;ET=et;crea();if(document.readyState!=="complete")addEventListener("load",marcas,{once:true});if(modo!=="fal")pestana("fal");if(G.on)para();falla=null;limpia();actual=null;S=nuevoEstado();G.on=true;HE.clear();FI.clear();DICHO.clear();LISTO.clear();EN={};V=TM=null;malM=0;PU.clear();for(const k in CR)delete CR[k];for(const c of CAB){c.h.fill(0);c.q.fill(-1);c.cometa=0}
 cam.mia=false;for(const k in CUE)Object.assign(CUE[k],{p:null,vu:null,mo:null,in:0,w:0,cl:""});for(const l of L){if(ET?.ya.has(l.id)&&!ET.hoy.has(l.id)){for(const i of l.I){EN[id(l,i)]=1;if(i.d){HE.add(i.k);PU.add(i.k);CUE[i.k].in=CUE[i.k].w=1}}LISTO.add(l.id);SEP[l.eq[0]]={v:0};pega(l.eq[0]);continue}l.de?.();SEP[l.eq[0]]={v:lleno1(l)?0:1};pega(l.eq[0])}sinc();OIDO="aire";ajusta();luz(null);marca([]);metas();document.body.classList.add("armando");for(const l of L)for(const e of duenos(l)){const f=!!ET&&!ET.ya.has(l.id);EL[e].classList.toggle("fut",f);$(`.nom[data-n="${e}"]`,capa)?.classList.toggle("fut",f)}$("#nomwifi").classList.toggle("fut",!!ET&&!ET.ya.has("lap"));$("#aire").classList.toggle("fut",!!ET&&!ET.ya.has("pc"));document.body.classList.toggle("etapa",!!ET);VIS=ET?caja(EQ.map(e=>e.id).filter(e=>!L.some(l=>!ET.ya.has(l.id)&&duenos(l).includes(e))),70):null;pintaRet();marcas();ponMenu("ruta",true);hash("cables");presenta(ET&&NIVE.l.pr?0:-1)}
/* ---- antes de conectar, qué es cada equipo nuevo. Uno por vez, con la cámara encima ---- */
let PR=-1;
function presenta(i){const l=NIVE.l.pr||[],q=l[i];PR=q?i:-1;$$(".fpr",capa).forEach(e=>e.remove());document.body.classList.toggle("presen",!!q);toca1();if(!q){mapaM(manda(paso()));marcas();return enfoca(1)}
 const [ids,h,t]=q,c=caja(ids,12);capa.insertAdjacentHTML("beforeend",`<i class="fa si fpr" style="left:${c[0]}px;top:${c[1]}px;width:${c[2]-c[0]}px;height:${c[3]-c[1]}px"></i>`);
 tar.className="arm pre";tar.innerHTML=`<button class="x" data-a="sale" aria-label="Cerrar">${XI}</button><h3>${h}</h3><p>${t}</p><div class="nv"><button class="bot" data-a="pr">${i<l.length-1?"Seguir":"Empezar a conectar"}</button><small>${i+1} de ${l.length}</small></div>`;tar.hidden=false;ult=ms=>encuadra(caja(ids,CEL?46:90),1.5,ms);ult(i?750:1)}
const entero=k=>{const c=CO[k],m=trazo(c.d);c.P=m.P;c.pts=m.pts;if(c.bb0)c.bb=c.bb0;CUE[k].cl="";delete CR[k]},pega=e=>correEq(e,...ofs(e));
function para(){G.on=false;PR=-1;noFan();document.body.classList.remove("presen");$$(".fpr",capa).forEach(e=>e.remove());VIS=null;V=TM=null;document.body.classList.remove("armando","etapa","enprob");$$(".fut",mapa).forEach(e=>e.classList.remove("fut"));tar.className="";tar.hidden=true;for(const e in SEP){SEP[e]={v:0};pega(e)}PARES.forEach(entero);S=nuevoEstado();ajusta();marca([]);marcas();luz(null)}
function toca(e){if(!G.on||PR>=0)return;if(TM)return deja(TM,e);if(DE[e])return abreL(DE[e]);const k=PARES.find(k=>CUE[k].de===e&&cuelga(k));if(k)elegidoM(k)}
/* se vuelve al mapa: lo que se enchufó adentro queda enchufado también acá */
function vuelve(){const l=V.l;V=null;pone("");actual=null;sinc();OIDO="aire";ajusta();luz(null);marca([]);metas();
 for(const i of l.I){const k=i.k;if(!i.d){/* si se sacó la primera punta, el cable vuelve a quedar en su equipo */if(!EN[id(l,i)]&&HE.has(k)){HE.delete(k);PU.delete(k);for(const m of L)for(const j of m.I)if(j.k===k&&j.d){delete EN[id(m,j)];LISTO.delete(m.id)}}continue}
  if(!puesta(k)){PU.delete(k);CUE[k].in=CUE[k].w=0;continue}if(PU.has(k))continue;PU.add(k);CUE[k].p=CUE[k].vu=CUE[k].mo=null;CR[k]={t:performance.now()+450,ms:quieto?1:760}}
 /* con todos los cables puestos el equipo se acerca y encaja en sus fichas; si falta alguno, se queda apartado */
 for(const m of L){const e=m.eq[0],q=SEP[e],v=lleno1(m)?0:1;if(q.v===v)continue;if(v)q.v=1;else SEP[e]={v:1,t:performance.now()+450,ms:quieto?1:760};pega(e)}sinc();metas();const p=paso();
 mapaM(manda(p));marcas();ponMenu("ruta",true);enfoca();hash("cables");sucio=true;toca1();
 if(!p)setTimeout(()=>{if(G.on&&!V)destello(CAB.map(c=>c.id),true)},quieto?60:1200);$("[data-a]:not(.x)",tar)?.focus({preventScroll:true})}
/* ---- agarrar una punta en el mapa ---- */
const SC={},BB=[-300,-300,2200,1700];
const SCH={};
/* la ficha suelta, mirando para donde tiene que entrar (d) o para abajo mientras cuelga */
function fichaM(k,d=[0,1]){const z=k+d;if(z in SC)return SC[z];const q=CUE[k],c=CO[k],h=[q.t,q.a3,c.c[0],q.r,d].join();if(h in SCH)return SC[z]=SCH[h];let o=null;try{o=TRES?selloC(q.t,q.a3||0,c.c[0],CEL?44:64,+(gc(k)/2/q.r).toFixed(3),d):null}catch(e){}if(!o)return SC[z]=null;const l=[o.c];let a=o.c;for(let i=0;i<3;i++){const m=document.createElement("canvas");m.width=Math.max(1,a.width>>1);m.height=Math.max(1,a.height>>1);const x=m.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(a,0,0,m.width,m.height);l.push(m);a=m}return SC[z]=SCH[h]={...o,l}}
function ubica(k){const b=$(`.cue[data-k="${k}"]`,capa),p=CUE[k].p||CUE[k].en;if(b){b.style.left=p[0]+"px";b.style.top=p[1]-CUE[k].r+"px"}}
/* ---- por dónde va cada cable. Hay un solo recorrido por cable y todo se dibuja sobre él: el color, la voz y la ficha ---- */
const base=k=>trazo(CO[k].d).pts;
/* de una lista de puntos, n+1 puntos parejos entre el largo a y el largo b */
function parejo(P,n,a=0,b){const D=[0];for(let i=1;i<P.length;i++)D.push(D[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));b=b??D.at(-1);const R=[];let j=1;for(let i=0;i<=n;i++){const s=a+(b-a)*i/n;while(j<D.length-1&&D[j]<s)j++;const f=(s-D[j-1])/(D[j]-D[j-1]||1);R.push([P[j-1][0]+(P[j][0]-P[j-1][0])*f,P[j-1][1]+(P[j][1]-P[j-1][1])*f])}return R}
/* el tramo recto de cada punta: es lo único que se estira si el equipo está apartado */
const recta=P=>{const u=[P[0][0]-P[3][0],P[0][1]-P[3][1]],l=Math.hypot(...u)||1;let s=0;for(let i=1;i<P.length;i++){const a=[P[i-1][0]-P[i][0],P[i-1][1]-P[i][1]],m=Math.hypot(...a)||1;if((a[0]*u[0]+a[1]*u[1])/m/l<.94)break;s+=m}return Math.max(30,s)};
/* el recorrido tendido, del equipo de donde sale al equipo donde va. Mientras espera, le falta el último tramo */
function ruta(k){const q=CUE[k],c=CO[k],b=FIJO(k)?[...base(k)].reverse():base(k),n=b.length-1;if(!q.rl){q.rl=[recta(b),recta([...b].reverse())];q.cu=q.cola!=null?Math.abs(b[n][0]-q.cola):CORTA[q.a]||0}
 const P=parejo(b,n,0,c.len-q.cu*(1-(q.in||0))),o=ofs(q.de),e=ofs(q.a).map(v=>v*(q.w||0));if(!o[0]&&!o[1]&&!e[0]&&!e[1])return P;
 return P.map((p,i)=>{const s=c.len*i/n,u=1-lim(s/q.rl[0]),v=1-lim((c.len-s)/q.rl[1]);return [p[0]+o[0]*u+e[0]*v,p[1]+o[1]*u+e[1]*v]})}
/* dónde queda el centro de la ficha cuando el cable termina ahí */
const finR=(P,k)=>{const E=P.at(-1),d=dir(k),F=fichaM(k,d),r=CUE[k].r;return F?[E[0]-F.sale[0]*r,E[1]-F.sale[1]*r]:E};
/* la curva de un cable suelto: nace en su equipo, cae por su peso y entra por arriba de la ficha */
function curvaM(k){const q=CUE[k],P=base(k),n=P.length-1,at=i=>P[FIJO(k)?n-i:i],of=ofs(q.de),O=[at(0)[0]+of[0],at(0)[1]+of[1]],u=[0,1].map(j=>at(Math.min(4,n))[j]-at(0)[j]),l=Math.hypot(...u)||1,p=q.p||q.en,F=fichaM(k),sa=F?.sale||[0,-5],E=[p[0]+sa[0]*q.r,p[1]+sa[1]*q.r],d=Math.hypot(E[0]-O[0],E[1]-O[1]),h=lim(d*.42,6,130),y=lim(d*.4,5,110),
  T=[[O[0]+u[0]/l*h,O[1]+u[1]/l*h],[E[0],E[1]-y]],B=[O,...T,E],R=[];for(let i=0;i<=40;i++)R.push(enC(B,i/40));return parejo(R,n)}
const enC=(B,t)=>{const u=1-t;return [0,1].map(j=>u*u*u*B[0][j]+3*u*u*t*B[1][j]+3*u*t*t*B[2][j]+t*t*t*B[3][j])};
function sueltaM(){if(TM){TM=null}$$(".cue.el",capa).forEach(b=>b.classList.remove("el"));mapa.classList.remove("eli");$$(".eq.ce").forEach(e=>e.classList.remove("ce"))}
function elegidoM(k){const ya=TM===k;sueltaM();if(ya)return;TM=k;$(`.cue[data-k="${k}"]`,capa)?.classList.add("el");mapa.classList.add("eli");mapaM(`Tenés el cable ${CUE[k].m}. ${TO} ${paso()?.l?ART[paso().l.id]:"el equipo donde va"}. Tiene un borde blanco.`)}
/* el equipo que está debajo de la punta o del dedo */
function sobre(k,L2){let m=null,d=24;for(const e of EQ){const r=EL[e.id].getBoundingClientRect();for(const [x,y] of L2){const h=Math.hypot(Math.max(r.left-x,0,x-r.right),Math.max(r.top-y,0,y-r.bottom))-(e.id===CUE[k].a?2:0);if(h<d){d=h;m=e.id}}}return m}
function agarraM(b,k){const q=CUE[k];let p=null,movio=false,dedo=false,le=null,cl="",tb=0,viaje=false;
 const pos=e=>{const r=mapa.getBoundingClientRect();return [(e.clientX-r.left-cam.x)/cam.k,(e.clientY-r.top-cam.y)/cam.k]},pts=e=>{const r=mapa.getBoundingClientRect();return [[e.clientX,e.clientY],[q.p[0]*cam.k+cam.x+r.left,(q.p[1]+q.r)*cam.k+cam.y+r.top]]};
 /* con el dedo manda la punta de la ficha, que es lo que se ve; el lugar del dedo también vale si es el equipo correcto */
 const cae=e=>{const [f,t]=pts(e);if(!dedo)return sobre(k,[f,t]);return sobre(k,[f])===q.a?q.a:sobre(k,[t])};
 const sigue=e=>{const a=pos(e);q.p=[a[0]-p[2],a[1]-(dedo?mx([p[3]],[Math.max(p[3]+34/cam.k,q.r+42/cam.k)],p[4]=Math.max(p[4]||0,lim(Math.hypot(e.clientX-p[0],e.clientY-p[1])/44)))[0]:p[3])];ubica(k);sucio=true;const s=cae(e);$$(".eq.ce").forEach(x=>x.classList.toggle("ce",x.dataset.id===s));if(s&&s!==q.de)EL[s].classList.add("ce");cl=[cam.x,cam.y,cam.k].join();return s};
 const borde=t=>{if(!p||!movio)return;const dt=Math.min(40,t-tb||16);tb=t;const r=mapa.getBoundingClientRect(),{W,H}=libre(),[a,c]=centro(),x=le.clientX-r.left,y=le.clientY-r.top,zx=Math.min(120,W*.26),zy=Math.min(120,H*.28),f=(v,m,l,z)=>lim((v-(m+l/2-z))/z,0,1)-lim((m-l/2+z-v)/z,0,1),/* cuenta la ficha, que con el dedo va más arriba, y también el dedo */px=q.p[0]*cam.k+cam.x,py=(q.p[1]+q.r)*cam.k+cam.y,ma=(a,b)=>Math.abs(a)>Math.abs(b)?a:b,/* empieza despacio y se apura cuanto más al borde. Si el cable ya estaba cerca del borde, no se mueve hasta que se lo lleva para ese lado */vel=(u,d)=>{u=Math.sign(u)*d>14||viaje?u*(.2+.8*Math.abs(u)):0;return u};if(Math.hypot(le.clientX-p[0],le.clientY-p[1])>90)viaje=true;
  let dx=vel(ma(f(x,a,W,zx),f(px,a,W,zx)),le.clientX-p[0]),dy=vel(ma(f(y,c,H,zy),f(py,c,H,zy)),le.clientY-p[1]);/* sobre el equipo donde va se frena, apenas se lo ve entero */if((dx||dy)&&cae(le)===q.a){const b=EL[q.a].getBoundingClientRect(),X=b.left-r.left,Y=b.top-r.top;dx=dx>0&&X+b.width>a+W/2-8||dx<0&&X<a-W/2+8?dx*.5:0;dy=dy>0&&Y+b.height>c+H/2-8||dy<0&&Y<c-H/2+8?dy*.5:0}if(dx||dy){/* no se pasa del final del mapa */const v=.95*dt,X=cam.x-dx*v,Y=cam.y-dy*v;if(dx>0?1490*cam.k+X>a:10*cam.k+X<a)cam.x=X;if(dy>0?1030*cam.k+Y>c:-14*cam.k+Y<c)cam.y=Y;cam.mia=true;cam.todo=false;pinta()}
  if([cam.x,cam.y,cam.k].join()!==cl)sigue(le);requestAnimationFrame(borde)};
 b.addEventListener("pointerdown",e=>{if(e.button>0)return;e.stopPropagation();e.preventDefault();noFan();via.on=false;dedo=e.pointerType!=="mouse";const a=pos(e),c=q.p||q.en;p=[e.clientX,e.clientY,a[0]-c[0],a[1]-c[1]];movio=false;q.vu=null;b.setPointerCapture(e.pointerId)});
 b.addEventListener("pointermove",e=>{if(!p)return;if(!movio&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<6)return;if(!movio){movio=true;sueltaM();b.classList.add("mano");q.mano=true;tb=0;viaje=false;le=e;requestAnimationFrame(borde)}le=e;sigue(e)});
 const fin=e=>{if(!p)return;p=null;b.classList.remove("mano");q.mano=false;if(!movio){if(e.type==="pointerup")elegidoM(k);return}const s=e.type==="pointerup"&&cae(e);sueltaM();if(s&&s!==q.de)deja(k,s);else casaM(k)};
 b.addEventListener("pointerup",fin);b.addEventListener("pointercancel",fin);b.addEventListener("click",e=>{e.stopPropagation();if(!e.detail)elegidoM(k)})}
/* si al soltarlo quedó afuera el lugar donde va, el mapa vuelve a mostrar las dos cosas */
const casaM=k=>{setTimeout(()=>{if(!G.on||V||apre||TM||!cuelga(k))return;const c=caja([CUE[k].a],0);if(!seVe([(c[0]+c[2])/2,(c[1]+c[3])/2],10)||!seVe(CUE[k].en,16))enfoca(1)},450);const q=CUE[k];if(q.p)q.vu={p:q.p,t:performance.now()};sucio=true};
function deja(k,e){const q=CUE[k];sueltaM();if(e===q.de)return casaM(k);
 if(e!==q.a){const r=mapa.getBoundingClientRect(),b=EL[e].getBoundingClientRect(),i=document.createElement("i");i.className="czm";i.innerHTML=XI;i.style.cssText=`left:${b.left+b.width/2-r.left}px;top:${b.top+b.height/2-r.top}px`;mapa.append(i);setTimeout(()=>i.remove(),900);navigator.vibrate?.([30,40,30]);const t=POR(k,e);if(!DICHO.has(t)){DICHO.add(t);mapaM(t,"mal")}else mapaM(dichoM);setTimeout(()=>casaM(k),200);if(++malM>=4){malM=0;ayudaM(k)}return}
 malM=0;q.mo={t:performance.now(),A:curvaM(k),g:0};q.p=q.vu=null;q.in=q.w=0;HE.add(k);metas();chasquido(1);setTimeout(()=>{if(G.on)titila(e)},quieto?0:420);
 const p=paso();{const o=p?.lleva?.filter(j=>j[0]===k[0]).length;mapaM(o&&/^[vo]/.test(k)?o>1?`Muy bien. Hacé lo mismo con los otros ${o}.`:"Muy bien. Falta uno solo.":manda(p),"bien");dichoM=manda(p)}toca1();marcas();if(cam.mia||!p?.lleva||!p.lleva.some(j=>CUE[j].a===q.a&&j[0]===k[0]))enfoca()}
/* ---- la mano que muestra el movimiento ----
   Aparece sola la primera vez de cada cosa y vuelve si la persona se queda quieta. Se va apenas toca */
let fanM=null;const noFan=()=>{fanM?.remove();fanM=null};
const TR=(p,s)=>`translate(${p[0]}px,${p[1]}px) scale(${s})`;
/* aprieta en A, lleva hasta B y suelta. Sin B, es un toque */
function mano(f,A,B){const o=B?[[A,1.2,0,0],[A,1.2,1,.14],[A,.88,1,.24],[B,.88,1,.74],[B,1.2,1,.84],[B,1.2,0,1]]:[[[A[0]+26,A[1]+30],1.1,0,0],[A,1.1,1,.3],[A,.85,1,.44],[A,1.1,1,.58],[A,1.1,1,.82],[A,1.1,0,1]],T={duration:B?2700:1900,iterations:1/0,easing:"linear"};
 try{f.animate(o.map(([,,,h],i)=>({opacity:h>=(B?.24:.44)&&h<=(B?.74:.5)?1:0,offset:h,easing:"ease-out"})),{...T,pseudoElement:"::before"})}catch(e){}
 return f.animate(o.map(([p,s,op,h])=>({transform:TR(p,s),opacity:op,offset:h,easing:"ease-in-out"})),T)}
function manoM(A,B){noFan();const f=fanM=document.createElement("div");f.className="fanm";f.innerHTML=MANO;mapa.append(f);mano(f,A,B)}
let tQ=0,apre=false;const VISTO=new Set,toca1=()=>{tQ=performance.now();noFan()};
addEventListener("keydown",()=>document.body.classList.remove("raton"),true);
addEventListener("pointerdown",()=>{document.body.classList.add("raton");apre=true;toca1();if(V)sinFan()},true);for(const n of["pointerup","pointercancel"])addEventListener(n,()=>{apre=false;tQ=performance.now()},true);
addEventListener("wheel",()=>{if(!V)toca1()},{passive:true,capture:true});
setInterval(()=>{if(!G.on||apre||fanM||document.hidden||document.documentElement.classList.contains("enapr")||document.querySelector("#acostar"))return;const h=performance.now()-tQ,p=paso();
 if(V){const f=$(".fan",V.r);if(!f||!f.hidden)return;const o=V.it.find(q=>q.m),fin=!$("[data-b=ok]",V.r).hidden,q=fin?"ok":V.o?"el":o?"ag"+V.l.id:"su"+V.l.id;if(h<(VISTO.has(q)?4500:1100))return;VISTO.add(q);tQ=performance.now();return ayuda()}
 if(via.on||PR>=0||!p)return;const q=TM?"tm":p.lleva?"l"+p.lleva[0].replace(/\d/,""):"e"+p.entra.id;if(h<(VISTO.has(q)?4500:900))return;
 if(TM||p.entra){const e=EL[TM?CUE[TM].a:p.entra.eq[p.entra.eq.length>>1]].getBoundingClientRect(),r=mapa.getBoundingClientRect(),x=e.left+e.width/2-r.left,y=e.top+e.height*.55-r.top,b=tar.getBoundingClientRect();if(x<10||y<10||x>r.width-10||y>r.height-10||x>b.left-r.left&&x<b.right-r.left&&y>b.top-r.top&&y<b.bottom-r.top)return;VISTO.add(q);return manoM([x,y])}
 const k=p.lleva[0],c=caja([CUE[k].a],0);if(seVe(CUE[k].en,16)&&seVe([(c[0]+c[2])/2,(c[1]+c[3])/2],10)){VISTO.add(q);ayudaM(k,1)}},250);
function ayudaM(k,ya){k=k||paso()?.lleva?.[0];if(!k)return;noFan();const q=CUE[k],zc=caja([q.a],0);if(!ya&&!(seVe(q.p||q.en,20)&&seVe([(zc[0]+zc[2])/2,(zc[1]+zc[3])/2],20))){enfoca(1);setTimeout(()=>{if(G.on&&!V)ayudaM(k,1)},quieto?60:1100);return}const b=EL[q.a],r=mapa.getBoundingClientRect(),d=b.getBoundingClientRect(),a=q.p||q.en,A=[a[0]*cam.k+cam.x,a[1]*cam.k+cam.y],B=[d.left+d.width/2-r.left,d.top+d.height/2-r.top],_=manoM(A,B)}
/* cada cuadro: los que cuelgan, los que se acomodan frente a su equipo y los que se están enchufando */
const pone1=(k,P)=>{const c=CO[k];q1(k).fin=P.at(-1);c.pts=FIJO(k)?P.reverse():P;c.P=curva(c.pts);c.bb=BB},q1=k=>CUE[k],seno=u=>.5-.5*Math.cos(Math.PI*u);
/* el cable que se está moviendo: se dibuja aparte, así el resto del mapa no hay que rehacerlo */
const viva=k=>{const q=CUE[k];return !!q&&!!(q.mano||q.vu||q.mo||q.os||CR[k])};
function crece(t){if(!G.on)return "";let r="",mov=false;
 for(const e in SEP){const q=SEP[e];if(q.t){const u=lim((t-q.t)/q.ms);q.v=1-seno(u);if(u>=1){SEP[e]={v:0};setTimeout(()=>{if(G.on&&!V){marcas();chasquido(1)}})}pega(e);mov=true}r+=SEP[e].v}if(mov)acomoda1();
 for(const k of PARES){const c=CO[k],q=CUE[k];c.bb0=c.bb0||c.bb;
  if(CR[k]){const u=lim((t-CR[k].t)/CR[k].ms),e=q.a,solo=!lleno1(DE[e]);q.in=seno(u);if(solo)q.w=q.in;if(u>=1){q.in=q.w=1;delete CR[k];q.cl="";titila(e)}}
  else if(!cuelga(k)&&!espera(k)&&!puesta(k))continue;
  if(q.vu){const u=lim((t-q.vu.t)/300),f=suave(u);q.p=[0,1].map(j=>q.vu.p[j]+(q.en[j]-q.vu.p[j])*f);if(u>=1){q.p=q.vu=null;q.os=t}ubica(k)}
  /* al soltarla, la punta se balancea un poco y se queda quieta */
  let os=0;if(q.os){const h=t-q.os;os=h>900||quieto?0:Math.sin(h/75)*5*Math.exp(-h/240);if(h>900)q.os=0}
  if(q.mo){const u=lim((t-q.mo.t)/(quieto?1:520));q.mo.g=seno(u);if(u>=1)q.mo=null}
  const cl=[q.p,q.in,q.w,q.mo?.g,os,ofs(q.de),ofs(q.a),HE.has(k)].join();r+=k+(viva(k)?"~"+(q.in<.8):cl);if(cl===q.cl)continue;q.cl=cl;sucio=true;
  if(cuelga(k)){if(os){const p=q.p;q.p=[q.en[0]+os,q.en[1]];pone1(k,curvaM(k));q.p=p;q.osx=os}else{q.osx=0;pone1(k,curvaM(k))}continue}
  if(puesta(k)&&q.in>=1&&![...ofs(q.de),...ofs(q.a)].some(Boolean)){const y=q.cl;entero(k);q.cl=y;q.fin=(FIJO(k)?c.pts[0]:c.pts.at(-1));continue}
  const P=ruta(k);if(q.mo){const g=q.mo.g;pone1(k,P.map((p,i)=>[0,1].map(j=>q.mo.A[i][j]+(p[j]-q.mo.A[i][j])*g)))}else pone1(k,P)}
 return r}
/* una ficha suelta: termina donde termina su cable */
function suelta1(x,D,k){const q=CUE[k],d=HE.has(k)?dir(k):[0,1],mo=q.mo,o=fichaM(k,mo?[0,1]:d),r=q.r,E=q.fin;if(!E)return;x.globalAlpha=1;
 if(!o){x.fillStyle="#1a1d27";x.strokeStyle=CO[k].c[0];x.lineWidth=2;x.beginPath();x.roundRect(E[0]-r*.8,E[1]-r*.5,r*1.6,r*6,r*.5);x.fill();x.stroke();return}
 const w=o.an*r;let m=0;while(m<o.l.length-1&&o.l[m+1].width>=w*D*cam.k)m++;x.imageSmoothingQuality="high";x.save();x.translate(...E);if(mo)x.rotate(Math.atan2(-d[0],d[1])*mo.g);
 /* lo que ya entró en el equipo no se ve */
 const l=LUGF[PLUG.findIndex(p=>p[0]===k&&p[1]===q.a)];if(l&&CR[k]){const h=l.Y-E[1];x.beginPath();if(d[1]>0)x.rect(-60,-90,120,90+h);else x.rect(-60,h,120,200);x.clip();x.globalAlpha=1-lim((q.in-.8)/.2)}
 x.drawImage(o.l[m],(-o.sale[0]-o.iz)*r,(-o.sale[1]-o.arr)*r,w,o.alto*r);x.restore();
 /* unos puntitos llevan de la punta al lugar donde entra */
 if(HE.has(k)&&!mo&&!CR[k]){const T=[E[0]+(o.tip[0]-o.sale[0])*r,E[1]+(o.tip[1]-o.sale[1])*r],e=EQM[q.a],Z=l?[l.X,l.Y]:[d[0]>0?e.x+(q.a==="pc"?8:12):e.x+e.w-4,T[1]],L1=Math.hypot(Z[0]-T[0],Z[1]-T[1]),n=Math.max(2,Math.round(L1/8));x.fillStyle="#fff";for(let i=1;i<n;i++){const f=i/n,u=(performance.now()/900-f)%1;x.globalAlpha=quieto?.7:.35+.6*Math.pow(.5+.5*Math.cos(u*6.283),3);x.beginPath();x.arc(T[0]+(Z[0]-T[0])*f,T[1]+(Z[1]-T[1])*f,1.7,0,7);x.fill()}
  if(l){x.globalAlpha=.9;x.strokeStyle="#fff";x.lineWidth=1.6;x.beginPath();x.arc(l.X,l.Y,r*1.05,0,7);x.stroke()}if(!quieto&&!CEL)sucio=true}
 x.globalAlpha=1}
const alLado=k=>/^(usb|az\d|as)$/.test(k);
/* las que entran en una computadora pasan por detrás de ella */
function detras(x,D){if(G.on)for(const k of PARES)if(alLado(k)&&(CR[k]||espera(k)))suelta1(x,D,k)}
function cuelgan(x,D){if(!G.on)return;for(const k of PARES.filter(k=>cuelga(k)||!alLado(k)&&(CR[k]||espera(k))).sort((a,b)=>!!CUE[a].mano-!!CUE[b].mano))suelta1(x,D,k)}
/* las fichas del mapa: cuánto le falta a cada una para entrar (0 puesta, null no está). Buscando la falla, la de un cable suelto también se ve afuera */
function ficha(k,eq){if(!G.on)return modo==="fal"&&falla&&S.sin[k]&&!/^m[\dp]/.test(eq)?2.6:0;const l=L.find(l=>l.I.some(i=>i.k===k)&&l.eq.includes(eq)),i=l?.I.find(i=>i.k===k);if(!i||!EN[id(l,i)])return null;return i.d&&CUE[k].in<.8?null:0}
const pasa=k=>!G.on||!S.sin[k]&&!CR[k]&&(!ANTES[k]||ANTES[k].some(pasa));
/* con el dedo se atiende al levantarlo: después de arrastrar, el celular puede no mandar el click */
let tClic=-1e4,abajoM=null;
/* y si lo manda después de que el cartel cambió, caería en el equipo que quedó debajo */
addEventListener("click",e=>{if(performance.now()-tClic<450&&!tar.contains(e.target)){e.stopPropagation();e.preventDefault()}},true);
const clic=e=>{if(!G.on||performance.now()-tClic<500)return;const a=e.target.closest("[data-a]")?.dataset.a;if(a==="va")abreL(paso().entra);else if(a==="ay")ayudaM();else if(a==="pr")presenta(PR+1);else if(a==="sale")NIVE.sale();else if(a==="sig")NIVE.sigueN()};

/* ============ UN EQUIPO DE CERCA, CON SUS CABLES EN LA MANO ============ */
const MANO=`<svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg>`;
const FORMA={plug:"redondo y grande",jack:"redondo y chico, de 3,5 mm",xlrm:"de tres patas",xlrh:"de tres patas",usb:"USB-C"},LARGO={plug:[7.6,4.4],jack:[8.7,5],xlrm:[4.9,1.8],xlrh:[4.9,1.4],usb:[4.6,1.5]};
const mx=(u,v,h)=>u.map((a,i)=>a+(v[i]-a)*h);
function suelto(s){const l=s.v.lado,p=s.t==="plug"||s.t==="jack";return p?{eje:[.24,.8*l,-.4],giro:.55}:{eje:[.24,.72*l,-.5],giro:.2}}
function abreL(l){const v={l,o:null,it:[],listoC:false};
 pone(`<div class="armv" data-l="${l.id}"><div class="es2"><div class="sce" style="--r:${l.W/l.H};aspect-ratio:${l.W}/${l.H}">${l.P.map((p,i)=>`<div class="foto ${p.c||""}" data-p="${i}" style="left:${p.x/l.W*100}%;top:${p.y/l.H*100}%;width:${p.w/l.W*100}%"><img src="${IM(p.im)}" alt="" draggable="false">${p.t||""}</div>`).join("")}</div><div class="cap3" aria-hidden="true"></div><div class="fan" aria-hidden="true" hidden>${MANO}</div></div>
 <div class="car"><p class="tx" aria-live="polite"></p>${l.niv?barras([["Cuánto suena"]]):""}<div class="nv"><button class="bot g" data-b="ay">Ayuda</button><button class="bot" data-b="ok" hidden>Volver al mapa</button></div></div></div>`);
 V=v;sueltaM();actual=null;sinc();LUGAR=DONDE[l.sale]??null;OIDO=l.oye??"aire";VIVO.fijo=l.fijo??null;MANDOS=[];ELEG=ALEL=null;ZK=1;ponMenu("lleno",true);nomMenu(l.n);
 $("#prb").innerHTML=`<i></i>Conectando<span> · ${l.n}</span>`;pan.classList.remove("busca");pan.classList.add("fijo");$("#qes").hidden=true;
 const r=$(".armv",pan),sc=v.sc=$(".sce",r),caja=v.caja=$(".es2",r);v.r=r;l.P.forEach((p,i)=>p.arma?.($(`[data-p="${i}"]`,sc)));
 v.aire=()=>{const m=med(v);for(const o of v.it){if(o.h)continue;const n=o.y0-o.d*Math.min(Math.max(0,o.d>0?m.oy:m.h-m.oy-l.H*m.e),34)/m.e;if(Math.abs(n-o.hy)>.5){if(!o.mano&&o.m)o.y=n;o.hy=n}}};
 if(l.niv)mueve(r,[["",l.niv]]);else $(".barras",r)?.remove();
 /* los agujeros */
 l.S.forEach(s=>{const b=s.b=document.createElement("button");b.className="zo";b.style.cssText=`left:${(s.x+(s.ge||0)/2)/l.W*100}%;top:${s.y/l.H*100}%;width:${(s.r*2.9+(s.ge||0))/l.W*100}%;${s.ge?"height:"+s.r*2.9/l.H*100+"%;aspect-ratio:auto":""}`;b.setAttribute("aria-label","Conector "+FORMA[s.t]);{/* se atiende al levantar el dedo: después de arrastrar, el celular puede no mandar el click */const va=()=>{if(v.o)prueba(v.o,s)};b.onpointerup=va;b.onclick=e=>{if(!e.detail)va()}}sc.append(b)});
 /* los cables sueltos: cada uno cuelga en su lugar, mezclados */
 const HAYI=l.I.filter(i=>!i.d||HE.has(i.k)),arr=HAYI.filter(i=>!i.h),pos=arr.map((_,j)=>j).sort(()=>Math.random()-.5);if(arr.length>2&&pos.every((p,j)=>p===j))pos.reverse();
 const lado=i=>l.S.find(s=>(s.id||s.k)===(i.id||i.k));
 /* los que cuelgan de arriba se reparten el ancho; los que vienen de abajo, también */
 const fila=[1,-1].map(d=>arr.filter(i=>lado(i).v.lado===d)),x0=0;
 v.it=HAYI.map((i,j)=>{const s=lado(i),d=s.v.lado,f=fila[d>0?0:1],or=f.map((_,q)=>q).sort((a,b)=>pos[arr.indexOf(f[a])]-pos[arr.indexOf(f[b])]),q=or.indexOf(f.indexOf(i)),X=i.h?i.h[0]:x0+(l.W-x0)*(q+.5)/f.length-s.r*.3-(s.ge||0)/2,Y=i.h?i.h[1]:d>0?(s.t==="plug"?235-s.r*6.2:s.t==="jack"?235-s.r*6.6:s.t==="usb"?235-s.r*2.4-14:235-s.r*3.7-30):l.H-(l.id==="placa"?100:115);
  const o={...i,d1:i.d,s,d,hx:X,hy:Y,y0:Y,x:X,y:Y,su:suelto(s),m:EN[id(l,i)]?0:1,T:1e4,fz:j*1.7,g0:1,niv:0,col:CO[i.k].c[0]};o.gi=o.sa=o.m;
  const b=o.b=document.createElement("button");b.className="pu";b.dataset.k=i.id||i.k;const vz=/^[vo]\d/.test(i.k)?TV[+i.k[1]]:/^n/.test(i.k)?TV[5]:i.k==="az1"?TV[6]:null;o.et=document.createElement("b");o.et.className="etq";o.et.innerHTML=(vz?`<i style="--t:${vz}"></i>`:"")+i.n;caja.append(b,o.et);agarra(o);return o});
 dibujo(v);v.dicho="";estado(true);ajusta();$("[data-b=ay]",r).onclick=ayuda;$("[data-b=ok]",r).onclick=vuelve;
 toca1();
 $("#ocu").focus({preventScroll:true})}
/* lugar de la escena en la pantalla */
const med=v=>{const a=v.sc.getBoundingClientRect(),b=v.caja.getBoundingClientRect();return {e:a.width/v.l.W,ox:a.left-b.left,oy:a.top-b.top,w:b.width,h:b.height,b}};
function agarra(o){const b=o.b;let p=null,movio=false;const v=V;
 b.addEventListener("pointerdown",e=>{if(e.button>0)return;v.toco=true;sinFan();const m=med(v);p=[e.clientX,e.clientY];movio=false;b.setPointerCapture(e.pointerId);if(o.m){v.o&&v.o!==o&&elige3(null);const x=(e.clientX-m.b.left-m.ox)/m.e,y=(e.clientY-m.b.top-m.oy)/m.e;p[2]=x-o.x;p[3]=y-o.y;o.ant=null}e.preventDefault();b.focus({preventScroll:true})});
 b.addEventListener("pointermove",e=>{if(!p||!o.m)return;if(!movio&&Math.hypot(e.clientX-p[0],e.clientY-p[1])<6)return;if(!movio){movio=true;o.mano=true;elige3(o)}const m=med(v),ded=e.pointerType!=="mouse",ar=ded?mx([p[3]],[Math.max(p[3]+34/m.e,(o.d>0?60:78)/m.e)],p[4]=Math.max(p[4]||0,lim(Math.hypot(e.clientX-p[0],e.clientY-p[1])/44)))[0]:p[3];o.ded=ded;o.x=(e.clientX-m.b.left-m.ox)/m.e-p[2];o.y=(e.clientY-m.b.top-m.oy)/m.e-ar;o.mo=[o.x+p[2],o.y+ar];const c=cercaS(o);v.l.S.forEach(s=>s.b.classList.toggle("ce",s===c?.s&&!c.no))});
 const fin=e=>{if(!p)return;p=null;if(!movio){if(e.type==="pointerup")toque();return}movio=false;o.mano=false;v.l.S.forEach(s=>s.b.classList.remove("ce"));const c=e.type==="pointerup"&&cercaS(o);elige3(null);if(c&&c.s)prueba(o,c.s);else if(c&&c.no)erra(o,c.no,c.x,c.y);else casa(o)};
 b.addEventListener("pointerup",fin);b.addEventListener("pointercancel",fin);
 /* un toque lo deja elegido, y con otro toque en el conector entra. Si ya estaba enchufado, sale */
 const toque=()=>{v.toco=true;sinFan();if(!o.m){if(v.o){const q=v.o;elige3(null);casa(q);return di("Ahí ya hay un cable. Si querés sacarlo, tocalo de nuevo.")}return saca(o)}elige3(v.o===o?null:o);if(v.o)di(`${DICE[v.l.id](o.k)} ${TO} ese lugar.`);else casa(o)};b.addEventListener("click",e=>{if(!e.detail)toque()})}
function elige3(o){const v=V;queda(o);if(v.o&&v.o!==o)v.o.b.classList.remove("el");v.o=o;v.r.classList.toggle("eli",!!o);if(o)o.b.classList.add("el");else v.it.forEach(i=>i.b.classList.remove("el"))}
/* el lugar donde va el cable de ahora queda marcado, y el cable también */
function queda(o){const v=V;if(!v.it.length)return;o=o||v.it.find(q=>q.m);v.it.forEach(q=>q.b.classList.toggle("aho",q===o));v.l.S.forEach(s=>s.b?.classList.toggle("aho",!!o&&s===o.s))}
const casa=o=>{o.ant=[o.x,o.y,0]};
/* el conector más cercano a la punta del cable */
/* con el dedo cuenta la ficha, que queda más arriba; el lugar del dedo también vale si es el conector correcto */
function cercaS(o){const q=o.mo;if(!q||!o.ded)return cerca0(o);o.mo=null;const c=cerca0(o),x=o.x,y=o.y;if(c?.s!==o.s){[o.x,o.y]=q;const f=cerca0(o);[o.x,o.y]=[x,y];o.mo=q;if(f?.s===o.s&&!f.no)return f}o.mo=q;return c}
function cerca0(o){const m=med(V),lim2=Math.max(38/m.e,o.s.r*1.9),pt=[o.x,o.y+o.d*o.s.r*1.2];let r=null,d=lim2;const ve=(x,y,q)=>{const h=Math.min(Math.hypot(o.x-x,o.y-y),Math.hypot(pt[0]-x,pt[1]-y),o.mo?Math.hypot(o.mo[0]-x,o.mo[1]-y)+4:1e9);if(h<d){d=h;r=q}};for(const s of V.l.S){ve(s.x,s.y,{s});if(s.ge)ve(s.x+s.ge,s.y,{s})}for(const [x,y,t,no,da] of V.l.O||[])ve(x,y,da?{s:V.l.S.find(s=>s.t===t)}:{no:t===o.s.t?no:FORMO(o.s.t,t),x,y});return r}
const FORMO=(a,b)=>a.slice(0,3)==="xlr"&&b.slice(0,3)==="xlr"?"Ahí no entra: ese lado es una salida, y este cable trae sonido.":`Ahí no entra. Ese conector es ${FORMA[b]} y este cable es ${FORMA[a]}.`;
function prueba(o,s){const v=V,q=v.it.find(i=>i.s===s);elige3(null);if(s===o.s||s.k===o.k&&s.t===o.s.t){return mete(o)}if(q&&!q.m)return erra(o,"Ahí ya hay un cable.",s.x,s.y);erra(o,s.t!==o.s.t?FORMO(o.s.t,s.t):v.l.no(o,s),s.x,s.y)}
/* el motivo se dice la primera vez; después queda solo la cruz */
function erra(o,t,x,y){const v=V,i=document.createElement("i");i.className="cz";i.innerHTML=XI;const m=med(v);i.style.cssText=`left:${m.ox+x*m.e}px;top:${m.oy+y*m.e}px`;v.caja.append(i);setTimeout(()=>i.remove(),900);navigator.vibrate?.([30,40,30]);v.er=(v.er||0)+1;if(!DICHO.has(t)){DICHO.add(t);di(t,"mal")}setTimeout(()=>casa(o),220);if(v.er===10)ayuda()}
function mete(o){const v=V;o.ant=null;o.b.classList.remove("el");o.px=[o.x,o.y];o.m=0;o.T=0;o.g0=o.gi;o.hizo=false;EN[id(v.l,o)]=1;if(quieto)o.T=1e4;setTimeout(()=>{if(G.on){sinc();cambia()}if(V===v)estado()},quieto?0:ENCAJA)}
function saca(o){const v=V;o.px=[o.hx,o.hy];o.x=o.hx;o.y=o.hy;o.m=1;o.T=0;o.g0=1;o.hizo=false;delete EN[id(v.l,o)];LISTO.delete(v.l.id);if(quieto)o.T=1e4;sinc();cambia();estado();di("Lo sacaste. Volvé a enchufarlo cuando quieras.")}
/* si se fue en otro orden, puede que todavía no llegue sonido */
/* si el sonido ya tiene por dónde llegar, aunque el cable todavía se esté acomodando en el mapa */
const une=k=>(!PARES.includes(k)||llena(k))&&(!ANTES[k]||ANTES[k].some(une));
const cierre=l=>{const k={mixer:V5n,son:["n1"],placa:["mix","n2"],pc:["usb"],amp:["ida"],lap:["as"]}[l.id];return k&&!k.some(une)?"Este equipo quedó listo. Todavía no le llega sonido, porque falta conectar otros.":l.id==="placa"&&llena("usb")?"La Focusrite ya recibe las voces y las manda a la PC.":l.ya};
const di=(t,c="")=>{const p=$(".tx",V.r);if(V.dicho===t+c)return;V.dicho=t+c;p.className="tx "+c;p.innerHTML=t;if(!quieto)p.animate([{opacity:0},{opacity:1}],{duration:220})};
/* qué toca ahora: enchufar, subir o volver al mapa */
function estado(ini){const v=V,l=v.l,f=v.it.filter(o=>o.m).length,U=l.U||[],b=U.find(u=>u.v()<u.a),a=U.find(u=>u.v()>u.b),pr=v.it.find(o=>o.m),falta=l.I.filter(i=>i.d&&!HE.has(i.k)),fin=!f&&!b&&!a&&!falta.length,nada=!f&&falta.length>0,ok=$("[data-b=ok]",v.r);FI.add(l.id);v.r.classList.toggle("sube",!f);queda();if(!ini)toca1();
 if(fin)LISTO.add(l.id);else LISTO.delete(l.id);ok.hidden=!fin&&!nada;$("[data-b=ay]",v.r).hidden=fin||nada;$$(".ctl",v.sc).forEach(c=>{const u=U.find(q=>q.n===c.getAttribute("aria-label"));if(u)c.classList.toggle("baja",!f&&!nada&&u===b)});
 if(fin){if(v.fin)return;v.fin=true;chasquido(0);return di(`${cierre(l)} ${TO} “Volver al mapa” para seguir.`,"bien")}
 /* no hay más para enchufar acá: lo que falta está colgando en el mapa */
 if(nada){v.fin=false;return di(v.it.length?`Por ahora es todo. ${falta.length>1?"Faltan otros cables, que se traen":"Falta otro cable, que se trae"} desde el mapa.`:"Todavía no trajiste ningún cable hasta acá. Volvé al mapa y traelo.")}
 v.fin=false;if(a)return di(a.n+": está muy fuerte. Bajalo un poco.","mal");
 if(f){const t=DICE[l.id](pr.k)+comoAg();if(ini||v.dicho==="")return di(t);yaAg=true;return di("Bien. "+DICE[l.id](pr.k))}yaAg=true;
 const n=U.filter(u=>u.v()<u.a).length;if(!v.subio||n===U.length){v.subio=true;const c=l.id==="placa"||l.id==="amp"?"la perilla que brilla":"la palanca que brilla",t=yaSu?"":` ${AG} ${c} y, ${SIN}, llevala hacia arriba.`;yaSu=true;return di(l.su+t)}di(`Bien. Ahora subí ${/^Gan/.test(b.n)?"la":"el"} ${b.n[0].toLowerCase()+b.n.slice(1)}.`)}
/* ---- la ayuda: una mano muestra el movimiento ---- */
let fAn=null;const sinFan=()=>{const f=V&&$(".fan",V.r);if(f){f.getAnimations({subtree:true}).forEach(a=>a.cancel());f.hidden=true}fAn=null;V?.r.querySelectorAll(".zo.ay").forEach(z=>z.classList.remove("ay"))};
function lleva(a,b){const f=$(".fan",V.r);sinFan();f.hidden=false;fAn=mano(f,a,b)}
function fantasma(){const o=V.it.find(q=>q.m);if(!o)return;const m=med(V),p=(x,y)=>[m.ox+x*m.e,m.oy+y*m.e];lleva(p(o.x,o.y-o.d*o.s.r*1.5),p(o.s.x,o.s.y));o.s.b.classList.add("ay")}
function ayuda(){const v=V,o=v.it.find(q=>q.m),k=$("[data-b=ok]",v.r),m=med(v);if(v.o)return lleva([m.ox+v.o.s.x*m.e,m.oy+v.o.s.y*m.e]);if(!k.hidden){const r=k.getBoundingClientRect(),x=r.x-m.b.x+r.width/2,y=r.y-m.b.y+r.height/2;if(x<0||y<0||x>m.w||y>m.h)return k.classList.add("late");return lleva([x,y])}if(o){fantasma();return}const u=(v.l.U||[]).find(q=>q.v()<q.a||q.v()>q.b);if(!u)return;const c=$$(".ctl",v.sc).find(e=>e.getAttribute("aria-label")===u.n),r=c.getBoundingClientRect(),b=v.caja.getBoundingClientRect(),x=r.x-b.x+r.width/2,y=r.y-b.y+r.height/2,s=u.v()<u.a?-1:1;lleva([x,y],[x,y+s*Math.max(40,c.classList.contains("fad")?c.parentNode.clientHeight*.18:50)])}
/* ---- el dibujo de los cables ---- */
function dibujo(v){const d=gl3(),l=v.l;let cv=null;if(d){cv=C3G.cv;$(".cap3",v.r).append(cv);cv.style.cssText="position:absolute;left:0;top:0;width:100%;height:100%";const tope=lim(devicePixelRatio||1,1.5,2);if(!D3||D3>tope)D3=tope}else v.r.classList.add("sin3");
 let ant="",viejo=0,M=null,tM=0,lento=0,tC=0;
 /* medir la página es caro: alcanza con hacerlo cuando cambia de tamaño y cada tanto */
 const ro=new ResizeObserver(()=>{M=null});ro.observe(v.sc);ro.observe(v.caja);
 cada.push((t,dt)=>{if(V!==v)return ro.disconnect();if(!M||t-tM>300){M=med(v);tM=t;v.aire()}const m=M;if(!m.w){M=null;return}
  /* si el celular no llega, las fichas se dibujan con menos puntos */if(CEL&&MUEVE3){const d=t-tC;if(d<200)lento=Math.max(0,lento+(d>24?1:-1));if(lento>24&&D3>1.25){lento=0;D3=Math.max(1.25,D3-.35)}}tC=t;let mueve=false,nac=null;dt=Math.min(dt,50);
  const P=v.it.map(o=>{const s=o.s;
   if(o.ant){o.ant[2]+=dt/260;const u=suave(lim(o.ant[2]));o.x=o.ant[0]+(o.hx-o.ant[0])*u;o.y=o.ant[1]+(o.hy-o.ant[1])*u;mueve=true;if(u>=1)o.ant=null}
   let q={sa:o.m,gi:o.m,tu:0,la:0,br:0};
   if(o.T<9e3){const T0=o.T;o.T+=dt;q=gesto(o.m,o.T);mueve=true;if(o.m?T0<ZAFA&&o.T>=ZAFA:T0<ENCAJA&&o.T>=ENCAJA)nac=o;if(q.fin)o.T=1e4}
   if(o.mano||v.o===o)mueve=true;const gi=q.gi,h=lim(gi),[px,py]=o.T<9e3||!o.m?o.px||[o.hx,o.hy]:[o.x,o.y];o.gi=gi;
   const X=(s.x+(px-s.x)*h)*m.e+m.ox,Y=(s.y+(py-s.y)*h)*m.e+m.oy,r=s.r*m.e,w=t/1000+o.fz,bal=quieto||o.mano?0:Math.max(0,gi),nar={plug:4.5,jack:4.3,xlrm:2.4,xlrh:2,usb:1.9}[s.t]*q.sa;
   const eje=mx(s.v.eje,o.su.eje,gi),cor=mx(s.v.eje.map(a=>a*nar),[0,0,4.6],gi);eje[0]+=Math.sin(w*.9)*.09*bal;eje[1]+=Math.cos(w*.7)*.04*bal;cor[1]+=Math.sin(w*1.3)*.13*bal;cor[0]+=Math.cos(w*.8)*.06*bal;
   const c=CO[o.k],en=!!o.d1,st=en?c.len:0,vl=o.m||S.sin[o.k]?0:Math.min(1,enCable(c,t,st)),qv=vl?deCable(c,t,st):-1,n=qv>=0?.92:vl>=.05?Math.min(.92,.25+vl):0;o.niv+=(n-o.niv)*(1-Math.exp(-dt/70));if(n)o.cl=luzDe(c,qv);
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
return Object.defineProperties(G,Object.getOwnPropertyDescriptors({viva,oculta:e=>G.on&&!!ET&&(e==="aire"?!ET.ya.has("pc"):L.some(l=>!ET.ya.has(l.id)&&duenos(l).includes(e))),creciendo:k=>G.on&&CO[k].bb===BB,espera,cuelgan,detras,clic,get L(){return L},HE,entra:arranca,para,toca,vuelve,crece,ficha,pasa,abre:abreL,get v(){return V},get EN(){return EN},CUE,paso,DEST,get LISTO(){return LISTO},MANO,DEDO}))})();
