/* ============ LOS NIVELES DE LA GUÍA DE CONEXIONES, EN LA PESTAÑA APRENDER ============
   Cada nivel es un tramo de "Conectar toda la sala" (conexiones-armar.js). Los lugares de antes ya están conectados y los de después no aparecen.
   h: título · q: de qué trata · x: por dónde se empieza y por qué · hoy: los lugares que se conectan · y, f: al terminar */
const NIVE=(()=>{
const L=[
 {id:"mics",h:"Los micrófonos y su mixer",q:"Cinco voces que se juntan en un solo sonido.",hoy:["mics","mixer"],x:"Cada micrófono lleva una voz, y el mixer las junta. Primero enchufá los cables a los micrófonos.",y:"Ya sabés conectar los micrófonos",f:"Cada uno va en el canal de su número. Así, si alguien suena bajo, sabés qué palanca tocar."},
 {id:"son",h:"El mixer del sonidista",q:"Su voz va por un camino aparte.",hoy:["ms","son"],x:"El sonidista también habla. Usa otro mixer para manejar su volumen sin tocar el de los conductores.",y:"El sonidista ya tiene su sonido",f:"De cada mixer sale un solo cable. En el próximo nivel los dos se juntan."},
 {id:"placa",h:"La Focusrite",q:"La placa que pasa el sonido a la PC.",hoy:["placa"],x:"De cada mixer cuelga un cable. Los dos van a la Focusrite, que pasa el sonido a la computadora. Agarrá uno de la punta y llevalo.",y:"Ya sabés conectar la Focusrite",f:"Adelante entran las voces. De atrás salen un cable para la PC y otro para los auriculares."},
 {id:"pc",h:"El productor y la PC",q:"Las voces llegan a la computadora que transmite.",hoy:["mp","pc"],x:"El cable USB-C de la Focusrite le lleva las voces a la PC. Llevalo hasta ahí.",y:"Las voces ya llegan al vivo",f:"El micrófono del productor va derecho a la PC. Por eso lo escuchan los conductores y el público no."},
 {id:"amp",h:"Los auriculares de los conductores",q:"El camino de vuelta.",hoy:["amp"],x:"Lo que tienen que escuchar los conductores vuelve a la Focusrite y sale por este cable. Llevalo al equipo que lo reparte.",y:"Los conductores ya se escuchan",f:"El amplificador recibe un solo cable y lo reparte. Cada conductor tiene su propia perilla."},
 {id:"lap",h:"La notebook del sonidista",q:"Los efectos y la música, por Wi-Fi.",hoy:["lap"],x:"La notebook manda los efectos a la PC por Wi-Fi, sin cable. Solo falta enchufar los auriculares del sonidista. Llevalos hasta ahí.",y:"El sonidista ya escucha el programa",f:"Por Wi-Fi van los efectos y vuelve lo mismo que escucha el público."},
 {id:"sala",h:"Toda la sala",q:"Todos los cables, desde cero.",x:"Está todo desconectado y los volúmenes, abajo. Se empieza por los micrófonos.",y:"Toda la sala está conectada",f:"Mirá cómo viaja el sonido, desde los micrófonos hasta el vivo."}];
const H=HECHO("cx-niveles");let n=0,mudo=false;
const etapa=k=>L[k].hoy&&{hoy:new Set(L[k].hoy),ya:new Set(L.slice(0,k+1).flatMap(l=>l.hoy))};
function va(k){n=k;AP.cierra("apr");mudo=true;ARMAR.entra(etapa(k)||null);mudo=false;}
const nada=()=>{if(ARMAR.on)ARMAR.para();falla=quedo=null;pone("");actual=null;S=nuevoEstado();OIDO="aire";ajusta();ponMenu("no",true);luz(null);marca([])};
const AP=APRENDER({n:"a conectar la sala",caja:document.querySelector(".tabs"),guia:{h:"Cómo viaja el sonido",q:"La idea, desde cero y sin el mapa.",hecho:GUIA.hecho,f:()=>GUIA.abre(0)},
 niveles:()=>L.map((l,k)=>({h:l.h,q:l.q,y:H.tiene(l.id),f:()=>va(k)})),
 prob:{q:"Algo anda mal en la sala y vos tenés que encontrar qué es. Salen al azar, con el mapa completo.",n:()=>HECHOS.size,N:FA_N(),f:()=>{sitF="";cola=[];prob()},
  l:()=>SIT.map(([k,h])=>{const l=deSit(k),y=l.filter(f=>HECHOS.has(f.t)).length;return{h,e:y?`${y} de ${l.length}`:"",f:()=>{sitF=k;cola=[];prob()}}})},
 va:k=>{if(listo()){mudo=true;nada();mudo=false;if(k!=="def")hash(k==="pro"?"problemas":"")}},def:()=>{if(listo())pon("ver")},
 marca:p=>{document.querySelectorAll(".tabs [data-apr]").forEach(b=>b.classList.toggle("on",b.dataset.apr===p));if(listo())indica()}});
/* conexiones.js carga después: hasta entonces solo se marca la pestaña */
function listo(){return!!window.cxListo}
function FA_N(){return{toString:()=>String(FA.length)}}
const prob=()=>{mudo=true;pestana("fal");mudo=false;nueva()};
return{va,L,AP,H,etapa,get l(){return L[n]},get n(){return n},get sig(){return n<L.length-1},gana:()=>H.suma(L[n].id),sigueN:()=>n<L.length-1?va(n+1):AP.abre("pro"),sale:()=>AP.abre("apr"),
 /* cuando el mapa pasa a otra cosa, la pestaña de arriba lo acompaña */
 sigue:m=>{if(!mudo)AP.cierra(m==="fal"?"pro":"def")},
 entra(h){window.cxListo=1;if(h==="problemas"||h==="practicar")AP.abre("pro");else if(h==="falla"){AP.cierra("pro");prob()}else if(h==="cables")va(6);else if(!h||h==="guia"||h==="aprender"){inicio();if(GUIA.on)AP.cierra("apr");else AP.abre("apr")}else return false;return true}}})();
