/* ============ PROBLEMAS: EL MENÚ, EL CARTEL Y LA SOLUCIÓN GUIADA ============
   Mismo orden que Practicar en Matrix: una lista de situaciones, y arriba el problema con sus pistas.
   La solución no se cuenta: una mano muestra dónde tocar y lo hace la persona. */
const SIT=[["voz","No se escucha a alguien"],["aur","Auriculares sin sonido"],["mal","Se escucha mal"],["cab","Revisar los cables"],["mat","Arreglar Matrix"]];
/* ---- qué rompió cada problema: se compara la sala normal con la rota ---- */
const leeP=(s,p)=>p.reduce((o,k)=>o?.[k],s),poneP=(s,p,v)=>{const l=p.slice(0,-1).reduce((o,k)=>o[k],s);l[p.at(-1)]=v};
function camb(f){if(f.ca)return f.ca;const a=nuevoEstado(),b=nuevoEstado(),R=[];f.r(b);
 const va=(x,y,p)=>{for(const k of new Set([...Object.keys(x||{}),...Object.keys(y||{})])){if(!p.length&&k==="cu")continue;const n=x?.[k],v=y?.[k];if(v&&typeof v==="object")va(n,v,[...p,k]);else if(n!==v)R.push({p:[...p,k],n:n??0,v})}};va(a,b,[]);
 return f.ca=R.sort((q,w)=>(w.p[0]==="sin")-(q.p[0]==="sin"))}
/* lo que todavía falta arreglar: cada cosa se prueba sola, con el resto en orden */
const faltaF=f=>camb(f).filter(c=>{const t=nuevoEstado(),s=S;poneP(t,c.p,leeP(S,c.p)??0);S=t;const ok=f.ok(t);S=s;return !ok});
const sitDe=f=>{if(f.si!==undefined)return f.si;const c=camb(f);return f.si=f.g==="pc"?"mat":c.length>1?"":c[0].p[0]==="sin"?"cab":/^a(\d|son|prod)?$/.test(f.d)&&c[0].v<.2?"aur":c[0].v===0?"voz":"mal"};
/* ---- el menú ---- */
let sitF="",HECHOS=new Set;try{HECHOS=new Set(JSON.parse(localStorage.mapaHechos||"[]"))}catch(e){}
const deSit=s=>FA.filter(f=>!s||sitDe(f)===s),TIL='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>';
function menuProb(){falla=quedo=null;sitF="";limpia();S=nuevoEstado();OIDO="aire";
 pone(`<div class="sit"><h3>Situaciones</h3><p>Son ${SIT.length+1} y podés empezar por cualquiera.</p><ul><li><button data-j="armar"><i>1</i><span>Conectar toda la sala</span><em>Empezar</em></button></li>${SIT.map(([k,n],i)=>{const l=deSit(k),h=l.filter(f=>HECHOS.has(f.t)).length,y=h===l.length;return `<li${y?' class="ya"':""}><button data-j="${k}"><i>${y?TIL:i+2}</i><span>${n}</span><em>${y?"Repasar":h?`${h} de ${l.length}`:"Resolver"}</em></button></li>`}).join("")}</ul><h3>Resolvé el problema</h3><p>Algo se rompe y vos tenés que encontrar qué es.</p><button class="dale" data-j="">Dame un problema</button></div>`);
 actual=null;ajusta();ponMenu("abre",true);nomMenu("Problemas");luz(null);marca([]);mira([]);hash("problemas");$$("[data-j]",pan).forEach(b=>b.onclick=()=>{const j=b.dataset.j;if(j==="armar")return ARMAR.entra();sitF=j;cola=[];nueva()})}
