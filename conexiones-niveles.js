/* ============ LOS NIVELES DE LA GUÍA DE CONEXIONES, EN LA PESTAÑA APRENDER ============
   Cada nivel es un tramo de "Conectar toda la sala" (conexiones-armar.js). Los lugares de antes ya están conectados y los de después no aparecen.
   Los seis juntos son la sala entera: ningún cable se conecta dos veces.
   pr: qué es cada equipo nuevo [equipos, título, texto]
   h: título · q: de qué trata · hoy: los lugares que se conectan · y, f: al terminar */
const NIVE=(()=>{
const L=[
 {id:"mics",h:"Los micrófonos y su mixer",q:"Cinco voces que se juntan en un solo sonido.",hoy:["mics","mixer"],pr:[[["m0","m1","m2","m3","m4"],"Estos son los micrófonos","Toman la voz de los conductores. Hay uno para cada uno, y ahora están desconectados."],[["mixer"],"Este es el mixer","Recibe los cinco micrófonos y los junta en un solo sonido. Con sus palancas se sube o se baja cada voz."]],y:"Ya sabés conectar los micrófonos",f:"Cada uno va en el canal de su número. Así, si alguien suena bajo, sabés qué palanca tocar."},
 {id:"son",h:"El mixer del sonidista",q:"Su voz va por un camino aparte.",hoy:["ms","son"],pr:[[["mprod"],"El micrófono del sonidista","El sonidista también habla en el programa, así que tiene su propio micrófono."],[["mc4u"],"El mixer del sonidista","Es más chico y solo recibe su voz. Así maneja su volumen sin tocar el de los conductores."]],y:"El sonidista ya tiene su sonido",f:"De cada mixer sale un solo cable. En el próximo nivel los dos se juntan."},
 {id:"placa",h:"La Focusrite",q:"La placa que pasa el sonido a la PC.",hoy:["placa"],pr:[[["placa"],"Esta es la Focusrite","Es la placa de sonido. Recibe los dos mixers y le pasa el sonido a la computadora."]],y:"Ya sabés conectar la Focusrite",f:"Adelante entran las voces. De atrás salen un cable para la PC y otro para los auriculares."},
 {id:"pc",h:"El productor y la PC",q:"Las voces llegan a la computadora que transmite.",hoy:["mp","pc"],pr:[[["pc"],"Esta es la PC del stream","Es la computadora que manda el programa a internet."],[["mcha","aprod"],"El puesto del productor","El productor tiene un micrófono para hablarles a los conductores y auriculares para escuchar el programa."]],y:"Las voces ya llegan al vivo",f:"El micrófono del productor va derecho a la PC. Por eso lo escuchan los conductores y el público no."},
 {id:"amp",h:"Los auriculares de los conductores",q:"El camino de vuelta.",hoy:["amp"],pr:[[["a0","a1","a2","a3","a4"],"Los auriculares de los conductores","Con ellos escuchan la música, los efectos y al productor."],[["amp0"],"Este es el amplificador","Recibe un solo cable y reparte ese sonido entre los cinco auriculares."]],y:"Los conductores ya se escuchan",f:"El amplificador recibe un solo cable y lo reparte. Cada conductor tiene su propia perilla."},
 {id:"lap",h:"La notebook del sonidista",q:"Los efectos y la música, por Wi-Fi.",hoy:["lap"],pr:[[["lap"],"La notebook del sonidista","Desde acá salen los efectos y la música. Le llegan a la PC por Wi-Fi, sin ningún cable."],[["ason"],"Los auriculares del sonidista","Es lo único que falta enchufar. Con ellos escucha lo mismo que el público."]],y:"Conectaste toda la sala",f:"El sonido ya viaja desde los micrófonos hasta el vivo y vuelve a los auriculares. Ahora podés practicar con cosas que fallan."}];
const H=HECHO("cx-niveles");let n=0,mudo=false;
const etapa=k=>L[k].hoy&&{hoy:new Set(L[k].hoy),ya:new Set(L.slice(0,k+1).flatMap(l=>l.hoy))};
/* el primero que falta: ahí se sigue */
const prox=()=>L.findIndex(l=>!H.tiene(l.id)),sigo=()=>{const k=prox();k<0?AP.abre("pro"):va(k)};
function va(k){ACOSTAR(()=>{n=k;AP.cierra("apr");mudo=true;ARMAR.entra(etapa(k)||null);mudo=false})}
const cartel=()=>{const b=document.querySelector("#emp"),k=prox();if(b)b.textContent=k<0?"Practicar con problemas":k?"Seguir con el nivel "+(k+1):"Aprender a conectar"};
const nada=()=>{if(ARMAR.on)ARMAR.para();falla=quedo=null;pone("");actual=null;S=nuevoEstado();OIDO="aire";ajusta();ponMenu("no",true);luz(null);marca([])};
const AP=APRENDER({n:"a conectar la sala",caja:document.querySelector(".tabs"),sub:"Son seis niveles y entre todos se conecta la sala entera. Cada uno sigue donde quedó el anterior.",
 niveles:()=>L.map((l,k)=>({h:l.h,q:l.q,y:H.tiene(l.id),f:()=>va(k)})),
 prob:{q:"Algo anda mal en la sala y vos tenés que encontrar qué es. Salen al azar, con el mapa completo.",n:()=>HECHOS.size,N:FA_N(),f:()=>{sitF="";cola=[];prob()},
  l:()=>SIT.map(([k,h])=>{const l=deSit(k),y=l.filter(f=>HECHOS.has(f.t)).length;return{h,e:y?`${y} de ${l.length}`:"",f:()=>{sitF=k;cola=[];prob()}}})},
 va:k=>{if(listo()){mudo=true;nada();mudo=false;if(k!=="def")hash(k==="pro"?"problemas":"")}},def:()=>{if(listo())pon("ver")},
 marca:p=>{document.querySelectorAll(".tabs [data-apr]").forEach(b=>b.classList.toggle("on",b.dataset.apr===p));cartel();if(listo())indica()}});
/* conexiones.js carga después: hasta entonces solo se marca la pestaña */
function listo(){return!!window.cxListo}
function FA_N(){return{toString:()=>String(FA.length)}}
const prob=()=>{mudo=true;pestana("fal");mudo=false;nueva()};
return{va,sigo,L,AP,H,etapa,get l(){return L[n]},get n(){return n},get sig(){return n<L.length-1},gana:()=>H.suma(L[n].id),sigueN:()=>n<L.length-1?va(n+1):AP.abre("pro"),sale:()=>AP.abre("apr"),
 /* cuando el mapa pasa a otra cosa, la pestaña de arriba lo acompaña */
 sigue:m=>{if(!mudo)AP.cierra(m==="fal"?"pro":"def")},
 entra(h){window.cxListo=1;if(h==="problemas"||h==="practicar")AP.abre("pro");else if(h==="falla"){AP.cierra("pro");prob()}else if(h==="cables")va(Math.max(0,prox()));else if(h==="aprender"){inicio();AP.abre("apr")}else if(!h||h==="guia")AP.abre("def");else return false;return true}}})();
