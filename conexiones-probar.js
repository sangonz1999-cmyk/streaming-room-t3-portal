/* ============ PROBARLO: EL EQUIPO A PANTALLA COMPLETA Y LOS SONIDOS EN VIVO AL COSTADO ============ */
let MANDOS=[],ELEG=null,ZK=1,ALEL=null; /* controles de la pantalla, el elegido, cuánto está acercada la foto y qué hacer al elegir uno */
const corrido=m=>Math.abs(m.lee()-m.nor)>.015;
const FLE=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
/* toma lo que ya tiene la ficha del equipo y lo acomoda: foto grande, botones abajo y medidores a la derecha */
function banco(g){
 const m=$(".mesa",pan),ba=$(".barras",pan),d=$(".dice",pan),oy=$("#oy",pan),ops=[...$$(".salidas",pan),...[...pan.children].filter(e=>e.matches(".bot"))];
 const z=document.createElement("div");z.className="banco b-"+g;
 z.innerHTML=`<div class="esc"></div><div class="ops"></div><aside class="lado"><div class="mando"><div class="mn"><button data-p="-1" aria-label="Control anterior">${FLE("M15 5l-7 7 7 7")}</button><b></b><output></output><button data-p="1" aria-label="Control siguiente">${FLE("M9 5l7 7-7 7")}</button></div><input type="range" min="0" max="1" step="0.01"></div><h3 class="env"></h3><div class="sale"><p><span><i></i>Como entra</span><span class="co"><i></i>Como sale</span></p><canvas aria-hidden="true"></canvas></div></aside>`;
 $(".env",z).innerHTML=g==="mixer"||g==="prod"?"Lo que entra por canal, y lo que sale":"Cuánto suena";$(".esc",z).prepend(m);$(".ops",z).append(...ops,oy);$(".mando",z).append(d);$(".env",z).after(ba);
 const a=AY[g]||AY[AYID[{prod:"mc4u",amps:"amp0"}[g]]],f=$(".foto",m);if(f&&a)f.style.setProperty("--r",a.W/a.H);
 $$("span",ba).forEach(e=>e.innerHTML=e.innerHTML.replace("Conductor ",'Cond. '));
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
 const chica=()=>f.clientWidth<620&&MANDOS.length>4,l=lupa(e,f,true);
 acerca=m=>{if(m.b&&(chica()||ZK>1))l.va(m.b,ZK>1?ZK:Math.min(4,1150/f.clientWidth))};
 $(".mesa",e).addEventListener("click",q=>{let m=null,d=34;for(const o of MANDOS){if(!o.b)continue;const r=o.b.getBoundingClientRect(),h=Math.hypot(Math.max(r.left-q.clientX,0,q.clientX-r.right),Math.max(r.top-q.clientY,0,q.clientY-r.bottom));if(h<d){d=h;m=o}}
  if(m){$(".nuevo",pan)?.classList.remove("nuevo");elige(m);if(ZK===1)acerca(m)}})}
/* ---------- sacar y poner los cables ----------
   Al tocar una ficha sale del equipo y queda flotando al lado: el sonido que iba por ahí se corta. Se toca de nuevo y vuelve */
