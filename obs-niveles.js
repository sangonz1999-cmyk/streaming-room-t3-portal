/* ============ LOS NIVELES DE OBS, EN LA PESTAÑA APRENDER ============
   De la escena vacía al programa completo. En cada nivel se ve solo la parte de OBS que hace falta (ve). El motor y qué significa cada letra están en niveles.js */
const NIV=(()=>{
if(document.documentElement.classList.contains("marco"))return{};
const q=s=>document.querySelector(s),qq=s=>[...document.querySelectorAll(s)],porTx=(s,t)=>qq(s).find(e=>e.textContent.trim().startsWith(t)),{con:C_,pro:P_,pub:U_}=MOTOR.C;
const tipo=t=>porTx("#pg .li",t),LIF="#pg .li",D=s=>()=>q(s),ESCs=()=>q(".a-esc"),FUE=()=>q(".a-fue"),VIVO=()=>q("#scr"),CTL=()=>q(".a-ctl .dock"),TIT=()=>q(".a-mid .dock");
/* de cada cosa que se toca por error, qué es */
const queEs=e=>{const x=K[e.dataset.k];return x?`Esa ${x.q[0].toLowerCase()+x.q.slice(1)}`:"Esa no es."};
let MIX="";
/* OBS recién instalado: una sola escena y sin nada adentro */
const vacio=()=>{MIX=q('[data-ch="foc"]').outerHTML;for(const s of ["#scr","#fues","#mix"])q(s).innerHTML="";q("#fsel").textContent="Ninguna fuente seleccionada";qq("#escs [data-e]").forEach((e,i)=>i?e.remove():e.querySelector(".n").textContent="Escena")};
const escena=()=>escenaNueva("Mi escena"),nombre=(tt,t)=>{fuenteNueva(tt);q(".mini .fl").textContent=t},props=(f,t)=>{chau();W.prop(f);q("#ttl").textContent=`Propiedades para '${t}'`};
const DOCK='.a-esc .df button,.a-fue .df button,.a-esc .li,.a-fue .li,.a-mez button',micro=()=>{closeSet();q("#fues").insertAdjacentHTML("afterbegin",`<div class="li" data-k="f_ent">${I(F.ent.i)}<span class="n">Micrófono</span>${IB("ojo","ojo")}${IB("candado","lock")}</div>`);q("#mix").innerHTML=MIX;q("#mix .nm").textContent="Micrófono ▾"};
/* la escena que se armó en el nivel 1, con un título abajo de todo */
const TX="Hoy hablamos de cine",conTit=()=>{chau();escena();closeSet();suma("brio","Cámara",["cA","","",0,0,100,100]);micro();q("#scr .cA").insertAdjacentHTML("beforebegin",`<div class="bx cT" style="left:22%;top:86%;width:56%;height:10%">${TX}</div>`);qq("#fues .on").forEach(e=>e.classList.remove("on"));q("#fues").insertAdjacentHTML("beforeend",`<div class="li on" data-k="f_titulo">${I(F.titulo.i)}<span class="n">Título</span>${IB("ojo","ojo")}${IB("candado","lock")}</div>`);q("#fsel").textContent="Título"};
const sube=()=>{q('#fues [data-k="f_brio"]').before(q('#fues [data-k="f_titulo"]'));q("#scr .cA").after(q("#scr .cT"));q("#scr .cT").classList.add("nace")},ojoT=v=>{ojo("titulo",v);q("#scr .cT").style.visibility=v?"":"hidden"},OJO=()=>q('#fues [data-k="f_titulo"] .ib');
/* escenas */
const pasa=i=>{const y=q("#escs").scrollTop;OBSP.esce(i);q("#escs").scrollTop=y},laE=i=>q(`#escs [data-e="${i}"]`);
const noE=e=>{const s=ESC[e.dataset.e];if(!s)return"Esa no es.";if(s.sep)return"Eso no es una escena, es un separador de la lista.";const t=s.q.split(". ")[0].replace(/\.$/,"");return`Esa escena ${t[0].toLowerCase()+t.slice(1)}.`};
const irA=(i,o)=>({v:"esc",z:()=>[ESCs(),VIVO()],c:"#escs [data-e]",o:()=>laE(i),no:noE,f:()=>pasa(i),...o});
/* el mezclador: el canal de los micrófonos se llama focusrite */
const ch=f=>q(`[data-ch="${f}"]`),par=f=>()=>ch(f)?.querySelector(".bt button"),fad=f=>()=>ch(f)?.querySelector(".fd"),noS=e=>e.closest('[data-ch="mus"]')?"Ese es el canal de la música. Las voces entran por focusrite.":e.dataset.k==="auri"?"Los auriculares son para escuchar en la sala. El que apaga el sonido es el parlante.":"Ese no es. Las voces entran por focusrite.";
const veM=()=>{ch("foc")?.scrollIntoView({block:"nearest",inline:"start",behavior:"instant"})};
/* controles */
const bot=k=>()=>q(`[data-k="${k}"]`),CTLb='.a-ctl [data-k="inTx"],.a-ctl [data-k="inGr"],.a-ctl .b',noC=k=>e=>e.dataset.k==="inTx"?"Ese es el que sale al aire. Buscá el de la grabación.":e.dataset.k==="inGr"?"Ese es el de la grabación. Buscá el de la transmisión.":"Ese no es. Buscá el que dice "+(k==="inTx"?"Transmisión.":"Grabación.");
const con_=(k,v,o)=>({v:"ctl",z:()=>[CTL()],c:CTLb,o:bot(k),no:noC(k),f:()=>k==="inTx"?vivo(v):graba(v),...o});
/* el título: se toca el casillero, se escribe y se aplica, igual que en OBS */
const escribi=o=>[{v:"tit",z:()=>[TIT(),VIVO()],c:".a-mid button",o:bot("titIn"),no:()=>"Ese no es. El casillero donde se escribe está arriba de Aplicar.",f:()=>OBSP.escribe(1),...o},
 {v:"tit",h:"Escribilo y aplicalo",x:o.x2||"Escribí de qué se habla y tocá Aplicar.",gu:o.gu,z:()=>[TIT(),VIVO()],a:()=>{if(!q("#titE"))OBSP.escribe(1)},o:()=>[q("#titE")&&!q("#titE").value.trim()?q("#titE"):q('[data-k="titAp"]'),q("#titE"),q('[data-k="titAp"]')],s:()=>!!OBSP.titulo&&OBSP.titulo!=="Tema del programa"&&!q("#titE"),hace:()=>OBSP.pon(TX),ok:o.ok2}];
const L=[
 {id:"escena",h:"Armar una escena",q:"La creás y le sumás una cámara y un micrófono.",y:"Ya sabés armar una escena",vacio:1,ve:"esc fue pre mez",p:[
  {gu:1,h:"Creá una escena",x:"Vas a armar la misma de la guía. En OBS se empieza por el + de Escenas.",v:"esc",z:()=>[ESCs()],o:D(".a-esc [data-k=mas]"),f:()=>{mini("Añadir escena","Por favor, introduzca el nombre de la escena","Aceptar",1);q(".mini .fl").textContent="Mi escena"}},
  {gu:1,h:"Ponele un nombre",x:"Con un nombre claro, cualquiera la encuentra rápido. Esta ya lo tiene.",z:()=>[q(".mini")],o:D(".mini .ok"),f:()=>{chau();escena()}},
  {gu:1,h:"Agregá la cámara",x:"La escena nació vacía. Las fuentes se agregan con el + de acá.",v:"fue",z:()=>[FUE(),VIVO()],o:D("[data-w=fuentemas]"),f:()=>W.fuentemas()},
  {gu:1,h:"Elegí la cámara",x:"OBS la llama Dispositivo de captura de video. Tocala en la lista.",z:()=>[q(".set")],o:()=>tipo("Dispositivo de captura"),f:()=>nombre("Dispositivo de captura de video","Cámara")},
  {gu:1,h:"Ponele un nombre",x:"Es una fuente nueva, y ya se llama Cámara.",z:()=>[q(".mini")],o:D(".mini .ok"),f:()=>props("brio","Cámara")},
  {gu:1,h:"Elegí cuál es",x:"En la sala hay varias cámaras. En Dispositivo se elige una, y se acepta.",z:()=>[porTx("#pg .rw","Dispositivo"),q("#sf [data-k=aceptar]")],o:D("#sf [data-k=aceptar]"),f:()=>{closeSet();suma("brio","Cámara",["cA","","",0,0,100,100])},ok:"La cámara ya está en la lista de fuentes, y por eso se ve la sala.",zk:()=>[VIVO(),FUE()]},
  {h:"Agregá el micrófono",x:"Ya se ve la sala. Falta el sonido, y se agrega igual que la cámara.",v:"fue",z:()=>[ESCs(),FUE()],c:DOCK,o:D("[data-w=fuentemas]"),no:e=>e.closest(".a-esc")&&e.dataset.k==="mas"?"Ese + crea otra escena. El de las fuentes está en la lista Fuentes.":e.closest(".a-fue .df")?"Con ese no se agrega nada. Fijate en el que tiene el +.":"Por ahí no es. El micrófono es una fuente, así que se agrega en la lista Fuentes.",f:()=>W.fuentemas()},
  {h:"Elegí el micrófono",x:"OBS lo llama Captura de entrada audio, porque es un sonido que entra a la PC.",z:()=>[q(".set")],c:LIF,o:()=>tipo("Captura de entrada"),no:queEs,f:()=>nombre("Captura de entrada audio","Micrófono")},
  {gu:1,h:"Ponele un nombre",x:"Este se llama Micrófono.",z:()=>[q(".mini")],o:D(".mini .ok"),f:()=>props("ent","Micrófono")},
  {gu:1,h:"Elegí cuál es",x:"Se elige por dónde entra la voz, y se acepta.",z:()=>[porTx("#pg .rw","Dispositivo"),q("#sf [data-k=aceptar]")],o:D("#sf [data-k=aceptar]"),f:micro,ok:"Ya tiene imagen y sonido. El micrófono también apareció en el mezclador, que es donde se maneja su volumen.",zk:()=>[VIVO(),FUE(),q(".a-mez")]}]},
 {id:"capas",h:"Acomodar las fuentes",q:"Qué queda adelante y qué se esconde.",y:"Ya sabés acomodar las fuentes",vacio:1,ve:"fue pre",p:[
  {s0:13,h:"Las fuentes son capas",a:conTit,v:"fue",m:async h=>{const li=f=>()=>q(`#fues [data-k="f_${f}"]`);h.z(FUE);await h.di("Las fuentes van una arriba de la otra, como hojas apiladas.");h.z(li("brio"),VIVO);h.v(li("brio"));await h.di("La cámara ocupa toda la pantalla.");h.z(li("brio"),li("titulo"),VIVO);h.v(li("titulo"));await h.di("El título está más abajo en la lista, así que la cámara lo tapa.");await h.esp(400)}},
  {gu:1,h:"Poné el título adelante",x:"Está elegido en la lista. Subilo con la flecha.",v:"fue",z:()=>[VIVO(),FUE()],c:".a-fue .df button,.a-fue .li",o:D(".a-fue .df [data-k=orden]"),f:sube,ok:"Ahora se ve, porque en la lista quedó arriba de la cámara."},
  {de:P_,x:"“Cambiaron de tema y ese título quedó viejo.” Escondelo con su ojo.",v:"fue",z:()=>[VIVO(),FUE()],c:".a-fue .ib,.a-fue .li",o:OJO,no:e=>e.matches('[data-k="candado"]')?"Ese es el candado, que solo traba la fuente en su lugar. Buscá el ojo.":e.matches('[data-k="ojo"]')?"Ese ojo es de otra fuente. Tiene que ser el del título.":"Ese no es. Cada fuente tiene su ojo a la derecha del nombre.",f:()=>ojoT(0),ok:"El público ya no lo ve. No se borró, sigue en la lista con el ojo tachado."},
  {de:P_,x:"“Volvieron al tema de antes. Mostralo otra vez.”",v:"fue",z:()=>[VIVO(),FUE()],c:".a-fue .ib,.a-fue .li",o:OJO,no:()=>"Ese no es. Buscá el ojo tachado.",f:()=>ojoT(1),ok:"“Perfecto.” Esconder y mostrar es más rápido que borrar y volver a armar."}]},
 {id:"cambio",h:"Cambiar de escena",q:"Elegís qué cámara ve el público.",y:"Ya sabés cambiar de escena",ve:"esc pre",p:[
  {s0:14,h:"Lo que ve el público",v:"esc",m:async h=>{h.z(ESCs);await h.di("En la sala las escenas ya están armadas. Hay una para cada momento.");h.z(()=>laE(0),VIVO);h.v(()=>laE(0));await h.di("La que está en azul es la que ve el público.");h.v(()=>laE(1));await h.esp(900);h.toca();await h.esp(250);pasa(1);h.z(()=>laE(1),VIVO);await h.di("Con un clic en otra, la imagen cambia en el momento.");await h.esp(400)}},
  irA(4,{gu:1,de:C_,x:"“Vamos a charlar entre los dos.” Poné la escena que muestra dos cámaras juntas.",a:()=>pasa(0),ok:"El público ya ve a los dos. En vivo, cambiar de escena es solo esto."}),
  irA(2,{de:P_,x:"“Ahora habla solo el de la derecha.” Buscá la escena que lo muestra de cerca.",ok:"“Bien ahí.”"}),
  irA(0,{de:P_,x:"“No sé quién va a hablar ahora.” Poné la que muestra a toda la mesa.",ok:"Cuando hay dudas, la cámara general es la más segura."})]},
 {id:"sonido",h:"Manejar el sonido",q:"Silenciar un canal y ajustar su volumen.",y:"Ya sabés manejar el sonido",ve:"mez",p:[
  {s0:16.5,h:"El mezclador de audio",v:"mez",a:veM,m:async h=>{h.z(()=>ch("foc"));h.v(()=>ch("foc").querySelector(".nm"));await h.di("Cada canal es un sonido. Este, focusrite, trae los micrófonos de los conductores.");h.v(null);await h.di("La barra se mueve cuando hay sonido y muestra cuánto suena.");h.v(fad("foc"));await h.di("Con este control se sube o se baja el volumen.");h.v(par("foc"));await h.di("Y con el parlante se silencia sin mover el volumen.")}},
  {gu:1,de:U_,x:"“Los vemos hablar, pero no se escucha nada.” El parlante de focusrite está tachado. Prendelo.",v:"mez",a:()=>{mudo("foc",1);veM()},z:()=>[q(".a-mez")],c:".ch .bt button",o:par("foc"),f:()=>mudo("foc",0),ok:"“¡Ahora sí!” Cuando no hay sonido, lo primero que se mira es ese parlante."},
  {gu:1,de:C_,x:"“La música nos tapa.” Bajá su control. Tiene que quedar de fondo.",v:"mez",a:()=>{OBSP.volu("mus",8);ch("mus")?.scrollIntoView({block:"nearest",inline:"center",behavior:"instant"})},z:()=>[ch("mus"),ch("foc")],o:fad("mus"),dy:()=>(fad("mus")()?.querySelector(".sl").getBoundingClientRect().height||100)*.4,s:()=>OBSP.tapa.mus>=36,hace:()=>OBSP.volu("mus",46),ok:"“Ahora se nos escucha.” La música va siempre más baja que las voces."},
  {de:P_,x:"“Vamos a un video y los micrófonos siguen abiertos.” Silencialos.",v:"mez",a:veM,z:()=>[q(".a-mez")],c:".ch .bt button",o:par("foc"),no:noS,f:()=>mudo("foc",1),ok:"“Gracias.” Así nadie escucha lo que se habla en la sala."},
  {de:P_,x:"“Terminó el video, volvemos.” Que se los vuelva a escuchar.",v:"mez",a:veM,z:()=>[q(".a-mez")],c:".ch .bt button",o:par("foc"),no:noS,f:()=>mudo("foc",0),ok:"“Estamos de vuelta.” Acordarse de prenderlos es tan importante como apagarlos."}]},
 {id:"titulo",h:"Cambiar el título",q:"El cartel que dice de qué se habla.",y:"Ya sabés cambiar el título",ve:"tit pre",p:[
  ...escribi({gu:1,h:"Tocá el casillero",x:"El título del vivo se cambia desde este panel, sin tocar las fuentes.",ok2:"El público ya ve el título nuevo."})]},
 {id:"grabar",h:"Grabar y transmitir",q:"Son dos cosas aparte, cada una con su botón.",y:"Ya sabés grabar y transmitir",ve:"ctl",p:[
  {s0:12,h:"Dos botones aparte",v:"ctl",m:async h=>{h.z(bot("inTx"));h.v(bot("inTx"));await h.di("Este manda el programa a internet, y el público lo ve en vivo.");h.z(bot("inGr"));h.v(bot("inGr"));await h.di("Y este lo guarda en la PC, para editarlo después.");h.z(bot("inTx"),bot("inGr"));h.v(null);await h.di("Uno no prende al otro. Hay que acordarse de los dos.")}},
  con_("inGr",1,{gu:1,de:P_,x:"“Empezá a grabar antes de salir, así no se pierde nada.”",ok:"El botón cambió a Detener Grabación. Así se sabe que está grabando."}),
  con_("inTx",1,{de:P_,x:"“Listos. Salimos al aire.”",ok:"Ya están en vivo. Desde ahora, todo lo que cambies lo ve el público."}),
  con_("inTx",0,{de:P_,x:"“Terminó el programa.” Primero cortá el vivo.",ok:"El público ya no ve nada, pero la grabación sigue."}),
  con_("inGr",0,{de:P_,x:"“Y ahora la grabación.”",ok:"El archivo quedó guardado en la PC."})]},
 {id:"vivo",h:"Un programa completo",q:"Todo lo anterior, de principio a fin.",y:"Ya podés manejar un programa",ve:"esc pre mez tit ctl",p:[
  irA(10,{de:P_,x:"“Faltan unos minutos y ya hay gente esperando.” Poné la pantalla que avisa que ya comienza.",a:()=>{q("#escs").scrollTop=0},ok:"Los micrófonos quedan en silencio en esta escena, así nadie escucha lo que se habla antes."}),
  con_("inGr",1,{de:P_,x:"“Que quede todo grabado.”",ok:"Ya está grabando."}),
  con_("inTx",1,{de:P_,x:"“Ahora sí, al aire.”",ok:"El público ve la pantalla de espera."}),
  irA(0,{de:C_,x:"“Ya estamos sentados.” Que se vea a toda la mesa.",ok:"Empezó el programa."}),
  ...escribi({de:P_,x:"“Hoy hablan de cine y no lo dice en ningún lado.” Cambiá el título.",ok2:"“Ahora se entiende de qué va.”"}),
  irA(11,{de:C_,x:"“Gracias por acompañarnos, nos vemos la próxima.” Poné la pantalla de despedida.",ok:"El público ve el cierre. Todavía están al aire."}),
  con_("inTx",0,{de:P_,x:"“Listo, cortá el vivo.”",ok:"Cambiar de escena no corta la transmisión. Se corta con este botón."}),
  con_("inGr",0,{de:P_,x:"“Y guardá la grabación.”",ok:"Programa terminado."})]}];
const PARTE={esc:".a-esc",pre:".a-pre",fue:".a-fue",mez:".a-mez",tit:".a-mid .dock:first-child",ctl:".a-ctl .dock:first-child"},TOD=".a-esc,.a-pre,.a-fue,.a-mez,.a-mid .dock,.a-ctl .dock,.a-con .dock,.a-cht,.a-bar";
/* lo que todavía no se vio queda en blanco, y la ventana conserva su forma */
const deja=l=>{const v=l&&l.ve.split(" ").flatMap(k=>qq(PARTE[k]));qq(TOD).forEach(e=>e.classList.toggle("vac",!!l&&!v.includes(e)))};
const pes=v=>{if(v&&q(".mt-tabs").getClientRects().length)pestana(v==="tit"?"mas":v)};
const mo=MOTOR({L,llave:"ob-niveles",limpia:l=>{OBSP.limpia();closeSet();chau();deja(l);if(l&&l.vacio)vacio();hide()},antes:()=>{OBSP.modo(true)},ver:pes,sale:()=>{OBSP.modo(false);quieto=false;pes("esc");AP.abre("apr")}});
const fin=()=>{try{return localStorage["ob-guia"]==="fin"}catch(e){return true}};
const va=n=>{if(PROBS.activo())PROBS.fin();AP.cierra("apr");mo.va(n)};
const AP=APRENDER({n:"OBS",caja:q("#oMod"),guia:{h:"Cómo funciona OBS",q:"La idea, desde cero y sin el programa.",hecho:fin,f:()=>ACOSTAR(()=>GUIA.abre(0))},
 niveles:()=>L.map((l,n)=>({h:l.h,q:l.q,y:mo.H.tiene(l.id),f:()=>va(n)})),
 prob:{q:"Algo sale mal en el vivo y vos tenés que encontrar qué es. Salen al azar, con el programa completo.",n:()=>PROBS.n,N:PROBS.N,f:()=>RETO()},
 va:()=>{hide();closeSet();if(PROBS.activo())PROBS.fin()}});
/* la guía termina en el primer nivel, así que ya no queda para después */
const va0=n=>{try{localStorage["ob-guia"]="fin";localStorage["ob-guia-pro"]=1}catch(e){}va(n)};
if(!document.documentElement.classList.contains("marco")){const h=PVH;if(h==="#practicar"||h==="#problemas")AP.abre("pro");else if(!h||h==="#guia"||h==="#aprender"){if(GUIA.on)AP.cierra("apr");else AP.abre("apr")}else AP.abre("def")}
return{va:va0,mo,L,AP}})();