function nueva(){quedo=null;const T=deSit(sitF);cola=cola.filter(i=>T.includes(FA[i]));if(!cola.length){const p=T.filter(f=>!HECHOS.has(f.t));cola=(p.length?p:T).filter(f=>f!==falla||T.length<2).map(f=>[Math.random(),FA.indexOf(f)]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);if(!cola.length)cola=[FA.indexOf(T[0])]}
 falla=FA[cola.pop()];lista=false;pistas=0;S=nuevoEstado();falla.r(S);OIDO=falla.o;panelFalla()}
/* ---- el cartel: es uno solo y acompaña a la pantalla que esté abierta ---- */
const RET=document.createElement("div");RET.className="reto";RET.setAttribute("aria-live","polite");
const SAL=document.createElement("button");SAL.className="pvsal";SAL.textContent="‹ Salir";SAL.title="Volver a la lista";SAL.onclick=()=>menuProb();
RET.addEventListener("click",e=>{const r=e.target.closest("[data-r]")?.dataset.r;if(!r)return;e.stopPropagation();if(r==="fin")menuProb();else if(r==="otro")nueva();else if(r==="pista"){pistas++;pintaRet();if(pistas>1){rojo();if(menu==="ruta")mira([EQF[falla.g]],innerWidth>820?170:90)}}});
const EQF={mixer:"mixer",placa:"placa",amps:"amp0",prod:"mc4u",pc:"pc"},NOMF={mixer:"el mixer de los conductores",placa:"la Focusrite",amps:"el amplificador",prod:"el mixer del sonidista",pc:"la PC del stream"};
let retoA="";
function pintaRet(){const on=modo==="fal"&&!!falla&&!ARMAR.on&&/^(ruta|lleno|matriz)$/.test(menu);document.body.classList.toggle("enprob",on);if(!SAL.isConnected)$(".top .iz").prepend(SAL);if(!on){RET.remove();return guiaF()}
 const ca=menu==="lleno"?caj:menu==="matriz"?MX.v:tar;if(RET.parentNode!==ca){if(ca===caj)$("#asa").after(RET);else ca.prepend(RET)}
 const T=deSit(sitF),h=T.filter(f=>HECHOS.has(f.t)).length,g=!lista&&pistas>1?pasoF():null,x=`<button class="cerrar" data-r="fin" aria-label="Cerrar">${EQUIS}</button>`;
 const t=lista?`${x}<h3>¡Lo arreglaste!</h3><p>${falla.f}</p><div class="rb"><button data-r="otro" class="si">Otro problema</button><small>${h===T.length?"Resolviste todos.":`Llevás ${h} de ${T.length}`}</small></div>`
  :`${x}<h3>${falla.t}</h3>${pistas>1?`<p class="pis">${g?g.t:""}</p>`:pistas?`<p class="pis">${falla.p}</p>`:menu==="ruta"?"<p>En rojo está donde se nota. Tocá el equipo que creas que lo causa.</p>":""}<div class="rb">${pistas>1?"":`<button data-r="pista" class="si">${pistas?"Ver la solución":"Dame una pista"}</button>`}<button data-r="otro">Cambiar</button></div>`;
 if(t!==retoA||!RET.firstChild){retoA=t;RET.innerHTML=t;RET.classList.toggle("ok",lista)}guiaF()}
function rojo(){const L=modo==="fal"&&falla&&!lista&&!ARMAR.on&&pistas<2?dondeF(falla.d):[];
 /* las marcas van en la capa de los nombres: así los cables no las tapan */
 const ya=$$(".mal",capa);if(ya.map(e=>e.dataset.f).join()===L.join())return;ya.forEach(e=>capa.removeChild(e));
 for(const id of L){const e=id==="aire"?$("#aire"):EL[id];capa.insertAdjacentHTML("beforeend",`<i class="mal" data-f="${id}" style="left:${e.offsetLeft-9}px;top:${e.offsetTop-9}px;width:${e.offsetWidth+18}px;height:${e.offsetHeight+18}px"><b>${EQUIS}</b></i>`)}}