let sabeFicha=false;try{sabeFicha=!!localStorage.mapaFicha}catch(e){}
const fotoS=()=>JSON.stringify({...S,cu:0}),numF=k=>+k[1]+1;
const FICHA=(k,eq)=>/^v/.test(k)?["el cable del micrófono del conductor "+numF(k),`Sacaste el cable del conductor ${numF(k)}: su voz ya no entra al mixer. A los demás se los escucha igual.`,`El conductor ${numF(k)} volvió a entrar al mixer.`]
 :/^o/.test(k)?["los auriculares del conductor "+numF(k),`El conductor ${numF(k)} se quedó sin auriculares. Los demás siguen escuchando.`,`El conductor ${numF(k)} escucha de nuevo.`]
 :k==="mix"?eq==="mixer"?["el cable de MAIN OUT","Sacaste el cable de MAIN OUT: el mixer sigue andando, pero lo que hablan los conductores no llega a la Focusrite.","El mixer volvió a mandarle el sonido a la Focusrite."]:["el cable de la entrada 1","Sin el cable de la entrada 1, los conductores no llegan ni a la PC ni al vivo. El sonidista sigue igual.","La entrada 1 volvió a recibir a los conductores."]
 :k==="n2"?eq==="mc4u"?["el cable de MAIN OUT","Sacaste el cable de MAIN OUT: de este mixer no sale nada hacia la Focusrite.","El mixer volvió a mandarle el sonido a la Focusrite."]:["el cable de la entrada 2","Sin el cable de la entrada 2, el sonidista no llega ni a la PC ni al vivo. Los conductores siguen igual.","La entrada 2 volvió a recibir al sonidista."]
 :k==="n1"?["el cable del micrófono del sonidista","Sacaste el micrófono del sonidista: por el canal 1 no entra nada.","El micrófono del sonidista volvió a entrar por el canal 1."]
 :["el cable que viene de la Focusrite","Sin este cable no le llega nada al amplificador: ningún conductor escucha.","El amplificador volvió a recibir el sonido de la Focusrite."];
const NOTA=(k,eq)=>k==="ida"?"Al amplificador no le está llegando sonido.":k==="mix"?eq==="mixer"?"El mixer anda, pero lo que sale no llega a la Focusrite.":"Por la entrada 1 no entra sonido.":k==="n2"?eq==="mc4u"?"El mixer anda, pero lo que sale no llega a la Focusrite.":"Por la entrada 2 no entra sonido.":k==="n1"?"Por el canal 1 no entra sonido.":/^v/.test(k)?`Por el canal ${numF(k)} no entra sonido.`:`Al conductor ${numF(k)} no le llega sonido.`;
/* fichas en camino a enchufarse, y qué hacer cuando encajan */
const VAN={},TRABA={};
let fichaEq=null,fotoIni="";
/* qué se cuenta abajo: primero la ficha que se acaba de tocar; si después se mueve otra cosa, manda esa */
function avisoFicha(fn){
 if(S.cu&&S.cu[1]===fotoS()){const k=S.cu[0],t=FICHA(k,fichaEq);return S.sin[k]?[t[1],"mal"]:[t[2],"bien"]}
 const r=fn(),f=Object.keys(S.sin).find(k=>S.sin[k]);
 /* en Problemas se cuenta lo que se nota, no cuál es el cable */
 if(modo==="fal")return f&&PLUG.some(p=>p[0]===f&&p[1]===fichaEq)?[NOTA(f,fichaEq),"mal"]:r;
 /* la primera vez se avisa que las fichas se pueden sacar */
 if(!sabeFicha&&!f&&fotoS()===fotoIni&&r[1]==="bien"&&$(".tf",pan))return["Tocá la ficha de un cable para sacarla y fijate qué cambia.",""];
 return f&&r[1]!=="mal"?[FICHA(f,fichaEq)[1],"mal"]:r}
