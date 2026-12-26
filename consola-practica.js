/* Panel de al lado de ConsolaOBS: dice en palabras cómo está sonando, propone tareas y arma problemas para resolver (practica.js).
   En la compu va a la derecha. En el celular, en la pestaña Practicar, y el problema queda arriba de todo. */
/* al entrar se ve solo lo que está al aire, sin las líneas de colores. Los tutoriales usan la pantalla completa */
const arranque=()=>{if(SON)cortaPad();S=nuevo();S.otras=0;S.cl=0};arranque();pinta();
const lado=document.createElement("aside");lado.id="lado";lado.setAttribute("aria-label","Cómo suena y para practicar");
lado.innerHTML=`<section class="suena"><h3>Así suena al aire</h3><div class="ba3">${[["loc","Voces"],["mus","Música"],["efe","Efectos"]].map(([k,n])=>`<span>${n}</span><u data-l="${k}"><i></i></u>`).join("")}</div><p class="dic" role="status"></p><button id="lSon"></button></section>
<section id="lPrac"></section>
<section class="esA"><label>Escena al aire<select id="lEsc">${ESCENAS.map((n,i)=>`<option value="${i}">${n}</option>`).join("")}</select></label><p>La cambia el productor en OBS. Cambiala y mirá qué sonidos quedan.</p></section>`;
const lq=s=>lado.querySelector(s),chicaL=()=>innerWidth<=1100;
const TAR=[
 {t:"Bajá la música hasta −25 dB",v:"volumen",d:()=>[caj("mus")?.querySelector(".fa")],s:()=>src("mus").db<=-25},
 {t:"Muteá a los conductores y volvé a activarlos",v:"silenciar",d:()=>[caj("loc")?.querySelector(".mt")],s:m=>{if(src("loc").mute)m.a=1;return m.a&&!src("loc").mute}},
 {t:"Poné un tema de fondo",v:"musica",d:()=>[$("#mini .bl"),$("#mini .pl")],s:()=>S.mus.on},
 {t:"Tirá un aplauso",v:"efecto",d:()=>[$$(".pd").find(e=>pad(+e.dataset.p)?.n==="Aplausos")],p:"pe",s:()=>SON&&pad(SON.id)?.n==="Aplausos"},
 {t:"Escuchá a los conductores en tus auriculares",v:"auricular",d:()=>[caj("loc")?.querySelector(".mo")],s:()=>src("loc").mon>0},
 {t:"Encontrá “Suspenso” con el buscador",v:"buscar",d:()=>[$(".bus")],p:"pe",s:()=>nor($("#qE").value).startsWith("sus")}];
const conMusica=()=>{S.mus.i=0;S.mus.on=true},aplauso=()=>S.pad.find(p=>p.n==="Aplausos");
const RETOS=[
 {t:"Los conductores hablan, pero el público no los escucha.",v:"silenciar",r:()=>{src("loc").mute=true},ok:()=>!src("loc").mute,p:["Compará la tarjeta de los conductores con las otras dos.","Hay un botón en rojo, abajo a la izquierda."],f:"Los conductores estaban muteados."},
 {t:"El público se queja: con la música no se entiende lo que dicen.",v:"volumen",r:()=>{conMusica();src("mus").db=-3},ok:()=>{const f=src("mus");return S.mus.on&&!f.mute&&f.db<=-12&&f.db>-45},p:["La música tiene que seguir, pero por debajo de las voces.","Arrastrá hacia abajo el control de la tarjeta Música."],f:"La música estaba al mismo volumen que las voces. De fondo va bastante más baja."},
 {t:"Tirás un aplauso y no lo escucha nadie.",v:"silenciar",r:()=>{src("efe").mute=true},ok:()=>!src("efe").mute,p:["Todos los efectos salen por una sola tarjeta.","La tarjeta Efectos de sonido está muteada."],f:"Estaba muteada la tarjeta de los efectos, así que no salía ninguno."},
 {t:"Vos escuchás la música perfecto, pero al público no le llega.",v:"auricular",r:()=>{conMusica();src("mus").mon=1},ok:()=>src("mus").mon!==1&&!src("mus").mute&&S.mus.on,p:["Si vos la escuchás, la música está sonando. Lo que falla es a quién le llega.","Mirá el color del auricular de la tarjeta Música: en azul, la escuchás solo vos."],f:"El auricular estaba en azul: la música sonaba solo para vos. En verde la escuchan los dos."},
 {t:"No aparece ninguna tarjeta y no podés cambiar nada.",v:"conectar",r:()=>{S.con=false},ok:()=>S.con,p:["La consola maneja el sonido de OBS. Si no están unidos, no puede hacer nada.","Arriba a la derecha dice DESCONECTADO. Tocalo."],f:"La consola había perdido la conexión con OBS."},
 {t:"Desapareció la tarjeta de los conductores.",v:"ocultar",r:()=>{ocultar(src("loc"));S.ocultas=0},ok:()=>!src("loc").ocu,p:["No se borró: está oculta.","En el menú ☰ de Fuentes de audio, tildá “Fuentes ocultas”.","Ahora hacé clic derecho en la tarjeta (con el dedo, mantenela apretada) y elegí “Mostrar fuente”."],f:"La fuente estaba oculta. Al ocultarla, además, se mutea."},
 {t:"Las voces se cortan: cuando hablan bajito, desaparecen.",v:"filtros",r:()=>{src("loc").fil.push(fNuevo("pue",{op:-12,cl:-14}))},ok:()=>!src("loc").fil.some(q=>q.t==="pue"&&q.on&&q.v.op>-24),p:["El volumen está bien. Hay algo que corta lo que suena bajo.","Elegí la tarjeta de los conductores y abrí Filtros.","La “Puerta anti-ruidos” deja pasar solo lo que supera su umbral. Bajá el umbral de apertura o apagala con el ojito."],f:"La puerta anti-ruidos tenía el umbral muy alto y se comía las voces."},
 {t:"El aplauso suena bajísimo. Los demás efectos, bien.",r:()=>{aplauso().vol=10},ok:()=>aplauso().vol>=70,p:["Si es un solo efecto, el problema está en ese efecto y no en la tarjeta.","Hacé clic derecho en el aplauso (con el dedo, mantenelo apretado): ahí tiene su propio volumen."],f:"Cada efecto tiene su propio volumen, y el del aplauso estaba casi en cero."},
 {t:"A los conductores se los escucha muy bajito.",v:"volumen",r:()=>{src("loc").db=-34},ok:()=>src("loc").db>=-12,p:["Mirá hasta dónde llega la barra de color cuando hablan.","Subí el control de la tarjeta Conductores."],f:"El volumen de los conductores estaba muy abajo."}];
