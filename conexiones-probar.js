/* ============ PROBARLO: EL EQUIPO A PANTALLA COMPLETA Y LOS SONIDOS EN VIVO AL COSTADO ============ */
let MANDOS=[],ELEG=null,ZK=1,ALEL=null; /* controles de la pantalla, el elegido, cuánto está acercada la foto y qué hacer al elegir uno */
const corrido=m=>Math.abs(m.lee()-m.nor)>.015;
const FLE=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/* toma lo que ya tiene la ficha del equipo y lo acomoda: foto grande, botones abajo y medidores a la derecha */
function banco(g){
 const m=$(".mesa",pan),ba=$(".barras",pan),d=$(".dice",pan),oy=$("#oy",pan),ops=[...$$(".salidas",pan),...[...pan.children].filter(e=>e.matches(".bot"))],dm=$("#dmt",pan);
 const z=document.createElement("div");z.className="banco b-"+g;
 z.innerHTML=`<div class="esc"></div><div class="ops"></div><aside class="lado"><div class="mando"><div class="mn"><button data-p="-1" aria-label="Control anterior">${FLE("M15 5l-7 7 7 7")}</button><b></b><output></output><button data-p="1" aria-label="Control siguiente">${FLE("M9 5l7 7-7 7")}</button></div><input type="range" min="0" max="1" step="0.01"></div><h3 class="env"><i></i>En vivo</h3><div class="sale"><p><span><i></i>Como entra</span><span class="co"><i></i>Como sale</span></p><canvas aria-hidden="true"></canvas></div></aside>`;
 $(".esc",z).prepend(m);$(".ops",z).append(...ops,...(dm?[dm]:[]),oy);$(".mando",z).append(d);$(".env",z).after(ba);
 const a=AY[g]||AY[AYID[{prod:"mc4u",amps:"amp0"}[g]]],f=$(".foto",m);if(f&&a)f.style.setProperty("--r",a.W/a.H);
 $$("span",ba).forEach(e=>e.innerHTML=e.innerHTML.replace("Locutor ",'Loc<u class="larga">utor</u><u class="corta">.</u> '));
 pan.replaceChildren(z)}
/* el control elegido se maneja también con la barra grande, que con el dedo es mucho más fácil */
function elige(m){
 const c=$(".mando",pan);if(!m||!c)return;const otro=ELEG!==m;ELEG=m;for(const o of MANDOS)o.b?.classList.toggle("eleg",o===m);
 $("b",c).textContent=m.nom;$("input",c).setAttribute("aria-label",m.nom);if(otro)ALEL?.(m.nom);HAY.get("mando")?.()}
function armaBanco(zona,a){
 const c=$(".mando",pan),r=$("input",c),o=$("output",c);ZK=1;
 HAY.set("mando",()=>{if(!ELEG)return;const v=ELEG.lee();r.value=v;r.style.setProperty("--v",v);o.textContent=Math.round(v*100)+"%"});
 r.oninput=()=>{if(ELEG){$(".nuevo",pan)?.classList.remove("nuevo");ELEG.da(+r.value)}};
 $$("[data-p]",c).forEach(b=>{b.hidden=MANDOS.length<2;b.onclick=()=>{const m=MANDOS[(MANDOS.indexOf(ELEG)+ +b.dataset.p+MANDOS.length)%MANDOS.length];elige(m);if(ZK>1)acerca(m)}});
 /* si se viene de la explicación de una parte, queda elegida esa */
 let m=null;if(zona&&a){let d=1e9;for(const q of MANDOS){if(!q.b)continue;const x=parseFloat(q.b.style.left)/100*a.W-zona[0],y=parseFloat(q.b.style.top)/100*a.H-zona[1];if(Math.abs(x)<=zona[2]*.6&&Math.abs(y)<=zona[3]*.6&&Math.hypot(x,y)<d){d=Math.hypot(x,y);m=q}}}
 const al=ALEL;if(!m)ALEL=null;elige(m||MANDOS[0]);ALEL=al;
 /* la foto: tocar cerca de un control lo elige, y en pantallas chicas también lo acerca */
 const f=$(".foto",pan),e=$(".esc",pan);if(!f)return;
 const chica=()=>f.clientWidth<620&&MANDOS.length>3,l=lupa(e,f,true);
 acerca=m=>{if(m.b&&(chica()||ZK>1))l.va(m.b,ZK>1?ZK:Math.min(4,1150/f.clientWidth))};
 $(".mesa",e).addEventListener("click",q=>{let m=null,d=34;for(const o of MANDOS){if(!o.b)continue;const r=o.b.getBoundingClientRect(),h=Math.hypot(Math.max(r.left-q.clientX,0,q.clientX-r.right),Math.max(r.top-q.clientY,0,q.clientY-r.bottom));if(h<d){d=h;m=o}}
  if(m){$(".nuevo",pan)?.classList.remove("nuevo");elige(m);if(ZK===1)acerca(m)}})}