function panelFalla(){pone("");actual=null;OIDO=falla.o;S.charla=0;ajusta();luz(null);marca([]);hash("falla");
 tar.className="prob";tar.innerHTML="";tar.hidden=false;ponMenu("ruta",true);pintaRet();rojo();if(pistas>1&&!lista)mira([EQF[falla.g]],innerWidth>820?170:90);else mira([])}
function revisa(){if(modo!=="fal"||!falla||ARMAR.on)return;if(!lista&&falla.ok(S)&&!(falla.g==="pc"&&otraM())){lista=true;HECHOS.add(falla.t);try{localStorage.mapaHechos=JSON.stringify([...HECHOS])}catch(e){}rojo();destello(CAB.map(c=>c.id),true)}pintaRet()}
/* ---- la solución: qué toca hacer ahora, según la pantalla y lo que ya se arregló ---- */
let mandoC=[];
function mandoDe(c){if(mandoC[0]===MANDOS&&mandoC[1]===c)return mandoC[2];const s=S,A=nuevoEstado(),B=nuevoEstado();poneP(B,c.p,c.v);const m=MANDOS.find(m=>{S=A;const a=m.lee();S=B;const b=m.lee();S=s;return a!==b});S=s;mandoC=[MANDOS,c,m];return m}
function pasoF(){const f=falla,c=faltaF(f)[0];
 if(!c)return f.g==="pc"&&otraM()?menu==="matriz"?{t:"Eso ya está, pero quedó cambiado otro cruce que estaba bien. Empezá de nuevo.",el:()=>$('[data-a="frei"]',MX.v)}:{t:"Tocá la PC del stream.",el:()=>EL.pc}:null;
 if(menu==="ruta")return {t:`Tocá ${NOMF[f.g]}.`,el:()=>EL[EQF[f.g]]};
 if(menu==="matriz"){if(c.p[0]==="cx"){const [,r,k]=c.p;return {t:`${c.n?"Falta conectar":"Hay que cortar"} ${minM(MXI[r].f)} ${c.n?"con":"de"} ${minM(MXO[k].f.replace(/ escuchan?$/,"")).replace(/^el /,c.n?"el ":"el ")}. Tocá el cruce.`.replace("de el ","del "),el:()=>$(`.cr[data-r="${r}"][data-c="${k}"] u`,MX.v)}}
  return c.p[0]==="eng"?{t:"Tocá Restart Audio Engine para reiniciar Matrix.",el:()=>$('[data-a="feng"]',MX.v)}:{t:"Tocá la limpieza de Sonar para prenderla.",el:()=>$('[data-a="fnc"]',MX.v)}}
 if(actual!==f.g)return {t:"El problema no está en este equipo. Volvé al mapa.",el:()=>$("#ocu")};
 if(c.p[0]==="sin"){const n=FICHA(c.p[1],fichaEq)[0];return {t:`Tocá ${n} para volver a enchufarlo${/^los/.test(n)?"s":""}.`,el:()=>$(`.tf[aria-label$="${n}"]`,pan)}}
 if(c.p[0]==="inst")return {t:`Tocá el botón INST de la entrada ${+c.p[1]+1} para apagarlo.`,el:()=>$$(".foto .tecla",pan).find(b=>b.getAttribute("aria-label")==="INST de la entrada "+(+c.p[1]+1))};
 if(c.p[0]==="dm")return {t:"Tocá el botón DIRECT MONITOR hasta que se apague.",el:()=>$$(".foto .tecla",pan).find(b=>b.getAttribute("aria-label")==="DIRECT MONITOR")};
 const m=mandoDe(c);if(!m)return null;const v=m.lee(),su=v<m.nor,n=`“${m.nom}”`;
 /* con el dedo es más fácil la barra grande; antes hay que elegir el control */
 if(ARMAR.DEDO){if(ELEG!==m)return {t:`Tocá ${n}.`,el:()=>m.b};const r=$(".mando input",pan);return {t:`${su?"Subí":"Bajá"} ${n} con la barra.`,el:()=>r,bar:1,dx:(m.nor-v)*(r.clientWidth-28),x0:14+v*(r.clientWidth-28)}}
 return {t:`${su?"Subí":"Bajá"} ${n}. Arrastralo hacia ${su?"arriba":"abajo"}.`,el:()=>m.b,dy:(v-m.nor)*m.px()}}