const hayTut=v=>TODO.some(h=>h.id===v&&h.p)?v:null;for(const h of RETOS)h.v=hayTut(h.v);
const PRA=PRACTICA({caja:lq("#lPrac"),tareas:TAR,
 retos:RETOS.map(h=>({...h,r:m=>{h.r(m);pinta()}})),limpia:()=>{cierraM();$("#vens").innerHTML="";arranque();$("#qE").value="";pinta()},
 tapado:()=>TV_ON()||!!document.querySelector("#pv.on")||EXP&&!PRA.activo(),abre,avisa:aviso,
 va:h=>{if(EXP)modoExp(false,1);if(chicaL()&&window.PRIMERA)PRIMERA.panel(h.p||"pf")},
 empieza:()=>{if(EXP)modoExp(false,1);if(chicaL()&&window.PRIMERA)PRIMERA.panel("pf")},fin:()=>{if(chicaL()&&window.PRIMERA)PRIMERA.panel("la")}});
/* lo que se escucha, dicho en palabras. Devuelve [frase, ¿está mal?] */
function comoSuena(){const v=src("loc"),m=src("mus"),su=S.mus.on&&S.mus.i>=0&&enEsc(m)&&!m.mute&&!m.ocu&&m.mon!==1;
 if(!S.con)return["La consola no está conectada con OBS.",1];
 if(!enEsc(v))return[su?"En esta escena los micrófonos no salen. Se escucha la música.":"En esta escena los micrófonos no salen al aire.",0];
 if(v.mute||v.ocu)return["Los conductores están muteados: el público no los escucha.",1];
 if(v.mon===1)return["A los conductores los escuchás solo vos. El público, no.",1];
 if(v.db<-20)return["Las voces están muy bajas.",1];
 if(su&&m.db>v.db-9)return["La música tapa las voces. Bajala un poco.",1];
 return[su?"Se entiende bien: la música queda por debajo de las voces.":"Se escuchan las voces, sin música de fondo.",0]}
let dich="";
const suenaL=()=>OIR==="no"||!AU?"Activar el sonido":"Silenciar";
function pintaL(){if(document.hidden||!lado.offsetWidth)return;
 for(const k of["loc","mus","efe"]){const f=src(k),x=enEsc(f)&&!f.mute&&!f.ocu&&f.mon!==1&&S.con?nivel(f):-99;lq(`[data-l=${k}]`).style.setProperty("--l",lim((x+60)/60,0,1).toFixed(3))}
 /* con un problema sin resolver no se dice qué es: hay que encontrarlo */
 const[t,mal]=PRA.activo()&&!PRA.listo()?["Mirá las barras y buscá qué anda mal.",0]:comoSuena();if(t!==dich){dich=t;const p=lq(".dic");p.textContent=t;p.classList.toggle("mal",!!mal);if(!document.documentElement.classList.contains("quieto"))p.animate([{opacity:.2,transform:"translateY(5px)"},{}],{duration:260,easing:"ease-out"})}
 const b=lq("#lSon"),s=suenaL();if(b.textContent!==s)b.textContent=s;const e=lq("#lEsc");if(document.activeElement!==e)e.value=S.esc}
setInterval(pintaL,70);
lado.addEventListener("click",e=>{if(e.target.id!=="lSon")return;if(AU&&OIR!=="no")OIR="no";else{OIR="pub";prende()}pintaOir();pintaL()});
lq("#lEsc").onchange=e=>{vaEsc(+e.target.value);e.target.blur()};
const pone2=()=>{const c=chicaL(),d=c?$("#cuer"):$("#todo");if(lado.parentNode!==d)d.append(lado);if(c){if(PRA.nodo.parentNode!==$("#prog"))$("#prog").prepend(PRA.nodo)}else if(PRA.nodo.parentNode!==lado)lado.prepend(PRA.nodo)};pone2();addEventListener("resize",pone2);window.RETO=()=>PRA.empieza();
