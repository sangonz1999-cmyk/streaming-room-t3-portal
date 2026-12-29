/* ============ EL SONIDO DE CADA PROGRAMA ============
   El dibujo de la situación “El sonido de los programas”. Tiene tres formas:
   dib: los programas y Matrix, para mirar por qué conviene separar los sonidos
   win: los programas pasan a ser el mezclador de volumen de Windows, y ahí se elige por dónde sale cada uno
   fin: el recorrido entero, del programa a la persona que lo escucha */
const PROG=(()=>{
const Q={win:{n:"Avisos",w:"Salida de Windows",i:'<svg viewBox="0 0 24 24" fill="#4cb4ff"><path d="M3 3h8.500v8.500H3zM12.500 3H21v8.500h-8.500zM3 12.500h8.500V21H3zM12.500 12.500H21V21h-8.500z"/></svg>'},brave:{n:"Brave",i:'<img src="img/logos/brave.webp" alt="">'},vlc:{n:"VLC",i:'<svg viewBox="0 0 48 48"><path d="M7 36h34l4 8H3z" fill="#e8770c"/><path d="M21 4h6l10 33q-13 5-26 0z" fill="#ff8a14"/><path d="M18.300 13h11.400l2.500 8.300q-8.200 2.600-16.400 0zM13.500 29q10.500 3.600 21 0l2.300 7.700q-12.800 5-25.600 0z" fill="#fff"/></svg>'},obs:{n:"OBS",i:'<img src="img/logos/obs.webp" alt="">'}},
 /* 0 es todo mezclado en una sola entrada */
 M={0:{n:"Todo junto",t:"Una sola entrada",k:"#b9bfd8"},1:{n:"Matrix 1",t:"Música y videos",k:"#6d95ff"},2:{n:"Matrix 2",t:"Solo OBS",k:"#e8edff"},3:{n:"Matrix 3",t:"Avisos de Windows",k:"#9be15d"}},
 G={con:{n:"Conductores",i:"voz",m:1},pro:{n:"Productor",i:"aur",m:2},son:{n:"Sonidista",i:"aur",m:2}},
 EQ='<s class="pgBa" aria-hidden="true"><u></u><u></u><u></u><u></u></s>',
 W=document.createElement("div");W.id="pro";
W.innerHTML=`<div class="pgZ"><section class="pgW"><header><b>Mezclador de volumen</b><small>Configuración › Sistema › Sonido</small></header>${Object.entries(Q).map(([k,q])=>`<div class="pgF" data-r="${k}"><i>${q.i}</i><b></b>${EQ}</div>`).join("")}</section><section class="pgM"><img src="img/matrix-logo3.webp" alt="Matrix" width="420" height="91">${Object.entries(M).map(([m,q])=>`<div class="pgE" data-m="${m}" style="--k:${q.k}"><b>${q.n}</b><small></small><span class="pgV"><i></i></span></div>`).join("")}</section><section class="pgP">${Object.entries(G).map(([g,q])=>`<div class="pgG" data-g="${g}"><i></i><b>${q.n}</b>${EQ}</div>`).join("")}</section><svg class="cbs" aria-hidden="true"></svg></div>`;
document.body.append(W);
const Z=W.querySelector(".pgZ"),fila=k=>W.querySelector(`[data-r="${k}"]`),ent=m=>W.querySelector(`[data-m="${m}"]`),gen=g=>W.querySelector(`[data-g="${g}"]`);
/* st: por dónde sale cada programa · hay: las entradas ya creadas · vol: el volumen de cada una · oye: quiénes ya escuchan */
let st={},modo="dib",ab=null,nu=[],hay=[],vol={},oye=[],cab=[];
const OP=k=>[[0,k==="win"?"Altavoces":"Predeterminado"],...[1,2,3].map(m=>[m,"VBMatrix In "+m])];
function lin(){cab=[...Object.keys(Q).filter(k=>k in st&&st[k]!==null).map(k=>({id:k,a:fila(k),b:ent(st[k]),k:M[st[k]].k,c:nu.includes(k)?"nu":"on"})),...oye.map(g=>({id:g,a:ent(G[g].m),b:gen(g),k:M[G[g].m].k,c:nu.includes(g)?"nu":"on"}))];CABLES(Z,cab,false)}
function pinta(){Z.dataset.v=modo;Z.classList.toggle("una",hay.includes(0));
 for(const k in Q){const f=fila(k),s=st[k],si=s!=null;f.querySelector("b").textContent=modo==="win"&&Q[k].w||Q[k].n;f.classList.toggle("vv",si);f.style.setProperty("--k",si?M[s].k:"#8d93b8");f.style.setProperty("--v",si?vol[s]??1:1);
  f.querySelectorAll("button,.pgO").forEach(e=>e.remove());if(modo==="win"){f.insertAdjacentHTML("beforeend",`<button class="pgS" data-s="${k}" aria-haspopup="listbox" aria-expanded="${ab===k}">${OP(k)[s||0][1]}</button>${ab===k?`<div class="pgO" role="listbox">${OP(k).map(([m,t])=>`<button role="option" data-o="${m}" aria-selected="${m===(s||0)}">${t}</button>`).join("")}</div>`:""}`)}}
 for(const m in M){const e=ent(m),h=hay.includes(+m);e.classList.toggle("no",!h);e.classList.toggle("vv",h&&Object.values(st).includes(+m));e.style.setProperty("--v",vol[m]??1);e.querySelector("small").textContent=h?M[m].t:"Sin crear"}
 for(const g in G){const e=gen(g);e.querySelector("i").innerHTML=GUIA.svg(G[g].i);e.classList.toggle("vv",oye.includes(g));e.style.setProperty("--k",M[G[g].m].k)}lin()}
new ResizeObserver(lin).observe(Z);
/* el sonido que viaja: sale del programa, recorre la línea y al llegar la entrada late */
const late=e=>{e.animate([{boxShadow:"inset 5px 0 var(--k),0 0 0 0 var(--k)"},{boxShadow:"inset 5px 0 var(--k),0 0 0 14px #0000"}],{duration:700,easing:"ease-out"})};
function viaja(l){requestAnimationFrame(()=>l.forEach((id,n)=>{const j=cab.findIndex(c=>c.id===id),p=Z.querySelectorAll(".cbs .c2")[j];if(!p)return;const c=cab[j];for(let q=0;q<3;q++){const b=document.createElement("span");b.className="pgB"+(q||!Q[id]?" ch":"");b.style.setProperty("--k",c.k);b.style.offsetPath=`path("${p.getAttribute("d")}")`;if(!q&&Q[id])b.innerHTML=Q[id].i;Z.append(b);
  b.animate([{offsetDistance:"0%",opacity:0,scale:.5},{opacity:1,scale:1,offset:.15},{opacity:1,scale:1,offset:.85},{offsetDistance:"100%",opacity:0,scale:.5}],{duration:1150,delay:n*160+q*190,easing:"cubic-bezier(.45,.05,.4,1)",fill:"both"}).finished.then(()=>{b.remove();if(!q)late(c.b)},()=>b.remove())}}))}
const nace=l=>{l.forEach((m,n)=>ent(m).animate([{scale:.7,opacity:0,filter:"brightness(2.4)"},{scale:1.06,opacity:1,offset:.6},{scale:1,filter:"none"}],{duration:750,delay:n*220,fill:"backwards",easing:"cubic-bezier(.2,.8,.2,1)"}))};
return{esc:()=>Z,
 /* s: por dónde sale cada programa · m: la forma · h: las entradas creadas · n: la que recién se crea */
 pone(s,m,h=[],n){delete W.dataset.l;st={...s};modo=m;hay=h;ab=null;nu=[];vol={};oye=[];W.querySelectorAll(".pgB").forEach(b=>b.remove());pinta();if(n)nace([n])},
 crea(l,s){hay=[...hay.filter(Boolean),...l];if(s)st={...st,...s};nu=Object.keys(s||{});vol={};pinta();nace(l);viaja(nu)},
 baja(m,v){vol[m]=v;nu=[];pinta()},
 une(k,m){st[k]=m;ab=null;nu=[k];pinta();viaja([k])},
 oyen(l,n=l){oye=l;nu=n;pinta();viaja(n)},
 quieta(){nu=[];ab=null;pinta()},
 /* k: el programa · m: por dónde va */
 ob:(k,m)=>ab===k?W.querySelector(`[data-o="${m}"]`):W.querySelector(`[data-s="${k}"]`),
 toca(t,k,m){const s=t.dataset.s,o=t.dataset.o,N=q=>q==="win"?"la salida de Windows":Q[q].n;if(s){if(s!==k)return st[s]!=null?`${Q[s].n} ya sale por Matrix ${st[s]}. Falta ${N(k)}.`:`Esa es ${s==="win"?"la salida de Windows":"la de "+Q[s].n}. Ahora toca ${N(k)}.`;ab=ab===k?null:k;pinta();return"ve"}
  return+o===m||(o==="0"?"Por ahí no llega a Matrix. Elegí VBMatrix In "+m+".":hay.includes(+o)?`Esa es la de ${["","la música y los videos","OBS"][o]}.`:`Matrix ${o} todavía no está creada.`)}}})();
