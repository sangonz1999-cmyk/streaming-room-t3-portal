/* ============ LOS NIVELES DE CONSOLAOBS, EN LA PESTAÑA APRENDER ============
   Empieza con dos tarjetas y termina con un programa en vivo. En cada nivel están solo las tarjetas (src) y las partes (ve) que ya se vieron. El motor y qué significa cada letra están en niveles.js */
const NIVE=(()=>{
const q=s=>document.querySelector(s),{con:C_,pro:P_,pub:U_}=MOTOR.C;
const tj=f=>()=>q(`#fu .cd[data-f="${f}"]`),de=(f,s)=>()=>tj(f)()?.querySelector(s),fa=f=>de(f,".fa"),mt=f=>de(f,".mt"),mo_=f=>de(f,".mo"),MINI=()=>q("#mini"),PE=()=>q("#pe"),FU=()=>q("#fz"),padN=n=>()=>{const p=S.pad.find(x=>x.n===n);return p&&q(`#pz .pd[data-p="${p.id}"]`)};
const sue=(on=1)=>{S.mus.i=2;S.mus.t=20;S.mus.on=!!on;pintaMini()},db=(f,v)=>{movFader(src(f),v)},mu=(f,v)=>{src(f).mute=!!v;pintaF()},mon=(f,v)=>{src(f).mon=v;pintaF()};
const largo=f=>(fa(f)()?.getBoundingClientRect().height||120)*.3;
const noM=n=>e=>{const f=src(e.closest(".cd").dataset.f);return`Esa tarjeta es la de ${f.id==="loc"?"los conductores":f.id==="mus"?"la música":"los efectos"}. ${n}`};
/* silenciar y volver a prender */
const calla=(f,v,o)=>({v:"pf",z:()=>[FU()],c:"#fu .mt",o:mt(f),f:()=>mu(f,v),...o});
const L=[
 {id:"volumen",h:"Subir y bajar un volumen",q:"Que la música quede por debajo de las voces.",y:"Ya sabés manejar el volumen",src:["loc","mus"],p:[
  {s0:14,h:"Una tarjeta por sonido",v:"pf",m:async h=>{h.z(tj("loc"));h.v(de("loc",".hd"));await h.di("Esta tarjeta trae las voces de los conductores.");h.v(de("loc",".vu"));await h.di("La barra muestra cuánto suena. Si llega al rojo, está demasiado fuerte.");h.v(fa("loc"));await h.di("Con este control se sube y se baja. Arriba dice en cuánto quedó.");h.z(tj("loc"),tj("mus"));h.v(null);await h.di("La de al lado es la música. Funciona igual.")}},
  {gu:1,de:C_,x:"“La música nos tapa.” Arrastrá su control hacia abajo, para que quede de fondo.",v:"pf",a:()=>{sue();db("mus",-2)},z:()=>[tj("loc")(),tj("mus")()],o:fa("mus"),dy:()=>largo("mus"),s:()=>src("mus").db<=-14&&src("mus").db>-50,hace:()=>db("mus",-20),ok:"“Ahora se nos escucha.” De fondo, la música va bastante más baja que las voces."},
  {de:U_,x:"“A los conductores casi no se los escucha.” Subiles el volumen.",v:"pf",a:()=>db("loc",-34),z:()=>[FU()],o:fa("loc"),dy:()=>-1.4*largo("loc"),s:()=>src("loc").db>=-10,hace:()=>db("loc",-3),ok:"“Ahora sí.” Las voces quedan cerca del 0, sin llegar al rojo."}]},
 {id:"silenciar",h:"Silenciar y volver a activar",q:"Cortar un sonido sin tocar su volumen.",y:"Ya sabés silenciar",src:["loc","mus"],p:[
  calla("loc",1,{gu:1,de:P_,x:"“Vamos a un video y los micrófonos siguen abiertos.” Silenciá a los conductores.",ok:"La barra se sigue moviendo, pero en gris. El micrófono anda y el público no lo escucha."}),
  calla("loc",0,{de:P_,x:"“Terminó el video, volvemos.” Que se escuche de nuevo a los conductores.",no:noM("Los que tienen que volver son los conductores."),ok:"El volumen quedó donde estaba. Por eso conviene silenciar en vez de bajar el control."}),
  calla("mus",0,{de:U_,x:"“¿No había música de fondo?” El tema está sonando, pero no sale. Buscá qué pasa.",a:()=>{sue();mu("mus",1)},no:noM("La que no se escucha es la música."),ok:"La tarjeta de la música había quedado silenciada."})]},
 {id:"musica",h:"Poner música de fondo",q:"El reproductor y la biblioteca de temas.",y:"Ya sabés poner música",src:["loc","mus"],ve:"mini",p:[
  {gu:1,de:P_,x:"“Faltan cinco minutos y ya hay gente esperando.” Poné música con este botón.",v:"pf",z:()=>[MINI(),tj("mus")()],o:()=>q("#mini .pl"),f:()=>{S.mus.cola="pl";sue();S.mus.i=0;S.mus.t=0;pintaMini()},ok:"Suena el primer tema de la lista. Su volumen se maneja en la tarjeta Música."},
  {gu:1,h:"Abrí la biblioteca",x:"Ahí están todos los temas, separados por carpeta.",v:"pf",z:()=>[MINI()],o:()=>q("#mini .bl"),f:()=>{S.bib.on=true;pintaBib();pintaMini()}},
  {gu:1,de:P_,x:"“Poné algo más tranquilo.” Primero tocá esa carpeta.",v:"pf",z:()=>[q("#bib")],o:()=>q('#bib .tabs [data-t="Tranquila"]'),f:()=>{S.bib.tab="Tranquila";pintaBib()}},
  {gu:1,h:"Elegí un tema",x:"Con un clic empieza a sonar.",v:"pf",z:()=>[q("#bib")],o:()=>q('#bib [data-l]:not([data-l="pl"]) .r[data-i]'),f:()=>{tocaTema(+(q('#bib [data-l]:not([data-l="pl"]) .r[data-i]')?.dataset.i??4),false)},ok:"“Mucho mejor.”",zk:()=>[q("#bib"),MINI()]},
  {de:P_,x:"“Ya arrancamos, sacá la música.” Pausala.",v:"pf",z:()=>[MINI()],c:"#mini [data-m]",o:()=>q("#mini .pl"),no:()=>"Ese no es. Es el mismo botón con el que empezó.",f:()=>{S.mus.on=false;pintaMini();pintaBib()},ok:"La música quedó en pausa. Con el mismo botón sigue desde ahí."}]},
 {id:"efectos",h:"Tirar un efecto",q:"Los botones de sonidos y su buscador.",y:"Ya sabés tirar efectos",src:["loc","mus","efe"],ve:"mini pe",p:[
  {gu:1,de:C_,x:"“¡Un aplauso para el invitado!” Tocá el botón Aplausos.",v:"pe",z:()=>[PE()],o:padN("Aplausos"),f:()=>{const p=S.pad.find(x=>x.n==="Aplausos");if(!mo?.repite)tocaPad(p.id)},ok:"Suena para el público y también para los conductores. Tocarlo de nuevo lo apaga de a poco."},
  {de:P_,x:"“Se equivocó en vivo.” Tirá el sonido de Error.",v:"pe",z:()=>[PE()],c:"#pz .pd",o:padN("Error"),no:e=>`Ese es ${pad(e.dataset.p)?.n||"otro"}. Fijate en el nombre que tiene abajo.`,f:()=>{if(!mo?.repite)tocaPad(S.pad.find(x=>x.n==="Error").id)},ok:"“¡Jaja!” Los efectos funcionan mejor justo en el momento."},
  {gu:1,h:"Buscá uno por su nombre",x:"Cuando hay muchos, es más rápido buscarlo. Tocá acá y escribí “suspenso”.",v:"pe",z:()=>[PE()],o:()=>q("#qE"),esc:"suspenso",s:()=>nor(q("#qE").value).startsWith("sus"),hace:()=>{q("#qE").value="suspenso";pintaPads()},ok:"Quedó solo el que coincide."},
  {de:C_,x:"“¿Quién habrá ganado?” Tirá el suspenso.",v:"pe",a:()=>{q("#qE").value="suspenso";pintaPads()},z:()=>[PE()],o:padN("Suspenso"),f:()=>{if(!mo?.repite)tocaPad(S.pad.find(x=>x.n==="Suspenso").id)},ok:"Al borrar lo que escribiste, vuelven todos los botones."}]},
 {id:"escucha",h:"Elegir quién lo escucha",q:"El auricular de cada tarjeta.",y:"Ya sabés elegir quién escucha",src:["loc","mus","efe"],ve:"mini pe",p:[
  {s0:12.5,h:"El auricular",v:"pf",a:()=>{sue();mon("mus",0)},m:async h=>{h.z(tj("mus"));h.v(mo_("mus"));await h.di("Decide si vos también escuchás ese sonido. Apagado, lo escucha solo el público.");mon("mus",2);await h.di("En verde lo escuchan el público y vos.");mon("mus",1);await h.di("En azul lo escuchás solo vos. Sirve para probar algo sin que salga al aire.")}},
  {gu:1,h:"Escuchá a los conductores",x:"Ahora salen al vivo, pero vos no los oís. Prendé su auricular.",v:"pf",z:()=>[FU()],o:mo_("loc"),f:()=>mon("loc",2),ok:"Quedó en verde. Los escuchan el público y vos."},
  {de:U_,x:"“No se escucha la música.” Vos la oís perfecto. Fijate en el color de los auriculares.",v:"pf",a:()=>{sue();mon("mus",1)},z:()=>[FU()],c:"#fu .mo",o:mo_("mus"),no:noM("La que no le llega al público es la música."),f:()=>mon("mus",2),ok:"Estaba en azul, y por eso la escuchabas solo vos."}]},
 {id:"vivo",h:"Un programa en vivo",q:"Todo lo anterior, de principio a fin.",y:"Ya podés manejar el sonido de un programa",src:["loc","mus","efe"],ve:"mini pe",p:[
  {de:P_,x:"“Faltan unos minutos. Poné música mientras llega la gente.”",v:"pf",a:()=>{mu("loc",1);db("mus",-6)},z:()=>[MINI()],c:"#mini [data-m]",o:()=>q("#mini .pl"),no:()=>"Ese no es. El que la pone a sonar es el del medio.",f:()=>{sue();S.mus.i=0;S.mus.t=0;pintaMini()},ok:"Los conductores siguen silenciados, así nadie escucha lo que hablan antes."},
  calla("loc",0,{de:P_,x:"“Al aire en 3, 2, 1.” Que se escuche a los conductores.",no:noM("Faltan los conductores."),ok:"Ya se los escucha, pero la música sigue fuerte."}),
  {de:C_,x:"“¡Hola a todos!” La música los tapa. Dejala de fondo.",v:"pf",z:()=>[FU()],o:fa("mus"),dy:()=>largo("mus"),s:()=>src("mus").db<=-14&&src("mus").db>-50,hace:()=>db("mus",-20),ok:"“Bienvenidos al programa.”"},
  {de:C_,x:"“Un aplauso para todos los que nos miran.”",v:"pe",z:()=>[PE()],c:"#pz .pd",o:padN("Aplausos"),no:e=>`Ese es ${pad(e.dataset.p)?.n||"otro"}. Pidieron un aplauso.`,f:()=>{if(!mo?.repite)tocaPad(S.pad.find(x=>x.n==="Aplausos").id)},ok:"Justo a tiempo."},
  calla("loc",1,{de:P_,x:"“Terminó el programa.” Cortá primero los micrófonos.",no:noM("Los micrófonos son los de los conductores."),ok:"Ya nadie escucha lo que se habla en la sala."}),
  {de:P_,x:"“Y ahora la música.”",v:"pf",z:()=>[MINI()],c:"#mini [data-m]",o:()=>q("#mini .pl"),no:()=>"Ese no es. Es el mismo botón con el que empezó.",f:()=>{S.mus.on=false;pintaMini()},ok:"Buen programa."}]}];
/* lo que todavía no se vio queda vacío, y la consola conserva su forma */
const deja=l=>{const v=l&&(l.ve||"").split(" ");q("#mini").classList.toggle("vac",!!l&&!v.includes("mini"));q("#pe").classList.toggle("vac",!!l&&!v.includes("pe"))};
let mo;
mo=MOTOR({L,llave:"co-niveles",limpia:l=>{mo&&(mo.repite=false);cierraM();q("#vens").innerHTML="";q("#avi").className="";arranque();q("#qE").value="";if(l){S.solo=l.src;for(const f of S.src)f.mon=0;if(!l.src.includes("efe"))src("efe").db=-60}deja(l);pinta()},antes:()=>modoExp(false,1),ver:v=>chicaL()&&PRIMERA.panel(v),sale:()=>{if(chicaL())PRIMERA.panel("pf");modoExp(true,1);AP.abre("apr")}});
const va=n=>{if(PRA.activo())PRA.fin();AP.cierra("apr");mo.va(n)};
const AP=APRENDER({n:"ConsolaOBS",caja:q("#cMod"),guia:{h:"Cómo funciona la consola",q:"La idea, desde cero y sin el programa.",hecho:GUIA.hecho,f:()=>GUIA.abre(0)},
 niveles:()=>L.map((l,n)=>({h:l.h,q:l.q,y:mo.H.tiene(l.id),f:()=>va(n)})),
 prob:{q:"Algo suena mal en el vivo y vos tenés que encontrar qué es. Salen al azar, con la consola completa.",n:()=>PRA.n,N:PRA.N,f:()=>PRA.empieza()},
 va:()=>{cierraM();sacaTip();if(PRA.activo())PRA.fin()},def:()=>{if(chicaL())PRIMERA.panel("pf");modoExp(true,1)}});
{const h=PVH;if(h==="#practicar"||h==="#problemas")AP.abre("pro");else if(!h||h==="#guia"||h==="#aprender"){if(GUIA.on)AP.cierra("apr");else AP.abre("apr")}else AP.abre("def")}
return{va,mo,L,AP}})();