function fichas(f,eq,W,H){
 fichaEq=eq;for(const k in VAN){S.sin[k]=0;delete VAN[k]}fotoIni=fotoS();const L=PLUG.filter(p=>p[1]===eq),im=$$(".ench img",f);let tras=$(".ench",f);
 for(const [k,,n] of L){const [x,y,r,fo]=TRES?F3[eq][n]:ENCH[eq][n],d=TRES?-V3[eq].lado:PUN(fo)[0],lado=!TRES&&/^[cr]/.test(fo),w=document.createElement("div"),i=im[n];
  if(!TRES){w.className="ficha"+(lado?" derecha":"");w.style.cssText=`--x:${(lado?.5:.55)*r/W*100}%;--y:${d*(lado?3.3:2)*r/H*100}%;--g:${d*(lado?5:6)}deg;transform-origin:${x/W*100}% ${y/H*100}%;--co:${((1-ENI[fo][1])*100).toFixed(2)}%`;i.before(w);w.append(i)}
  const b=document.createElement("button"),nom=FICHA(k,eq)[0];b.className="tecla tf";
  /* dónde se toca: sobre la ficha, enchufada o afuera */
  const plug=fo==="plug",plana=TRES&&V3[eq].plana,sl=TRES&&sueltaF(eq,fo),nar=plug?4.35:1.75,fin=plug?7.6:4.8;
  const lugar=s=>{let cx=0,cy=d*r*.9,an=2.8*r,al=3.6*r;if(TRES){if(s){const m=(fin-nar)/2;cx=(sl.corre[0]+sl.eje[0]*m)*r;cy=-(sl.corre[1]+sl.eje[1]*m)*r;al=((fin+nar)*Math.abs(sl.eje[1])+1.6)*r;an=4*r}else if(plana){cy=-3.7*r;al=8*r;an=2.7*r}else if(plug){cy=d*1.3*r;al=4.8*r}}else if(s){cx=.55*r;cy+=d*2*r}
   b.style.cssText=`left:${(x+cx)/W*100}%;top:${(y+cy)/H*100}%;width:${an/W*100}%;height:${al/H*100}%`};
  /* al enchufar, el sonido vuelve recién cuando la ficha encaja. Si se la toca antes, se arrepiente y queda afuera */
  const saca=()=>{if(TRES&&S.sin[k]&&!quieto){if(VAN[k]===0)delete VAN[k];else VAN[k]=0;HAY.get(b)();return}cambio()};
  const cambio=()=>{delete VAN[k];S.sin[k]=S.sin[k]?0:1;$(".nuevo",pan)?.classList.remove("nuevo");
   if(/^[vo]\d/.test(k)){const m=MANDOS.find(m=>new RegExp("(conductor|canal) "+numF(k)+"$").test(m.nom));if(m)elige(m)}
   S.ult=null;S.cu=[k,fotoS()];if(!sabeFicha){sabeFicha=true;try{localStorage.mapaFicha=1}catch(e){}$$(".tf",f).forEach(e=>e.classList.remove("late"))}if(!TRES)navigator.vibrate?.(12);cambia()};TRABA[k]=()=>{if(VAN[k]===0)cambio()};
  b.onclick=e=>{e.stopPropagation();saca()};if(!sabeFicha)b.classList.add("late");
  tras.after(b);tras=b;
  HAY.set(b,()=>{const s=!!(VAN[k]??S.sin[k]);w.classList.toggle("fuera",s);b.classList.toggle("fuera",s);lugar(s);b.setAttribute("aria-label",(s?"Enchufar ":"Sacar ")+nom);b.title=(s?"Enchufar ":"Sacar ")+nom});HAY.get(b)()}}
/* zoom: dos dedos para acercar, uno para correr la imagen, y botones para el que no se da cuenta.
   En la foto de un equipo, con el dedo solo se mueve el control ya elegido: así correrla no desacomoda nada */
