/* ============ POR DÓNDE ENTRA CADA PROGRAMA ============
   Un dibujo para la situación “El sonido de los programas”: a un lado los programas y al otro las tres entradas virtuales que usamos.
   Primero se mira cómo viaja el sonido. Después los programas pasan a ser el mezclador de volumen de Windows, y ahí se elige la salida de cada uno. */
const PROG=(()=>{
const Q={win:{n:"Todo lo demás",w:"Salida de Windows",i:'<svg viewBox="0 0 24 24" fill="#4cb4ff"><path d="M3 3h8.500v8.500H3zM12.500 3H21v8.500h-8.500zM3 12.500h8.500V21H3zM12.500 12.500H21V21h-8.500z"/></svg>'},brave:{n:"Brave",i:'<img src="img/logos/brave.webp" alt="">'},vlc:{n:"VLC",i:'<svg viewBox="0 0 48 48"><path d="M7 36h34l4 8H3z" fill="#e8770c"/><path d="M21 4h6l10 33q-13 5-26 0z" fill="#ff8a14"/><path d="M18.300 13h11.400l2.500 8.300q-8.200 2.600-16.400 0zM13.500 29q10.500 3.600 21 0l2.300 7.700q-12.800 5-25.600 0z" fill="#fff"/></svg>'},obs:{n:"OBS",i:'<img src="img/logos/obs.webp" alt="">'}},
 M={1:{t:"Música y videos",k:"#6d95ff"},2:{t:"Solo OBS",k:"#e8edff"},3:{t:"Todo lo demás",k:"#9be15d"}},
 W=document.createElement("div");W.id="pro";
W.innerHTML=`<div class="pgZ"><section class="pgW"><header><b>Mezclador de volumen</b><small>Configuración › Sistema › Sonido</small></header>${Object.entries(Q).map(([k,q])=>`<div class="pgF" data-r="${k}"><i>${q.i}</i><b></b></div>`).join("")}</section><section class="pgM"><img src="img/matrix-logo3.webp" alt="Matrix" width="420" height="91">${Object.entries(M).map(([m,q])=>`<div class="pgE" data-m="${m}" style="--k:${q.k}"><b>Matrix ${m}</b><small>${q.t}</small></div>`).join("")}</section><svg class="cbs" aria-hidden="true"></svg></div>`;
document.body.append(W);
const Z=W.querySelector(".pgZ"),fila=k=>W.querySelector(`[data-r="${k}"]`),ent=m=>W.querySelector(`[data-m="${m}"]`);
let st={},modo="dib",ab=null,nu=[],ver=3;
const OP=k=>[[0,k==="win"?"Altavoces":"Predeterminado"],...[1,2,3].map(m=>[m,"VBMatrix In "+m])];
const lin=()=>CABLES(Z,Object.keys(Q).filter(k=>st[k]).map(k=>({a:fila(k),b:ent(st[k]),k:M[st[k]].k,c:nu.includes(k)?"nu":"on"})),false);
function pinta(){Z.classList.toggle("dib",modo==="dib");
 for(const k in Q){const f=fila(k),s=st[k]||0;f.querySelector("b").textContent=modo==="win"&&Q[k].w||Q[k].n;f.classList.toggle("vv",!!s);f.style.setProperty("--k",s?M[s].k:"#fff");
  f.querySelectorAll("button,.pgO").forEach(e=>e.remove());if(modo==="win"){f.insertAdjacentHTML("beforeend",`<button class="pgS" data-s="${k}" aria-haspopup="listbox" aria-expanded="${ab===k}">${OP(k)[s][1]}</button>${ab===k?`<div class="pgO" role="listbox">${OP(k).map(([m,t])=>`<button role="option" data-o="${m}" aria-selected="${m===s}">${t}</button>`).join("")}</div>`:""}`)}}
 for(const m in M){ent(m).classList.toggle("vv",Object.values(st).includes(+m));ent(m).classList.toggle("oc",m>ver)}lin()}
new ResizeObserver(lin).observe(Z);
return{esc:()=>Z,pone(s,m){st={...s};modo=m;ab=null;nu=[];ver=3;pinta()},une(k,m){st[k]=m;ab=null;nu=[].concat(k);pinta()},junta(l,m){l.forEach(k=>st[k]=m);nu=l;pinta()},ve(n){ver=n;pinta()},quieta(){nu=[];ab=null;pinta()},
 /* k: el programa · m: por dónde va */
 ob:(k,m)=>ab===k?W.querySelector(`[data-o="${m}"]`):W.querySelector(`[data-s="${k}"]`),
 toca(t,k,m){const s=t.dataset.s,o=t.dataset.o;if(s){if(s!==k)return st[s]?`${Q[s].n==="Todo lo demás"?"Esa":Q[s].n} ya sale por Matrix ${st[s]}. Falta ${k==="win"?"la salida de Windows":Q[k].n}.`:`Esa es la de ${s==="win"?"todo lo demás":Q[s].n}. Ahora falta ${k==="win"?"la salida de Windows":Q[k].n}.`;ab=ab===k?null:k;pinta();return"ve"}
  return+o===m||(o==="0"?"Por ahí no llega a Matrix. Elegí una VBMatrix.":`Por Matrix ${o} va ${["","la música y los videos","solo OBS","todo lo demás"][o]}.`)}}})();