/* zoom: dos dedos para acercar, uno para correr la imagen, y botones para el que no se da cuenta.
   En la foto de un equipo, con el dedo solo se mueve el control ya elegido: así correrla no desacomoda nada */
let sabeLupa=false;try{sabeLupa=!!localStorage.mapaLupa}catch(e){}
function lupa(e,f,foto){
 const z=document.createElement("div");z.className="zom";z.innerHTML=`<button data-z="1.6" aria-label="Acercar">${FLE("M12 5v14M5 12h14")}</button><button data-z=".625" aria-label="Alejar">${FLE("M5 12h14")}</button><button class="tod" hidden>Ver todo</button>`;e.append(z);
 const [mas,men,tod]=$$("button",z),pi=document.createElement("p");pi.className="pelliz";pi.innerHTML="<i></i><i></i>Separá dos dedos para acercar";pi.hidden=sabeLupa;e.append(pi);
 const P=new Map;let T=[0,0],mov=0,ini=null,pin=null,libre=false,v0=null,wh=[e.clientWidth,e.clientHeight];ZK=1;
 const eje=(t,lado,largo,off)=>{const G=largo*ZK,b=foto?60:12;return G<=lado?(lado-G)/2-off:lim(t,lado-G-b-off,b-off)};
 const pinta=s=>{if(ZK<=1.02){ZK=1;T=[0,0]}else T=[eje(T[0],e.clientWidth,f.offsetWidth,f.offsetLeft),eje(T[1],e.clientHeight,f.offsetHeight,f.offsetTop)];f.style.transition=s?"transform .3s":"none";f.style.transform=ZK>1?`translate(${T[0]}px,${T[1]}px) scale(${ZK})`:"";tod.hidden=men.disabled=ZK===1;tod.hidden=ZK===1;mas.disabled=ZK>=5};
 const en=(k,x,y,s)=>{k=lim(k,1,5);const a=x-f.offsetLeft-T[0],b=y-f.offsetTop-T[1];T=[T[0]+a-a*k/ZK,T[1]+b-b*k/ZK];ZK=k;pinta(s)};
 const ya=()=>{pi.hidden=true;if(!sabeLupa){sabeLupa=true;try{localStorage.mapaLupa=1}catch(q){}}},pos=q=>{const r=e.getBoundingClientRect();return [q.clientX-r.left,q.clientY-r.top]};
 const dos=()=>{const [a,b]=[...P.values()];return {d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}};
 mas.onclick=men.onclick=q=>{ya();const m=ZK===1&&foto&&ELEG?.b;if(m&&q.currentTarget===mas)va(m,1.9);else en(ZK*+q.currentTarget.dataset.z,e.clientWidth/2,e.clientHeight/2,1)};tod.onclick=()=>{ZK=1;pinta(1)};
 const va=(b,k)=>{ZK=lim(k,1,5);T=[e.clientWidth/2-f.offsetLeft-(b.offsetLeft+(getComputedStyle(b).transform==="none"?b.offsetWidth/2:0))*ZK,e.clientHeight/2-f.offsetTop-b.offsetTop*ZK];pinta(1)};
 e.addEventListener("pointerdown",q=>{if(q.target.closest(".zom"))return;if(q.isPrimary)P.clear();P.set(q.pointerId,pos(q));
  if(P.size===1){const c=q.target.closest(".ctl"),ag=c&&(!foto||q.pointerType==="mouse"||c===ELEG?.b||MANDOS.length<4);mov=0;pin=null;ini=[...pos(q),...T];libre=!ag&&!q.target.closest("input");v0=ag&&foto&&ELEG?[ELEG,ELEG.lee()]:null;if(c&&!ag)q.stopPropagation()}
  else{q.stopPropagation();if(P.size===2){pin=dos();mov=1;ya();if(v0)v0[0].da(v0[1])}}},true);
 e.addEventListener("pointermove",q=>{if(!P.has(q.pointerId))return;if(q.pointerType==="mouse"&&!q.buttons)return P.clear();P.set(q.pointerId,pos(q));
  if(pin){q.stopPropagation();if(P.size<2)return;const n=dos();T=[T[0]+n.m[0]-pin.m[0],T[1]+n.m[1]-pin.m[1]];en(ZK*n.d/pin.d,...n.m);pin=n;return}
  const [x,y]=pos(q);if(Math.hypot(x-ini[0],y-ini[1])>7)mov=1;if(mov&&libre&&ZK>1){T=[ini[2]+x-ini[0],ini[3]+y-ini[1]];pinta()}},true);
 for(const n of ["pointerup","pointercancel"])e.addEventListener(n,q=>P.delete(q.pointerId),true);
 e.addEventListener("click",q=>{if(mov&&!q.target.closest(".zom")){mov=0;q.stopPropagation();q.preventDefault()}},true);
 cada.push(()=>{if(e.clientWidth!==wh[0]||e.clientHeight!==wh[1]){wh=[e.clientWidth,e.clientHeight];ZK=1;pinta()}});pinta();
 return {va}}
