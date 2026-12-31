/* ============ LOS NIVELES DE MATRIX, EN LA PESTAÑA APRENDER ============
   De la más fácil a la más difícil, todas abiertas. La primera arranca con Matrix vacío y cada una suma algo nuevo.
   La explicación (m) muestra solo eso nuevo y sale una vez: la próxima se entra directo a resolver. Anda con el motor de matrix-guia.js.
   Un paso: a: cómo se arma la sala · c: fila, columna, conectar o cortar, y los dibujos · tt: lo que muestra la explicación
   s0: cuántos segundos dura la explicación · ip: el paso donde se escribe la IP, 1 la de lo que llega y 2 la de lo que sale · gu: con el mouse mostrando dónde, porque es la primera vez · vi: la pantalla se cierra alrededor de lo que hay que tocar
   de: quién lo pide · x: el pedido · ok: lo que se dice al resolverlo · w: volumen, desde, hasta y el que queda · q: no se corre la grilla hasta la respuesta
   ap: lo que se acaba de prender aparece en la grilla, con una flecha del equipo a su fila o su columna. Va antes de conectarlo por primera vez
   t, al: qué se puede tocar fuera de la grilla y si está bien · ob: dónde era · hace: lo que pasa en Matrix */
const NIVELES=(()=>{
const {sl,cua}=GUIA,C_={n:"Los conductores",k:"#ffd23f",i:"voz"},P_={n:"El productor",k:"#2ee6bd",i:"aur"},O_={n:"El sonidista",k:"#b79bff",i:"aur"},U_={n:"El público",k:"#ff86cf",i:"pub"};
const x_=(e,s,v=1)=>cruce(EI[e],SI[s],v),lado_=(e,s,b)=>{for(const a of [0,1])on[ENT[EI[e]].p+a][SAL[SI[s]].p+b]=0},vol=(e,s,v)=>gain[EI[e]][SI[s]]=v,fi=e=>()=>$(`.gf[data-i="${EI[e]}"]`),co=s=>()=>$(`.gp[data-o="${SI[s]}"]`);
/* arma la sala solo con los equipos de la lista y las conexiones que se piden */
const WIN={w1in:()=>DEVI[0],w2in:()=>DEVI[1],w1out:()=>DEVO[0],w2out:()=>DEVO[1]},FIJO=/^(a128|vaio|vban)/;
function arma(l,c=[]){for(const e of [...ENT,...SAL])if(FIJO.test(e.id)){e.a0=e.a0||e.a;e.a=l.includes(e.id)?e.a0:""}else pone(e.id,l.includes(e.id)?WIN[e.id]():undefined);
 vb1=1;vbS.i[0]=+l.includes("vban1");vbS.o[0]=+l.includes("vbanO");vbanOn=vbS.i[0]||vbS.o[0]?1:0;armaGrid();on.forEach(f=>f.fill(0));c.forEach(q=>x_(...q))}
const da=id=>{for(const e of [...ENT,...SAL])if(e.id===id&&e.a0)e.a=e.a0;armaGrid()};
const CHI=["w1in","w2in","w1out","w2out"],MED=[...CHI,"a128","vaio1"],NORM=[["w2in","w2out"],["a128","a128"],["vaio1","a128"],["vaio1","w1out"],["vaio1","w2out"]];
/* para mostrar los dos oídos: solo la música, y la columna entera de un lado, del nombre a los cuadritos */
const OIDO=["a128","vaio1","w2out"],OIDC=[["a128","a128"],["vaio1","w2out"]],lin_=(s,k)=>{const c=SAL[SI[s]].p+k;return[$(`.cc[data-c="${c}"]`),$(`.nm[data-c="${c}"]`),...cua("vaio1",s).filter(q=>+q.dataset.c===c)]};
const RUEDA=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* las listas de equipos. lug: el lugar que se eligió, de entrada y de salida */
let lug={in:"w2in",out:"w2out"};
const tras=d=>()=>["1","2","3","4"].map(n=>sl("w"+n+d)),vac=d=>["1","2","3","4"].map(n=>"w"+n+d).filter(k=>!hay((d==="in"?ENT:SAL).find(e=>e.id===k)));
function abreL(id,items){const r=sl(id).getBoundingClientRect(),x=r.left+Math.min(18,r.width*.2),y=r.top+r.height*.6,s=$("#sel");if(items){s.innerHTML=items.map((t,k)=>`<button data-d="${k}"><span>${t}</span></button>`).join("");enMx(x,y,320,30);s.dataset.i=id;s.classList.add("on")}else selector(id,x,y);
 const p=$("#pa"),a=s.getBoundingClientRect(),b=p.getBoundingClientRect();if(a.bottom>b.bottom-6)p.scrollTop+=a.bottom-b.bottom+6}
const LISTA=()=>[$("#sel")],MX=()=>[$("#pa")],PV="#vban button",MAIN=".sl,#bVban,#bBurger,#bLogo";
/* elegir un lugar vacío: d es in o out */
const lugar=(d,o)=>({z:MX,pa:()=>sl("w1"+d),t:MAIN,ob:()=>sl(vac(d)[0]),al:t=>{const k=t.dataset.d||"";if(vac(d).includes(k)){lug[d]=k;return true}return new RegExp("^w\\d"+d).test(k)?"Ese lugar ya está ocupado. Buscá uno vacío.":d==="in"?/^w\dout/.test(k)?"Ahí van las salidas. Un micrófono es una entrada, va en los que dicen IN.":"Ahí no va. Los micrófonos se agregan en los lugares que dicen IN.":/^w\din/.test(k)?"Ahí van las entradas. Los auriculares son una salida, van en los que dicen OUT.":"Ahí no va. Los auriculares se agregan en los lugares que dicen OUT."},...o});
/* tocar algo de la ventana de VBAN */
const VB=(o)=>({a:()=>abreVban(),z:()=>[$("#vban")],t:PV,...o});
/* elegir en Windows por dónde sale un programa: k es el programa y m la entrada de Matrix */
const SA=(k,m,o)=>({pr:1,z:()=>[PROG.esc()],en:()=>PROG.quieta(),t:"#pro button",ob:()=>PROG.ob(k,m),al:t=>{const r=PROG.toca(t,k,m);return r===true?{ok:o.ok}:r},hace:()=>PROG.une(k,m),...o});
/* crear una entrada virtual: se prende su casillero en Matrix, con el botón Online */
const CREA=(m,o)=>({z:MX,pa:()=>sl("vaio"+m),t:MAIN,ob:()=>sl("vaio"+m).querySelector(".bg"),al:t=>{const k=t.dataset.d||"";if(k==="vaio"+m){setTimeout(()=>sl(k).animate([{boxShadow:"0 0 0 0 #6d95ff",filter:"brightness(2)"},{boxShadow:"0 0 0 16px #6d95ff00",filter:"none"}],{duration:900,easing:"ease-out"}),40);return{ok:o.ok}}
 return k==="vaio1"?"VAIO1 ya es la de la música. Creá otra.":/^vaio/.test(k)?m===1?"Empezá por la primera, VAIO1.":`Van en orden. La que sigue es VAIO${m}.`:/^w/.test(k)?"Ahí van los equipos enchufados a la PC. Las entradas virtuales están en VAIO.":"Las entradas virtuales están en la parte que dice VAIO."},hace:()=>da("vaio"+m),...o});
/* d: el recuadro del equipo · l: su fila, su columna o las dos · ap: el cruce que tiene que quedar a la vista */
const APA=(d,l,o)=>({s:1,z:()=>[sl(typeof d==="function"?d():d),...l.map(f=>f())],pa:()=>sl(typeof d==="function"?d():d),...o});
const L=[
 {id:"agregar",h:"Agregar y conectar",q:"Sumás un micrófono y unos auriculares, y los unís.",y:"Ya sabés agregar y conectar",p:[
  {vi:1,h:"Cómo se agrega un equipo",x:"",s0:11,pa:()=>sl("w1in"),a:()=>arma([]),m:async h=>{const s=()=>sl("w1in"),o=()=>$('#sel [data-d="0"]');h.z(s);h.v(s);await h.di("Se toca un lugar vacío y se elige el equipo.");h.toca();await h.esp(200);abreL("w1in");h.z(()=>$("#sel"));h.v(o);await h.esp(1300);h.toca();await h.esp(500);$("#sel").classList.remove("on");pone("w1in",DEVI[0]);armaGrid();pinta();h.v(null);h.z(tras("in"),tras("out"));await h.di("Las entradas, como un micrófono, van en IN. Las salidas, como unos auriculares, van en OUT.")}},
  lugar("in",{vi:1,gu:1,de:P_,x:"“Quiero escuchar la cámara.” Hay que agregar su micrófono. Acá tenés un lugar vacío, tocalo.",a:()=>arma([])}),
  {gu:1,h:"Elegí el de la cámara",x:"Es el que dice Camera.",z:LISTA,pa:()=>sl(lug.in),en:()=>abreL(lug.in),t:"#sel button",ob:()=>$('#sel [data-d="1"]'),al:t=>t.dataset.d==="1"||"Ese es el micrófono del productor. El de la cámara dice Camera.",hace:()=>{pone(lug.in,DEVI[1]);armaGrid()}},
  APA(()=>lug.in,[()=>fi(lug.in)()],{ap:()=>[lug.in,lug.in],k:"#ff86cf",h:"La cámara ya está en la grilla",x:"Lo que agregás en esta ventana aparece en la otra. Como es una entrada, tiene su propia fila."}),
  lugar("out",{de:P_,x:"“Ahora agregá mis auriculares.” Buscá un lugar vacío para ellos."}),
  {h:"¿Cuáles son los auriculares?",hk:"Ya están los dos",x:"Dicen Headphones. Elegí el que empieza con WDM.",z:LISTA,pa:()=>sl(lug.out),en:()=>abreL(lug.out),t:"#sel button",ob:()=>$('#sel [data-d="1"]'),al:t=>t.dataset.d==="1"?true:t.dataset.d==="2"?"Son esos, pero por MME, una conexión más vieja. Elegí el que dice WDM.":"Esos no son auriculares. Buscá Headphones.",hace:()=>{$("#sel").classList.remove("on");pone(lug.out,DEVO[1]);armaGrid()}},
  APA(()=>lug.out,[()=>co(lug.out)()],{ap:()=>[lug.in,lug.out],h:"Los auriculares también",x:"Como son una salida, tienen su propia columna. Todavía no se escucha nada, porque falta unirlos."}),
  /* los mismos dos equipos, ahora en la grilla */
  {m:1,id:"conectar",s0:14.5,h:"Cómo se conecta",x:"",get c(){return[lug.in,lug.out,1,"cam","pro"]},tt:[["f","Esta es la fila de la cámara."],["c","Y esta, la columna de los auriculares."],["x","Se unen donde se cruzan, tocando los cuatro cuadritos."]]},
  {gu:1,de:P_,x:"“Quiero escuchar la cámara.” Prendé los cuatro cuadritos donde se cruzan.",a:()=>x_(lug.in,lug.out,0),get c(){return[lug.in,lug.out,1,"cam","pro"]},ok:"“¡Ahora sí la escucho!”"}]},
 {id:"conectar",dice:1,h:"Conectar y cortar",q:"Elegís quién escucha a quién.",y:"Ya sabés conectar y cortar",p:[
  {m:1,s0:12,h:"Cómo se conecta",x:"",a:()=>arma(CHI),c:["w2in","w2out",1,"cam","pro"],tt:[["f","Cada fila es una entrada."],["c","Cada columna es una salida."],["x","Se unen donde se cruzan, tocando los cuatro cuadritos."]]},
  {get gu(){return D.h.includes("agregar")?0:1},de:P_,x:"“Quiero probar mi micrófono en la tele.” Tocá los cuatro cuadritos donde se cruzan.",a:()=>arma(CHI,[["w2in","w2out"],["w1in","w2out"]]),c:["w1in","w1out",1,"pro","tel"],ok:"“Anda.”"},
  {de:P_,x:"“Que la cámara también suene en la tele.” Conectá la cámara con la tele.",c:["w2in","w1out",1,"cam","tel"],ok:"Un sonido puede salir por varios lugares."},
  {de:P_,x:"“Me escucho a mí mismo en los auriculares. Sacame mi micrófono.” Se corta tocando los mismos cuadritos.",c:["w1in","w2out",0,"pro","pro"],ok:"“Mucho mejor.”"}]},
 {id:"sumar",pre:["conectar"],h:"Sumar la placa de sonido",q:"Traés los micrófonos de los conductores.",y:"Ya sabés sumar la placa de sonido",p:[
  {gu:1,de:C_,x:"“Nuestros micrófonos no aparecen en Matrix.” Están enchufados a la Focusrite, la placa de sonido. Se agrega acá, en ASIO128.",a:()=>arma(CHI,[["w2in","w2out"]]),z:MX,pa:()=>sl("a128"),t:MAIN,ob:()=>sl("a128"),al:t=>t.dataset.d==="a128"||"Ahí no va. La placa se agrega en ASIO128.",hace:()=>da("a128")},
  APA("a128",[fi("a128"),co("a128")],{ap:["a128","a128"],k:"#ffd23f",h:"La placa ya está en la grilla",x:"Tiene micrófonos y auriculares. Por eso aparecieron una fila y una columna."}),
  {de:C_,x:"“Queremos escucharnos entre nosotros.” Conectá a los conductores con sus propios auriculares.",c:["a128","a128",1,"con","con"],ok:"“Ahora sí.”"}]},
 /* pr: el paso se ve en el dibujo de matrix-programas.js y no en Matrix */
 {id:"programas",pre:["conectar"],des:4,h:"El sonido de los programas",q:"Separás la música, OBS y Windows.",y:"Ya sabés crear una entrada y usarla",p:[
  {pr:1,s0:18,h:"Cada sonido por su lado",x:"",a:()=>{arma(["a128","w2out"],[["a128","a128"]]);PROG.pone({brave:0,vlc:0,obs:0,win:0},"dib",[0])},m:async h=>{h.z(PROG.esc);await h.di("Si todos los programas entran juntos a Matrix, son un solo sonido.");
   PROG.baja(0,.18);await h.di("Querés bajar la música y baja todo.");PROG.baja(0,1);await h.esp(500);
   PROG.crea([1,2,3],{brave:1,vlc:1,obs:2,win:3});await h.di("Por eso en Matrix se crean entradas separadas.");await h.esp(500);
   PROG.baja(1,.18);await h.di("Ahora baja solo la música. Lo demás sigue igual.");PROG.baja(1,1);await h.di("Y con cada uno elegís quién lo escucha.");await h.esp(300)}},
  CREA(1,{gu:1,de:P_,x:"“Quiero manejar la música aparte.” Para eso hay que crear una entrada de audio nueva. Tocá Online en VAIO1.",ok:"Creaste Matrix 1. Ahora falta mandarle la música."}),
  SA("brave",1,{gu:1,h:"Mandale la música",hk:"Brave ya entra por Matrix 1",x:"Vamos a hacer que Brave y VLC salgan por Matrix 1, la que creaste. Empezá por Brave y elegí VBMatrix In 1.",a:()=>PROG.pone({},"win",[1],1),ok:"Todo lo que suene en Brave va a llegar por ahí."}),
  SA("vlc",1,{de:P_,x:"“Los videos de VLC también los escucha toda la sala.” Entonces van junto con la música, por Matrix 1. Mandá VLC ahí.",ok:"Por una misma entrada pueden ir varios programas."}),
  APA("vaio1",[fi("vaio1")],{ap:["vaio1","a128"],k:"#6d95ff",a:()=>arma(["a128","w2out","vaio1"],[["a128","a128"]]),h:"Matrix 1 ya está en la grilla",x:"Cuando la prendiste en VAIO1, apareció su fila. Por eso en la grilla se llama VAIO1."}),
  {de:C_,x:"“Queremos escuchar la música.” Conectá VAIO1, que es Matrix 1, con los conductores.",a:()=>arma(["a128","w2out","vaio1"],[["a128","a128"]]),c:["vaio1","a128",1,"mus","con"],ok:"“¡Ahora suena!”"},
  CREA(2,{de:P_,x:"“Quiero escuchar OBS, pero los conductores no tienen que oírlo.” Como no es para todos, va por otra entrada. Creá Matrix 2.",ok:"Creaste Matrix 2, solo para OBS. Así elegís quién lo escucha."}),
  SA("obs",2,{de:P_,x:"“Ahora mandale OBS.” Elegí Matrix 2 como su salida.",a:()=>PROG.pone({brave:1,vlc:1},"win",[1,2],2),ok:"OBS va solo, separado de la música."}),
  {de:P_,x:"“Todavía no lo escucho.” Conectá Matrix 2 con el productor. En la grilla se llama VAIO2.",c:["vaio2","w2out",1,"obs","pro"],ok:"“Listo, lo escucho.” Los conductores no, porque no los conectaste."},
  {pr:1,id:"programas-fin",s0:21.5,h:"El recorrido completo",x:"",a:()=>PROG.pone({brave:1,vlc:1,obs:2},"fin",[1,2]),m:async h=>{h.z(PROG.esc);await h.esp(500);PROG.oyen(["con","pro"]);await h.di("Esto es lo que armaste. Creaste la entrada, le mandaste el programa y elegiste quién lo escucha.");
   PROG.oyen(["con","pro","son"],["son"]);await h.di("En la sala, OBS también va a la notebook del sonidista. A los conductores no.");
   PROG.crea([3],{win:3});await h.di("Y hay una Matrix 3, para los avisos de Windows y lo que no tenga una salida elegida.");
   PROG.quieta();await h.di("Como va aparte, se corta un aviso sin tocar lo demás.");await h.esp(500)}}]},
 {id:"arreglar",pre:["conectar"],h:"Arreglar cómo se escucha",q:"Un oído, el volumen y los auriculares en rojo.",y:"Ya sabés arreglar lo más común",p:[
  /* el mouse recorre la columna de cada oído y apaga la izquierda. En esta sala suena solo la música, así se ve que la I se queda quieta */
  {id:"arreglar-lados",s0:18.6,h:"Un oído en cada columna",x:"",a:()=>arma(OIDO,OIDC),m:async h=>{h.baja(["vaio1","w2out"]);const q=cua("vaio1","w2out"),I=()=>lin_("w2out",0),D_=()=>lin_("w2out",1),re_=async(l,c)=>{h.v(l[1]);await h.esp(900);h.v(c[0]);await h.esp(800);h.v(c[1])};
   h.z(I);let t=h.di("La columna I es lo que el productor escucha por el oído izquierdo.");await re_(I(),[q[0],q[2]]);await t;
   h.z(D_);t=h.di("Y la D, lo que escucha por el derecho.");await re_(D_(),[q[1],q[3]]);await t;
   h.z(fi("vaio1"),I);h.v(q[0]);await h.di("Si apagás los dos cuadritos de la I, la música deja de sonar de ese lado.");
   for(const c of [0,2]){h.v(cua("vaio1","w2out")[c]);await h.esp(750);h.toca();await h.esp(200);const e=cua("vaio1","w2out")[c];on[e.dataset.r][e.dataset.c]=0;pinta()}
   h.v(null);h.z(I,D_);await h.di("La I quedó en silencio y la D sigue sonando.");await h.esp(900)}},
  {gu:1,de:P_,x:"“Quiero dejar de escuchar la música por el oído izquierdo.” Apagá los dos cuadritos de la columna I, donde te muestra "+(RUEDA?"el mouse.":"el dedo."),a:()=>arma(OIDO,OIDC),c:["vaio1","w2out",1,"mus","pro"],f:[0,1,0,1],no:()=>"Esa es la D, el oído derecho. Tiene que quedar prendida.",ok:"“Listo, ahora la escucho solo por el derecho.”"},
  {de:C_,x:"“Queremos escuchar la música de un solo lado, porque nos marea.” Dejásela solo en el oído izquierdo.",a:()=>arma(MED,NORM),c:["vaio1","a128",1,"mus","con"],f:[1,0,1,0],no:()=>"Esa es la I, el oído izquierdo. Ahí la quieren seguir escuchando.",ay:"Apagá los dos cuadritos de la columna D.",ok:"“Mucho mejor así.”"},
  /* f: qué cuadritos quedan prendidos. La fila 1 son los conductores y la 2, el sonidista */
  {de:P_,x:"“Quiero a los conductores en el oído izquierdo y al sonidista en el derecho.” Ahora suenan en los dos. Apagá los que sobran.",a:()=>{arma(MED,NORM);x_("a128","w2out")},c:["a128","w2out",1,"con","pro"],f:[1,0,0,1],no:r=>r?"Ese es el sonidista en el oído derecho. Tiene que quedar prendido.":"Esos son los conductores en el oído izquierdo. Tienen que quedar prendidos.",ay:"Apagá la D de los conductores y la I del sonidista.",ok:"“Perfecto, uno en cada oído.”"},
  {pr:1,id:"arreglar-vol",s0:RUEDA?18.4:16.8,h:"El volumen de una conexión",x:"",a:()=>LADOS.pone([1,1,1,1],0),m:async h=>{h.z(LADOS.esc);await h.di("Cada conexión tiene su propio volumen. Se mide en decibeles, dB.");
   LADOS.mando(-1);await h.di(RUEDA?"Con Ctrl apretado y la rueda hacia abajo, baja.":"Tocás la conexión y con el − baja.");await LADOS.gira(-24,h.esp);await h.di("En −24 dB casi no se escucha.");
   LADOS.mando(1);await h.di(RUEDA?"Con la rueda hacia arriba, vuelve a subir.":"Con el + vuelve a subir.");await LADOS.gira(0,h.esp);LADOS.mando(0);await h.di("0 dB es el volumen original.")}},
  {gu:1,de:C_,x:"“La música casi no se escucha.” Quedó en −24 dB. "+(RUEDA?"Subila con Ctrl y la rueda del mouse, o tocá la conexión.":"Tocá la conexión y subila con el +."),a:()=>{arma(MED,NORM);vol("vaio1","a128",-24)},c:["vaio1","a128",1,"mus","con"],w:[-9,3,-6],ok:"“Así está bien.”"},
  {gu:1,de:P_,x:"“No escucho nada.” Sus auriculares están en rojo porque Matrix dejó de encontrarlos. Se arregla desde este menú.",a:()=>{arma(MED,NORM);badD.add("w2out")},z:MX,pa:()=>$("#bBurger"),t:MAIN,ob:()=>$("#bBurger"),al:t=>t.id==="bBurger"||"Por ahí no es. El menú está arriba a la izquierda."},
  {gu:1,h:"Reiniciá el audio",hk:"Ya anda otra vez",x:"Con Restart, Matrix vuelve a buscar los equipos.",z:()=>[$("#menu")],pa:()=>$("#bBurger"),en:()=>$("#menu").classList.add("on"),t:"#menu button",ob:()=>$('#menu [data-m="rest"]'),al:t=>t.dataset.m==="rest"?{ok:"“¡Volvió!”"}:"Esa no es. Buscá la que dice Restart.",hace:()=>{$("#menu").classList.remove("on");badD.clear()},zl:()=>[sl("w2out")]}]},
 {id:"red",pre:["conectar"],h:"Pasar sonido por la red",q:"Unís la notebook del sonidista con esta PC.",y:"Ya sabés conectar otra computadora",p:[
  {pr:1,s0:19,h:"Cómo viaja el sonido por la red",x:"",a:()=>REDES.pone(""),m:async h=>{h.z(REDES.esc);await h.di("La notebook del sonidista y esta PC están en la misma red.");
   REDES.pone("va");await h.di("VBAN lleva el sonido de una computadora a la otra, sin cables de audio.");await h.esp(500);
   REDES.pone("ip");await h.di("Para encontrarse, en cada una se escribe la IP de la otra. Es como su dirección.");
   REDES.pone("vuelve");await h.di("También sirve para el otro lado, como mandarle OBS a la notebook.");await h.esp(500)}},
  {gu:1,de:O_,x:"“Pongo aplausos en mi notebook y a Matrix no le llegan.” Hay que traerlos por la red. Abrí VBAN.",a:()=>{arma(MED,NORM);ipR=ipS=""},z:MX,pa:()=>$("#bVban"),t:MAIN,ob:()=>$("#bVban"),al:t=>t.id==="bVban"||"Ahí no es. Buscá el botón VBAN, arriba a la derecha."},
  VB({gu:1,h:"Prendé VBAN",x:"Está apagado. Se prende con este botón.",pa:()=>$("#vban [data-p]"),ob:()=>$("#vban [data-p]"),al:t=>!!t.dataset.p||"Eso viene después. Primero se prende VBAN entero, arriba a la izquierda.",hace:()=>vbanOn=1}),
  VB({gu:1,ip:1,h:"Poné la IP que falta",hk:"IP correcta",x:"Matrix tiene que saber de qué computadora llega el sonido. Se escribe acá.",x2:"¿Cuál de las dos va acá?",z:g=>g?[vq([206,138],[202,160])]:[$("#vban")],pa:()=>vq([202,160])[0],t:"#vban .k,#vban button",ob:()=>vq([202,160])[0],al:t=>{const y=parseFloat(t.style.top),x=parseFloat(t.style.left);return t.dataset.ip==="1"?"ip":y>400?"Eso es lo que sale. El sonido de la notebook llega, y lo que llega está arriba.":x===202&&y>160?"Va en el primer renglón, el del sonidista.":y===160&&x===57?"Ese es el nombre. La IP va al lado, donde dice IP Address From.":"Ahí no va. Buscá donde dice IP Address From."},hace:()=>ipR=IPE,ok:"Es la de la notebook, que es de donde llega el sonido."}),
  VB({gu:1,h:"Dejalo entrar",x:"Prendé el On de ese renglón.",pa:()=>$('#vban [data-s="i0"]'),ob:()=>$('#vban [data-s="i0"]'),al:t=>t.dataset.s==="i0"||(t.dataset.s?.[0]==="o"?"Ese es de los que salen. Los que llegan están arriba.":"Ese no es. Es el On del primer renglón."),hace:()=>{vbS.i[0]=1;da("vban1")}}),
  APA("vban1",[fi("vban1")],{ap:["vban1","a128"],k:"#ff9d3c",a:()=>$("#vban").classList.remove("on"),h:"Apareció VBAN1 en la grilla",x:"Al dejar entrar el sonido, se prendió VBAN1 en la ventana de los equipos. Por eso la grilla tiene una fila nueva, con los efectos del sonidista."}),
  {de:C_,x:"“Queremos escuchar los aplausos.” Ya llegan a Matrix por VBAN1. Conectalo con los conductores.",c:["vban1","a128",1,"efe","con"],ok:"“Ahora sí.”"},
  /* lo mismo, para el otro lado: ya se hizo con el mouse, ahora se hace solo */
  {de:O_,x:"“Ahora quiero escuchar OBS en mi notebook.” También viaja por la red, igual que los aplausos. Abrí VBAN otra vez.",a:()=>{$("#vban").classList.remove("on");da("vaio2")},z:MX,pa:()=>$("#bVban"),t:MAIN,ob:()=>$("#bVban"),al:t=>t.id==="bVban"||"Ahí no es. Es el mismo botón que usaste para los aplausos."},
  VB({ip:2,h:"Decile a dónde va",hk:"IP correcta",x:"Esta vez el sonido sale de Matrix, y lo que sale está abajo. En IP Address To va la IP de la notebook.",x2:"¿Cuál de las dos va acá?",z:g=>g?[vq([296,418],[292,440])]:[$("#vban")],pa:()=>vq([292,440])[0],t:"#vban .k,#vban button",ob:()=>vq([292,440])[0],al:t=>{const y=parseFloat(t.style.top),x=parseFloat(t.style.left);return t.dataset.ip==="2"?"ip":y<400?"Eso es lo que llega. Lo que sale está abajo.":x===292?"Va en el primer renglón, el del sonidista.":"Ahí no va. Buscá donde dice IP Address To."},hace:()=>ipS=IPE,ok:"Otra vez la de la notebook. Siempre va la IP de la otra computadora."}),
  VB({h:"Dejalo salir",x:"Prendé el On de ese renglón para que el sonido salga.",pa:()=>$('#vban [data-s="o0"]'),ob:()=>$('#vban [data-s="o0"]'),al:t=>t.dataset.s==="o0"||(t.dataset.s?.[0]==="i"?"Ese es de los que llegan. Los que salen están abajo.":"Ese no es. Es el On del primer renglón."),hace:()=>{vbS.o[0]=1;da("vbanO")}}),
  APA("vban1",[co("vbanO")],{ap:["vaio2","vbanO"],k:"#b79bff",a:()=>$("#vban").classList.remove("on"),h:"VBAN1 también es una salida",x:"Lo que va hacia la notebook sale por esta columna nueva."}),
  {de:O_,x:"“Todavía no lo escucho.” Conectá OBS con la notebook. En la grilla, OBS es la fila VAIO2 y la notebook, la columna VBAN1.",a:()=>$("#vban").classList.remove("on"),c:["vaio2","vbanO",1,"obs","son"],ok:"“¡Ahora sí escucho OBS!”"}]},
 {id:"aire",pre:["conectar"],h:"Durante el programa",q:"Te piden cambios en pleno vivo.",y:"Ya podés manejar el sonido de un programa",p:[
  {q:1,de:U_,x:"“Los vemos hablar, pero no se escucha a nadie.” Al vivo sale lo que llega a la salida VAIO1. Conectá a los conductores con ella.",a:()=>{base();x_("a128","vaio1",0)},c:["a128","vaio1",1,"con","viv"],ok:"“¡Volvieron las voces!”"},
  {q:1,de:P_,x:"“Me suenan los avisos de Windows. Sacámelos.” Entran por VAIO3. Cortá su conexión con el productor.",c:["vaio3","w2out",0,"win","pro"],ok:"“Gracias.”"},
  {q:1,de:U_,x:"“Se escucha todo repetido, con eco.” OBS está recibiendo su propio sonido. Cortá la conexión de OBS con la salida VAIO1.",a:()=>x_("vaio2","vaio1"),c:["vaio2","vaio1",0,"obs","viv"],ok:"“Se fue el eco.”"}]}];
/* h: las que ya se hicieron · v: las explicaciones que ya se vieron */
const D={h:[],v:[]};try{Object.assign(D,JSON.parse(localStorage["mx-situaciones"]))}catch(e){}
const suma=(k,id)=>{if(D[k].includes(id))return;D[k].push(id);try{localStorage["mx-situaciones"]=JSON.stringify(D)}catch(e){}};
let er=0;
L.forEach((l,n)=>{l.n=n;const e=l.p.find(p=>p.m);if(e)e.id=e.id||l.id;/* si la grilla ya se explicó en la primera, acá se arranca directo */
 l.visto=p=>suma("v",p.id);
 /* si se entra a una difícil sin haber visto lo básico, primero sale esa explicación */
 l.pasos=()=>{l.p.forEach(p=>{if(p.m)p.vio=D.v.includes(p.id)});const d=l.des||0;/* des: esa explicación va recién antes de ese paso, que es donde hace falta */return[...l.p.slice(0,d),...(l.pre||[]).filter(k=>!D.v.includes(k)).map(k=>({...L.find(q=>q.id===k).p[0],vio:0})),...l.p.slice(d)]};
 l.fin=err=>{er=err;suma("h",l.id)};
 l.gana=()=>{const s=L[n+1];return`<div class="gan">${GUIA.svg("si")}<h3 tabindex="-1">${l.y}</h3><p>${er?"Si querés afirmarlo, hacelo de nuevo.":"Lo resolviste sin errores."}${s?` Sigue “${s.h}”.`:""}</p><div class="bo"><button data-a="otra">Repetir</button><button class="go" data-a="${s?"prox":"fin"}">${s?"Seguir":"Ver los niveles"}</button></div></div><button class="xx" data-a="fin" aria-label="Volver a los niveles">✕</button>`}});
/* ---- la entrada: aprender.js ---- */
const marca_=v=>document.documentElement.classList.toggle("ennivel",v),lib=()=>{MAPA.cierra();vePan("");$("#gs").scrollTo({left:0,top:0,behavior:"instant"});$("#pa").scrollTop=0;pintaSue()};
const va=n=>{if(PRM.activo())PRM.fin();lib();AP.cierra("apr");marca_(true);GUIA.nivel(L[n])},ve=()=>{marca_(false);lib();AP.abre("apr")};
const fin_=()=>{try{return localStorage["mx-guia"]==="fin"}catch(e){return true}};
const AP=APRENDER({n:"Matrix",caja:$("#pvp"),guia:{h:"Cómo funciona Matrix",q:"La idea, desde cero y sin el programa.",hecho:fin_,f:()=>GUIA.abre(0)},
 niveles:()=>L.map((l,n)=>({h:l.h,q:l.q,y:D.h.includes(l.id),f:()=>va(n)})),
 prob:{q:"Algo se rompe y vos tenés que encontrar qué es. Salen al azar, con el programa completo.",n:()=>PRM.n,N:PRM.N,f:()=>PRM.empieza()},
 va:()=>{if(PRM.activo())PRM.fin();lib()},def:()=>fichaIni()});
/* cómo se entra: a los niveles, salvo que el enlace pida otra cosa */
{const h=location.hash;if(h==="#practicar"||h==="#problemas")AP.abre("pro");else if(!h||h==="#guia"||h==="#aprender"){if(GUIA.on)AP.cierra("apr");else AP.abre("apr")}else AP.abre("def")}
return{L,va,ve,D,arma,AP}})();
