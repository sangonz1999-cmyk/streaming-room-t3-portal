/* Practicar: tareas que se tildan solas y problemas para resolver. Lo usan ConsolaOBS, Matrix y OBS.
   PRACTICA({caja, tareas, retos, limpia, tapado, abre, va, pierde}) devuelve {nodo: el cartel del problema, activo(), empieza(n)}
   tareas: t qué hacer · v tutorial que lo muestra · d qué se ilumina · s(m) si ya está hecho (m guarda lo que pasó)
   retos:  t qué está pasando · p pistas, de la más general a la más clara · f qué era · r() lo rompe · ok(m) si ya está arreglado · v tutorial */
function PRACTICA(o){
 const Q=(s,r=document)=>r.querySelector(s),caja=o.caja,nodo=document.createElement("div");nodo.className="reto";nodo.hidden=true;nodo.setAttribute("aria-live","polite");
 caja.classList.add("prac");
 caja.innerHTML=`<div class="pro0"><h3>Resolvé el problema</h3><p>Algo se rompe y vos tenés que encontrar qué es.</p><button class="dale"></button></div><div class="hac"><h3>Probá hacerlo vos</h3><ul>${o.tareas.map((h,i)=>`<li><button class="ta" data-t="${i}"><b></b><span>${h.t}</span></button>${h.v?`<button class="ver" data-m="${i}" title="Mostrame cómo" aria-label="Mostrame cómo: ${h.t}"></button>`:""}</li>`).join("")}</ul></div>`;
 let act=null,m={},pi=0,listo=false,cola=[],mar=0,tapo=false;const N=o.retos.length,hechos=new Set;/* llave: dónde se guardan los que ya se resolvieron */if(o.llave)try{for(const i of JSON.parse(localStorage[o.llave]||"[]"))if(i<N)hechos.add(i)}catch(e){}
 const guarda=()=>{if(o.llave)try{localStorage[o.llave]=JSON.stringify([...hechos])}catch(e){}};let tot=hechos.size;
 const apaga=()=>{clearTimeout(mar);document.querySelectorAll(".aca").forEach(e=>e.classList.remove("aca"))};
 const dale=()=>{Q(".dale",caja).textContent=!hechos.size?"Dame un problema":hechos.size<N?`Otro problema (${hechos.size} de ${N})`:"Empezar de nuevo"};dale();
 /* con un problema abierto, arriba a la izquierda va Salir en lugar de Volver: vuelve a la lista y no al portal */
 const volv=Q("#volver"),sal=document.createElement("button");sal.className="pvsal";sal.textContent="‹ Salir";sal.title="Volver a Problemas";sal.onclick=e=>{e.stopPropagation();fin()};volv?.before(sal);
 function pinta(){nodo.hidden=!act;caja.classList.toggle("con",!!act);document.documentElement.classList.toggle("enreto",!!act);if(!act)return;nodo.classList.toggle("ok",listo);
  nodo.innerHTML=listo?`<button class="cerrar" data-r="fin" aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h3>¡Lo arreglaste!</h3><p>${act.f}</p><div class="rb"><button data-r="otro" class="si">${hechos.size<N?"Otro problema":"Empezar de nuevo"}</button></div><small>${hechos.size===N?"Resolviste todos.":`Llevás ${hechos.size} de ${N}`}</small>`
  :`<button class="cerrar" data-r="fin" aria-label="Cerrar" title="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h3>${act.t}</h3>${act.p.slice(0,pi).map(x=>`<p class="pis">${x}</p>`).join("")}<div class="rb">${pi<act.p.length?`<button data-r="pista" class="si">${pi?"Otra pista":"Dame una pista"}</button>`:act.v?'<button data-r="ver" class="si">Mostrame cómo</button>':""}<button data-r="otro">Cambiar</button></div>`;
  if(!document.documentElement.classList.contains("quieto"))nodo.animate([{opacity:.3,transform:"translateY(-6px)"},{}],{duration:280,easing:"ease-out"});o.mueve?.()}
 function empieza(n){apaga();if(n==null){if(hechos.size===N)hechos.clear();cola=cola.filter(i=>!hechos.has(i));if(!cola.length)cola=o.retos.map((_,i)=>i).filter(i=>!hechos.has(i)&&o.retos[i]!==act).sort(()=>Math.random()-.5);if(!cola.length)cola=[o.retos.indexOf(act)];n=cola.shift()}
  o.limpia();act=o.retos[n];m={};pi=0;listo=false;act.r(m);o.empieza?.(act);pinta()}
 function fin(){act=null;o.limpia();pinta();dale();o.fin?.()}
 nodo.addEventListener("click",e=>{e.stopPropagation();const r=e.target.closest("[data-r]")?.dataset.r;if(r==="pista"){pi++;pinta()}else if(r==="ver")o.abre(act.v);else if(r==="otro")empieza();else if(r==="fin")fin()});
 caja.addEventListener("click",e=>{const v=e.target.closest(".ver"),t=e.target.closest(".ta");if(v){e.stopPropagation();return o.abre(o.tareas[v.dataset.m].v)}if(e.target.closest(".dale")){e.stopPropagation();return empieza()}
  if(!t)return;e.stopPropagation();const h=o.tareas[t.dataset.t];o.va?.(h);apaga();const l=(h.d?.()||[]).filter(Boolean);l.forEach(q=>q.classList.add("aca"));l[0]?.scrollIntoView({block:"nearest",inline:"center"});mar=setTimeout(apaga,6000)});
 setInterval(()=>{if(document.hidden)return;if(o.tapado()){tapo=true;return}if(tapo){tapo=false;/* algunos tutoriales dejan el programa como nuevo: el problema se vuelve a armar */if(o.pierde&&act&&!listo)act.r(m)}
  if(act){if(!listo&&act.ok(m)){listo=true;hechos.add(o.retos.indexOf(act));tot=Math.max(tot,hechos.size);guarda();apaga();pinta()}return}
  o.tareas.forEach((h,i)=>{if(h.ok||!h.s(h.m||(h.m={})))return;h.ok=1;const l=caja.querySelectorAll(".hac li")[i];l.classList.add("si");apaga();if(!caja.offsetWidth)o.avisa?.("✓ "+h.t);if(o.tareas.every(q=>q.ok))Q(".hac h3",caja).textContent="¡Listo! Ya sabés lo básico"})},200);
 return{nodo,empieza,fin,activo:()=>act,listo:()=>listo,N,get n(){return tot}}}