let acerca=()=>{};
/* la onda de lo que sale. fn: e lo que entra, s lo que sale, q de quién es, r si se rompe, y el eco y el tono si el equipo los tiene */
function salida(r,fn){
 const c=$(".sale canvas",r);if(!c)return;const p=[],to=[0,0,0];let tono=null;
 vivos.push(()=>{const w=fn(),k=p.length;let s=w.s,q=w.q;tono=w.t;
  if(w.eco)for(let n=1,g=w.eco;n<7&&g>.03;n++,g*=w.rep){const a=p[k-n*w.dem];if(a&&a.d*g>s){s=a.d*g;q=a.q}}
  p.push({e:Math.min(1,w.e),s:Math.min(1,s),d:w.s,q,r:w.r,z:.55+.45*Math.random()});if(p.length>420)p.shift();
  if(tono)to.forEach((v,i)=>to[i]+=(lim(w.s*[.8,.95,.65][i]*Math.pow(10,tono[i]/20))-v)*.45)});
 cada.push(t=>{const [x,w,h]=lienzo(c),D=w-(tono?104:0),m=h/2,A=5,co=lim((t-tkT)/TIC),L=Math.ceil(D/A)+2;x.save();x.beginPath();x.rect(0,0,D,h);x.clip();x.fillStyle="#ffffff24";x.fillRect(0,m-.5,D,1);
  const ba=(X,a)=>{const H=Math.max(1.5,a*h*.47);x.fillRect(X,m-H,3.2,2*H)};
  for(let i=0;i<L&&i<p.length;i++){const o=p[p.length-1-i],X=D-(i+co)*A;x.fillStyle="#ffffff3d";ba(X,o.e*o.z);if(o.s>.015){x.fillStyle=o.r?"#ff4338":o.q>=0?TV[o.q]:BL;ba(X,o.r?.96:o.s*o.z)}}
  x.restore();if(!tono)return;x.font="500 11px Segoe UI,sans-serif";x.textAlign="center";
  ["Grav.","Med.","Agu."].forEach((n,i)=>{const X=D+22+i*34,H=h-20;x.fillStyle="#ffffff1c";x.fillRect(X-7,2,14,H);x.fillStyle="#9fb6ff";x.fillRect(X-7,2+H*(1-to[i]),14,H*to[i]);x.fillStyle="#c3cce6";x.fillText(n,X,h-4)})})}

