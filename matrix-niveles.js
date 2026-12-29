/* ============ LOS NIVELES DE PRACTICAR ============
   Cada nivel primero muestra cómo se hace, en el programa, y después llegan pedidos para resolverlos solo. Anda con el motor de matrix-guia.js.
   Un paso: a: cómo se arma la sala · c: fila, columna, conectar o cortar, y los dibujos · m: es la explicación, la hace el programa · tt: lo que va diciendo
   de: quién lo pide · x: el pedido · ok: lo que se dice al resolverlo · w: volumen, desde, hasta y el que queda · q: no se corre la grilla hasta la respuesta
   rev: se mira primero la columna. Todos se pueden abrir cuando se quiera: el que sigue solo está destacado. */
const NIVELES=(()=>{
const {E,S,svg}=GUIA,C_={n:"Los conductores",k:"#ffd23f",i:"voz"},P_={n:"El productor",k:"#2ee6bd",i:"aur"},O_={n:"El sonidista",k:"#b79bff",i:"aur"},U_={n:"El público",k:"#ff86cf",i:"pub"},T_={n:"En la sala",k:"#6d95ff",i:"tele"};
const x_=(e,s,v)=>cruce(EI[e],SI[s],v),lado_=(e,s,b)=>{for(const a of [0,1])on[ENT[EI[e]].p+a][SAL[SI[s]].p+b]=0},vol=(e,s,v)=>gain[EI[e]][SI[s]]=v,prod=()=>{pone("w1in",DEVI[0]);armaGrid();x_("w1in","a128",1)};
const libres=()=>["w1in","w2in","w3in","w4in"].filter(d=>!hay(ENT[EI[d]])),RUEDA=matchMedia("(hover:hover) and (pointer:fine)").matches;
/* el lugar que se eligió para el micrófono de la cámara */
let lug="w2in";
const L=[
 {h:"Conectar un sonido",s:"Que cada uno escuche lo que necesita",p:[
  {m:1,h:"Unir una fila con una columna",x:"",a:()=>x_("vaio1","a128",0),c:["vaio1","a128",1,"mus","con"],tt:["Cada fila es un sonido. VAIO1 es la música.","Cada columna es alguien que escucha. ASIO128 son los conductores.","Para unirlos se encienden los cuatro cuadritos donde se cruzan.","Listo, los conductores ya escuchan la música."]},
  {de:C_,x:"“El sonidista puso un aplauso y no lo escuchamos. ¿Nos conectás los efectos?”",a:()=>x_("vban1","a128",0),c:["vban1","a128",1,"efe","con"],ok:"“Ahora sí, gracias.” Los efectos entran por VBAN1 y salen hacia ASIO128."},
  {de:T_,x:"La tele de la sala quedó muda. Hacé que suene la música.",a:()=>x_("vaio1","w1out",0),c:["vaio1","w1out",1,"mus","tel"],ok:"La tele ya suena. Su salida es WIN1.OUT."}]},
 {h:"Cortar un sonido",s:"Sacarle a uno lo que le molesta",p:[
  {m:1,h:"Apagar una conexión",x:"",c:["vaio3","w2out",0,"win","pro"],tt:["Los avisos de Windows entran por VAIO3.","El productor los escucha en WIN2.OUT y le molestan.","Donde se cruzan está encendido. Se apagan los cuatro cuadritos.","Dejó de escucharlos. A los demás no les cambió nada."]},
  {de:P_,x:"“Los efectos me distraen. ¿Me los sacás de los auriculares?”",c:["vban1","w2out",0,"efe","pro"],ok:"“Mucho mejor.” Los conductores y el público los siguen escuchando."},
  {de:C_,x:"“La música nos tapa las voces. Sacánosla.”",c:["vaio1","a128",0,"mus","con"],ok:"“Ahora nos escuchamos bien entre nosotros.”"}]},
 {h:"Una sola oreja",s:"El lado izquierdo y el derecho",p:[
  {m:1,h:"Cada salida tiene dos lados",x:"",a:()=>lado_("vban1","a128",1),c:["vban1","a128",1,"efe","con"],tt:["Los efectos llegan bien a Matrix, por VBAN1.","La I es la oreja izquierda de los conductores y la D, la derecha.","La columna D está apagada. Por eso los escuchan de un solo lado.","Con los cuatro encendidos, suena en las dos orejas."]},
  {de:P_,x:"“La música me suena en un solo auricular. ¿Se rompió?”",a:()=>lado_("vaio1","w2out",0),c:["vaio1","w2out",1,"mus","pro"],ok:"“Ya la escucho de los dos lados.” No estaba roto, faltaba la columna I."},
  {de:C_,x:"“Entre nosotros nos escuchamos de un solo lado.”",a:()=>lado_("a128","a128",1),c:["a128","a128",1,"con","con"],ok:"“Perfecto.” Sus voces entran por ASIO128 y vuelven a ellos por el mismo equipo."}]},
 {h:"Sumar un micrófono",s:"Agregarlo y que se escuche",p:[
  {m:async h=>{const s=()=>GUIA.sl("w1in"),o=()=>$('#sel [data-d="0"]');h.z(s);h.v(s);await h.di("Un micrófono nuevo va en un lugar vacío de WIN.IN.");h.toca();await h.esp(200);const r=s().getBoundingClientRect();selector("w1in",r.left+18,r.top+r.height*.6);h.z(()=>$("#sel"));h.v(o);await h.di("Se abre una lista con lo que está enchufado. En Matrix se abre con Ctrl y clic.");h.toca();await h.esp(260);$("#sel").classList.remove("on");pone("w1in",DEVI[0]);armaGrid();pinta();const f=()=>$(`.gf[data-i="${EI.w1in}"]`);h.baja(["w1in","a128"]);h.z(s,f);h.v(null);await h.di("Ya tiene su fila en la grilla, pero todavía no lo escucha nadie.");
    const l=GUIA.cua("w1in","a128");h.z(f,()=>$(`.gp[data-o="${SI.a128}"]`),l);h.v(l[0]);await h.di("Falta conectarlo, como cualquier otro sonido.");for(const q of l){h.v(q);await h.esp(480);h.toca();await h.esp(130);on[q.dataset.r][q.dataset.c]=1;pinta()}h.v(null);await h.di("Ahora sí, los conductores lo escuchan.")},
   h:"Agregar y después conectar",x:"",pa:()=>GUIA.sl("w1in"),a:()=>{},hace:prod},
  {de:P_,x:"“Quiero escuchar el micrófono de la cámara. Primero buscale un lugar vacío.”",z:()=>libres().map(d=>GUIA.sl(d)),pa:()=>GUIA.sl(lug),t:".sl",al:t=>{const d=t.dataset.d;if(libres().includes(d)){lug=d;return true}return/^w\din$/.test(d)?"Ese lugar ya está ocupado por el micrófono del productor. Buscá uno vacío.":"Ese lugar no es para micrófonos. Buscá uno vacío que diga IN."}},
  {h:"¿Cuál es el de la cámara?",x:"Elegilo de la lista. Las cámaras web se enchufan por USB.",z:()=>[$("#sel")],pa:()=>GUIA.sl(lug),en:()=>{const r=GUIA.sl(lug).getBoundingClientRect();selector(lug,r.left+18,r.top+r.height*.6)},t:"#sel button",al:t=>t.dataset.d==="1"||"Ese es el del productor. El de la cámara dice Camera.",hace:()=>{pone(lug,DEVI[1]);armaGrid()}},
  {de:P_,x:"“Ya lo veo agregado, pero no lo escucho.”",get c(){return[lug,"w2out",1,"cam","pro"]},ok:"“Ahora sí.” Agregarlo no alcanza, siempre falta conectarlo."}]},
 {h:"Subir y bajar",s:"El volumen de una sola conexión",p:[
  {m:async h=>{const c=GUIA.cua("vaio1","a128"),f=$(`.gf[data-i="${EI.vaio1}"]`),g=$(`.gp[data-o="${SI.a128}"]`);h.z(f,g,c);h.v(c[0]);await h.di("Cada conexión tiene su propio volumen. Esta es la música en los conductores y está en 0 dB.");await h.di(RUEDA?"Se deja el mouse encima, se mantiene Ctrl y se gira la rueda.":"En Matrix se cambia con Ctrl y la rueda del mouse. Acá vas a usar los botones + y −.");while(gain[EI.vaio1][SI.a128]>-12){cambia(EI.vaio1,SI.a128,-1);await h.esp(110)}h.v(null);await h.di("Quedó en −12. Los conductores la escuchan más baja y los demás, igual que antes.")},
   h:"Bajar sin cortar",x:"",c:["vaio1","a128",1,"mus","con"]},
  {de:C_,x:"“La música casi no se escucha. Subila un poco.” "+(RUEDA?"Usá Ctrl y la rueda, o tocá la conexión.":"Tocá la conexión para cambiarle el volumen."),a:()=>vol("vaio1","a128",-24),c:["vaio1","a128",1,"mus","con"],w:[-9,3,-6],ok:"“Así está bien.” Estaba en −24, por eso casi no se escuchaba."},
  {de:P_,x:"“Los efectos me aturden. Bajalos, pero no me los saques.”",a:()=>vol("vban1","w2out",12),c:["vban1","w2out",1,"efe","pro"],w:[-20,-3,-6],ok:"“Gracias.” Estaban en +12. Por encima de 0 el sonido se puede escuchar roto."}]},
 {h:"Lo que sale en el vivo",s:"Qué escucha el público y qué no",p:[
  {m:1,rev:1,h:"La salida que va a OBS",x:"",a:()=>x_("a128","vaio1",0),c:["a128","vaio1",1,"con","viv"],tt:["La salida VAIO1 va a OBS. Lo que llega ahí, lo escucha el público.","Las voces de los conductores entran por ASIO128.","No están unidas, así que en el vivo no se escucha a nadie.","Ahora el público los escucha."]},
  {de:U_,x:"“Se rieron de un sonido que acá no se escuchó.” Mandá los efectos al vivo.",a:()=>x_("vban1","vaio1",0),c:["vban1","vaio1",1,"efe","viv"],ok:"“Ahora sí se escuchan.” Los efectos ya llegan a OBS."},
  {de:P_,x:"“Les hablé a los conductores y me escuchó todo el público. Que no me escuchen en el vivo.”",a:()=>{prod();x_("w1in","vaio1",1)},c:["w1in","vaio1",0,"pro","viv"],ok:"“Menos mal.” Los conductores lo siguen escuchando, el público no."}]},
 {h:"Detective",s:"Hay una falla y nadie te dice cuál es",p:[
  {m:1,rev:1,h:"Cómo se busca una falla",x:"",a:()=>x_("vaio3","a128",1),c:["vaio3","a128",0,"win","con"],tt:["Los conductores escuchan un ruido raro cada tanto. Primero se busca la columna de quien se queja.","Después se mira qué filas tiene encendidas. Los avisos de Windows no tendrían que llegarles.","Esa es la conexión que sobra.","Se corta y el ruido desaparece."]},
  {q:1,de:O_,x:"“Cada vez que llega un mensaje a la PC me suena en los auriculares.”",a:()=>x_("vaio3","vbanO",1),c:["vaio3","vbanO",0,"win","son"],ok:"“Listo, no suena más.” Le estaban llegando los avisos de Windows."},
  {q:1,de:U_,x:"“Se escucha todo repetido, con un eco que no para.”",a:()=>x_("vaio2","vaio1",1),c:["vaio2","vaio1",0,"obs","viv"],ok:"“Se fue el eco.” OBS estaba recibiendo su propio sonido y lo volvía a mandar."},
  {q:1,de:U_,x:"“Los vemos hablar, pero no se escucha a nadie.”",a:()=>x_("a128","vaio1",0),c:["a128","vaio1",1,"con","viv"],ok:"“¡Volvieron las voces!” Los micrófonos no estaban llegando a OBS."}]},
 {h:"En vivo",s:"Cinco pedidos seguidos, con reloj",reloj:1,p:[
  {s:1,bt:"Empezar",h:"Empieza el programa",x:"Van a llegar cinco pedidos seguidos. Resolvé uno y aparece el siguiente. El reloj corre, pero no hay límite de tiempo.",z:()=>[$("#gridwin")]},
  {q:1,de:C_,x:"“Ya arrancó la música y nosotros no la escuchamos.”",a:()=>x_("vaio1","a128",0),c:["vaio1","a128",1,"mus","con"],ok:"“Ahora sí.”"},
  {q:1,de:P_,x:"“Me siguen sonando los avisos de Windows. Sacámelos.”",c:["vaio3","w2out",0,"win","pro"],ok:"“Gracias, así me concentro.”"},
  {q:1,de:U_,x:"“Aplaudieron y acá no se escuchó nada.”",a:()=>x_("vban1","vaio1",0),c:["vban1","vaio1",1,"efe","viv"],ok:"“Ahora sí se escuchan los aplausos.”"},
  {q:1,de:O_,x:"“Me quedé sin escuchar OBS. No sé qué está saliendo.”",a:()=>x_("vaio2","vbanO",0),c:["vaio2","vbanO",1,"obs","son"],ok:"“Ya escucho lo mismo que el público.”"},
  {q:1,de:C_,x:"“El productor nos habla y lo escuchamos de una sola oreja.”",a:()=>{prod();lado_("w1in","a128",1)},c:["w1in","a128",1,"pro","con"],ok:"“Perfecto, de los dos lados.”"}]}];
const lee=()=>{try{return JSON.parse(localStorage["mx-niveles"])||{}}catch(e){return{}}},D=Object.assign({e:[],r:0},lee()),guarda=()=>{try{localStorage["mx-niveles"]=JSON.stringify(D)}catch(e){}};
const estre=(n,j)=>`<span class="esn" role="img" aria-label="${n} de 3 estrellas">${[0,1,2].map(k=>`<svg viewBox="0 0 24 24" aria-hidden="true" class="${k<n?"si":""}" style="--j:${k}"><path d="M12 2l3 6.300 7 .900-5.100 4.800 1.300 6.900L12 17.600 5.800 20.900l1.300-6.900L2 9.200l7-.900z"/></svg>`).join("")}</span>`;
const reloj=s=>`${s/60|0}:${String(Math.floor(s%60)).padStart(2,"0")}`;
let fin=null;
L.forEach((l,n)=>{l.n=n;l.t=`Nivel ${n+1}`;
 /* una estrella por terminarlo, otra por no pedir ayuda y otra por no equivocarse */
 l.fin=(err,ayu,seg)=>{const e=1+!ayu+!err;fin={e,err,ayu,seg,rec:!!l.reloj&&(!D.r||seg<D.r)};D.e[n]=Math.max(D.e[n]||0,e);if(fin.rec)D.r=seg;guarda();if(e===3&&!document.documentElement.classList.contains("quieto")&&!matchMedia("(prefers-reduced-motion:reduce)").matches)setTimeout(papel,520)};
 l.gana=()=>{const u=n===L.length-1,to=u&&L.every((_,k)=>D.e[k]),{e,err,ayu,seg,rec}=fin;return`<div class="gan"><h3 tabindex="-1">${to?"¡Terminaste los niveles!":`¡Nivel ${n+1} superado!`}</h3>${estre(e)}<p>${l.reloj?`Resolviste todo en ${reloj(seg)}. ${rec?"Es tu mejor tiempo. ":`Tu mejor tiempo es ${reloj(D.r)}. `}`:""}${e===3?"Sin errores y sin ayuda.":err&&ayu?"Repetilo sin ayuda y sin errores para ganar las que faltan.":err?`${err===1?"Tuviste un error":`Tuviste ${err} errores`}. Sin errores ganás la que falta.`:"Sin usar la ayuda ganás la que falta."}</p><div class="bo"><button data-a="otra">Repetir</button><button class="go" data-a="${u?"fin":"prox"}">${u?"Ver los niveles":"Siguiente nivel"}</button></div></div><button class="xx" data-a="fin" aria-label="Volver a los niveles">✕</button>`}});
function papel(){const c=document.querySelector("#gre .ca0:has(.gan)");if(!c)return;for(let k=0;k<34;k++){const i=document.createElement("i"),a=Math.random()*6.3,d=90+Math.random()*170;i.className="pap";i.style.background=["#2f7bff","#8a3cff","#ff2d6f","#ffd23f"][k%4];c.append(i);i.animate([{transform:"translate(0,0) scale(.4)"},{transform:`translate(${Math.cos(a)*d}px,${Math.sin(a)*d*.7}px) rotate(${a*200}deg)`,offset:.35},{transform:`translate(${Math.cos(a)*d*1.15}px,${Math.sin(a)*d*.7+260}px) rotate(${a*500}deg)`,opacity:.2}],{duration:1500+Math.random()*700,easing:"cubic-bezier(.2,.7,.5,1)"}).finished.then(()=>i.remove())}}
/* ---- la lista, en el panel Practicar ---- */
const caja=$("#mis"),nodo=document.createElement("div");nodo.className="niv";caja.querySelector(".hac").remove();caja.prepend(nodo);
function pintaN(){const s=L.findIndex((_,n)=>!D.e[n]),h=L.filter((_,n)=>D.e[n]).length,t=D.e.reduce((a,b)=>a+(b||0),0);
 nodo.innerHTML=`<h3>Niveles</h3><p>${h?`${h===L.length?"Los terminaste todos":`Pasaste ${h} de ${L.length}`}. Tenés ${t} de ${L.length*3} estrellas.`:"Primero ves cómo se hace y después lo hacés vos."}</p><ol>${L.map((l,n)=>`<li class="${D.e[n]?"ya":n===s?"sig":""}"><button data-n="${n}"><i>${n+1}</i><span>${l.h}${n===s?`<small>${l.s}</small>`:""}</span>${D.e[n]?estre(D.e[n]):n===s?"<em>Jugar</em>":""}</button></li>`).join("")}</ol>`}
const marca_=v=>document.documentElement.classList.toggle("ennivel",v);
const juega=n=>{if(PRM.activo())PRM.fin();MAPA.cierra();marca_(true);GUIA.nivel(L[n])},ve=()=>{marca_(false);$("#gs").scrollTo({left:0,top:0,behavior:"instant"});pintaSue();pintaN();vePan("mis");$("#pan").scrollTop=0;requestAnimationFrame(()=>nodo.querySelector(".sig")?.scrollIntoView({block:"nearest"}))};
nodo.addEventListener("click",e=>{const b=e.target.closest("[data-n]");if(b){e.stopPropagation();juega(+b.dataset.n)}});pintaN();
return{L,juega,ve,D}})();
