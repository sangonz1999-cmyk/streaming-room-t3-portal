/* ============ CONECTAR TODOS LOS CABLES: la sala arranca desarmada y hay que volver a unir cada equipo con el suyo ============
   Se toca un equipo y después el otro, o se arrastra de uno a otro. Si van juntos, el cable se tiende solo; si no, se explica por qué. */
const ARMAR=(()=>{
const PARES=[...[0,1,2,3,4].map(i=>["v"+i,"m"+i,"mixer"]),["mix","mixer","placa"],["n1","mprod","mc4u"],["n2","mc4u","placa"],["usb","placa","pc"],["ida","placa","amp0"],...[0,1,2,3,4].map(i=>["o"+i,"amp0","a"+i]),["az1","mcha","pc"],["az2","pc","aprod"],["as","lap","ason"]];
const BIEN={v:n=>`El conductor ${n} ya entra al mixer.`,o:n=>`El conductor ${n} ya puede escuchar.`,mix:"El mixer manda las cinco voces juntas a la entrada 1.",n1:"El micrófono del sonidista entra a su propio mixer.",n2:"El sonidista entra por la entrada 2.",usb:"Por el USB, el sonido va a la PC y también vuelve.",ida:"El amplificador recibe lo que después reparte a los auriculares.",az1:"El productor entra derecho a la PC. Así el público no lo escucha.",az2:"El productor ya escucha lo que sale de la PC.",as:"El sonidista escucha desde su notebook."};
const tipo=id=>/^m\d$/.test(id)?"mic":/^a\d$/.test(id)?"aur":id;
/* por qué esos dos no van juntos: se busca de los dos lados, y si no hay nada puntual vale la regla del equipo */
const NO={"mic placa":"La Focusrite tiene dos entradas y los conductores son cinco. Primero pasan por el mixer.","mic mc4u":"Ese mixer es el del sonidista. Los conductores tienen el suyo.","mic pc":"Falta camino: antes de la PC, las voces pasan por el mixer y la Focusrite.","mic amp0":"El amplificador es para escuchar. Ahí van los auriculares.",
"mprod mixer":"Ese mixer es el de los conductores. El sonidista tiene el suyo.","mprod placa":"Falta un paso: el micrófono del sonidista entra primero a su mixer.",
"lap pc":"Entre la notebook y la PC no hay cable: se mandan el sonido por Wi-Fi.","mixer pc":"Falta un paso: el mixer va a la Focusrite, y ella le pasa el sonido a la PC.","mc4u pc":"Falta un paso: el mixer va a la Focusrite, y ella le pasa el sonido a la PC.",
"mixer amp0":"Así los conductores se escucharían, pero sin música ni efectos. Al amplificador le llega el sonido de la Focusrite.","pc amp0":"El sonido de la PC vuelve primero a la Focusrite, y de ahí va al amplificador.","mixer mc4u":"Los dos mixers no se unen entre sí. Cada uno va a una entrada de la Focusrite.",
aur:"Los auriculares de los conductores van al amplificador, que le da a cada uno su volumen.",mcha:"El micrófono del productor va derecho a la PC, así no se mezcla con las voces del programa.",aprod:"Los auriculares del productor van a la PC del stream.",ason:"Los auriculares del sonidista van a su notebook.",mprod:"El micrófono del sonidista va a su propio mixer.",mic:"Los micrófonos de los conductores van a su mixer."};
const porque=(a,b)=>{const [x,y]=[tipo(a),tipo(b)];return x===y?"Esos dos no se conectan entre sí. Cada uno va a otro equipo.":NO[x+" "+y]||NO[y+" "+x]||NO[x]||NO[y]||"Esos dos no van juntos. Pensá cuál recibe el sonido del otro."};
const G={on:false,tira:null},HE=new Set,CR={};let ele=null,mal=0,t0=0,msj="",est="",pist=0;
const nomE=id=>EQ.find(e=>e.id===id).n,reloj=()=>{const s=Math.round((performance.now()-t0)/1000);return Math.floor(s/60)+":"+String(s%60).padStart(2,"0")};
function metas(){hayFoco=false;for(const c of CAB)c.meta=PARES.some(p=>p[0]===c.id)?HE.has(c.id)?.72:0:.3}
function pinta2(){const N=PARES.length,n=HE.size,f=n===N;tar.className="arm"+(f?" ok":est?" "+est:"");
 tar.innerHTML=f?`<button class="x" data-a="sale" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h3>¡Conectaste toda la sala!</h3><p>Los ${N} cables en ${reloj()}${mal?`, con ${mal} ${mal===1?"intento fallido":"intentos fallidos"}`:", sin equivocarte"}. Mirá cómo pasa el sonido.</p><div class="nv"><button class="bot g" data-a="otra">Otra vez</button><button class="bot" data-a="falla">Buscar una falla</button></div>`
 :`<button class="x" data-a="sale" aria-label="Cerrar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="cu"><i style="--n:${n/N}"></i><b>${n} de ${N}</b></div><p class="ms">${msj}</p><div class="nv"><button class="bot g" data-a="pista">Dame una pista</button></div>`;tar.hidden=false}
const dice=(t,e="")=>{msj=t;est=e;pinta2()};
function entra(){if(modo!=="fal")pestana("fal");if(G.on)para();limpia();falla=null;actual=null;S=nuevoEstado();for(const p of PARES)S.sin[p[0]]=1;S.cu=["v0",""];OIDO="aire";HE.clear();for(const k in CR)delete CR[k];for(const c of CAB){c.h.fill(0);c.q.fill(-1);c.cometa=0}
 G.on=true;ele=null;mal=pist=0;t0=performance.now();ajusta();luz(null);marca([]);metas();document.body.classList.add("armando");dice("Se desconectó todo. Tocá un equipo y después el otro para unirlos con su cable.");ponMenu("ruta",true);mira([]);hash("cables")}
function para(){G.on=false;G.tira=null;document.body.classList.remove("armando");tar.className="";tar.hidden=true;for(const k in CR)termina(k);S=nuevoEstado();ajusta();marca([]);luz(null)}
const elige2=id=>{ele=id;marca(id?[id]:[])};
function toca(id){if(!G.on||HE.size===PARES.length)return;if(!ele){elige2(id);return dice(`<b>${nomE(id)}.</b> ¿Con qué equipo va?`)}
 if(ele===id){elige2(null);return dice("Tocá un equipo y después el otro.")}une(ele,id)}
function une(a,b){const p=PARES.find(p=>p[1]===a&&p[2]===b||p[1]===b&&p[2]===a);elige2(null);
 if(!p){mal++;for(const i of[a,b])if(!quieto&&!CEL)EL[i].firstChild.animate([{transform:"none"},{transform:"translateX(-7px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:300});navigator.vibrate?.([30,40,30]);return dice(porque(a,b),"mal")}
 const k=p[0];if(HE.has(k))return dice("Ese cable ya está puesto.");
 HE.add(k);const c=CO[k];c.meta=c.al=.72;CR[k]={t:performance.now(),ms:quieto?1:lim(c.len/.9,380,1100),rev:LLEGO[k]===a};if(quieto)termina(k);sucio=true;
 const t=BIEN[k]||BIEN[k[0]](+k[1]+1);if(HE.size<PARES.length)return dice(t,"bien");
 dice(t,"bien");setTimeout(()=>{if(G.on&&HE.size===PARES.length){pinta2();destello(CAB.map(c=>c.id),true)}},quieto?60:1300)}
/* el cable se va tendiendo de un equipo al otro. Recién cuando se enchufa pasa el sonido */
function termina(k){const c=CO[k];c.P=trazo(c.d).P;delete CR[k];if(!G.on)return;S.sin[k]=0;titila(LLEGO[k]);navigator.vibrate?.(14);sucio=true}
function crece(t){let r="";for(const k in CR){const q=CR[k],c=CO[k],u=lim((t-q.t)/q.ms),f=u*u*(3-2*u);if(u>=1){termina(k);continue}const n=c.pts.length,m=Math.max(1,Math.ceil(f*(n-1))),L=q.rev?[...c.pts].reverse():c.pts,P=curva(L,Math.min(m,n-1));c.P=P;r+=k+m}return r}
/* las fichas: cuánto le falta a cada una para entrar (0 puesta, null no está) */
/* buscando la falla, la ficha de un cable suelto también se ve afuera en el mapa */
function ficha(k,eq){if(!G.on)return modo==="fal"&&falla&&S.sin[k]&&!/^m[\dp]/.test(eq)?2.6:0;if(!HE.has(k))return null;const q=CR[k];if(!q)return 0;const u=(performance.now()-q.t)/q.ms,s=(LLEGO[k]===eq)!==q.rev?(u-.72)/.28:u/.25;return s<=0?null:Math.pow(1-lim(s),2)*5}
/* el cable que se lleva con el dedo o el mouse */
function dibuja(x,g){const o=G.tira;if(!o||!o.p)return;const e=EQ.find(q=>q.id===o.id),X=e.x+e.w/2,Y=e.y+e.w*ALTO[e.f]/2,[a,b]=[(o.p[0]-cam.x)/cam.k,(o.p[1]-cam.y)/cam.k],P=new Path2D;P.moveTo(X,Y);P.quadraticCurveTo((X+a)/2,Math.max(Y,b)+Math.hypot(a-X,b-Y)*.16,a,b);
 x.lineCap="round";x.globalAlpha=1;x.strokeStyle="#0a0e1c";x.lineWidth=8*g;x.stroke(P);x.strokeStyle="#dfe6ff";x.lineWidth=5*g;x.stroke(P);x.fillStyle="#fff";x.beginPath();x.arc(a,b,8*g,0,7);x.fill();x.lineCap="butt"}
function suelta2(b){const o=G.tira;G.tira=null;sucio=true;if(!o||!o.p)return;if(b&&b!==o.id)une(o.id,b);else{elige2(null);dice("Soltá el cable arriba del otro equipo.")}}
/* con el sonido: por un cable no pasa nada si antes falta otro */
const pasa=k=>!G.on||!S.sin[k]&&(!ANTES[k]||ANTES[k].some(pasa));
const clic=e=>{if(!G.on)return;const a=e.target.closest("[data-a]")?.dataset.a;if(a==="pista"){const p=PARES.find(p=>!HE.has(p[0]));elige2(null);marca([p[1],p[2]]);titila(p[1]);titila(p[2]);pist++;dice(`Probá unir estos dos: <b>${nomE(p[1])}</b> y <b>${nomE(p[2])}</b>.`)}
 else if(a==="sale"){para();menuProb()}else if(a==="otra")entra();else if(a==="falla"){para();nueva()}};
return Object.assign(G,{creciendo:id=>id in CR,clic,PARES,HE,entra,para,toca,une,crece,ficha,dibuja,suelta:suelta2,pasa,empieza(id){elige2(id);G.tira={id,p:null}}})})();