/* ---------- la Consola OBS del sonidista, simplificada: tres fuentes, ocho sonidos y la música ---------- */
const PADS=[["Aplausos","👏","v"],["Risa","😂","v"],["Correcto","👍","v"],["Error","❌","r"],["Redoble","🥁","l"],["Trompeta","🎺","c"],["Grillo","🦗","a"],["Suspenso","😱","n"]];
const FU=["Locutores","Música","Efectos de sonido"];
function consola(){
 const I=n=>`<img src="img/consola/${n}.svg" alt="" draggable="false">`,bot=(c,t,i,k="")=>`<button data-c="${c}" class="${k}" aria-label="${t}" title="${t}">${I(i)}</button>`;
 pan.innerHTML=`<div class="banco b-lap"><div class="esc"><div class="compu"><div class="pant"><div class="cobs"><header><i><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 20.700v6.600M17 16.800v14.400M24 13.200v21.600M31 18.600v10.800M38 15.300v17.400"/></svg></i><div><b>CONSOLA OBS</b><small>Panel de control de audio para OBS Studio</small></div><em>CONECTADO</em></header>
 <section class="fue"><h3>FUENTES DE AUDIO</h3><div>${FU.map((n,i)=>`<div class="can" data-i="${i}"><b>${n.replace(" de sonido",'<u class="larga"> de sonido</u>')}</b><output></output><div class="ce"><div class="vu"><i></i></div><div class="esq">${[0,12,24,36,48,60].map(d=>`<span style="top:${d/.6}%">${d}</span>`).join("")}</div><div class="rie"><u></u></div></div><div class="bs"><button data-m aria-label="Silenciar ${n}">${I("audio")}</button><button data-a aria-label="Escuchar ${n} en los auriculares">${I("auricular")}</button></div></div>`).join("")}</div></section>
 <section class="efe"><h3>EFECTOS DE SONIDO</h3><div>${PADS.map(([n,e,c])=>`<button data-e="${n}" class="bo-${c}"><i>${e}</i>${n}</button>`).join("")}</div></section>
 <footer><div class="tie"><span></span><input type="range" min="0" max="1" step=".001" aria-label="Por dónde va el tema"><span></span></div><div class="ahora"><b></b><small></small></div><div class="play">${bot("z","Repetir o mezclar","repetir","sec")+bot(-1,"Tema anterior","anterior")+bot(0,"Reproducir o pausar","pause","pl")+bot(1,"Tema siguiente","siguiente")+bot("s","Detener","stop")+bot("r","Volver a empezar el tema","reiniciar","sec")}</div><button class="bib" aria-expanded="false">${I("nota")}<span>Biblioteca</span></button><div class="lis" hidden>${TEMAS.map(([n],i)=>`<button data-t="${i}">${n}</button>`).join("")}</div></footer></div>
 </div></div></div><aside class="lado"><div class="dice"></div><h3 class="env"><i></i>En vivo</h3><p class="ley"><span><i></i>Lo que entra</span><span><i class="co"></i>Lo que sale</span></p>
 <div class="pis">${[...FU,"Sale al stream"].map((n,i)=>`<div class="pi${i>2?" tot":""}"><p><b>${n}</b><span></span></p><canvas aria-hidden="true"></canvas></div>`).join("")}</div>
 <div class="oyen"><span>Música y efectos les llegan a</span>${[["0","Locutores"],["prod","Productor"],["aire","Público"]].map(([q,n])=>`<b data-q="${q}">${n}</b>`).join("")}</div><p id="oy"></p></aside></div>`;
 const r=pan,K=S.con;K.f=[1,.85,1];let ult="",msj=["Tocá un sonido o bajá la música y mirá qué cambia.",""];const di=(t,c)=>{msj=[t,c||""];cambia()};
 $$(".can",r).forEach((c,i)=>{const n=FU[i],rie=$(".rie",c),ga=()=>gCon(i),L=()=>[Math.max(...OI.pc.v.map((v,j)=>v*voz(j)),OI.pc.p*prod()),VIVO.mus*1.15,VIVO.efe][i];
  const de=[["Sin los locutores, en el stream no se escucha a nadie hablar.","mal"],["La música deja de sonar en el stream. El tema sigue corriendo.","mal"],["Los efectos quedan mudos: aunque toques un botón, no salen.","mal"]][i];
  rie.append(control("cfad",null,50,0,100,"Volumen de "+n,()=>K.f[i],v=>{K.f[i]=v;msj=v<.01?de:i===1&&v>.96?["La música está al máximo y les compite a las voces. Bajala un poco.","mal"]:v<.7?[`${n}: se escucha bajito en el stream.`,""]:[`${n}: volumen en ${(-60*(1-v)).toFixed(1)} dB.`,""]},(b,v)=>{b.style.top=100-100*v+"%";rie.style.setProperty("--v",v)},()=>rie.clientHeight));
  $("[data-m]",c).onclick=()=>{K.m[i]=+!K.m[i];K.m[i]?di(...de):di(`${n}: vuelve a sonar en el stream.`,"bien")};
  $("[data-a]",c).onclick=()=>{K.a[i]=+!K.a[i];di(K.a[i]?`${n}: auricular en verde. Se escucha en el stream y también en la sala.`:`${n}: auricular apagado. Sale solo en el stream.`,K.a[i]?"bien":"")};
  $("[data-a]",c).disabled=!i;
  HAY.set(c,()=>{$("output",c).textContent=K.f[i]<.01?"SILENCIO":(-60*(1-K.f[i])).toFixed(1)+" dB";c.classList.toggle("mudo",!!K.m[i]);$("[data-m] img",c).src=`img/consola/${K.m[i]?"mute":"audio"}.svg`;$("[data-a] img",c).src=`img/consola/auricular${i&&K.a[i]?"":"-off"}.svg`;$("[data-m]",c).setAttribute("aria-pressed",!!K.m[i]);$("[data-a]",c).classList.toggle("ve",i>0&&!!K.a[i]);$("[data-a]",c).setAttribute("aria-pressed",!!K.a[i])});HAY.get(c)();
  let v=0,s=0;const u=$(".vu i",c);vivos.push(()=>{const g=L()*ga();v=g>.02?lim(1+(20*Math.log10(g)-[10,5,4][i])/60):0});cada.push((t,dt)=>{s+=(v-s)*(1-Math.exp(-dt/(v>s?28:170)));u.style.clipPath=`inset(${(100-100*s).toFixed(1)}% 0 0 0)`})});
 $$("[data-e]",r).forEach(b=>b.onclick=()=>{dispara(b.dataset.e);ult=b.textContent;b.classList.add("ya");setTimeout(()=>b.classList.remove("ya"),900);gCon(2)?di(`${b.dataset.e}: viaja por Wi-Fi y lo escuchan todos, también el público.`,"bien"):di("El canal de efectos está mudo: el botón anda, pero no se escucha.","mal")});
 /* la música */
 const li=$(".lis",r),bi=$(".bib",r),ba=$(".tie input",r),[t0,t1]=$$(".tie span",r),RI=()=>TEMAS[K.t][1],du=()=>MUSICA.largo/RI(),mm=s=>`${String(Math.floor(s/60)).padStart(2,"0")}:${String(Math.floor(s%60)).padStart(2,"0")}`;
 const va=(s)=>{MUS.k=Math.round(s/TS);corta(MUS)},tema=i=>{K.t=(i+TEMAS.length)%TEMAS.length;K.on=1;va(0);di(`Suena "${TEMAS[K.t][0]}". Fijate el volumen: no tiene que tapar las voces.`,"bien")};
 $$("[data-c]",r).forEach(b=>b.onclick=()=>{const c=b.dataset.c;if(c==="r"){K.on=1;va(0);return di("El tema vuelve a empezar.")}if(c==="z"){K.z=!K.z;return di(K.z?"Mezclar: el próximo tema sale al azar.":"Repetir: los temas van en orden.")}if(c==="1"&&K.z)return tema(K.t+1+Math.floor(Math.random()*(TEMAS.length-1)));if(c==="s"){K.on=0;va(0);return di("Música detenida.")}if(c==="0"){K.on=+!K.on;return di(K.on?"La música vuelve a sonar.":"Música en pausa: no sale en el stream.")}tema(K.t+ +c)});
 bi.onclick=()=>{li.hidden=!li.hidden;bi.setAttribute("aria-expanded",!li.hidden)};$$("[data-t]",r).forEach(b=>b.onclick=()=>{li.hidden=true;bi.setAttribute("aria-expanded",false);tema(+b.dataset.t)});
 ba.oninput=()=>va(ba.value*du());
 HAY.set("tema",()=>{$(".ahora b",r).textContent=TEMAS[K.t][0];$(".ahora small",r).textContent=(K.on?"Sonando":"Detenida")+" · Música de fondo";$(".pl img",r).src=`img/consola/${K.on?"pause":"play"}.svg`;$("[data-c=z]",r).classList.toggle("on",!!K.z);t1.textContent=mm(du());$$("[data-t]",r).forEach((b,i)=>b.classList.toggle("on",i===K.t))});HAY.get("tema")();
 vivos.push(()=>{const s=MUS.k*TS%du(),x=mm(s);if(t0.textContent!==x)t0.textContent=x;ba.value=s/du();ba.style.setProperty("--v",s/du())});
 $$("[data-q]",r).forEach(d=>{const q=d.dataset.q==="0"?0:d.dataset.q;vivos.push(()=>{const n=nivel(mezcla(q),OI[q]);d.classList.toggle("si",Math.max(n.efe,n.mus)>.06)})});
 lupa($(".esc",r),$(".compu",r),false);
 carriles(r,()=>ult);
 dice(r,()=>msj)}
