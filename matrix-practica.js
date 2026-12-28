/* Matrix: tareas y problemas para resolver, en la pestaña Practicar (practica.js). El problema queda arriba del panel, se mire lo que se mire. */
const mCr=(e,s)=>{const [L,R]=oidos(EI[e],SI[s]);return L&&R},mHay=(e,s)=>!!cruza(EI[e],SI[s]),mGr=()=>$("#gridwin").classList.contains("on"),mDonde=l=>()=>mGr()?l():[$("#bLogo")];
/* el micrófono del productor no viene puesto en el ejemplo: estos problemas lo necesitan */
const conProd=()=>{pone("w1in",DEVI[0]);armaGrid();cruce(EI.w1in,SI.a128)};
let LOGO=0;$("#bLogo").addEventListener("click",()=>LOGO=1);
const PRM=PRACTICA({caja:$("#mis"),
 tareas:[
 {t:"Abrí la grilla tocando el logo",v:"conectar",d:()=>[$("#bLogo")],s:()=>LOGO},
 {t:"Agregá el micrófono del productor y conectalo con los conductores",v:"mic-productor",d:()=>tarj("w1in"),s:()=>ENT.some((e,i)=>e.s==="prod"&&hay(e)&&cruza(i,SI.a128))},
 {t:"Sacales la música a los conductores",v:"conectar",d:mDonde(()=>cru("vaio1","a128")),s:()=>!mHay("vaio1","a128")},
 {t:"Agregá el micrófono de la cámara y conectalo con el productor",v:"agregar",d:()=>tarj("w2in"),s:()=>{const o=SAL.findIndex(s=>s.nom==="Auriculares del productor");return o>=0&&ENT.some((e,i)=>e.s==="cam"&&hay(e)&&cruza(i,o))}}],
 retos:[
 {t:"Los conductores no escuchan la música.",v:"conectar",r:()=>cruce(EI.vaio1,SI.a128,0),ok:()=>mCr("vaio1","a128"),p:["Los demás la escuchan, así que la música llega a Matrix. Falta que salga hacia ellos.","Abrí la grilla con el logo y buscá la fila de la música (VAIO1).","Prendé los cuatro cuadritos donde se cruza con ASIO128, los auriculares de los conductores."],f:"Faltaba la conexión de la música con los auriculares de los conductores."},
 {t:"A los conductores los efectos les suenan en una sola oreja.",v:"un-lado",r:()=>{for(const a of[0,1])on[ENT[EI.vban1].p+a][SAL[SI.a128].p+1]=0},ok:()=>mCr("vban1","a128"),p:["Cada salida tiene dos columnas: I es la oreja izquierda y D, la derecha.","En la grilla, mirá dónde se cruza VBAN1 (los efectos) con ASIO128. Falta una columna."],f:"Faltaba conectar la columna D, la del lado derecho."},
 {t:"El productor les habla a los conductores y no lo escuchan.",v:"mic-productor",r:()=>{conProd();cruce(EI.w1in,SI.a128,0)},ok:()=>mHay("w1in","a128"),p:["Su micrófono está puesto en WIN1.IN. Fijate si está conectado con alguien.","En la grilla, cruzá la fila WIN1.IN con la salida ASIO128."],f:"El micrófono estaba agregado, pero sin conectar. Hasta que no se cruza en la grilla, no se escucha."},
 {t:"El público escucha lo que el productor les dice a los conductores.",v:"mic-productor",r:()=>{conProd();cruce(EI.w1in,SI.vaio1)},ok:()=>!mHay("w1in","vaio1")&&mHay("w1in","a128"),p:["Lo que se conecta a la salida VAIO1 llega a OBS y sale en el vivo.","Cortá el cruce de WIN1.IN con VAIO1. El de los conductores tiene que quedar."],f:"El micrófono del productor estaba conectado también a VAIO1, la salida que va al vivo."},
 {t:"No llegan los efectos del sonidista, y él no escucha nada.",v:"falla-wifi",r:()=>{vbanOn=0},ok:()=>vbanOn&&vb1&&vbS.i[0]&&vbS.o[0],p:["Fallan las dos cosas a la vez: lo que manda y lo que recibe. ¿Por dónde viaja su sonido?","Va por la red, con VBAN. Abrí el botón VBAN, arriba a la derecha.","Tocá “VBAN is OFF” para prenderlo."],f:"VBAN estaba apagado, y por ahí van y vuelven todos los sonidos de la notebook."},
 {t:"El productor se quedó sin sonido en los auriculares.",v:"reiniciar",r:()=>badD.add("w2out"),ok:()=>!badD.size&&!estado,p:["Buscá un casillero que se vea distinto de los demás.","WIN2.OUT está en rojo: Matrix perdió ese dispositivo.","Abrí el menú de las tres rayas y elegí Restart Audio Engine."],f:"Matrix había perdido el dispositivo. Al reiniciar el motor de audio, lo volvió a encontrar."},
 {t:"Los conductores escuchan los avisos de Windows de la PC.",v:"conectar",r:()=>cruce(EI.vaio3,SI.a128),ok:()=>!mHay("vaio3","a128"),p:["Los avisos de Windows entran por VAIO3.","En la grilla, cortá el cruce de VAIO3 con ASIO128."],f:"Los avisos estaban conectados con los auriculares de los conductores."},
 {t:"En el vivo todo se repite, con un eco que no para.",v:"conectar",r:()=>cruce(EI.vaio2,SI.vaio1),ok:()=>!mHay("vaio2","vaio1"),p:["Algo sale y vuelve a entrar en el mismo lugar.","VAIO2 trae el sonido de OBS y la salida VAIO1 se lo manda a OBS. No tienen que estar unidos."],f:"OBS estaba recibiendo su propio sonido. Cada vuelta se sumaba a la anterior."},
 {t:"Los conductores casi no escuchan la música.",v:"bajar-app",r:()=>{gain[EI.vaio1][SI.a128]=-30},ok:()=>mHay("vaio1","a128")&&gain[EI.vaio1][SI.a128]>=-9,p:["Está conectada. Si se escucha bajito, es el volumen de esa conexión.","En la grilla, tocá el cruce de VAIO1 con ASIO128: en la explicación aparecen los botones para subirlo."],f:"Esa conexión estaba a −30 dB. Cada cruce de la grilla tiene su propio volumen."},
 {t:"Los conductores se escuchan entre ellos, pero en el vivo no hay voces.",v:"conectar",r:()=>cruce(EI.a128,SI.vaio1,0),ok:()=>mCr("a128","vaio1"),p:["Los micrófonos llegan bien a Matrix. Falta que vayan a OBS.","En la grilla, cruzá la fila ASIO128 con la salida VAIO1."],f:"Faltaba mandar los micrófonos a VAIO1, que es lo que recibe OBS."}]
 .map(h=>({...h,r:m=>{h.r(m);pinta()}})),
 limpia:()=>{LOGO=0;$("#sel").classList.remove("on");$("#menu").classList.remove("on");base();pintaSue();pinta()},
 mueve:()=>acomoda(),
 tapado:()=>TV.on||!!document.querySelector("#pv.on"),abre,
 empieza:()=>{fichaIni();vePan("")},fin:()=>vePan("mis")});
/* va arriba de todo, a la vista mientras se busca la solución */
$("#cuer").before(PRM.nodo);
window.RETO=()=>PRM.empieza();if(location.hash==="#practicar")vePan("mis");