/* ---- la mano: se mueve sola una y otra vez hasta que la persona lo hace ---- */
let GUF=null;
/* el punto a tocar es el medio de la parte que se ve: en el celular acostado un cable puede quedar cortado arriba */
function puntoF(p,e=p.el()){const q=e.getBoundingClientRect(),cl=e.closest(".esc")?.getBoundingClientRect(),r={left:q.left,top:q.top,width:q.width,height:q.height};
 if(cl&&!p.bar&&!p.dy){const a=Math.max(q.top,cl.top),b=Math.min(q.bottom,cl.bottom);if(b-a>12){r.top=a;r.height=b-a}}
 return {r,cl,x:r.left+(p.x0??r.width/2),y:r.top+r.height/2}}
function guiaF(){const ac=modo==="fal"&&falla&&!lista&&pistas>1&&!ARMAR.on&&/^(ruta|lleno|matriz)$/.test(menu);
 if(!ac){if(GUF){GUF.m.remove();GUF.a.remove();GUF=null}return}
 const p=pasoF();if(GUF){if(p?.t!==GUF.p?.t)GUF.t0=performance.now()+250;GUF.p=p;return}
 const m=document.createElement("div"),a=document.createElement("i");m.className="guma";m.innerHTML=ARMAR.MANO;a.className="guar";document.body.append(a,m);const G1=GUF={m,a,p,t0:performance.now()+300,q:0};
 const sua=u=>u<0?0:u>1?1:.5-.5*Math.cos(Math.PI*u);
 const pasa=t=>{if(GUF!==G1)return;requestAnimationFrame(pasa);
  /* lo que se elige sin cambiar nada también cuenta: se vuelve a mirar cada tanto */
  if(t-G1.q>300){G1.q=t;pintaRet();if(GUF!==G1)return}
  const p=G1.p,e=p?.el();if(!e||!e.isConnected){m.style.opacity=a.style.opacity=0;return}
  const {r,cl,x:x0,y:y0}=puntoF(p,e);let x=x0,y=y0;
  /* si la foto está corrida y no se ve, se vuelve a ver entera */
  if(cl&&(x<cl.left||x>cl.right||y<cl.top||y>cl.bottom)){if(ZK>1&&!G1.v){G1.v=1;$(".tod",pan)?.click();setTimeout(()=>G1.v=0,500)}m.style.opacity=a.style.opacity=0;return}
  if(menu==="ruta"){/* el mapa se acomoda primero */if(via.on){m.style.opacity=a.style.opacity=0;return}}
  const w=p.bar?40:Math.max(r.width,34)+10,h=p.bar?40:Math.max(r.height,34)+10;a.style.cssText=`left:${x-w/2}px;top:${y-h/2}px;width:${w}px;height:${h}px;opacity:${.45+.55*Math.abs(Math.cos(t/420))}`;
  const arr=p.dx||p.dy,T=arr?2900:2100,u=((t-G1.t0)%T+T)%T/T;if(t<G1.t0){m.style.opacity=0;return}
  const ll=sua(u/.26),mv=arr?sua((u-.4)/.36):0,ap=u>.3&&u<(arr?.8:.46);x+=(1-ll)*70+(p.dx||0)*mv;y+=(1-ll)*80+(p.dy||0)*mv;
  m.style.opacity=Math.min(1,u/.1,(1-u)/.1);m.style.transform=`translate(${x}px,${y}px) scale(${ap?.84:1})`;m.classList.toggle("ap",ap)};requestAnimationFrame(pasa)}