/* una onda por fuente, en gris lo que entra y en color lo que sale, y abajo todo junto como le llega al stream */
const CAR=["","#6f8dff","#f4f6ff"];
function carriles(r,ult){
 const K=S.con,H=[],pi=$$(".pi",r),cv=pi.map(p=>$("canvas",p)),es=pi.map(p=>$("p span",p));
 vivos.push(()=>{const V=OI.pc.v.map((v,j)=>v*voz(j)),p=OI.pc.p*prod();let m=0,q=-1;V.forEach((v,j)=>{if(v>m){m=v;q=j}});if(p>m){m=p;q=5}
  const e=[m,VIVO.mus*1.3,VIVO.efe*1.1].map(v=>Math.min(1,v));H.push({e,s:e.map((v,i)=>v*gCon(i)),q,z:.6+.4*Math.random()});if(H.length>420)H.shift();
  const db=i=>K.f[i]<.01?"En cero":(-60*(1-K.f[i])).toFixed(0).replace("-","−")+" dB",t=[0,1,2].map(i=>K.m[i]?"Silencio":i===1&&!K.on?"En pausa":i===2&&e[2]>.05&&ult()?ult():i===2&&!ult()&&!K.m[2]?"Tocá uno":db(i)),n=[0,1,2].map(i=>Math.max(...H.slice(-14).map(o=>o.s[i])));
  t.push(["voces","música","efectos"].filter((_,i)=>n[i]>.03).join(" + ")||"Silencio");
  t.forEach((x,i)=>{if(es[i].textContent!==x)es[i].textContent=x;pi[i].classList.toggle("cor",i<3&&(!!K.m[i]||K.f[i]<.01))})});
 cada.push(t=>{const co=lim((t-tkT)/TIC),A=5;cv.forEach((c,k)=>{const [x,w,h]=lienzo(c),m=h/2;x.fillStyle="#ffffff24";x.fillRect(0,m-.5,w,1);
  const ba=(X,a,f)=>{if(a<.012)return;const G=Math.max(1.2,a*m*.97);x.fillStyle=f;x.fillRect(X,m-G,3.2,2*G)},col=(o,i)=>i?CAR[i]:tono(o.q);
  for(let i=0;i<H.length&&i*A<w+A*2;i++){const o=H[H.length-1-i],X=w-(i+co)*A;
   if(k<3){ba(X,o.e[k]*o.z,"#ffffff3d");ba(X,o.s[k]*o.z,col(o,k))}
   else for(const j of [0,1,2].sort((a,b)=>o.s[b]-o.s[a]))ba(X,o.s[j]*o.z,col(o,j))}})})}