let sabeLupa=false;try{sabeLupa=!!localStorage.mapaLupa}catch(e){}
function lupa(e,f,foto){
 const z=document.createElement("div");z.className="zom";z.innerHTML=`<button data-z="1.6" aria-label="Acercar">${FLE("M12 5v14M5 12h14")}</button><button data-z=".625" aria-label="Alejar">${FLE("M5 12h14")}</button><button class="tod" hidden>Ver todo</button>`;e.append(z);
 const [mas,men,tod]=$$("button",z),pi=document.createElement("p");pi.className="pelliz";pi.innerHTML="<i></i><i></i>Separá dos dedos para acercar";pi.hidden=sabeLupa||!sabeExpl;e.append(pi);
 const P=new Map;let T=[0,0],mov=0,ini=null,pin=null,libre=false,v0=null,wh=[e.clientWidth,e.clientHeight];ZK=1;
 const eje=(t,lado,largo,off)=>{const G=largo*ZK,b=foto?60:12;return G<=lado?(lado-G)/2-off:lim(t,lado-G-b-off,b-off)};
 const pinta=s=>{if(ZK<=1.02){ZK=1;T=[0,0]}else T=[eje(T[0],e.clientWidth,f.offsetWidth,f.offsetLeft),eje(T[1],e.clientHeight,f.offsetHeight,f.offsetTop)];f.style.transition=s?"transform .3s":"none";f.style.transform=ZK>1?`translate(${T[0]}px,${T[1]}px) scale(${ZK})`:"";tod.hidden=men.disabled=ZK===1;tod.hidden=ZK===1;mas.disabled=ZK>=5};
 const en=(k,x,y,s)=>{k=lim(k,1,5);const a=x-f.offsetLeft-T[0],b=y-f.offsetTop-T[1];T=[T[0]+a-a*k/ZK,T[1]+b-b*k/ZK];ZK=k;pinta(s)};
 const ya=()=>{pi.hidden=true;if(!sabeLupa){sabeLupa=true;try{localStorage.mapaLupa=1}catch(q){}}},pos=q=>{const r=e.getBoundingClientRect();return [q.clientX-r.left,q.clientY-r.top]};
 const dos=()=>{const [a,b]=[...P.values()];return {d:Math.max(20,Math.hypot(a[0]-b[0],a[1]-b[1])),m:[(a[0]+b[0])/2,(a[1]+b[1])/2]}};
 mas.onclick=men.onclick=q=>{ya();const m=ZK===1&&foto&&ELEG?.b;if(m&&q.currentTarget===mas)va(m,1.9);else en(ZK*+q.currentTarget.dataset.z,e.clientWidth/2,e.clientHeight/2,1)};tod.onclick=()=>{ZK=1;pinta(1)};
 const va=(b,k)=>{ZK=lim(k,1,5);T=[e.clientWidth/2-f.offsetLeft-(b.offsetLeft+(getComputedStyle(b).transform==="none"?b.offsetWidth/2:0))*ZK,e.clientHeight/2-f.offsetTop-b.offsetTop*ZK];pinta(1)};
 e.addEventListener("pointerdown",q=>{if(q.target.closest(".zom"))return;if(q.isPrimary)P.clear();P.set(q.pointerId,pos(q));
  if(P.size===1){const c=q.target.closest(".ctl"),ag=c&&(!foto||q.pointerType==="mouse"||c===ELEG?.b||MANDOS.length<5);mov=0;pin=null;ini=[...pos(q),...T];libre=!ag&&!q.target.closest("input");v0=ag&&foto&&ELEG?[ELEG,ELEG.lee()]:null;if(c&&!ag)q.stopPropagation()}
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
const FU=["Conductores","Música","Efectos de sonido"];
function consola(){
 const I=n=>`<img src="img/consola/${n}.svg" alt="" draggable="false">`,bot=(c,t,i,k="")=>`<button data-c="${c}" class="${k}" aria-label="${t}" title="${t}">${I(i)}</button>`;
 pan.innerHTML=`<div class="banco b-lap"><div class="esc"><div class="compu"><div class="pant"><div class="cobs"><header><i><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M10 20.700v6.600M17 16.800v14.400M24 13.200v21.600M31 18.600v10.800M38 15.300v17.400"/></svg></i><div><b>CONSOLA OBS</b><small>Panel de control de audio para OBS Studio</small></div><em>CONECTADO</em></header>
 <section class="fue"><h3>FUENTES DE AUDIO</h3><div>${FU.map((n,i)=>`<div class="can" data-i="${i}"><b>${n.replace(" de sonido",'<u class="larga"> de sonido</u>')}</b><output></output><div class="ce"><div class="vu"><i></i></div><div class="esq">${[0,12,24,36,48,60].map(d=>`<span style="top:${d/.6}%">${d}</span>`).join("")}</div><div class="rie"><u></u></div></div><div class="bs"><button data-m aria-label="Silenciar ${n}">${I("audio")}</button><button data-a aria-label="Escuchar ${n} en los auriculares">${I("auricular")}</button></div></div>`).join("")}</div></section>
 <section class="efe"><h3>EFECTOS DE SONIDO</h3><div>${PADS.map(([n,e,c])=>`<button data-e="${n}" class="bo-${c}"><i>${e}</i>${n}</button>`).join("")}</div></section>
 <footer><div class="tie"><span></span><input type="range" min="0" max="1" step=".001" aria-label="Por dónde va el tema"><span></span></div><div class="ahora"><b></b><small></small></div><div class="play">${bot("z","Repetir o mezclar","repetir","sec")+bot(-1,"Tema anterior","anterior")+bot(0,"Reproducir o pausar","pause","pl")+bot(1,"Tema siguiente","siguiente")+bot("s","Detener","stop")+bot("r","Volver a empezar el tema","reiniciar","sec")}</div><button class="bib" aria-expanded="false">${I("nota")}<span>Biblioteca</span></button><div class="lis" hidden>${TEMAS.map(([n],i)=>`<button data-t="${i}">${n}</button>`).join("")}</div></footer></div>
 </div></div></div><aside class="lado"><div class="dice"></div><h3 class="env">Cuánto suena</h3><p class="ley"><span><i></i>Lo que entra</span><span><i class="co"></i>Lo que sale</span></p>
 <div class="pis">${[...FU,"Sale al stream"].map((n,i)=>`<div class="pi${i>2?" tot":""}"><p><b>${n}</b><span></span></p><canvas aria-hidden="true"></canvas></div>`).join("")}</div>
 <div class="oyen"><span>Música y efectos les llegan a</span>${[["0","Conductores"],["prod","Productor"],["aire","Público"]].map(([q,n])=>`<b data-q="${q}">${n}</b>`).join("")}</div><p id="oy"></p></aside></div>`;
 const r=pan,K=S.con;K.f=[1,.85,1];let ult="",msj=["Tocá un sonido o bajá la música y mirá qué cambia.",""];const di=(t,c)=>{msj=[t,c||""];cambia()};
 $$(".can",r).forEach((c,i)=>{const n=FU[i],rie=$(".rie",c),ga=()=>gCon(i),L=()=>[Math.max(...OI.pc.v.map((v,j)=>v*voz(j)),OI.pc.p*prod()),VIVO.mus*1.15,VIVO.efe][i];
  const de=[["Sin los conductores, en el stream no se escucha a nadie hablar.","mal"],["La música deja de sonar en el stream. El tema sigue corriendo.","mal"],["Los efectos quedan mudos: aunque toques un botón, no salen.","mal"]][i];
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
const APR=document.createElement("div");
APR.id="apr";APR.hidden=true;APR.innerHTML=`<svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52"/><circle class="va" cx="60" cy="60" r="52" pathLength="1"/></svg><span>Seguí apretando</span>`;
let aAn=null;
function aprieta(x,y){APR.hidden=false;APR.style.left=x+"px";APR.style.top=y+"px";APR.classList.toggle("ab",y<130);const s=APR.lastChild;s.style.marginLeft="0";const w=s.offsetWidth/2+8;s.style.marginLeft=lim(0,w-x,innerWidth-w-x)+"px";
 APR.animate([{opacity:0},{opacity:1}],{duration:90,delay:90,fill:"both"});aAn=$(".va",APR).animate([{strokeDashoffset:1},{strokeDashoffset:0}],{duration:390,delay:90,fill:"both"})}
function noAprieta(){if(APR.hidden)return;aAn?.cancel();APR.hidden=true}

/* ---------- qué es cada cosa: dejar apretada una parte la explica, y "Qué es cada cosa" marca todas con un cuadradito ---------- */
const EXPL=document.createElement("div"),MARCO=document.createElement("div");
EXPL.id="expl";EXPL.hidden=true;EXPL.setAttribute("role","dialog");MARCO.id="marco";MARCO.hidden=true;
let sabeExpl=false;try{sabeExpl=!!localStorage.mapaExplica}catch(e){}
const noExplica=()=>{EXPL.hidden=MARCO.hidden=true};
const deAY=(g,n)=>AY[g].l.find(q=>q.n===n);
/* lo que no está en la foto. Se fija en orden: gana la primera que coincide */
const PTS=[
 ["#dm",()=>deAY("placa","DIRECT MONITOR")],[".tec",e=>deAY("placa",{v48:"48V",inst:"INST",air:"AIR"}[e.dataset.k])],
 ["#jk",()=>deAY("placa","Salida de auriculares")],
 ["#eng",()=>({n:"Matrix caído",q:"Hace de cuenta que Matrix se colgó: las voces ya no vuelven por la PC.",u:"Para practicar la falla. Prendé el directo y fijate si los conductores se vuelven a escuchar."})],
 [".barras",()=>({n:"Los medidores",q:"Muestran cuánto suena cada cosa en este momento. Verde está bien y rojo es demasiado fuerte."})],
 [".sale",()=>({n:"La onda en vivo",q:"En gris se ve cómo entra el sonido y en color, cómo sale. Si lo bajás, el color se achica. En rojo, la voz se rompe."})],
 ["#cerca",()=>({n:"La distancia al micrófono",q:"Arrastrá los auriculares para acercar o alejar al conductor. De muy lejos la voz se pierde, y muy pegado suena más fuerte que los demás.",s:"Hay un micrófono por conductor. Cada uno va con su cable de micrófono (XLR) a su canal del mixer."})],
 [".can .ce",e=>({n:"Volumen",d:FU[e.closest(".can").dataset.i],q:"Subí o bajá la palanca para cambiar cuánto se escucha en el stream. La barra de colores muestra lo que está saliendo.",...(e.closest(".can").dataset.i==="1"?{c:"La música no tiene que tapar las voces."}:{})})],
 [".can [data-m]",e=>({n:"Silenciar",d:FU[e.closest(".can").dataset.i],q:"Corta esa fuente del stream sin mover la palanca. Con otro toque vuelve igual que antes."})],
 [".can [data-a]",e=>e.disabled?{n:"Auricular",d:"Conductores",q:"Acá queda apagado: a los conductores ya los escuchan todos por Matrix."}:{n:"Auricular",d:FU[e.closest(".can").dataset.i],q:"En verde, se escucha en el stream y también en la sala. Apagado, sale solo en el stream."}],
 ["[data-e]",e=>({n:e.dataset.e,d:"efecto",q:"Un toque y suena. Viaja por Wi-Fi a la PC del stream y lo escuchan todos, también el público."})],
 [".tie",()=>({n:"Por dónde va el tema",q:"Arrastrá la bolita para adelantar o volver atrás la música."})],
 ["[data-c]",e=>({n:e.title,d:"música",q:{z:"Cambia entre seguir los temas en orden o al azar.","-1":"Vuelve al tema de antes.","0":"Frena la música donde está y la sigue desde ahí.","1":"Pasa al tema que sigue.",s:"Corta la música y la deja al principio.",r:"Arranca el mismo tema desde cero."}[e.dataset.c]})],
 [".bib",()=>({n:"Biblioteca",q:"Abre la lista de temas para elegir cuál suena."})],
 [".ahora",()=>({n:"Qué está sonando",q:"El nombre del tema y si está sonando o detenido."})],
 [".pi",e=>({n:$("b",e).textContent,d:"en vivo",q:e.matches(".tot")?"Todo junto, como le llega al público.":"En gris se ve lo que entra y en color, lo que sale al stream."})],
 [".oyen",()=>({n:"A quiénes les llega",q:"Se prenden los que están escuchando la música o los efectos en este momento."})]];
/* qué parte hay debajo del dedo: {q, d, r} */
function cualParte(e,g){const t=e.target.closest?.(".foto,.zom,"+PTS.map(p=>p[0]).join());if(!t||t.matches(".zom"))return null;
 if(t.matches(".foto")){const a=AY[g],m=a&&cualBoton(a,t,e);if(!m)return null;const q=a.l[m[0]],p=q.p[m[1]],r=t.getBoundingClientRect(),u=r.width/a.W;return {q,d:q.m?q.m[m[1]]:"",r:[r.left+(p[0]-p[2]/2)*u,r.top+(p[1]-p[3]/2)*r.height/a.H,p[2]*u,p[3]*r.height/a.H]}}
 const q=PTS.find(p=>t.matches(p[0]))[1](t),r=t.getBoundingClientRect();return q&&{q,d:q.d||"",r:[r.left,r.top,r.width,r.height]}}
function explica({q,d,r:[x,y,w,h]}){
 sinTip();EXPL.innerHTML=`<button class="x" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h3>${q.n}${d?`<small>${d}</small>`:""}</h3><p>${q.q}</p>${extra(q)}`;EXPL.hidden=MARCO.hidden=false;EXPL.scrollTop=0;$("button",EXPL).onclick=noExplica;
 MARCO.style.cssText=`left:${x-4}px;top:${y-4}px;width:${w+8}px;height:${h+8}px`;
 const W=EXPL.offsetWidth,H=EXPL.offsetHeight,m=14,cx=lim(x+w/2-W/2,8,innerWidth-W-8),cy=lim(y+h/2-H/2,8,innerHeight-H-8);
 const [l,t]=y+h+m+H<innerHeight-8?[cx,y+h+m]:y-m-H>8?[cx,y-m-H]:x+w+m+W<innerWidth-8?[x+w+m,cy]:x-m-W>8?[x-m-W,cy]:[x+w/2<innerWidth/2?innerWidth-W-8:8,cy];
 EXPL.style.left=l+"px";EXPL.style.top=t+"px";EXPL.animate([{opacity:0},{opacity:1}],{duration:120});
 if(!sabeExpl){sabeExpl=true;try{localStorage.mapaExplica=1}catch(e){}}const a=$(".apre",pan);if(a)a.hidden=true}
/* la explicación al dejar apretado, en todo el equipo */
function explicable(g){
 const z=$(".banco",pan);if(!z)return;let t=0,p=null,hecho=false,mov=false;const viendo=()=>z.classList.contains("viendo");
 $(".esc",z).insertAdjacentHTML("beforeend",`<p class="apre"${sabeExpl?" hidden":""}><i></i>Dejá apretada una parte y te la explico</p>`);($(".ops",z)||$(".lado",z)).insertAdjacentHTML("afterbegin",`<div class="vpie"><span>Tocá un cuadradito<u class="lar"> y te lo explico</u></span><button class="bot">Explicámelo de a poco</button></div>`);
 $(".vpie button",z).onclick=e=>{e.stopPropagation();const id=cual;enfoca(id);paso(0)};
 setTimeout(()=>{const a=$(".apre",z);if(a)a.hidden=true},9000);
 {const a=AY[g],f=a&&$(".foto",z);if(f)f.insertAdjacentHTML("beforeend",`<svg class="cuas" viewBox="0 0 ${a.W} ${a.H}" preserveAspectRatio="none" aria-hidden="true">${a.l.flatMap(q=>q.p).map(p=>`<path d="${marco(p)}"/>`).join("")}</svg>`)}
 const no=()=>{clearTimeout(t);t=0;noAprieta()};
 z.addEventListener("pointerdown",e=>{const ab=!EXPL.hidden;noExplica();no();mov=false;hecho=ab&&!viendo()?"cierra":false;p=[e.clientX,e.clientY,e.pointerId];if(!e.isPrimary||e.button>0||viendo())return;
  const c=cualParte(e,g);if(!c)return;if(e.pointerType!=="mouse")aprieta(e.clientX,e.clientY);t=setTimeout(()=>{no();hecho="explica";navigator.vibrate?.(20);explica(cualParte(e,g)||c)},e.pointerType==="mouse"?600:500)},true);
 z.addEventListener("pointermove",e=>{if(!p||e.pointerId!==p[2])return;if(hecho==="explica"&&e.buttons){e.stopPropagation();return}if(Math.hypot(e.clientX-p[0],e.clientY-p[1])>8){mov=true;no()}},true);
 for(const n of ["pointerup","pointercancel"])z.addEventListener(n,no,true);
 z.addEventListener("click",e=>{if(e.target.closest(".zom,.vpie"))return;
  if(hecho==="explica"){hecho=false;e.stopPropagation();e.preventDefault();return}
  if(viendo()&&!mov){const c=cualParte(e,g);if(c){e.stopPropagation();e.preventDefault();explica(c)}else if(e.target.closest(".esc")){e.stopPropagation()}}},true);
 z.addEventListener("contextmenu",e=>e.preventDefault());
 z.addEventListener("wheel",noExplica,{passive:true});z.addEventListener("scroll",noExplica,true)}
function cuadritos(v){const z=$(".banco",pan);noExplica();if(!z){const id=cual;enfoca(id);return paso(0)}
 z.classList.toggle("viendo",v);$("#qes").classList.toggle("on",v);$("#qes").setAttribute("aria-pressed",v);const a=$(".apre",z);if(a)a.hidden=true}
function iniciaExplica(){document.body.append(EXPL,MARCO);$("#qes").onclick=()=>cuadritos(!$(".banco.viendo",pan));
addEventListener("resize",noExplica);
addEventListener("pointerdown",e=>{if(!EXPL.hidden&&!e.target.closest("#expl,.banco"))noExplica()},true)}

/* ---------- la consola en la pantalla de la notebook del mapa ----------
   La foto lap.webp ya trae el programa dibujado; acá se repintan encima los medidores y las palancas, que se mueven en vivo.
   Medidas en px de la foto (760 x 571). */
const VUM=[[132,0],[222,0],[312,0]].map(([x])=>({x,y:84,w:20,h:168})),vuS=[0,0,0];let vuT=0;
function medidor(x,i,v,f){const m=VUM[i],N=12,g=4,h=(m.h-g*(N-1))/N;
 x.fillStyle="#1f2735";x.fillRect(m.x-7,m.y-10,68,m.h+20);
 for(let k=0;k<N;k++){const on=v*N>k+.35;x.fillStyle=k>9?(on?"#ff4d43":"#55211f"):k>7?(on?"#ffc531":"#574718"):on?"#37d158":"#1c4a2a";x.fillRect(m.x,m.y+m.h-(k+1)*h-k*g,m.w,h)}
 x.fillStyle="#0a0f1c";x.fillRect(m.x+38,m.y,8,m.h);x.fillStyle="#4f78ff";x.fillRect(m.x+38,m.y+m.h*(1-f),8,m.h*f);
 x.fillStyle="#fff";x.beginPath();x.roundRect(m.x+28,m.y+m.h*(1-f)-9,28,18,6);x.fill()}
/* la pantalla de la foto está inclinada: cada medidor se dibuja con la misma inclinación (mismas medidas con las que se armó la foto) */
const INC=VUM.map(m=>{const p=(a,b)=>{const q=342.8-(b-15.5)*342.8/327.7,k=1925.8/(1925.8+q*.17365);return[380.55+(a-380.5)*k,343.2-q*.98481*k]},A=m.x-7,B=m.y-10,H=m.h+20,[a,b]=p(A,B),[c]=p(A+68,B),[g]=p(A+68,B+H),[d,f]=p(A,B+H),
 sx=((c-a)+(g-d))/136,sh=((d-a)+(g-c))/2/H,sy=(f-b)/H,x0=(a+c+d+g)/4-sx*(A+34)-sh*(B+H/2);return[sx,0,sh,sy,x0,b-sy*B]});
function pantallaViva(x,e,t){const h=e.w*ALTO.lap;if(!ve(e.x,e.y,e.w,h))return;const K=S.con,dt=lim(t-vuT,0,100);vuT=t;
 const L=[Math.max(...OI.pc.v.map((v,j)=>v*voz(j)),OI.pc.p*prod()),VIVO.mus*1.15,VIVO.efe];
 x.save();x.globalAlpha=LUZEQ[e.id];x.translate(e.x,e.y);x.scale(e.w/760,e.w/760);
 for(let i=0;i<3;i++){const g=L[i]*gCon(i),v=g>.02?lim(1+(20*Math.log10(g)-[10,5,4][i])/60):0;vuS[i]+=(v-vuS[i])*(1-Math.exp(-dt/(v>vuS[i]?28:170)));x.save();x.transform(...INC[i]);medidor(x,i,vuS[i],K.f[i]);x.restore()}
 x.restore()}