/* ============ LOS CUATRO CUADRITOS ============
   Un cruce de la grilla visto de cerca, arriba de una cabeza con auriculares: cada columna cae justo sobre su oído.
   Sirve para dos explicaciones, la de los dos lados y la del volumen */
const LADOS=(()=>{
const W=document.getElementById("pro"),L=document.createElement("div"),BA='<s class="pgBa" aria-hidden="true"><u></u><u></u><u></u><u></u></s>';L.className="pgL";
L.innerHTML=`<div class="laG"><span></span><b data-o="0">I</b><b data-o="1">D</b>${[0,1].map(r=>`<em>${r?"":"Música"}<b>${"ID"[r]}</b></em>${[0,1].map(c=>`<i data-c="${r*2+c}"></i>`).join("")}`).join("")}</div>
<div class="laC"><div class="laO" data-o="0">${BA}<small>Oído<br>izquierdo</small></div><svg viewBox="0 0 160 150" aria-hidden="true"><path class="ca" d="M80 28c-29 0-42 20-42 48 0 31 18 58 42 58s42-27 42-58c0-28-13-48-42-48z"/><path class="vi" d="M24 74C24 6 136 6 136 74"/><rect class="au" data-o="0" x="12" y="66" width="30" height="50" rx="13"/><rect class="au" data-o="1" x="118" y="66" width="30" height="50" rx="13"/></svg><div class="laO" data-o="1">${BA}<small>Oído<br>derecho</small></div></div>
<div class="laM"><kbd>Ctrl</kbd><em>+</em><svg viewBox="0 0 60 90" aria-hidden="true"><rect x="4" y="4" width="52" height="82" rx="26"/><path d="M30 4v0M4 38h52"/><g class="ru"><rect x="25" y="14" width="10" height="20" rx="5"/></g><path class="fl" d="M30 -2l-7 8h14z"/></svg><span class="bt"><b data-s="-1">−</b><b data-s="1">+</b></span></div>`;
W.append(L);const q=(s,f)=>L.querySelectorAll(s).forEach(f);let on=[1,1,1,1],db=0;
L.classList.toggle("dd",!matchMedia("(hover:hover) and (pointer:fine)").matches);
/* o: el oído que se está explicando, 0 el izquierdo y 1 el derecho */
function pinta(o){const t=db?String(db).replace("-","−")+"dB":"0dB";q(".laG i",e=>{const v=on[e.dataset.c];e.classList.toggle("on",!!v);e.textContent=v?t:""});L.style.setProperty("--v",Math.max(.1,1+db/27));
 for(const l of [0,1]){const s=!!(on[l]||on[l+2]);q(`[data-o="${l}"]`,e=>{e.classList.toggle("vv",s);e.classList.toggle("lu",o===l)})}}
return{esc:()=>L,pone(c,v,o){W.dataset.l=1;on=c;db=v;pinta(o);if(o==null)L.dataset.m=""},
 /* mando: qué se mueve, -1 para bajar, 1 para subir y 0 nada */
 mando(s){L.dataset.m=s===0?"0":s>0?"su":"ba"},
 async gira(a,esp){L.classList.add("gi");try{while(db!==a){db+=db<a?2:-2;pinta();await esp(105)}}finally{L.classList.remove("gi")}}}})();