/* ---------- en el celular: que se note que mantener apretado abre el equipo ---------- */
const APR=document.createElement("div"),PIS=document.createElement("div");
APR.id="apr";APR.hidden=true;APR.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="va" cx="60" cy="60" r="52" pathLength="1"/></svg><span>Seguí apretando para abrirlo</span>`;
PIS.id="pis2";PIS.hidden=true;PIS.innerHTML=`<i></i>Mantenelo apretado para abrirlo`;
let aAn=null,pId=null,pT=0,sabe=false;try{sabe=!!localStorage.mapaApreto}catch(e){}
function aprieta(x,y){APR.hidden=false;PIS.hidden=true;APR.style.left=x+"px";APR.style.top=y+"px";APR.classList.toggle("ab",y<130);const s=APR.lastChild;s.style.marginLeft="0";const w=s.offsetWidth/2+8;s.style.marginLeft=lim(0,w-x,innerWidth-w-x)+"px";
 APR.animate([{opacity:0},{opacity:1}],{duration:90,delay:90,fill:"both"});aAn=$(".va",APR).animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:390,delay:90,fill:"both"})}
function noAprieta(){if(APR.hidden)return;aAn?.cancel();APR.hidden=true}
function aprendio(){sabe=true;pista2(null);try{localStorage.mapaApreto=1}catch(e){}}
function pista2(id){clearTimeout(pT);pId=sabe?null:id;PIS.hidden=!pId;if(pId){sigueP();pT=setTimeout(()=>pista2(null),4200)}}
function sigueP(){if(!pId)return;if(menu!=="no")return pista2(null);const r=EL[pId].getBoundingClientRect(),w=PIS.offsetWidth/2+8;PIS.style.transform=`translate(${lim(r.left+r.width/2,w,innerWidth-w)-w+8}px,${lim(r.top-46,62,innerHeight-160)}px)`}
