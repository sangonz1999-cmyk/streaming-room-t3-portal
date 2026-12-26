/* Panel de al lado de ConsolaOBS: dice en palabras cómo está sonando y propone tareas que se tildan solas.
   En la compu va a la derecha. En el celular, en la pestaña Practicar. */
/* al entrar se ve solo lo que está al aire, sin las líneas de colores. Los tutoriales usan la pantalla completa */
S.otras=0;S.cl=0;pinta();
const lado=document.createElement("aside");lado.id="lado";lado.setAttribute("aria-label","Cómo suena y tareas para practicar");
lado.innerHTML=`<section class="suena"><h3>Así suena al aire</h3><div class="ba3">${[["loc","Voces"],["mus","Música"],["efe","Efectos"]].map(([k,n])=>`<span>${n}</span><u data-l="${k}"><i></i></u>`).join("")}</div><p class="dic" role="status"></p><button id="lSon"></button></section>
<section class="hac"><h3>Probá hacerlo vos</h3><ul></ul></section>
<section class="esA"><label>Escena al aire<select id="lEsc">${ESCENAS.map((n,i)=>`<option value="${i}">${n}</option>`).join("")}</select></label><p>La cambia el productor en OBS. Cambiala y mirá qué sonidos quedan.</p></section>`;
const lq=s=>lado.querySelector(s),oculto=()=>TV_ON()||document.querySelector("#pv.on");
/* t: qué hacer · v: tutorial que lo muestra · d: qué se ilumina · s: ¿está hecho? (m guarda lo que ya pasó) */
const TAR=[
 {t:"Bajá la música hasta −25 dB",v:"volumen",d:()=>[caj("mus")?.querySelector(".fa")],s:()=>src("mus").db<=-25},
 {t:"Muteá a los conductores y volvé a activarlos",v:"silenciar",d:()=>[caj("loc")?.querySelector(".mt")],s:m=>{if(src("loc").mute)m.a=1;return m.a&&!src("loc").mute}},
 {t:"Poné un tema de fondo",v:"musica",d:()=>[$("#mini .bl"),$("#mini .pl")],s:()=>S.mus.on},
 {t:"Tirá un aplauso",v:"efecto",d:()=>[$$(".pd").find(e=>pad(+e.dataset.p)?.n==="Aplausos")],p:"pe",s:()=>SON&&pad(SON.id)?.n==="Aplausos"},
 {t:"Escuchá a los conductores en tus auriculares",v:"auricular",d:()=>[caj("loc")?.querySelector(".mo")],s:()=>src("loc").mon>0},
 {t:"Encontrá “Suspenso” con el buscador",v:"buscar",d:()=>[$(".bus")],p:"pe",s:()=>nor($("#qE").value).startsWith("sus")}];
lq("ul").innerHTML=TAR.map((h,i)=>`<li><button class="ta" data-t="${i}"><b></b><span>${h.t}</span></button><button class="ver" data-m="${i}" title="Mostrame cómo" aria-label="Mostrame cómo: ${h.t}"></button></li>`).join("");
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
const suenaL=()=>{const p=OIR==="no"||!AU;return p?"Activar el sonido":"Silenciar"};
function pintaL(){if(document.hidden||!lado.offsetWidth)return;
 for(const k of["loc","mus","efe"]){const f=src(k),x=enEsc(f)&&!f.mute&&!f.ocu&&f.mon!==1&&S.con?nivel(f):-99;lq(`[data-l=${k}]`).style.setProperty("--l",lim((x+60)/60,0,1).toFixed(3))}
 const[t,mal]=comoSuena();if(t!==dich){dich=t;const p=lq(".dic");p.textContent=t;p.classList.toggle("mal",!!mal);if(!document.documentElement.classList.contains("quieto"))p.animate([{opacity:.2,transform:"translateY(5px)"},{}],{duration:260,easing:"ease-out"})}
 const b=lq("#lSon"),s=suenaL();if(b.textContent!==s)b.textContent=s;const e=lq("#lEsc");if(document.activeElement!==e)e.value=S.esc}
setInterval(pintaL,70);
/* las tareas se miran aunque el panel no esté a la vista (en el celular está en otra pestaña) */
setInterval(()=>{if(oculto()||EXP)return;TAR.forEach((h,i)=>{if(h.ok||!h.s(h.m||(h.m={})))return;h.ok=1;const l=lq("ul").children[i];l.classList.add("si");apaga();if(!lado.offsetWidth)aviso("✓ "+h.t);if(TAR.every(q=>q.ok))lq(".hac h3").textContent="¡Listo! Ya sabés lo básico"})},200);
/* tocar una tarea pasa a Probar y marca dónde se hace */
let mar=0;const apaga=()=>{clearTimeout(mar);$$(".aca").forEach(e=>e.classList.remove("aca"))};
lado.addEventListener("click",e=>{const v=e.target.closest(".ver"),t=e.target.closest(".ta");if(v)return abre(TAR[v.dataset.m].v);
 if(e.target.id==="lSon"){if(AU&&OIR!=="no")OIR="no";else{OIR="pub";prende()}pintaOir();return pintaL()}
 if(!t)return;const h=TAR[t.dataset.t];if(EXP)modoExp(false,1);if(innerWidth<=1100&&window.PRIMERA)PRIMERA.panel(h.p||"pf");apaga();const l=h.d().filter(Boolean);l.forEach(q=>q.classList.add("aca"));l[0]?.scrollIntoView({block:"nearest",inline:"center"});mar=setTimeout(apaga,6000)});
lq("#lEsc").onchange=e=>{vaEsc(+e.target.value);e.target.blur()};
const pone2=()=>{const c=innerWidth<=1100,d=c?$("#cuer"):$("#todo");if(lado.parentNode!==d)d.append(lado)};pone2();addEventListener("resize",pone2);