/* ============ EL SONIDO POR LA RED ============
   Dos computadoras y VBAN en el medio. va: de la notebook a la PC · ip: además, la dirección de cada una · vuelve: de la PC a la notebook */
const REDES=(()=>{
const W=document.getElementById("pro"),R=document.createElement("div"),BA='<s class="pgBa" aria-hidden="true"><u></u><u></u><u></u><u></u></s>',PL='<svg viewBox="0 0 24 24"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/></svg>';R.className="pgR";
R.innerHTML=`<div class="reC"><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="22" y="8" width="76" height="50" rx="5"/><path d="M10 70h100l-8-10H18z"/></svg>${BA}<b>Notebook</b><small>Del sonidista</small><code>192.168.1.50</code></div><div class="reV"><b>VBAN</b><span></span></div><div class="reC"><svg viewBox="0 0 120 80" aria-hidden="true"><rect x="16" y="4" width="88" height="54" rx="5"/><path d="M60 58v12M40 74h40"/></svg>${BA}<b>Esta PC</b><small>Con Matrix</small><code>192.168.1.20</code></div>`;
W.append(R);const T=R.querySelector(".reV span"),[A,B]=R.querySelectorAll(".reC");let an=[];
return{esc:()=>R,pone(v){W.dataset.l="r";R.dataset.v=v;an.forEach(a=>a.cancel());an=[];T.innerHTML="";const vu=v==="vuelve";R.style.setProperty("--k",vu?"#e8edff":"#ff9d3c");A.classList.toggle("so",!!v);B.classList.toggle("so",!!v);
 if(v)for(let q=0;q<3;q++){const b=document.createElement("i");b.innerHTML=vu?'<img src="img/logos/obs.webp" alt="">':PL;T.append(b);const k=[{left:"0%",opacity:0,scale:.5},{opacity:1,scale:1,offset:.18},{opacity:1,scale:1,offset:.82},{left:"100%",opacity:0,scale:.5}];
  an.push(b.animate(vu?k.map(x=>({...x,...x.left?{left:x.left==="0%"?"100%":"0%"}:{}})):k,{duration:2100,delay:q*700,iterations:Infinity,fill:"backwards"}))}}}})();
