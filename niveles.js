/* ============ EL MOTOR DE LOS NIVELES ============
   Lo usan OBS, ConsolaOBS y la guía de conexiones; Matrix tiene el suyo (matrix-guia.js), porque además maneja la grilla. Se ve igual en todos.
   MOTOR({L, llave, limpia(nivel), antes(), sale(), alto}) devuelve {va(n), sale, L, H, activo, …}
   Un nivel: id · h: título · q: de qué se trata · y: lo que se dice al terminar · p: los pasos
   Un paso de explicación: m(h): el programa lo hace solo · s0: cuántos segundos dura
   Un paso para hacer: de: quién lo pide · x: el pedido · a: cómo se arma la sala · z: qué queda encendido · o: lo que hay que tocar · gu: con el mouse mostrando, porque es la primera vez · v: qué se muestra en el celular
     f: lo que pasa al tocarlo. Si en cambio tiene s(), el programa anda de verdad y s dice si ya está; dy: hacia dónde se arrastra; hace: cómo queda, para poder volver
     c: qué más se puede tocar por error · no(e): por qué no iba · ok: lo que se dice al terminar · zk: qué se enciende entonces */
const MOTOR=(()=>{
const IC={ojo:'<path d="M2.5 12S6 5.500 12 5.500 21.500 12 21.500 12 18 18.500 12 18.500 2.500 12 2.500 12z"/><circle cx="12" cy="12" r="3"/>',man:'<path d="M7.500 12.500V5a1.800 1.800 0 0 1 3.600 0v5.500M11.100 10.500a1.700 1.700 0 0 1 3.400.300M14.500 11a1.700 1.700 0 0 1 3.300.800v3.700a5.500 5.500 0 0 1-5.500 5.500h-1c-2 0-3.300-.700-4.500-2l-3-3.400a1.600 1.600 0 0 1 2.300-2.200l1.400 1.300"/>',si:'<path d="M5 12.500l4.500 4.500L19 7.500"/>',no:'<path d="M6 6l12 12M18 6L6 18"/>',
 voz:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',aur:'<path d="M4 15v-2a8 8 0 0 1 16 0v2"/><rect x="3" y="14" width="4" height="6" rx="1.500"/><rect x="17" y="14" width="4" height="6" rx="1.500"/>',pub:'<circle cx="8" cy="9" r="3"/><circle cx="16.500" cy="10" r="2.500"/><path d="M2.500 19c.500-3.500 2.500-5 5.500-5s5 1.500 5.500 5M14.500 14.700c3.500-.700 6 .800 6.500 4.300"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`,HT=document.documentElement,DEDO=matchMedia("(pointer:coarse)").matches||navigator.maxTouchPoints>0&&!matchMedia("(hover:hover)").matches;
const MANO=`<span class="mou${DEDO?" de":""}" aria-hidden="true"><i></i><svg viewBox="0 0 24 24">${DEDO?'<path d="M6 14V4a2 2 0 0 1 4 0v5.200a2 2 0 0 1 4-.700 2 2 0 0 1 4 1.200 2 2 0 0 1 4 1.300v3a8 8 0 0 1-8 8h-2c-2.800 0-4.500-.860-6-2.340l-3.600-3.600a2 2 0 0 1 2.830-2.820z"/>':'<path d="M5 2l14 11-6.300.700 3.500 6.600-2.700 1.400-3.400-6.700L5 19z"/>'}</svg></span>`;
const lista=x=>[].concat(x||[]).filter(Boolean);let MOT=null;
/* estos oídos van antes que los del programa, así durante un nivel solo se puede tocar lo que corresponde */
for(const v of ["click","pointerdown","mousedown","touchstart","contextmenu","dblclick","pointerover","wheel","keydown"])addEventListener(v,e=>MOT?.(v,e),{capture:true,passive:false});
const M=o=>{
 const V=document.createElement("div");V.id="gre";V.innerHTML='<div class="os"></div><div class="ma"></div>'+MANO+'<div class="ca0" role="dialog" aria-live="polite"></div><button class="pvsal" data-a="fin">‹ Salir</button>';document.body.append(V);
 const osc=V.querySelector(".os"),mar=V.querySelector(".ma"),car=V.querySelector(".ca0"),ma=V.querySelector(".mou"),H=HECHO(o.llave);let VI=new Set;try{VI=new Set(JSON.parse(localStorage[o.llave+"-v"]||"[]"))}catch(e){}
 let NV=null,RE=[],m=-1,listo=false,err=0,ne=0,ay=0,ayu=false,mal=null,esp=0,rj=0,dem=0,dz=[],dh=null,dicho=false,mem={},t0=0;
 const visto=p=>{VI.add(p.id);try{localStorage[o.llave+"-v"]=JSON.stringify([...VI])}catch(e){}};
 o.L.forEach((l,n)=>{l.n=n;l.p.forEach((p,k)=>{if(p.m)p.id=l.id+k})});
 const obj=()=>{const p=RE[m];return p&&p.o?lista(p.o()):[]};
 /* cada paso arma todo desde cero: así se puede ir y volver */
 function sala(k){o.limpia(NV);for(let i=0;i<k;i++){const p=RE[i];p.a?.();if(p.f)p.f();else p.hace?.()}RE[k]?.a?.()}
 function va(n){NV=o.L[n];RE=[...NV.p,{fin:1,z:()=>[]}];ne=ay=0;dicho=false;MOT=oye;o.antes?.(NV);HT.classList.remove("enguia");HT.classList.add("enreal");V.classList.add("on");clearInterval(rj);rj=setInterval(late_,110);let k=0;while(RE[k].m&&VI.has(RE[k].id))k++;paso(k);V.animate([{opacity:0},{}],{duration:300})}
 function sale(){clearInterval(rj);clearTimeout(esp);esp=0;dem++;m=-1;MOT=null;NV=null;V.classList.remove("on");HT.classList.remove("enreal");o.limpia(null);o.sale?.()}
 function paso(k){const ex=m<0||RE[m]?.m||RE[m]?.gu;clearTimeout(esp);esp=0;dem++;m=k;const p=RE[k];err=0;ayu=!!p.gu;mal=null;listo=false;dz=[];dh=null;mem={};t0=performance.now();if(p.fin)H.suma(NV.id);sala(k);if(ex&&!p.m&&!p.gu&&!p.fin)turno();
  if(p.v)o.ver?.(p.v);cartel();trae();ubica();car.querySelector("h3")?.focus({preventScroll:true});if(p.m)demo(p)}
 function gana(){const s=o.L[NV.n+1];return`<div class="gan">${svg("si")}<h3 tabindex="-1">${NV.y}</h3><p>${ne||ay?"Si querés afirmarlo, hacelo de nuevo.":"Lo resolviste sin errores."}${s?` Sigue “${s.h}”.`:" Terminaste los niveles, ya podés probar los problemas."}</p><div class="bo"><button data-a="otra">Repetir</button><button class="go" data-a="${s?"prox":"fin"}">${s?"Seguir":"Ver los niveles"}</button></div></div><button class="xx" data-a="fin" aria-label="Volver a los niveles">✕</button>`}
 function cartel(t){const p=RE[m];car.classList.remove("mal");if(p.fin){car.innerHTML=gana();car.dataset.e="";return ubica()}
  car.innerHTML=`<small class="nv ${p.m?"mi0":listo?"bi":p.gu?"gui":"to"}"><b>${p.m?svg("ojo")+"Explicación":listo?svg("si")+"¡Bien!":p.gu?svg("man")+(DEDO?"Seguí el dedo":"Seguí el mouse"):svg("man")+"Te toca a vos"}</b>${p.m?`<u style="--s:${p.s0}s"></u>`:""}</small><h3${p.de?` class="de" style="--k:${p.de.k}"`:""} tabindex="-1">${p.de?svg(p.de.i)+p.de.n:p.h}</h3><p></p><div class="bo"><em>${RE.map((_,k)=>`<i${k===m?' class="on"':""}></i>`).join("")}</em>${!m||p.m||listo?"":`<button data-a="ant">${RE[m-1].m?"Ver de nuevo":"Atrás"}</button>`}${p.m?'<button data-a="salta">Saltar</button>':""}${!p.m&&!p.gu&&!listo?'<button data-a="ayu">Ayuda</button>':""}${listo?'<button class="go" data-a="sig">Seguir</button>':""}</div><button class="xx" data-a="fin" aria-label="Salir del nivel">✕</button>`;
  car.dataset.e=p.m?"mi":listo?"bi":"to";car.querySelector("p").textContent=t||p.x||"";ubica()}
 function turno(){V.querySelector(".tur")?.remove();const c=document.createElement("b");c.className="tur";c.setAttribute("aria-hidden","true");c.innerHTML=svg("man")+"Te toca a vos";V.append(c);c.animate([{opacity:0,scale:.7},{opacity:1,scale:1,offset:.2},{opacity:1,scale:1,offset:.72},{opacity:0,scale:1.06}],{duration:1150,easing:"ease-out"}).finished.then(()=>c.remove(),()=>{})}
 /* solo la parte que se ve: lo que quedó escondido al desplazar un panel no se enciende */
 const caj=(e,x)=>{const r=e.getBoundingClientRect(),c={l:Math.max(0,r.left-x),t:Math.max(0,r.top-x),r:Math.min(innerWidth,r.right+x),b:Math.min(innerHeight,r.bottom+x)};for(let p=e.parentElement;p&&p!==document.body;p=p.parentElement)if(getComputedStyle(p).overflowY!=="visible"){const q=p.getBoundingClientRect();c.l=Math.max(c.l,q.left-x);c.t=Math.max(c.t,q.top-x);c.r=Math.min(c.r,q.right+x);c.b=Math.min(c.b,q.bottom+x)}return c},seve=e=>e&&e.getClientRects().length;
 /* lo que hay que tocar tiene que poder verse */
 const trae=e=>{for(const x of lista(e||obj()[0]))x.scrollIntoView?.({block:"nearest",inline:"nearest",behavior:"instant"})};
 /* cuando lo que hay que tocar pasa a ser otra cosa, se la trae a la vista */
 let ob0=null;
 function late_(){if(m<0)return;const p=RE[m];if(p.s&&!listo){const q=obj()[0];if(q!==ob0){ob0=q;trae(q)}}if(p.s&&!listo&&!esp&&p.s(mem)){listo=true;cartel(p.ok);late()}ubica()}
 const late=()=>car.querySelector(".go")?.animate([{scale:1},{scale:1.08},{scale:1}],{duration:480});
 function ubica(){if(m<0)return;const W=innerWidth,A=innerHeight,p=RE[m],ob=listo||p.m?[]:obj().filter(seve);
  const zo=(p.m?dz.flatMap(f=>lista(typeof f==="function"?f():f)):lista((listo&&p.zk||p.z||(()=>obj()))())).filter(seve),R=zo.map(e=>caj(e,4)).filter(r=>r.r-r.l>4&&r.b-r.t>4);
  osc.style.clipPath=`path(evenodd,"M0 0H${W}V${A}H0Z${R.map(r=>`M${r.l} ${r.t}H${r.r}V${r.b}H${r.l}Z`).join("")}")`;osc.style.opacity=p.fin?.9:1;
  const ht=(r,c,t)=>`<i class="${c}" style="left:${r.l}px;top:${r.t}px;width:${r.r-r.l}px;height:${r.b-r.t}px;--k:#fff">${t||""}</i>`,bi=listo&&obj()[0];
  const h=p.fin?"":R.map(r=>ht(r,"")).join("")+(bi&&seve(bi)?ht(caj(bi,2),"bi9"):"")+(mal&&seve(mal)?ht(caj(mal,1),"no ma9",svg("no")):"")+(ob[0]&&ayu&&!mal?ht(caj(ob[0],4),"aca"):"");if(mar.h!==h){mar.h=h;mar.innerHTML=h}
  /* la mano: en las explicaciones va donde se está hablando; si no, donde hay que tocar. Si hay que arrastrar, muestra hacia dónde */
  const d=p.m?(typeof dh==="function"?dh():dh):!mal&&ayu&&ob[0],nue=ma.style.display==="none"||ma.style.display===""&&!ma.style.transform;ma.style.display=seve(d)?"":"none";
  if(seve(d)){ma.style.transition=nue?"none":"";const r=d.getBoundingClientRect(),y=p.dy&&!p.m&&Math.floor((performance.now()-t0)/1500)%2?p.dy():0;ma.classList.toggle("bu",!p.m&&!p.dy);ma.style.transform=`translate(${r.left+Math.min(r.width/2,120)}px,${r.top+r.height/2+y}px)`}
  const w=car.offsetWidth,hh=car.offsetHeight,z=10,L=(a,b,c)=>Math.max(b,Math.min(c,a));if(p.fin||!R.length&&!p.m){car.style.left=(W-w)/2+"px";car.style.top=(A-hh)/2+"px";return}
  if(!R.length)R.push({l:W*.3,t:A*.2,r:W*.7,b:A*.5});
  const U={l:Math.min(...R.map(r=>r.l)),t:Math.min(...R.map(r=>r.t)),r:Math.max(...R.map(r=>r.r)),b:Math.max(...R.map(r=>r.b))},cx=L((U.l+U.r-w)/2,z,W-w-z),cy=L((U.t+U.b-hh)/2,z,A-hh-z),sr=V.querySelector(".pvsal").getBoundingClientRect();
  /* el cartel no puede tapar lo que hay que tocar ni el recorrido para arrastrarlo */
  const pe=[[{l:0,t:0,r:sr.right+8,b:sr.bottom+8},60],...R.map(r=>[r,1]),...[...obj().filter(seve),...seve(d)?[d]:[]].map(e=>[caj(e,14),60]),...p.dy&&obj()[0]?[[(r=>({l:r.l,r:r.r,t:Math.min(r.t,r.t+p.dy()),b:Math.max(r.b,r.b+p.dy())}))(caj(obj()[0],20)),40]]:[],...p.lib?lista(p.lib()).filter(seve).map(e=>[caj(e,4),20]):[]],
   tapa=([x,y])=>pe.reduce((s,[r,k])=>s+k*Math.max(0,Math.min(x+w,r.r)-Math.max(x,r.l))*Math.max(0,Math.min(y+hh,r.b)-Math.max(y,r.t)),0);
  const [x,y]=[[cx,U.b+14],[U.l-w-14,cy],[U.r+14,cy],[cx,U.t-hh-14],[z,cy],[W-w-z,cy],[cx,z],[cx,A-hh-z],[z,z],[W-w-z,A-hh-z],[z,A-hh-z],[W-w-z,z]].filter(([x,y])=>x>=z-1&&y>=z-1&&x+w<=W-z+1&&y+hh<=A-z+1).map((c,j)=>[...c,tapa(c)+j]).sort((a,b)=>a[2]-b[2])[0]||[z,A-hh-z];car.style.left=x+"px";car.style.top=y+"px"}
 /* un error se explica la primera vez. Después alcanza con la cruz, y a los diez se muestra dónde era */
 function yerra(e){const p=RE[m],pri=!dicho,t=pri&&p.no?.(e);err++;ne++;mal=e;if(t){dicho=true;cartel(t);car.classList.add("mal")}else{if(err>1)cartel();ubica()}const de=m;esp=setTimeout(()=>{esp=0;if(m!==de)return;mal=null;car.classList.remove("mal");if(err>=10&&!ayu)ayuda("Te muestro dónde era.");else ubica()},t?Math.max(2800,900+t.length*50):650)}
 function ayuda(t){ayu=true;ay++;t0=performance.now();cartel(t);trae();ubica()}
 function acierta(){const p=RE[m];p.f();if(p.ok){listo=true;cartel(p.ok);late()}else paso(m+1)}
 function oye(v,e){if(m<0)return;const p=RE[m],t=e.target,el=t.closest?t:t.parentElement;
  if(el?.closest?.("#gre")){if(v!=="click")return;const b=el.closest("button");if(!b)return;e.stopPropagation();const a=b.dataset.a;if(a==="sig"){let k=m+1;while(RE[k].m&&VI.has(RE[k].id))k++;paso(k)}else if(a==="ant")paso(m-1);else if(a==="ayu")ayuda(p.ay||(p.dy?"Es este. Arrastralo como te muestra la mano.":"Es donde está la mano. Tocalo."));else if(a==="salta"){visto(p);paso(m+1)}else if(a==="otra")va(NV.n);else if(a==="prox"){const n=NV.n+1;sale0();va(n)}else sale();return}
  /* el programa de verdad: pasa solo lo que hay que usar */
  if(p.s&&!p.m&&!esp&&!listo&&(obj().some(q=>q.contains(t))||p.pasa?.(el)))return;
  if(v==="keydown"){if(e.key==="Escape"){e.stopImmediatePropagation();sale()}else if(e.key==="Enter"||e.key===" "){e.stopImmediatePropagation();e.preventDefault()}return}
  if(v==="wheel"||v==="touchstart"){e.stopImmediatePropagation();return}
  e.stopImmediatePropagation();if(v!=="pointerdown"&&v!=="pointerover")e.preventDefault();if(v!=="click"||p.m||p.fin||listo||esp)return;
  if(!p.s&&obj().some(q=>q.contains(t)))return acierta();const c=p.c&&el.closest(p.c);if(c)return yerra(c);car.animate([{scale:1},{scale:1.03},{scale:1}],{duration:260})}
 const sale0=()=>{clearTimeout(esp);dem++;m=-1};
 /* la explicación: el programa lo hace solo. di: lo que se dice · z: qué se enciende · v: a dónde va la mano · toca: hace clic */
 async function demo(p){const yo=++dem,vi=()=>yo===dem,es=ms=>new Promise((s,n)=>setTimeout(()=>vi()?s():n("corte"),ms));
  const h={esp:es,z:(...l)=>{dz=l;ubica()},v:e=>{dh=e;ubica()},toca:()=>{ma.classList.remove("ya");void ma.offsetWidth;ma.classList.add("ya")},di:t=>{const q=car.querySelector("p");if(q.textContent!==t){q.textContent=t;q.animate([{opacity:.1},{}],{duration:260})}ubica();return es(Math.max(2400,900+t.length*55))}};
  try{await p.m(h);visto(p);paso(m+1)}catch(e){if(e!=="corte")throw e}}
 return{va,sale,L:o.L,H,V,get activo(){return m>=0},get paso(){return m},get listo(){return listo},get RE(){return RE},obj}};
M.svg=svg;M.DEDO=DEDO;M.C={con:{n:"Los conductores",k:"#ffd23f",i:"voz"},pro:{n:"El productor",k:"#2ee6bd",i:"aur"},son:{n:"El sonidista",k:"#b79bff",i:"aur"},pub:{n:"El público",k:"#ff86cf",i:"pub"}};return M})();
